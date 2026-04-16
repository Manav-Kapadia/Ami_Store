import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, clearCart } from '../redux/cartSlice';
import { Trash2, ShoppingBag, ArrowRight, CreditCard, ChevronLeft, Phone, User, MapPin } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import './Cart.css';

const Cart = () => {
  const { items, total } = useSelector(state => state.cart);
  const [showCheckoutSummary, setShowCheckoutSummary] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleCheckout = () => {
    setShowCheckoutSummary(true);
  };

  if (items.length === 0) {
    return (
      <div className="cart-container">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="empty-cart"
        >
          <ShoppingBag size={80} color="var(--ocean-mid)" style={{ marginBottom: '2rem' }} />
          <h3>Your ocean is empty</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem' }}>Looks like you haven't added any premium treasures yet.</p>
          <Link to="/" className="btn-premium btn-primary">
            Explore Marketplace <ArrowRight size={18} style={{ marginLeft: 8 }} />
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="cart-header"
      >
        <Link to="/" className="nav-link" style={{ display: 'inline-flex', alignItems: 'center', marginBottom: '1rem' }}>
          <ChevronLeft size={16} /> Continue Shopping
        </Link>
        <h1>Shopping Bag</h1>
        <p style={{ color: 'var(--text-muted)' }}>You have {items.length} premium items in your selection.</p>
      </motion.div>

      <div className="cart-grid">
        <div className="cart-items-section">
          <AnimatePresence>
            {items.map((item) => (
              <motion.div 
                key={item._id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50, scale: 0.9 }}
                className="cart-item-card"
              >
                <div className="cart-item-img">
                  <img src={item.images?.[0] ? `http://localhost:5000${item.images[0]}` : 'https://via.placeholder.com/150'} alt={item.title} />
                </div>
                <div className="cart-item-info">
                  <div>
                    <h3>{item.title}</h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{item.category} • {item.condition}</p>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="cart-item-price">₹{item.price.toLocaleString()}</span>
                    <button 
                      onClick={() => dispatch(removeFromCart(item._id))}
                      className="remove-item-btn"
                    >
                      <Trash2 size={16} /> Remove
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="cart-summary"
        >
          <h2>Summary</h2>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>₹{total.toLocaleString()}</span>
          </div>
          <div className="summary-row">
            <span>Marketplace Fee</span>
            <span>₹0.00</span>
          </div>
          <div className="summary-row">
            <span>Community Discount</span>
            <span style={{ color: 'var(--accent-emerald)' }}>-₹0.00</span>
          </div>
          <div className="summary-total">
            <span>Total</span>
            <span style={{ color: 'var(--accent-aqua)' }}>₹{total.toLocaleString()}</span>
          </div>

          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleCheckout} 
            className="btn-premium btn-primary checkout-btn"
          >
            <CreditCard size={20} style={{ marginRight: 10 }} /> Proceed to Checkout
          </motion.button>
          
          <div style={{ marginTop: '2rem', textAlign: 'center' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Secure checkout powered by **Razorpay**
            </span>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {showCheckoutSummary && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="checkout-summary-container"
          >
            <div className="checkout-summary-header">
              <h2><CreditCard size={24} /> Seller Contact Details</h2>
              <p>Please contact the following sellers to arrange for campus handover.</p>
            </div>

            <div className="seller-summary-grid">
              {/* Group items by sellerId */}
              {Object.values(items.reduce((acc, item) => {
                const sellerId = item.sellerId?._id || 'unknown';
                if (!acc[sellerId]) {
                  acc[sellerId] = {
                    seller: item.sellerId,
                    items: []
                  };
                }
                acc[sellerId].items.push(item);
                return acc;
              }, {})).map((group, index) => (
                <motion.div 
                  key={index} 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="seller-info-card-premium"
                >
                  <div className="seller-header">
                    <div className="seller-icon-box">
                      <User size={24} />
                    </div>
                    <div className="seller-name-box">
                      <h3>{group.seller?.name || 'Authorized Seller'}</h3>
                      <p>{group.seller?.university || 'Campus Community'}</p>
                    </div>
                  </div>

                  <div className="seller-contact-methods">
                    <div className="contact-method">
                      <Phone size={18} color="var(--primary)" />
                      <span>{group.seller?.contact || 'Not Provided'}</span>
                    </div>
                  </div>

                  <div className="seller-items-list">
                    <h4>Listing Locations</h4>
                    {group.items.map((item, i) => (
                      <div key={i} className="item-location-row">
                        <MapPin size={14} color="var(--secondary)" />
                        <span>{item.title}: <strong>{item.location}</strong></span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Cart;
