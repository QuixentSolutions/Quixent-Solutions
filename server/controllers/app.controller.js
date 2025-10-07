const App = require('../models/App');
const { createError } = require('../utils/error');

/**
 * @desc    Get all applications
 * @route   GET /api/apps
 * @access  Public
 */
const getApps = async (req, res, next) => {
  try {
    // Filtering
    const queryObj = { ...req.query, isActive: true };
    const excludedFields = ['page', 'sort', 'limit', 'fields'];
    excludedFields.forEach(el => delete queryObj[el]);

    // Advanced filtering
    let queryStr = JSON.stringify(queryObj);
    queryStr = queryStr.replace(/\b(gte|gt|lte|lt)\b/g, match => `$${match}`);
    
    let query = App.find(JSON.parse(queryStr));

    // Sorting
    if (req.query.sort) {
      const sortBy = req.query.sort.split(',').join(' ');
      query = query.sort(sortBy);
    } else {
      query = query.sort('-createdAt');
    }

    // Field limiting
    if (req.query.fields) {
      const fields = req.query.fields.split(',').join(' ');
      query = query.select(fields);
    } else {
      query = query.select('-__v');
    }

    // Pagination
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    const total = await App.countDocuments(JSON.parse(queryStr));

    query = query.skip(startIndex).limit(limit);

    // Execute query
    const apps = await query;

    // Pagination result
    const pagination = {};

    if (endIndex < total) {
      pagination.next = {
        page: page + 1,
        limit
      };
    }

    if (startIndex > 0) {
      pagination.prev = {
        page: page - 1,
        limit
      };
    }

    res.status(200).json({
      success: true,
      count: apps.length,
      pagination,
      data: apps
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single application
 * @route   GET /api/apps/:id
 * @access  Public
 */
const getApp = async (req, res, next) => {
  try {
    const app = await App.findById(req.params.id).populate('users', 'username email');

    if (!app) {
      return next(createError(404, `App not found with id of ${req.params.id}`));
    }

    res.status(200).json({
      success: true,
      data: app
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create new application
 * @route   POST /api/apps
 * @access  Private/Admin
 */
const createApp = async (req, res, next) => {
  try {
    // Check if app with same URL already exists
    const existingApp = await App.findOne({ url: req.body.url });
    if (existingApp) {
      return next(createError(400, 'An app with this URL already exists'));
    }

    // Add current user as the creator
    req.body.createdBy = req.user.id;
    
    const app = await App.create(req.body);

    res.status(201).json({
      success: true,
      data: app
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update application
 * @route   PUT /api/apps/:id
 * @access  Private/Admin
 */
const updateApp = async (req, res, next) => {
  try {
    let app = await App.findById(req.params.id);

    if (!app) {
      return next(createError(404, `App not found with id of ${req.params.id}`));
    }

    // Check if URL is being updated and if it's already taken
    if (req.body.url && req.body.url !== app.url) {
      const existingApp = await App.findOne({ url: req.body.url });
      if (existingApp) {
        return next(createError(400, 'An app with this URL already exists'));
      }
    }

    app = await App.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      success: true,
      data: app
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete application
 * @route   DELETE /api/apps/:id
 * @access  Private/Admin
 */
const deleteApp = async (req, res, next) => {
  try {
    const app = await App.findById(req.params.id);

    if (!app) {
      return next(createError(404, `App not found with id of ${req.params.id}`));
    }

    // Soft delete by setting isActive to false
    app.isActive = false;
    await app.save();

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Search applications
 * @route   GET /api/apps/search
 * @access  Public
 */
const searchApps = async (req, res, next) => {
  try {
    const { q } = req.query;
    
    if (!q) {
      return next(createError(400, 'Please provide a search query'));
    }

    const apps = await App.find(
      { $text: { $search: q }, isActive: true },
      { score: { $meta: 'textScore' } }
    )
    .sort({ score: { $meta: 'textScore' } })
    .limit(10);

    res.status(200).json({
      success: true,
      count: apps.length,
      data: apps
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getApps,
  getApp,
  createApp,
  updateApp,
  deleteApp,
  searchApps
};
