
const mongoose = require('mongoose');

const farmerSchema = new mongoose.Schema(
  {
    // Personal details
    name: {
      type: String,
      required: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    email: {
      type: String,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      select: false,
    },

    // Farm location
    location: {
      village: String,
      district: String,
      state: String,
      pinCode: String,
    },

    // Farm details
    farm: {
      landArea: Number,
      landUnit: String,
      soilType: String,
      irrigationType: String,
      crops: [String],
    },

    // Language preferences
    preferences: {
      displayLanguage: {
        type: String,
        default: 'English',
      },
      voiceInputLanguage: {
        type: String,
        default: 'English',
      },
      spokenResponseLanguage: {
        type: String,
        default: 'English',
      },
      theme: {
        type: String,
        default: 'light',
      },
      textSize: {
        type: String,
        default: 'medium',
      },
      voiceEnabled: {
        type: Boolean,
        default: true,
      },
      notificationsEnabled: {
        type: Boolean,
        default: true,
      },
    },

    role: {
      type: String,
      default: 'farmer',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Farmer', farmerSchema);
