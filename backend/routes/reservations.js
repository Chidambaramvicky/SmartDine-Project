const express = require('express');
const Reservation = require('../models/Reservation');
const router = express.Router();

// GET RESERVATIONS
router.get('/:userId', async (req, res) => {
  const reservations = await Reservation.find({ userId: req.params.userId });
  res.json(reservations);
});

// CREATE RESERVATION
router.post('/:userId', async (req, res) => {
  const reservation = await Reservation.create({
    userId: req.params.userId,
    ...req.body
  });

  res.json(reservation);
});

module.exports = router;
