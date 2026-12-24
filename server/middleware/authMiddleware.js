const jwt = require('jsonwebtoken');
const Farmer = require('../models/Farmer');

const protect = async (req, res, next) => {
  try {
    // Get token from request headers
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        message: 'Access denied. Please log in first.',
      });
    }

    const token = authHeader.split(' ')[1];

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Find farmer account
    const farmer = await Farmer.findById(decoded.id).select('-password');

    if (!farmer) {
      return res.status(401).json({
        message: 'Farmer account not found.',
      });
    }

    // Attach farmer details to request
    req.farmer = farmer;

    next();
  } catch (error) {
    return res.status(401).json({
      message: 'Invalid or expired login token.',
    });
  }
};

module.exports = protect;