import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { register, clearError } from '../redux/authSlice';
import { useNavigate, Link } from 'react-router-dom';
import { UserPlus, Mail, Lock, User, Phone, University } from 'lucide-react';
import { motion } from 'framer-motion';
import './Auth.css';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    university: ''
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(register(formData));
  };

  return (
    <div className="auth-container">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="auth-card"
      >
        <div className="auth-icon-wrapper">
          <UserPlus size={48} />
        </div>
        <h2>Join Ami Store</h2>
        <p>Start buying and selling with your campus peers today.</p>

        {error && <div className="auth-error">{error}</div>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-grid-2">
            <div className="form-group">
              <label><User size={14} style={{ marginRight: 6 }} /> Full Name</label>
              <input
                type="text"
                placeholder="John Doe"
                className="auth-input"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label><University size={14} style={{ marginRight: 6 }} /> University</label>
              <input
                type="text"
                placeholder="Campus Name"
                className="auth-input"
                value={formData.university}
                onChange={(e) => setFormData({ ...formData, university: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label><Mail size={14} style={{ marginRight: 6 }} /> Email Address</label>
            <input
              type="email"
              placeholder="name@university.edu"
              className="auth-input"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label><Phone size={14} style={{ marginRight: 6 }} /> Phone Number</label>
            <input
              type="text"
              placeholder="+1 (555) 000-0000"
              className="auth-input"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label><Lock size={14} style={{ marginRight: 6 }} /> Create Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="auth-input"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
            />
          </div>

          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit" 
            className="btn-premium btn-primary btn-auth" 
            disabled={loading}
          >
            {loading ? 'Creating Account...' : 'Get Started'}
          </motion.button>
        </form>

        <div className="auth-footer">
          Already a member? 
          <Link to="/login" className="auth-link">Sign In</Link>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;
