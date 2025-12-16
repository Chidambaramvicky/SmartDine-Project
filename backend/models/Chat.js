const express = require('express');
const router = express.Router();
const Restaurant = require('../models/Restaurant');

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

    const keywords = [];
    if (query.includes('cheese')) keywords.push('cheesy');
    if (query.includes('comfort')) keywords.push('comfort');
    if (query.includes('cheap')) keywords.push('cheap');
    if (query.includes('healthy')) keywords.push('healthy');
    if (query.includes('spicy')) keywords.push('spicy');

    const scored = restaurants.map(r => {
      let score = 0;
      keywords.forEach(k => {
        if (r.moodTags.includes(k)) score += 3;
        if (r.tags.includes(k)) score += 2;
        if (r.description.toLowerCase().includes(k)) score += 1;
      });
      return { r, score };
    });

    const recommendations = scored
      .filter(s => s.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map(s => s.r);

    res.json({
      reply:
        recommendations.length > 0
          ? 'Based on your craving, here are my top picks 🍽️'
          : 'No exact match, but try these popular places!',
      recommendations:
        recommendations.length > 0
          ? recommendations
          : restaurants.slice(0, 3),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ reply: 'Server error', recommendations: [] });
  }
});

module.exports = router;
