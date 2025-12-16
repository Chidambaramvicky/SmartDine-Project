const mongoose = require('mongoose');

const conversationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: false
  },
  sessionId: {
    type: String,
    required: true,
    unique: true
  },
  messages: [{
    role: {
      type: String,
      enum: ['user', 'bot'],
      required: true
    },
    content: String,
    recommendations: [{
      restaurantId: String,
      score: Number,
      reason: String
    }],
    timestamp: {
      type: Date,
      default: Date.now
    }
  }],
  context: {
    preferences: {
      cuisine: [String],
      priceRange: [Number],
      dietary: [String]
    },
    location: {
      lat: Number,
      lng: Number,
      address: String
    },
    lastQuery: String
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Conversation', conversationSchema);
