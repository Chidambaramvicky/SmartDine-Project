const express = require('express');
const router = express.Router();
const Restaurant = require('../models/Restaurant');

// POST route to handle AI chat requests
router.post('/', async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) return res.status(400).json({ reply: 'Message required' });

    const query = message.toLowerCase();
    const restaurants = await Restaurant.find();

    if (!restaurants.length) {
      return res.json({
        reply: 'No restaurants available right now.',
        recommendations: [],
      });
    }

    // Keyword extraction logic
    const keywords = [];
    if (query.includes('cheese') || query.includes('cheesy')) keywords.push('cheesy');
    if (query.includes('comfort') || query.includes('rough day')) keywords.push('comfort');
    if (query.includes('cheap') || query.includes('budget')) keywords.push('cheap');
    if (query.includes('healthy') || query.includes('diet')) keywords.push('healthy');
    if (query.includes('spicy')) keywords.push('spicy');
    if (query.includes('quick') || query.includes('fast')) keywords.push('quick');
    if (query.includes('breakfast')) keywords.push('breakfast');
    if (query.includes('sweet') || query.includes('dessert')) keywords.push('sweet');
    if (query.includes('street food') || query.includes('chaat')) keywords.push('street food');

    // Scoring restaurants based on keywords
    const scored = restaurants.map(r => {
      let score = 0;
      keywords.forEach(k => {
        if (r.moodTags.includes(k)) score += 3;
        if (r.tags.includes(k)) score += 2;
        if (r.description.toLowerCase().includes(k)) score += 1;
      });
      return { restaurant: r, score };
    });

    const recommendations = scored
      .filter(s => s.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map(s => s.restaurant);

    res.json({
      reply:
        recommendations.length > 0
          ? 'Based on your craving, here are my top picks 🍽️'
          : 'No exact match, but try these popular places!',
      recommendations: recommendations.length > 0 ? recommendations : restaurants.slice(0, 3),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ reply: 'Server error. Please try again later.', recommendations: [] });
  }
});

module.exports = router;
