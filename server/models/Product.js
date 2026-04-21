const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  // Product name is required
  name: {
    type: String,
    required: true,
    trim: true,
  },
  // Price is required
  price: {
    type: Number,
    required: true,
    min: 0,
  },
  description: {
    type: String,
    default: '',
  },
  // Each product belongs to a category
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: true,
  },
  image: {
    type: String,
    default: '',
  },
  stock: {
    type: Number,
    default: 0,
    min: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Product', productSchema);

