const express = require('express');
const router = express.Router();
const {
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
} = require('../controllers/user.controller');
const { protect, authorize } = require('../middleware/auth');

// Apply protect middleware to all routes
router.use(protect);

// User profile routes
router.get('/me', getMe);
router.put('/update-me', updateMe);
router.delete('/delete-me', deleteMe);

// User's apps routes
router.get('/me/apps', getMyApps);
router.post('/me/apps/:appId', addAppToMe);
router.delete('/me/apps/:appId', removeAppFromMe);

// Admin routes
router.use(authorize('admin'));
router.get('/', getUsers);
router.get('/:id', getUser);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);

module.exports = router;
