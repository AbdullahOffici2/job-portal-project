const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a job title'],
      trim: true
    },
    description: {
      type: String,
      required: [true, 'Please provide a job description']
    },
    responsibilities: {
      type: String,
      default: ''
    },
    qualifications: {
      type: String,
      required: [true, 'Please provide required qualifications']
    },
    jobType: {
      type: String,
      enum: ['Full-time', 'Part-time', 'Contract', 'Internship', 'Freelance'],
      required: true
    },
    location: {
      type: String,
      required: [true, 'Please provide a location'],
      trim: true
    },
    salaryMin: {
      type: Number,
      default: 0
    },
    salaryMax: {
      type: Number,
      default: 0
    },
    currency: {
      type: String,
      default: 'USD'
    },
    companyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    companyName: {
      type: String,
      required: true
    },
    industry: {
      type: String,
      default: ''
    },
    experience: {
      type: String,
      enum: ['Entry Level', 'Mid Level', 'Senior', 'Not Specified'],
      default: 'Not Specified'
    },
    applicationsCount: {
      type: Number,
      default: 0
    },
    isActive: {
      type: Boolean,
      default: true
    },
    postedDate: {
      type: Date,
      default: Date.now
    },
    deadline: {
      type: Date,
      default: null
    },
    createdAt: {
      type: Date,
      default: Date.now
    },
    updatedAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Job', jobSchema);
