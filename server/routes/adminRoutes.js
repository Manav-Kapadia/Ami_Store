const express = require('express');
const router = express.Router();
const { getAllUsers, getAllProducts, deleteUser, deleteProduct } = require('../controllers/adminController');
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');

// All routes here require both authenticated and admin status
router.use(protect);
router.use(admin);

router.get('/users', getAllUsers);
router.get('/products', getAllProducts);
router.delete('/users/:id', deleteUser);
router.delete('/products/:id', deleteProduct);

module.exports = router;
