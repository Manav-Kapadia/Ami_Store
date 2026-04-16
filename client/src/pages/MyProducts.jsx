import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMyProducts, deleteProduct } from '../redux/productSlice';
import { Trash2, Edit, PlusCircle, Package } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import './MyProducts.css';

const MyProducts = () => {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.products);
  const [confirmId, setConfirmId] = React.useState(null);

  useEffect(() => {
    dispatch(fetchMyProducts());
  }, [dispatch]);

  const handleDelete = (id) => {
    dispatch(deleteProduct(id));
    setConfirmId(null);
  };

  return (
    <div className="inventory-page-container">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="inventory-header-refined"
      >
        <div className="badge-inventory">Private Collection</div>
        <h1>My Inventory</h1>
        <p>A curated overview of your treasures listed in the marketplace.</p>
        
        <div className="inventory-stats">
          <div className="stat-item">
            <span className="stat-value">{items.length}</span>
            <span className="stat-label">Active Listings</span>
          </div>
          <div className="stat-divider"></div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link to="/post" className="btn-premium btn-primary">
              <PlusCircle size={20} /> List New Item
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {loading ? (
         <div className="inventory-loader">
            <motion.div 
              animate={{ rotate: 360 }} 
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }} 
              className="glacier-spinner"
            />
         </div>
      ) : (
        <div className="inventory-content-wrapper">
          {error && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="inventory-error-message">{error}</motion.div>}
          {items.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="empty-inventory-glass"
            >
              <div className="empty-icon-wrapper">
                <Package size={80} className="empty-icon-main" />
                <div className="empty-icon-ripple"></div>
              </div>
              <h2>Your vault is empty</h2>
              <p>Ready to give your premium items a second life? Start by listing your first treasure.</p>
              <Link to="/post" className="btn-premium btn-primary btn-large">
                <PlusCircle size={22} /> Create First Listing
              </Link>
            </motion.div>
          ) : (
            <motion.div 
              layout
              className="inventory-grid-refined"
            >
              <AnimatePresence>
                {items.map((product) => (
                  <motion.div 
                    key={product._id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="inventory-card-premium"
                  >
                    <div className="inventory-card-image">
                      <img src={`http://localhost:5000${product.images[0]}`} alt={product.title} />
                      <div className="status-overlay">
                        <span className={`status-pill ${product.status?.toLowerCase()}`}>
                          {product.status || 'Active'}
                        </span>
                      </div>
                    </div>
                    
                    <div className="inventory-card-details">
                      <div className="category-tag">{product.category}</div>
                      <h3>{product.title}</h3>
                      <div className="price-tag">₹{product.price.toLocaleString()}</div>
                      
                      <div className="item-meta-info">
                        <div className="meta-row">
                          <span className="meta-label">Location</span>
                          <span className="meta-value">{product.location}</span>
                        </div>
                        <div className="meta-row">
                          <span className="meta-label">Listed on</span>
                          <span className="meta-value">{new Date(product.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                        </div>
                      </div>
                    </div>

                    <div className="inventory-card-footer">
                      <button className="btn-inventory-action edit">
                        <Edit size={18} /> <span>Edit</span>
                      </button>
                      {confirmId === product._id ? (
                        <>
                          <button
                            type="button"
                            onClick={() => setConfirmId(null)}
                            className="btn-inventory-action edit"
                            style={{ flex: 'none', padding: '0.75rem 0.5rem' }}
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(product._id)}
                            className="btn-inventory-action remove"
                          >
                            <Trash2 size={18} /> <span>Confirm</span>
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmId(product._id)}
                          className="btn-inventory-action remove"
                        >
                          <Trash2 size={18} /> <span>Remove</span>
                        </button>
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
};

export default MyProducts;
