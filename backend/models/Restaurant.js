const mongoose = require('mongoose');

const RestaurantSchema = new mongoose.Schema({
  name: String,
  description: String,
  cuisine: [String],
  tags: [String],
  moodTags: [String],
  priceRange: Number,
  rating: Number,
  image: String,
});

module.exports = mongoose.model('Restaurant', RestaurantSchema);
