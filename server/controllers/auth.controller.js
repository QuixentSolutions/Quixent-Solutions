const User = require('../models/User');
const App = require('../models/App');
const { createError } = require('../utils/error');
const bcrypt = require('bcryptjs');
const sendEmail = require('../utils/sendEmail');

// Helper to normalize environment URLs (trim spaces and trailing slashes)
const normalizeUrl = (url) => (url || '').trim().replace(/\/+$/, '');

/**
 * @desc    Register a new user
 * @route   POST /api/auth/register
 * @access  Public
 */
const register = async (req, res, next) => {
  try {
    const { username, email, password, phone, interest = '' } = req.body;
    // Trim inputs to avoid whitespace-related validation issues
    const tUsername = (username || '').trim();
    const tEmail = (email || '').trim();
    const tPassword = (password || '').trim();
    const tPhone = (phone || '').trim();
    const tInterest = (interest || '').trim();

    // Validate required fields
    if (!tUsername || !tEmail || !tPassword) {
      if (process.env.NODE_ENV === 'development') {
        console.warn('Register validation failed: missing fields', {
          provided: {
            username: Boolean(tUsername),
            email: Boolean(tEmail),
            password: Boolean(tPassword)
          },
          body: req.body
        });
      }
      return next(createError(400, 'Please provide all required fields'));
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(tEmail)) {
      if (process.env.NODE_ENV === 'development') {
        console.warn('Register validation failed: invalid email', { email: tEmail });
      }
      return next(createError(400, 'Please provide a valid email address'));
    }

    // Validate password length
    if (tPassword.length < 6) {
      if (process.env.NODE_ENV === 'development') {
        console.warn('Register validation failed: short password');
      }
      return next(createError(400, 'Password must be at least 6 characters long'));
    }

    // Check if user with this email already exists
    const existingUser = await User.findOne({ email: tEmail.toLowerCase() });
    if (existingUser) {
      return next(createError(400, 'User with this email already exists'));
    }

    // Create new user with interest
    const user = new User({
      username: tUsername,
      email: tEmail,
      phone: tPhone,
      password: tPassword,
      interest: tInterest,
      isActive: false
    });

    // Generate activation token (raw) and save user with hashed token
    const rawActivationToken = user.generateActivationToken();
    await user.save({ validateBeforeSave: false });

    // Build activation URL to backend GET endpoint which will validate and redirect to client
    const apiBase = normalizeUrl(process.env.API_PUBLIC_URL || process.env.SERVER_URL || '');
    const activationUrl = `${apiBase}/api/auth/activate-account/${user._id}/${rawActivationToken}`;

    // Send activation email via EmailJS on the backend
    try {
      await sendEmail({
        templateParams: {
          to_email: user.email,
          username: user.username,
          activation_link: activationUrl,
          interest: user.interest,
        }
      });
      res.status(201).json({
        success: true,
        message: 'Registration successful! Activation email sent.',
      });
    } catch (emailError) {
      console.error('Email sending failed:', emailError);
      // Still return success, but note that email failed
      res.status(201).json({
        success: true,
        message: 'Registration successful, but activation email could not be sent. Please contact support.',
      });
    }

  } catch (err) {
    console.error('Raw error type:', typeof err);
    console.error('Raw error keys:', Object.keys(err));
    console.error('Raw error:', err);
    console.error('Registration error details:', {
      name: err.name,
      message: err.message,
      code: err.code,
      stack: err.stack,
      requestBody: req.body
    });
    
    if (err.name === 'ValidationError') {
      // Handle Mongoose validation errors
      const messages = Object.values(err.errors).map(val => val.message);
      return next(createError(400, messages.join(', ')));
    } else if (err.code === 11000) {
      // Handle duplicate key error (e.g., if email is duplicated)
      // Extract the field that caused the duplicate key error
      const field = Object.keys(err.keyValue)[0];
      const value = err.keyValue[field];
      return next(createError(400, `A user with this ${field} '${value}' already exists`));
    }
    
    // More detailed error for debugging
    const errorMessage = process.env.NODE_ENV === 'development' 
      ? `Registration failed: ${err.message}`
      : 'Registration failed. Please try again.';
      
    next(createError(500, errorMessage));
  }
};

/**
 * @desc    Activate user account
 * @route   POST /api/auth/activate-account/:userId/:token
 * @access  Public
 */
