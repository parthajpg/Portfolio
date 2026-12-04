const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Project title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Project description is required'],
    trim: true,
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  shortDescription: {
    type: String,
    trim: true,
    maxlength: [200, 'Short description cannot exceed 200 characters']
  },
  tags: {
    type: [String],
    default: [],
    validate: {
      validator: (arr) => arr.length <= 15,
      message: 'Cannot have more than 15 tags'
    }
  },
  category: {
    type: String,
    enum: ['fullstack', 'frontend', 'backend', 'mobile', 'ai', 'other'],
    default: 'fullstack'
  },
  githubLink: {
    type: String,
    trim: true,
    match: [/^https?:\/\//, 'Please enter a valid URL']
  },
  liveLink: {
    type: String,
    trim: true,
    match: [/^https?:\/\//, 'Please enter a valid URL']
  },
  thumbnail: {
    type: String,
    trim: true
  },
  images: {
    type: [String],
    default: []
  },
  featured: {
    type: Boolean,
    default: false
  },
  order: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ['draft', 'published'],
    default: 'published'
  }
}, {
  timestamps: true
});

// Indexes
ProjectSchema.index({ featured: -1, createdAt: -1 });
ProjectSchema.index({ category: 1 });
ProjectSchema.index({ status: 1 });

module.exports = mongoose.model('Project', ProjectSchema);
