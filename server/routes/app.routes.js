const express = require('express');
const router = express.Router();
const {
  getApps,
  getApp,
  createApp,
  updateApp,
  deleteApp,
  searchApps,
} = require('../controllers/app.controller');
const { protect, authorize } = require('../middleware/auth');

// Public routes
router.get('/', getApps);
router.get('/search', searchApps);
router.get('/:id', getApp);

// Protected routes (require authentication)
router.use(protect);

// Admin only routes
router.use(authorize('admin'));
router.post('/', createApp);
router.put('/:id', updateApp);
router.delete('/:id', deleteApp);

module.exports = router;
