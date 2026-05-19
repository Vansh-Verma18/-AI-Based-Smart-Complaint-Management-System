const mongoose = require('mongoose');

const ComplaintSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide name'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Please provide email'],
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
      'Please provide a valid email'
    ]
  },
  title: {
    type: String,
    required: [true, 'Please provide complaint title'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Please provide complaint description'],
    trim: true
  },
  category: {
    type: String,
    required: [true, 'Please provide complaint category'],
    enum: ['Water Supply', 'Electricity', 'Garbage', 'Road', 'Street Light', 'Other']
  },
  location: {
    type: String,
    required: [true, 'Please provide location'],
    trim: true
  },
  status: {
    type: String,
    enum: ['Pending', 'In Progress', 'Resolved', 'Rejected'],
    default: 'Pending'
  },
  priority: {
    type: String,
    enum: ['Low', 'Medium', 'High', 'Critical'],
    default: 'Medium'
  },
  department: {
    type: String,
    default: ''
  },
  aiSummary: {
    type: String,
    default: ''
  },
  autoResponse: {
    type: String,
    default: ''
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt field before saving
ComplaintSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Complaint', ComplaintSchema);
