const Product = require('../models/Product');

// @desc    Fetch all products
// @route   GET /api/products
exports.getProducts = async (req, res) => {
  try {
    const filter = { status: 'Available' };
    
    // Category filtering
    if (req.query.category && req.query.category !== 'All') {
      filter.category = req.query.category;
    }
    
    // Search filtering
    if (req.query.search) {
      const searchRegex = { $regex: req.query.search, $options: 'i' };
      filter.$or = [
        { title: searchRegex },
        { description: searchRegex }
      ];
    }

    // Price filtering
    if (req.query.minPrice || req.query.maxPrice) {
      filter.price = {};
      if (req.query.minPrice) filter.price.$gte = Number(req.query.minPrice);
      if (req.query.maxPrice) filter.price.$lte = Number(req.query.maxPrice);
    }

    // Condition filtering
    if (req.query.condition) {
      filter.condition = req.query.condition;
    }

    // Sorting logic
    let sort = { createdAt: -1 }; // Default: Newest first
    if (req.query.sortBy) {
      switch (req.query.sortBy) {
        case 'priceAsc':
          sort = { price: 1 };
          break;
        case 'priceDesc':
          sort = { price: -1 };
          break;
        case 'newest':
          sort = { createdAt: -1 };
          break;
        case 'oldest':
          sort = { createdAt: 1 };
          break;
      }
    }

    const products = await Product.find(filter)
      .sort(sort)
      .populate('sellerId', 'name university contact email');
      
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Fetch single product
// @route   GET /api/products/:id
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('sellerId', 'name university contact email');
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a product
// @route   POST /api/products
exports.createProduct = async (req, res) => {
  try {
    // Array of files handled by multer
    const images = req.files ? req.files.map(file => `/uploads/${file.filename}`) : [];

    const { title, description, category, price, condition, location } = req.body;

    const product = new Product({
      title,
      description,
      category,
      price,
      condition,
      location,
      images,
      sellerId: req.user.id
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// @desc    Delete a product
// @route   DELETE /api/products/:id
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Check if the user is the owner OR an admin
    console.log(`Delete attempt by User: ${req.user.id}, Role: ${req.user.role} for Product Seller: ${product.sellerId}`);
    
    const isOwner = product.sellerId.toString() === req.user.id;
    const isAdmin = req.user.role === 'admin';

    if (!isOwner && !isAdmin) {
      console.log('Authorization failed: User is neither owner nor admin.');
      return res.status(401).json({ message: 'User not authorized to delete this product' });
    }

    console.log('Authorization successful.');

    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Product removed successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// @desc    Get current user's available products
// @route   GET /api/products/me
exports.getMyProducts = async (req, res) => {
  try {
    if (req.user.id === 'admin_id_hardcoded') {
      return res.json([]);
    }
    // Handle hardcoded admin ID which is not a valid MongoDB ObjectId
    if (req.user.id === 'admin_id_hardcoded') {
      return res.json([]);
    }

    const products = await Product.find({ 
      sellerId: req.user.id,
      status: 'Available' 
    }).sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
