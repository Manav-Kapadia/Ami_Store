const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { 
    type: String, 
    required: true,
    enum: ['Electronics', 'Books', 'Sports', 'Furniture', 'Others'] 
  },
  price: { type: Number, required: true },
  condition: { 
    type: String, 
    required: true,
    enum: ['New', 'Like New', 'Used'] 
  },
  images: [{ type: String }], // Array of image URLs/paths
  location: { type: String, required: true },
  sellerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, default: 'Available', enum: ['Available', 'Sold'] }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
