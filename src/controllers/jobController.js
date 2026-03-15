const Job = require('../models/Job');
const User = require('../models/User');

// Create job listing
exports.createJob = async (req, res) => {
  try {
    const { title, description, responsibilities, qualifications, jobType, location, salaryMin, salaryMax, industry, experience, deadline } = req.body;
    
    const employer = await User.findById(req.user.id);
    if (!employer || employer.userType !== 'employer') {
      return res.status(403).json({ message: 'Only employers can create job listings' });
    }

    const job = new Job({
      title,
      description,
      responsibilities,
      qualifications,
      jobType,
      location,
      salaryMin,
      salaryMax,
      industry,
      experience,
      deadline,
      companyId: req.user.id,
      companyName: employer.companyName || employer.name
    });

    await job.save();
    res.status(201).json({ message: 'Job listing created successfully', job });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get all jobs
exports.getAllJobs = async (req, res) => {
  try {
    const { jobType, location, salaryMin, salaryMax, keyword, experience } = req.query;
    
    let filter = { isActive: true };
    
    if (jobType) filter.jobType = jobType;
    if (location) filter.location = { $regex: location, $options: 'i' };
    if (experience) filter.experience = experience;
    if (salaryMin) filter.salaryMin = { $gte: salaryMin };
    if (salaryMax) filter.salaryMax = { $lte: salaryMax };
    if (keyword) {
      filter.$or = [
        { title: { $regex: keyword, $options: 'i' } },
        { description: { $regex: keyword, $options: 'i' } },
        { companyName: { $regex: keyword, $options: 'i' } }
      ];
    }

    const jobs = await Job.find(filter).sort({ createdAt: -1 });
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get single job
exports.getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }
    res.json(job);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update job
exports.updateJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    if (job.companyId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to update this job' });
    }

    const { title, description, responsibilities, qualifications, jobType, location, salaryMin, salaryMax, industry, experience, deadline } = req.body;
    
    job.title = title || job.title;
    job.description = description || job.description;
    job.responsibilities = responsibilities || job.responsibilities;
    job.qualifications = qualifications || job.qualifications;
    job.jobType = jobType || job.jobType;
    job.location = location || job.location;
    job.salaryMin = salaryMin !== undefined ? salaryMin : job.salaryMin;
    job.salaryMax = salaryMax !== undefined ? salaryMax : job.salaryMax;
    job.industry = industry || job.industry;
    job.experience = experience || job.experience;
    job.deadline = deadline || job.deadline;

    await job.save();
    res.json({ message: 'Job updated successfully', job });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Delete job
exports.deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    if (job.companyId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to delete this job' });
    }

    await Job.findByIdAndDelete(req.params.id);
    res.json({ message: 'Job deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get employer jobs
exports.getEmployerJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ companyId: req.user.id }).sort({ createdAt: -1 });
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
