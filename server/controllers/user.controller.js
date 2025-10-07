const User = require('../models/User');
const App = require('../models/App');
const { createError } = require('../utils/error');

/**
 * @desc    Get all users (Admin only)
 * @route   GET /api/users
 * @access  Private/Admin
 */
const getUsers = async (req, res, next) => {
  try {
    const users = await User.find().select('-password -__v');
    
    res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single user (Admin only)
 * @route   GET /api/users/:id
 * @access  Private/Admin
 */
const getUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id)
      .select('-password -__v')
      .populate('appIds', 'name url description');

    if (!user) {
      return next(createError(404, `User not found with id of ${req.params.id}`));
    }

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get current user profile
 * @route   GET /api/users/me
 * @access  Private
 */
const getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id)
      .select('-password -__v')
      .populate('appIds', 'name url description');

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update user profile
 * @route   PUT /api/users/update-me
 * @access  Private
 */
const updateMe = async (req, res, next) => {
  try {
    // Filter out fields that are not allowed to be updated
    const { password, userType, isActive, ...updateData } = req.body;

    // If the request includes a new password, hash it
    if (password) {
      const salt = await bcrypt.genSalt(10);
      updateData.password = await bcrypt.hash(password, salt);
    }

    const user = await User.findByIdAndUpdate(
      req.user.id,
      updateData,
      {
        new: true,
        runValidators: true,
      }
    ).select('-password -__v');

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete user account
 * @route   DELETE /api/users/delete-me
 * @access  Private
 */
const deleteMe = async (req, res, next) => {
  try {
    await User.findByIdAndUpdate(req.user.id, { isActive: false });

    res.status(200).json({
      success: true,
      data: {},
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update user (Admin only)
 * @route   PUT /api/users/:id
 * @access  Private/Admin
 */
const updateUser = async (req, res, next) => {
  try {
    // If updating apps, validate them first
    if (req.body.appIds) {
      const validApps = await App.find({ _id: { $in: req.body.appIds } });
      if (validApps.length !== req.body.appIds.length) {
        return next(createError(400, 'One or more invalid app IDs'));
      }
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    ).select('-password -__v');

    if (!user) {
      return next(createError(404, `User not found with id of ${req.params.id}`));
    }

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete user (Admin only)
 * @route   DELETE /api/users/:id
 * @access  Private/Admin
 */
const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!user) {
      return next(createError(404, `User not found with id of ${req.params.id}`));
    }

    res.status(200).json({
      success: true,
      data: {},
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get user's applications
 * @route   GET /api/users/me/apps
 * @access  Private
 */
const getMyApps = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).populate(
      'appIds',
      'name url description category'
    );

    res.status(200).json({
      success: true,
      count: user.appIds.length,
      data: user.appIds,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Add application to user
 * @route   POST /api/users/me/apps/:appId
 * @access  Private
 */
const addAppToMe = async (req, res, next) => {
  try {
    const app = await App.findById(req.params.appId);

    if (!app) {
      return next(createError(404, `App not found with id of ${req.params.appId}`));
    }

    // Check if user already has this app
    if (req.user.appIds.includes(req.params.appId)) {
      return next(createError(400, 'You already have access to this app'));
    }

    // Add app to user
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $addToSet: { appIds: req.params.appId } },
      { new: true }
    ).populate('appIds', 'name url description');

    res.status(200).json({
      success: true,
      data: user.appIds,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Remove application from user
 * @route   DELETE /api/users/me/apps/:appId
 * @access  Private
 */
const removeAppFromMe = async (req, res, next) => {
  try {
    // Check if user has this app
    if (!req.user.appIds.includes(req.params.appId)) {
      return next(createError(400, 'You do not have access to this app'));
    }

    // Remove app from user
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $pull: { appIds: req.params.appId } },
      { new: true }
    ).populate('appIds', 'name url description');

    res.status(200).json({
      success: true,
      data: user.appIds,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getUsers,
  getUser,
  getMe,
  updateMe,
  deleteMe,
  updateUser,
  deleteUser,
  getMyApps,
  addAppToMe,
  removeAppFromMe,
};