const activateAccount = async (req, res, next) => {
  try {
    const { userId, token } = req.params;

    // Find by id + token equality with expiry
    const user = await User.findOne({
      _id: userId,
      activationToken: token,
      activationTokenExpires: { $gt: Date.now() },
    });
    if (!user) {
      return next(createError(400, 'Invalid or expired activation link'));
    }

    // Activate user account
    user.isActive = true;
    user.activationToken = undefined;
    user.activationTokenExpires = undefined;
    await user.save({ validateBeforeSave: false });

    res.status(200).json({
      success: true,
      message: 'Account activated successfully! You can now log in.',
    });
  } catch (error) {
    console.error('Activation error:', error);
    next(createError(500, 'Account activation failed. Please try again.'));
  }
};

/**
 * @desc    Activate user account via GET and redirect to client login popup
 * @route   GET /api/auth/activate-account/:userId/:token
 * @access  Public
 */
const activateAccountRedirect = async (req, res, next) => {
  try {
    const { userId, token } = req.params;

    const user = await User.findOne({
      _id: userId,
      activationToken: token,
      activationTokenExpires: { $gt: Date.now() },
    });
    if (!user) {
      return res.redirect(`${process.env.CLIENT_URL}?activated=0`);
    }

    user.isActive = true;
    user.activationToken = undefined;
    user.activationTokenExpires = undefined;
    await user.save({ validateBeforeSave: false });

    // Redirect with query params the frontend can use to open login modal and prefill email
    const clientUrl = normalizeUrl(process.env.CLIENT_URL);
    const emailParam = encodeURIComponent(user.email);
    return res.redirect(`${clientUrl}?activated=1&auth=login&email=${emailParam}`);
  } catch (error) {
    console.error('Activation redirect error:', error);
    const clientUrl = normalizeUrl(process.env.CLIENT_URL);
    return res.redirect(`${clientUrl}?activated=0`);
  }
};

/**
 * @desc    Login user
 * @route   POST /api/auth/login
 * @access  Public
 */
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Check if user exists
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return next(createError(401, 'Invalid email or password'));
    }

    // Check if password is correct
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return next(createError(401, 'Invalid email or password'));
    }

    // Check if account is active
    if (!user.isActive) {
      return next(createError(403, 'Please activate your account first. Check your email for the activation link.'));
    }

    // Update last login
    user.lastLogin = Date.now();
    await user.save({ validateBeforeSave: false });

    // Generate JWT token
    const token = user.generateAuthToken();

    // Remove sensitive data from response
    user.password = undefined;

    res.status(200).json({
      success: true,
      token,
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Forgot password
 * @route   POST /api/auth/forgot-password
 * @access  Public
 */
const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return next(createError(404, 'No user found with this email address'));
    }

    // Generate password reset token
    const resetToken = user.generatePasswordResetToken();
    await user.save({ validateBeforeSave: false });

    // Create reset URL
    const clientUrl = normalizeUrl(process.env.CLIENT_URL);
    const resetUrl = `${clientUrl}/reset-password/${user._id}/${resetToken}`;

    // Send password reset email via EmailJS
    await sendEmail({
      templateParams: {
        to_email: user.email,
        username: user.username,
        reset_link: resetUrl,
      },
      templateId: process.env.EMAILJS_PASSWORD_RESET_TEMPLATE_ID
    });

    res.status(200).json({
      success: true,
      message: 'Password reset email sent',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Reset password
 * @route   PUT /api/auth/reset-password/:userId/:token
 * @access  Public
 */
const resetPassword = async (req, res, next) => {
  try {
    const { userId, token } = req.params;
    const { password } = req.body;

    // Find user by ID and token equality with expiry
    const user = await User.findOne({
      _id: userId,
      passwordResetToken: token,
      passwordResetExpires: { $gt: Date.now() },
    });

    if (!user) {
      return next(createError(400, 'Invalid or expired token'));
    }

    // Update password
    user.password = password;
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;
    await user.save();

    // Optionally send password changed email via EmailJS if you have a template

    res.status(200).json({
      success: true,
      message: 'Password reset successful',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Validate reset token
 * @route   GET /api/auth/validate-reset-token/:userId/:token
 * @access  Public
 */
const validateResetToken = async (req, res, next) => {
  try {
    const { userId, token } = req.params;

    // Find user by ID and token equality with expiry
    const user = await User.findOne({
      _id: userId,
      passwordResetToken: token,
      passwordResetExpires: { $gt: Date.now() },
    });

    if (!user) {
      return next(createError(400, 'Invalid or expired token'));
    }

    res.status(200).json({
      success: true,
      message: 'Valid reset token',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get current user
 * @route   GET /api/auth/me
 * @access  Private
 */
const getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    
    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  activateAccount,
  activateAccountRedirect,
  login,
  forgotPassword,
  resetPassword,
  validateResetToken,
  getMe,
};
