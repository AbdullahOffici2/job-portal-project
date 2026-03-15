const express = require('express');
const router = express.Router();
const jobController = require('../controllers/jobController');
const authMiddleware = require('../middleware/auth');

// Create job listing (employer only)
router.post('/', authMiddleware, jobController.createJob);

// Get all jobs (public)
router.get('/', jobController.getAllJobs);

// Get single job
router.get('/:id', jobController.getJobById);

// Update job
router.put('/:id', authMiddleware, jobController.updateJob);

// Delete job
router.delete('/:id', authMiddleware, jobController.deleteJob);

// Get employer's jobs
router.get('/employer/jobs', authMiddleware, jobController.getEmployerJobs);

module.exports = router;
