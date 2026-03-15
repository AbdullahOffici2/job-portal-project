const User = require('../models/User');

// Get user profile
exports.getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update user profile
exports.updateUserProfile = async (req, res) => {
  try {
    const { name, phone, location, bio, companyName, companyWebsite, companyDescription } = req.body;
    
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.name = name || user.name;
    user.phone = phone || user.phone;
    user.location = location || user.location;
    user.bio = bio || user.bio;
    
    if (user.userType === 'employer') {
      user.companyName = companyName || user.companyName;
      user.companyWebsite = companyWebsite || user.companyWebsite;
      user.companyDescription = companyDescription || user.companyDescription;
    }

    await user.save();
    res.json({ message: 'Profile updated successfully', user });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get all employers
exports.getEmployers = async (req, res) => {
  try {
    const employers = await User.find({ userType: 'employer', isActive: true }).select('-password');
    res.json(employers);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
