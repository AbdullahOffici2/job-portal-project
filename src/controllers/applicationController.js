const Application = require('../models/Application');
const Job = require('../models/Job');
const User = require('../models/User');

// Create application
exports.createApplication = async (req, res) => {
  try {
    const { jobId, coverLetter } = req.body;
    
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    const jobSeeker = await User.findById(req.user.id);
    if (!jobSeeker || jobSeeker.userType !== 'jobSeeker') {
      return res.status(403).json({ message: 'Only job seekers can apply for jobs' });
    }

    // Check if already applied
    const existingApplication = await Application.findOne({ jobId, jobSeekerId: req.user.id });
    if (existingApplication) {
      return res.status(400).json({ message: 'You have already applied for this job' });
    }

    const application = new Application({
      jobId,
      jobSeekerId: req.user.id,
      employerId: job.companyId,
      jobTitle: job.title,
      companyName: job.companyName,
      applicantName: jobSeeker.name,
      applicantEmail: jobSeeker.email,
      resume: jobSeeker.resume,
      coverLetter
    });

    await application.save();
    
    // Update job applications count
    job.applicationsCount = (job.applicationsCount || 0) + 1;
    await job.save();

    res.status(201).json({ message: 'Application submitted successfully', application });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get applications for job seeker
exports.getJobSeekerApplications = async (req, res) => {
  try {
    const applications = await Application.find({ jobSeekerId: req.user.id }).sort({ applicationDate: -1 });
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get applications for employer
exports.getEmployerApplications = async (req, res) => {
  try {
    const applications = await Application.find({ employerId: req.user.id }).sort({ applicationDate: -1 });
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update application status
exports.updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const application = await Application.findById(req.params.id);
    
    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    if (application.employerId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to update this application' });
    }

    application.status = status;
    await application.save();
    res.json({ message: 'Application status updated', application });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get single application
exports.getApplication = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);
    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }
    res.json(application);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
