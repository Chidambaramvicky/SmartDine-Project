const mongoose = require('mongoose');

const ReservationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, required: true },
  restaurant: Object,
  date: Date,
  time: String,
  guests: Number,
  tables: Number,
  children: Number,
  status: {
    type: String,
    default: 'confirmed'
  },
  paymentMethod: String,
  totalAmount: Number
}, { timestamps: true });

module.exports = mongoose.model('Reservation', ReservationSchema);
