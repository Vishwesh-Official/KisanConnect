
const express = require('express');
const protect = require('../middleware/authMiddleware');
const router = express.Router();

const {
  registerFarmer,
  loginFarmer,
  updateFarmerProfile,
} = require('../controllers/authController');

// Farmer registration
router.post('/register', registerFarmer);

// Farmer login
router.post('/login', loginFarmer);

// Get logged-in farmer's profile
router.get('/profile', protect, (req, res) => {
  res.status(200).json({
    message: 'Farmer profile fetched successfully!',
    farmer: req.farmer,
  });
});

// Save or update logged-in farmer's onboarding details
router.put('/profile', protect, updateFarmerProfile);

module.exports = router;
