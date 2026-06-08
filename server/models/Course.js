const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'title is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'description is required']
  },
  category: {
    type: String,
    enum: ['Web Development', 'Data Structures', 'AI', 'Machine Learning', 'Cloud', 'Other'],
    default: 'Other'
  },
  instructorName: {
    type: String,
    required: [true, 'instructor name is required']
  },
  duration: {
    type: String,
    default: ''
  },
  price: {
    type: Number,
    required: [true, 'price is required'],
    min: 0
  },
  thumbnail: {
    type: String,
    default: ''
  }
}, { timestamps: true });

module.exports = mongoose.model('Course', courseSchema);
