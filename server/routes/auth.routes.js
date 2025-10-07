const express = require('express');
const router = express.Router();
const {
  register,
  activateAccount,
  activateAccountRedirect,
  login,
  forgotPassword,
  resetPassword,
  validateResetToken,
  getMe,
} = require('../controllers/auth.controller');
const { protect } = require('../middleware/auth');

// Public routes
router.post('/register', register);
router.get('/activate-account/:userId/:token', activateAccountRedirect);
router.post('/activate-account/:userId/:token', activateAccount);
router.post('/login', login);
router.post('/forgot-password', forgotPassword);
router.get('/validate-reset-token/:userId/:token', validateResetToken);
router.put('/reset-password/:userId/:token', resetPassword);

// Protected routes
router.use(protect);
router.get('/me', getMe);

module.exports = router;
