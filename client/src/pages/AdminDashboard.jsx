import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Package, Trash2, AlertCircle, CheckCircle, X } from 'lucide-react';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('users');
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);
  // Custom confirm modal state
  const [confirmModal, setConfirmModal] = useState({ open: false, message: '', onConfirm: null });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [usersRes, productsRes] = await Promise.all([
        api.get('/admin/users'),
        api.get('/admin/products')
      ]);
      setUsers(usersRes.data);
      setProducts(productsRes.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch admin data. Please ensure you are logged in as admin.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Show custom confirm dialog
  const showConfirm = (message, onConfirm) => {
    setConfirmModal({ open: true, message, onConfirm });
  };

  const closeConfirm = () => {
    setConfirmModal({ open: false, message: '', onConfirm: null });
  };

  const handleDeleteUser = (userId) => {
    showConfirm('Are you sure you want to delete this user? All their products will also be removed.', async () => {
      closeConfirm();
      try {
        await api.delete(`/admin/users/${userId}`);
        setMessage('User deleted successfully');
        setUsers(prev => prev.filter(u => u._id !== userId));
        setProducts(prev => prev.filter(p => p.sellerId?._id !== userId));
        setTimeout(() => setMessage(null), 3000);
      } catch (err) {
        console.error('Delete user error:', err);
        setError(`Failed to delete user: ${err.response?.data?.message || err.message}`);
        setTimeout(() => setError(null), 5000);
      }
    });
  };

  const handleDeleteProduct = (productId) => {
    showConfirm('Are you sure you want to delete this product?', async () => {
      closeConfirm();
      try {
        await api.delete(`/admin/products/${productId}`);
        setMessage('Product deleted successfully');
        setProducts(prev => prev.filter(p => p._id !== productId));
        setTimeout(() => setMessage(null), 3000);
      } catch (err) {
        console.error('Delete product error:', err);
        setError(`Failed to delete product: ${err.response?.data?.message || err.message}`);
        setTimeout(() => setError(null), 5000);
      }
    });
  };

  if (loading) return <div className="admin-loading">Loading Dashboard...</div>;

  return (
    <div className="admin-dashboard">
      {/* Custom Confirm Modal */}
      <AnimatePresence>
        {confirmModal.open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="admin-modal-overlay"
            onClick={closeConfirm}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="admin-modal"
              onClick={e => e.stopPropagation()}
            >
              <button className="admin-modal-close" onClick={closeConfirm}><X size={18} /></button>
              <div className="admin-modal-icon"><Trash2 size={32} color="#ef4444" /></div>
              <h3 className="admin-modal-title">Confirm Deletion</h3>
              <p className="admin-modal-text">{confirmModal.message}</p>
              <div className="admin-modal-actions">
                <button className="admin-modal-cancel" onClick={closeConfirm}>Cancel</button>
                <button className="admin-modal-confirm" onClick={confirmModal.onConfirm}>
                  Yes, Delete
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <header className="admin-header">
        <h1>Admin Control Panel</h1>
        <p>Manage users and listings across Ami Store</p>
      </header>

      {error && <div className="admin-alert error"><AlertCircle size={20} /> {error}</div>}
      {message && <div className="admin-alert success"><CheckCircle size={20} /> {message}</div>}

      <div className="admin-stats">
        <div className="stat-card">
          <Users size={32} />
          <div className="stat-info">
            <h3>Total Users</h3>
            <p>{users.length}</p>
          </div>
        </div>
        <div className="stat-card">
          <Package size={32} />
          <div className="stat-info">
            <h3>Total Items</h3>
            <p>{products.length}</p>
          </div>
        </div>
      </div>

      <nav className="admin-tabs">
        <button
          className={activeTab === 'users' ? 'active' : ''}
          onClick={() => setActiveTab('users')}
        >
          Users Management
        </button>
        <button
          className={activeTab === 'products' ? 'active' : ''}
          onClick={() => setActiveTab('products')}
        >
          Product Listings
        </button>
      </nav>

      <div className="admin-content">
        {activeTab === 'users' ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="admin-table-container"
          >
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>University</th>
                  <th>Contact</th>
                  <th>Items</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map(user => (
                  <tr key={user._id}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.university}</td>
                    <td>{user.contact || 'N/A'}</td>
                    <td>{products.filter(p => p.sellerId?._id === user._id).length}</td>
                    <td>
                      <button
                        type="button"
                        className="btn-delete"
                        onClick={() => handleDeleteUser(user._id)}
                        disabled={user.email === 'admin@amistore.com'}
                      >
                        <Trash2 size={16} /> Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="admin-table-container"
          >
            <table>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Seller</th>
                  <th>Price</th>
                  <th>Category</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map(product => (
                  <tr key={product._id}>
                    <td>
                      <div className="product-cell">
                        {product.images?.[0] && <img src={`http://localhost:5000${product.images[0]}`} alt="" />}
                        <span>{product.title}</span>
                      </div>
                    </td>
                    <td>{product.sellerId?.name || 'Unknown'}</td>
                    <td>₹{product.price}</td>
                    <td>{product.category}</td>
                    <td>
                      <button
                        type="button"
                        className="btn-delete"
                        onClick={() => handleDeleteProduct(product._id)}
                      >
                        <Trash2 size={16} /> Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
