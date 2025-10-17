const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  title: String,
  price: String,
  image: String,
  category: String,
  size: String,
  description: String,
  oldPrice: String,
  rating: Number,
  badge: String,
  colors: [String],
});

module.exports = mongoose.model('Product', productSchema);