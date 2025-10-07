const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, 'Please provide a username'],
    trim: true,
    minlength: [3, 'Username must be at least 3 characters long'],
    maxlength: [30, 'Username cannot be more than 30 characters']
  },
  email: {
    type: String,
    required: [true, 'Please provide an email'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [
      /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,
      'Please provide a valid email'
    ]
  },
  password: {
    type: String,
    required: [true, 'Please provide a password'],
    minlength: [6, 'Password must be at least 6 characters long'],
    select: false
  },
  // appIds: [{
  //   type: mongoose.Schema.Types.ObjectId,
  //   ref: 'App'
  // }],
  // userType: {
  //   type: String,
  //   enum: ['admin', 'user', 'vendor', 'guest'],
  //   default: 'user'
  // },
  isActive: {
    type: Boolean,
    default: false
  },
  activationToken: String,
  activationTokenExpires: Date,
  passwordResetToken: String,
  passwordResetExpires: Date,
  lastLogin: Date,
  // interest: {
  //   type: String,
  //   trim: true,
  //   default: ''
  // }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Compare password
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Generate JWT token
userSchema.methods.generateAuthToken = function() {
  return jwt.sign(
    { id: this._id, userType: this.userType },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '30d' }
  );
};

// Generate account activation token
userSchema.methods.generateActivationToken = function() {
  const token = jwt.sign(
    { id: this._id },
    process.env.JWT_ACCOUNT_ACTIVATION || process.env.JWT_SECRET,
    { expiresIn: '1h' }
  );
  
  this.activationToken = token;
  this.activationTokenExpires = Date.now() + 3600000; // 1 hour
  
  return token;
};

// Generate password reset token
userSchema.methods.generatePasswordResetToken = function() {
  const token = jwt.sign(
    { id: this._id },
    process.env.JWT_RESET_PASSWORD || process.env.JWT_SECRET,
    { expiresIn: '1h' }
  );
  
  this.passwordResetToken = token;
  this.passwordResetExpires = Date.now() + 3600000; // 1 hour
  
  return token;
};

module.exports = mongoose.model('User', userSchema);
