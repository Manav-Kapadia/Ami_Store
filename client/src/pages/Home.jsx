import React, { useEffect, useState, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, setSearchTerm } from '../redux/productSlice';
import { addToCart } from '../redux/cartSlice';
import { Link } from 'react-router-dom';
import { ShoppingCart, Search, X, SlidersHorizontal, ChevronDown, LayoutGrid, Laptop, BookOpen, Trophy, Lamp, Box } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import buyBg from '../assets/marketplace_buy_illustration_1776321527384.png';
import communityBg from '../assets/marketplace_community_illustration_1776321557284.png';
import sellBg from '../assets/marketplace_sell_illustration_1776321542509.png';
import './Home.css';

const Home = () => {
  const dispatch = useDispatch();
  const { items, loading, error, searchTerm } = useSelector(state => state.products);
  const [activeCategory, setActiveCategory] = useState('All');
  const [showFilters, setShowFilters] = useState(false);
  
  const cartItems = useSelector(state => state.cart.items);
  
  const [filters, setFilters] = useState({
    minPrice: 0,
    maxPrice: 50000,
    condition: '',
    sortBy: 'newest'
  });

  const categories = [
    { name: 'All', icon: <LayoutGrid size={24} /> },
    { name: 'Electronics', icon: <Laptop size={24} /> },
    { name: 'Books', icon: <BookOpen size={24} /> },
    { name: 'Sports', icon: <Trophy size={24} /> },
    { name: 'Furniture', icon: <Lamp size={24} /> },
    { name: 'Others', icon: <Box size={24} /> }
  ];
  const conditions = ['New', 'Like New', 'Used'];

  const fetchTrigger = useCallback(() => {
    dispatch(fetchProducts({ 
      category: activeCategory, 
      search: searchTerm,
      ...filters
    }));
  }, [dispatch, activeCategory, searchTerm, filters]);

  useEffect(() => {
    fetchTrigger();
  }, [fetchTrigger]);

  const handleCategoryClick = (category) => {
    setActiveCategory(category);
  };

  const handleSearchChange = (e) => {
    dispatch(setSearchTerm(e.target.value));
  };

  const handleFilterChange = (name, value) => {
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const resetFilters = () => {
    setFilters({
      minPrice: 0,
      maxPrice: 50000,
      condition: '',
      sortBy: 'newest'
    });
    setActiveCategory('All');
    dispatch(setSearchTerm(''));
  };

  return (
    <div className="home-container">
      {/* Narrative Background Decorators */}
      <div className="home-bg-decorators">
        <motion.img 
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 0.35, x: 0 }}
          transition={{ duration: 2 }}
          src={buyBg} 
          className="bg-illustration buy-bg"
          alt=""
        />
        <motion.img 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.35, scale: 1 }}
          transition={{ duration: 2, delay: 0.5 }}
          src={communityBg} 
          className="bg-illustration community-bg"
          alt=""
        />
        <motion.img 
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 0.35, x: 0 }}
          transition={{ duration: 2, delay: 1 }}
          src={sellBg} 
          className="bg-illustration sell-bg"
          alt=""
        />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="hero-banner"
      >
        <h1>Ami Store</h1>
        <p>Premium campus marketplace for high-end second-hand essentials.</p>
        
        <div className="search-box-container">
          <div className="search-input-wrapper">
            <Search className="search-icon" size={20} />
            <input 
              type="text" 
              placeholder="What are you looking for?" 
              value={searchTerm}
              onChange={handleSearchChange}
              className="search-input"
            />
          </div>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="filter-trigger-btn btn-premium btn-primary"
            onClick={() => setShowFilters(true)}
          >
            <SlidersHorizontal size={20} />
            <span>Filters</span>
          </motion.button>
        </div>
      </motion.div>

      <AnimatePresence>
        {showFilters && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="filter-overlay"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="filter-modal"
            >
              <div className="filter-header" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
                <h3>Filters</h3>
                <button onClick={() => setShowFilters(false)}><X size={24} /></button>
              </div>

              <div className="filter-group">
                <label style={{ display: 'block', marginBottom: '1rem', fontWeight: 'bold' }}>Sort By</label>
                <select 
                  value={filters.sortBy} 
                  onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                  style={{ width: '100%', padding: '1rem', background: '#F1F5F9', border: '1px solid #E2E8F0', color: 'var(--text-main)', borderRadius: '12px' }}
                >
                  <option value="newest">Newest</option>
                  <option value="priceAsc">Price: Low to High</option>
                  <option value="priceDesc">Price: High to Low</option>
                </select>
              </div>

              <div className="filter-group" style={{ marginTop: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <label style={{ fontWeight: 'bold', color: 'var(--text-main)' }}>Max Price</label>
                  <span style={{ color: 'var(--primary)', fontWeight: '800' }}>₹{filters.maxPrice.toLocaleString()}</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="50000" 
                  step="500"
                  value={filters.maxPrice}
                  onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                  className="price-slider"
                />
              </div>

              <div className="filter-group" style={{ marginTop: '2rem' }}>
                <label style={{ display: 'block', marginBottom: '1rem', fontWeight: 'bold' }}>Condition</label>
                <div style={{ display: 'flex', gap: '10px' }}>
                  {['', ...conditions].map(c => (
                    <button 
                      key={c}
                      onClick={() => handleFilterChange('condition', c)}
                      className={`pill ${filters.condition === c ? 'active' : ''}`}
                      style={{ padding: '0.6rem 1.2rem', borderRadius: '20px', border: '1px solid #E2E8F0', background: filters.condition === c ? 'var(--primary)' : '#F8FAFC', color: filters.condition === c ? '#fff' : '#64748B', fontWeight: 'bold' }}
                    >
                      {c || 'Any'}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1.5rem', marginTop: '3rem' }}>
                <button className="btn-premium btn-secondary" style={{ flex: 1 }} onClick={resetFilters}>Reset</button>
                <button className="btn-premium btn-primary" style={{ flex: 1 }} onClick={() => setShowFilters(false)}>Apply</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="category-filters">
        {categories.map((cat) => (
          <motion.button 
            key={cat.name}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            className={`category-btn ${activeCategory === cat.name ? 'active' : ''}`}
            onClick={() => handleCategoryClick(cat.name)}
          >
            <div className="category-icon-box">
              {cat.icon}
            </div>
            <span>{cat.name}</span>
          </motion.button>
        ))}
      </div>

      <div className="product-section">
        <div className="section-header">
          <h2>Latest Discoveries</h2>
          <span className="results-count">{items.length} items</span>
        </div>

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '5rem' }}>
            <motion.div 
               animate={{ rotate: 360 }}
               transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
               style={{ width: 40, height: 40, border: '4px solid var(--bg-glacier)', borderTopColor: 'var(--primary)', borderRadius: '50%' }}
            />
          </div>
        ) : (
          <motion.div 
            layout
            className="product-grid"
          >
            {items.map((product) => (
              <motion.div
                key={product._id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <Link to={`/product/${product._id}`} className="product-card">
                  <div className="product-img">
                    {product.images?.[0] ? (
                      <img src={`http://localhost:5000${product.images[0]}`} alt={product.title} />
                    ) : (
                      <div className="img-placeholder">Stock Photo</div>
                    )}
                    {product.status === 'Sold' && <div className="sold-badge">UNAVAILABLE</div>}
                    <div className="product-condition-badge">{product.condition}</div>
                  </div>
                  <div className="product-info">
                    <h3>{product.title}</h3>
                    <p className="product-price">₹{product.price.toLocaleString()}</p>
                    <div className="product-meta">
                      <span>{product.location}</span>
                      <span>{new Date(product.createdAt).toLocaleDateString()}</span>
                    </div>
                    <button 
                      className="btn-premium btn-primary add-to-cart-btn"
                      onClick={(e) => {
                        e.preventDefault();
                        const isAlreadyInCart = cartItems.find(item => item._id === product._id);
                        if (isAlreadyInCart) {
                          alert("item already added to the cart");
                        } else {
                          dispatch(addToCart(product));
                        }
                      }}
                      disabled={product.status === 'Sold'}
                    >
                      <ShoppingCart size={18} /> Add to Cart
                    </button>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Home;
