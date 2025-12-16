const express = require('express');
const User = require('../models/User');
const router = express.Router();

// GET FAVORITES
router.get('/favorites/:userId', async (req, res) => {
  const user = await User.findById(req.params.userId);
  res.json(user?.favorites || []);
});

// UPDATE FAVORITES
router.post('/favorites/:userId', async (req, res) => {
  const { favorites } = req.body;

  const user = await User.findByIdAndUpdate(
    req.params.userId,
    { favorites },
    { new: true }
  );

  res.json(user.favorites);
});

module.exports = router;
