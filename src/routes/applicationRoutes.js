const express = require('express');
const router = express.Router();
const applicationController = require('../controllers/applicationController');
const authMiddleware = require('../middleware/auth');

// Create application (job seeker only)
router.post('/', authMiddleware, applicationController.createApplication);

// Get job seeker applications
router.get('/seeker/applications', authMiddleware, applicationController.getJobSeekerApplications);

// Get employer applications
router.get('/employer/applications', authMiddleware, applicationController.getEmployerApplications);

// Get single application
router.get('/:id', authMiddleware, applicationController.getApplication);

// Update application status
router.put('/:id/status', authMiddleware, applicationController.updateApplicationStatus);

module.exports = router;
