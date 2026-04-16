const express = require('express');
const router = express.Router();
const { getProducts, getProductById, createProduct, deleteProduct, getMyProducts } = require('../controllers/productController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.route('/')
  .get(getProducts)
  // We use upload.array('images', 5) to handle max 5 images
  .post(protect, upload.array('images', 5), createProduct);

router.get('/me', protect, getMyProducts);

router.route('/:id')
  .get(getProductById)
  .delete(protect, deleteProduct);

module.exports = router;
