import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { login, clearError } from '../redux/authSlice';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, LogIn, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import './Auth.css';

const Login = () => {
  const [loginMode, setLoginMode] = useState('student'); // 'student' or 'admin'
  const [formData, setFormData] = useState({ email: '', password: '' });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, isAuthenticated, user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  useEffect(() => {
    if (isAuthenticated && user) {
      if (user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/');
      }
    }
  }, [isAuthenticated, user, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(login(formData));
  };

  return (
    <div className={`auth-container ${loginMode === 'admin' ? 'admin-theme-bg' : ''}`}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className={`auth-card ${loginMode === 'admin' ? 'admin-active' : ''}`}
      >
        <div className="auth-tabs">
          <button 
            type="button"
            className={loginMode === 'student' ? 'active' : ''} 
            onClick={() => setLoginMode('student')}
          >
            Student Login
          </button>
          <button 
            type="button"
            className={loginMode === 'admin' ? 'active' : ''} 
            onClick={() => setLoginMode('admin')}
          >
            Admin Access
          </button>
        </div>

        <div className="auth-icon-wrapper">
          {loginMode === 'student' ? <LogIn size={40} /> : <Lock size={40} />}
        </div>
        
        <h2>{loginMode === 'student' ? 'Welcome Back' : 'Admin Portal'}</h2>
        <p>{loginMode === 'student' ? 'Log in to access the Ami Store marketplace.' : 'Administrative secure access only.'}</p>

        {error && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="auth-error">{error}</motion.div>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label><Mail size={14} style={{ marginRight: 6 }} /> Email Address</label>
            <input
              type="email"
              placeholder={loginMode === 'student' ? "name@university.edu" : "admin@amistore.com"}
              className="auth-input"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label><Lock size={14} style={{ marginRight: 6 }} /> Password</label>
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
            className={`btn-premium btn-primary btn-auth ${loginMode === 'admin' ? 'btn-admin' : ''}`} 
            disabled={loading}
          >
            {loading ? 'Authenticating...' : (loginMode === 'student' ? 'Sign In' : 'Enter Panel')} <ArrowRight size={18} style={{ marginLeft: 8 }} />
          </motion.button>
        </form>

        <div className="auth-footer">
          {loginMode === 'student' ? (
            <>
              Don't have an account? 
              <Link to="/register" className="auth-link" style={{ marginLeft: '8px' }}>Create Account</Link>
            </>
          ) : (
            <span className="secure-badge">Secure Administrative Layer</span>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
