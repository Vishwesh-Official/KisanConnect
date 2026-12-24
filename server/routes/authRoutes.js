
const express = require('express');
const protect = require('../middleware/authMiddleware');
const router = express.Router();

const {
  registerFarmer,
  loginFarmer,
} = require('../controllers/authController');

// Farmer registration
router.post('/register', registerFarmer);

// Farmer login
router.post('/login', loginFarmer);

module.exports = router;
// Get logged-in farmer's profile
router.get('/profile', protect, (req, res) => {
  res.status(200).json({
    message: 'Farmer profile fetched successfully!',
    farmer: req.farmer,
  });
});
