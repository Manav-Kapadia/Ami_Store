import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductById } from '../redux/productSlice';
import { addToCart } from '../redux/cartSlice';
import { ShoppingCart, MessageCircle, MapPin, Calendar, ShieldCheck, ArrowLeft, Heart, Phone } from 'lucide-react';
import { motion } from 'framer-motion';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { selectedItem: product, loading, error } = useSelector(state => state.products);
  const cartItems = useSelector(state => state.cart.items);
  const [activeImg, setActiveImg] = useState(0);
  const [showSellerInfo, setShowSellerInfo] = useState(false);

  useEffect(() => {
    dispatch(fetchProductById(id));
  }, [dispatch, id]);

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
      <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }} style={{ width: 40, height: 40, border: '4px solid var(--bg-secondary)', borderTopColor: 'var(--primary)', borderRadius: '50%' }} />
    </div>
  );
  
  if (error) return <div className="container" style={{ textAlign: 'center', padding: '5rem' }}><h2>{error}</h2><button onClick={() => navigate('/')} className="btn-premium btn-primary" style={{ marginTop: '2rem' }}>Back to Marketplace</button></div>;
  if (!product) return null;

  return (
    <div className="product-details-container">
      <motion.button 
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={() => navigate(-1)} 
        className="btn-premium btn-secondary" 
        style={{ marginBottom: '2rem', border: 'none', background: 'transparent' }}
      >
        <ArrowLeft size={20} /> Back
      </motion.button>

      <div className="details-grid">
        {/* Left: Images */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="product-image-section"
        >
          <div className="main-image-container">
            <img 
              src={product.images?.[activeImg] ? `http://localhost:5000${product.images[activeImg]}` : 'https://via.placeholder.com/600x450?text=No+Image'} 
              alt={product.title} 
            />
          </div>
          {product.images?.length > 1 && (
            <div className="thumbnail-grid">
              {product.images.map((img, idx) => (
                <div 
                  key={idx} 
                  className={`thumb-item ${activeImg === idx ? 'active' : ''}`}
                  onClick={() => setActiveImg(idx)}
                >
                  <img src={`http://localhost:5000${img}`} alt="thumbnail" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Right: Content */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="product-info-section"
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <h1>{product.title}</h1>
            <motion.button whileTap={{ scale: 0.8 }} style={{ color: 'var(--text-muted)' }}><Heart size={28} /></motion.button>
          </div>
          
          <span className="price-tag">₹{product.price.toLocaleString()}</span>

          <div className="meta-stats">
            <div className="stat-item">
              <span className="stat-label">Condition</span>
              <span className="stat-value">{product.condition}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Category</span>
              <span className="stat-value">{product.category}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label"><MapPin size={14} /> Location</span>
              <span className="stat-value">{product.location}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label"><Calendar size={14} /> Posted</span>
              <span className="stat-value">{new Date(product.createdAt).toLocaleDateString()}</span>
            </div>
          </div>

          <div className="description-box">
            <h3>Description</h3>
            <p>{product.description}</p>
          </div>

          <div style={{ padding: '1.5rem', background: '#F0F9FF', borderRadius: '16px', border: '1px solid var(--accent-light)', marginBottom: '3rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <ShieldCheck color="var(--primary)" size={24} />
            <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>This seller is verified within your campus community.</span>
          </div>

          <div className="purchase-actions">
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-premium btn-primary btn-details"
              onClick={() => {
                const isAlreadyInCart = cartItems.find(item => item._id === product._id);
                if (isAlreadyInCart) {
                  alert("item already added to the cart");
                } else {
                  dispatch(addToCart(product));
                }
              }}
              disabled={product.status === 'Sold'}
            >
              <ShoppingCart size={20} /> {product.status === 'Sold' ? 'Sold Out' : 'Add to Cart'}
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-premium btn-secondary btn-details"
              onClick={() => setShowSellerInfo(true)}
            >
              <MessageCircle size={20} /> Chat Seller
            </motion.button>
          </div>

          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: showSellerInfo ? 'auto' : 0, opacity: showSellerInfo ? 1 : 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            style={{ overflow: 'hidden' }}
          >
            <div className="seller-card">
              <div className="seller-avatar">
                {product.sellerId?.name?.[0] || 'U'}
              </div>
              <div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Seller</p>
                <p style={{ fontWeight: 'bold', fontSize: '1.2rem', marginBottom: '4px' }}>{product.sellerId?.name || 'Authorized Seller'}</p>
                {product.sellerId?.contact && (
                  <p style={{ fontSize: '0.9rem', color: 'var(--slate-600)', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                    <Phone size={14} /> {product.sellerId.contact}
                  </p>
                )}
                <p style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: '700' }}>{product.sellerId?.university || 'Campus Community'}</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProductDetails;
