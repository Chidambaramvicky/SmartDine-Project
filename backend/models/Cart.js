const mongoose = require('mongoose');

const CartSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, required: true },
  items: [
    {
      menuItem: Object,
      restaurant: Object,
      quantity: Number
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model('Cart', CartSchema);
