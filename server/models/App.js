const mongoose = require('mongoose');

const appSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide an app name'],
    trim: true,
    maxlength: [100, 'App name cannot be more than 100 characters']
  },
  url: {
    type: String,
    required: [true, 'Please provide a URL for the app'],
    unique: true,
    trim: true,
    lowercase: true
  },
  description: {
    type: String,
    required: [true, 'Please provide a description'],
    maxlength: [500, 'Description cannot be more than 500 characters']
  },
  category: {
    type: String,
    required: [true, 'Please provide a category'],
    enum: ['management', 'ai', 'service', 'productivity', 'analytics', 'other']
  },
  icon: {
    type: String,
    default: 'default-app-icon.png'
  },
  isActive: {
    type: Boolean,
    default: true
  },
  price: {
    type: Number,
    default: 0,
    min: [0, 'Price cannot be negative']
  },
  features: [{
    type: String,
    trim: true
  }],
  version: {
    type: String,
    default: '1.0.0'
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for users who have this app
appSchema.virtual('users', {
  ref: 'User',
  localField: '_id',
  foreignField: 'appIds'
});

// Static method to seed default apps
appSchema.statics.seedDefaultApps = async function() {
  const defaultApps = [
    {
      name: 'Medicine Management System',
      url: 'mm.com',
      description: 'Comprehensive medicine inventory and management system',
      category: 'management',
      price: 0,
      features: ['Inventory tracking', 'Expiry alerts', 'Stock management'],
      version: '1.0.0'
    },
    {
      name: 'License Plate Detection System',
      url: 'lp.com',
      description: 'AI-powered license plate recognition system',
      category: 'ai',
      price: 0,
      features: ['Real-time detection', 'Number plate recognition', 'Vehicle tracking'],
      version: '1.0.0'
    },
    {
      name: 'Fire Crackers',
      url: 'fc.com',
      description: 'Online platform to browse, compare, and order firecrackers with real-time availability updates',
      category: 'shopping',
      price: 0,
      features:  ['Firecracker catalog', 'Festival offers', 'Safety guidelines', 'Order tracking', 'Eco-friendly options'],
      version: '1.0.0'
    }
  ];

  try {
    // Check if apps already exist
    const existingApps = await this.find({});
    if (existingApps.length === 0) {
      return await this.insertMany(defaultApps);
    }
    return existingApps;
  } catch (error) {
    console.error('Error seeding default apps:', error);
    throw error;
  }
};

// Index for text search
appSchema.index({ 
  name: 'text', 
  description: 'text',
  category: 'text'
});

// Pre-save hook to ensure URL is properly formatted
appSchema.pre('save', function(next) {
  if (this.isModified('url')) {
    // Remove http:// or https:// if present
    this.url = this.url.replace(/^https?:\/\//, '');
    // Remove trailing slashes
    this.url = this.url.replace(/\/+$/, '');
  }
  next();
});

module.exports = mongoose.model('App', appSchema);
