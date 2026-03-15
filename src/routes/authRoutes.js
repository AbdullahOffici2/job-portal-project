const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { body } = require('express-validator');

// Register route
router.post('/register',
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
    body('userType').isIn(['jobSeeker', 'employer']).withMessage('User type must be jobSeeker or employer'),
    body('phone').optional().isMobilePhone().withMessage('Valid phone number is required')
  ],
  authController.register
);

// Login route
router.post('/login',
  [
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').notEmpty().withMessage('Password is required')
  ],
  authController.login
);

// Logout route
router.post('/logout', authController.logout);

module.exports = router;
