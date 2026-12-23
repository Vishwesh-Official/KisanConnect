
const express = require('express');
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
