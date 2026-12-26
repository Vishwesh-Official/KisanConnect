
const Farmer = require('../models/Farmer');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Register a new farmer
const registerFarmer = async (req, res) => {
  try {
    const {
      name,
      phone,
      email,
      password,
      location,
      farm,
      preferences,
    } = req.body;

    if (!name || !phone || !password) {
      return res.status(400).json({
        message: 'Name, phone number and password are required.',
      });
    }

    const existingFarmer = await Farmer.findOne({ phone });

    if (existingFarmer) {
      return res.status(409).json({
        message: 'This phone number is already registered.',
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const farmer = await Farmer.create({
      name,
      phone,
      email,
      password: hashedPassword,
      location,
      farm,
      preferences,
    });

    res.status(201).json({
      message: 'Farmer registered successfully!',
      farmer: {
        id: farmer._id,
        name: farmer.name,
        phone: farmer.phone,
      },
    });
  } catch (error) {
    console.error('Registration error:', error.message);

    res.status(500).json({
      message: 'Registration failed. Please try again.',
    });
  }
};

// Login an existing farmer
const loginFarmer = async (req, res) => {
  try {
    const { phone, password } = req.body;

    if (!phone || !password) {
      return res.status(400).json({
        message: 'Phone number and password are required.',
      });
    }

    const farmer = await Farmer.findOne({ phone }).select('+password');

    if (!farmer) {
      return res.status(401).json({
        message: 'Invalid phone number or password.',
      });
    }

    const isPasswordCorrect = await bcrypt.compare(
      password,
      farmer.password
    );

    if (!isPasswordCorrect) {
      return res.status(401).json({
        message: 'Invalid phone number or password.',
      });
    }

    const token = jwt.sign(
      {
        id: farmer._id,
        role: farmer.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(200).json({
      message: 'Login successful!',
      token,
      farmer: {
        id: farmer._id,
        name: farmer.name,
        phone: farmer.phone,
      },
    });
  } catch (error) {
    console.error('Login error:', error.message);

    res.status(500).json({
      message: 'Login failed. Please try again.',
    });
  }
};

// Update the logged-in farmer's onboarding profile

const updateFarmerProfile = async (req, res) => {
  try {
    const {
      name,
      email,
      location,
      farm,
      preferences,
    } = req.body;

    const farmer = await Farmer.findById(req.farmer._id);

    if (!farmer) {
      return res.status(404).json({
        message: 'Farmer account not found.',
      });
    }

    // Update personal details
    if (name !== undefined) farmer.name = name;
    if (email !== undefined) farmer.email = email;

    // Update farm location safely
    if (location) {
      farmer.location = {
        ...(farmer.location?.toObject?.() || {}),
        ...location,
      };
    }

    // Update farm details safely
    if (farm) {
      farmer.farm = {
        ...(farmer.farm?.toObject?.() || {}),
        ...farm,
      };
    }

    // Update preferences safely
    if (preferences) {
      farmer.preferences = {
        ...(farmer.preferences?.toObject?.() || {}),
        ...preferences,
      };
    }

    // Mark onboarding as completed
    farmer.onboardingCompleted = true;

    // Save changes in MongoDB
    await farmer.save();

    res.status(200).json({
      message: 'Farmer profile updated successfully!',
      farmer: {
        id: farmer._id,
        name: farmer.name,
        phone: farmer.phone,
        email: farmer.email,
        location: farmer.location,
        farm: farmer.farm,
        preferences: farmer.preferences,
        onboardingCompleted: farmer.onboardingCompleted,
      },
    });
  } catch (error) {
    console.error('Profile update error:', error.message);

    res.status(500).json({
      message: 'Profile update failed. Please try again.',
    });
  }
};


module.exports = {
  registerFarmer,
  loginFarmer,
  updateFarmerProfile,
};
