const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');

const Conversation = require('../models/Conversation');
const Restaurant = require('../models/Restaurant');
const nlpService = require('../services/nlpService');

/* ======================
   START CONVERSATION
====================== */
router.post('/conversation/start', async (req, res) => {
  const sessionId = uuidv4();

  await Conversation.create({
    sessionId,
    messages: []
  });

  res.json({
    success: true,
    data: {
      sessionId,
      message:
        "Hey there! 👋 I'm your food discovery buddy. Tell me what you're craving!"
    }
  });
});

/* ======================
   SEND MESSAGE
====================== */
router.post('/message', async (req, res) => {
  const { sessionId, message } = req.body;

  const convo = await Conversation.findOne({ sessionId, isActive: true });
  if (!convo) {
    return res.status(404).json({ success: false, message: 'Session not found' });
  }

  convo.messages.push({ role: 'user', content: message });

  const keywords = nlpService.analyzeQuery(message);
  const restaurants = await Restaurant.find({ availability: true });

  const scored = restaurants.map(r => ({
    restaurant: r,
    score: nlpService.scoreRestaurant(r, keywords)
  }));

  const recommendations = scored
    .filter(r => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(r => r.restaurant);

  const reply =
    recommendations.length > 0
      ? `Based on your craving, I found these places for you 🍽️`
      : `No exact match, but try these popular places!`;

  convo.messages.push({
    role: 'bot',
    content: reply,
    recommendations
  });

  await convo.save();

  res.json({
    success: true,
    data: {
      message: reply,
      recommendations
    }
  });
});

module.exports = router;
