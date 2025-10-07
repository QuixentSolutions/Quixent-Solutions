class ApiError extends Error {
  constructor(statusCode, message, isOperational = true, stack = '') {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
    
    if (stack) {
      this.stack = stack;
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

const createError = (statusCode, message, isOperational = true, stack = '') => {
  return new ApiError(statusCode, message, isOperational, stack);
};

const notFound = (req, res, next) => {
  const error = createError(404, `Not Found - ${req.originalUrl}`);
  next(error);
};

const errorHandler = (err, req, res, next) => {
  // Set default values if not provided
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';
  err.message = err.message || 'Something went wrong!';

  // Log the error in development
  if (process.env.NODE_ENV === 'development') {
    console.error('ERROR ', {
      status: err.status,
      statusCode: err.statusCode,
      message: err.message,
      stack: err.stack,
    });
  }

  // Handle specific error types
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map((el) => el.message);
    const message = `Invalid input data: ${errors.join('. ')}`;
    err = createError(400, message);
  } else if (err.name === 'JsonWebTokenError') {
    err = createError(401, 'Invalid token. Please log in again!');
  } else if (err.name === 'TokenExpiredError') {
    err = createError(401, 'Your token has expired! Please log in again.');
  } else if (err.code === 11000) {
    // Handle duplicate field error
    const field = Object.keys(err.keyValue)[0];
    const message = `Duplicate field value: ${field}. Please use another value.`;
    err = createError(400, message);
  }

  // Send error response
  res.status(err.statusCode).json({
    status: err.status,
    message: err.message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};

module.exports = {
  ApiError,
  createError,
  notFound,
  errorHandler
};
