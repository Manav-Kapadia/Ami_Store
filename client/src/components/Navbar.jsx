import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/authSlice';
import { setSearchTerm } from '../redux/productSlice';
import { ShoppingBag, Search, PlusCircle, LogOut, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';
import './Navbar.css';

const Navbar = () => {
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const { items } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const query = e.target.search.value;
    dispatch(setSearchTerm(query));
    navigate('/');
  };

  return (
    <header className="navbar-header">
      <div className="container navbar-container">
        <motion.div 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Link to="/" className="navbar-brand">
            <div className="logo-container">
              <ShoppingBag className="logo-icon" size={28} />
            </div>
            <span className="brand-text">Ami Store</span>
          </Link>
        </motion.div>
        
        <form className="navbar-search" onSubmit={handleSearch}>
          <input type="text" name="search" placeholder="Search premium items..." />
          <button type="submit" className="search-btn"><Search size={20} /></button>
        </form>

        <nav className="navbar-links">
          <NavLink to="/about" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>About</NavLink>
          <NavLink to="/contact" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>Contact</NavLink>
          {isAuthenticated && (
            <NavLink to="/my-products" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>Inventory</NavLink>
          )}
          {user?.role === 'admin' && (
            <NavLink to="/admin" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>Admin</NavLink>
          )}
          
          <Link to="/cart" className="nav-link cart-link">
            <ShoppingCart size={24} />
            {items.length > 0 && (
              <motion.span 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="cart-badge"
              >
                {items.length}
              </motion.span>
            )}
          </Link>

          {isAuthenticated ? (
            <>
              <motion.div whileHover={{ y: -2 }}>
                <Link to="/post" className="btn-premium btn-primary nav-post-btn">
                  <PlusCircle size={18} /> Sell
                </Link>
              </motion.div>
              <div className="user-profile">
                <span className="user-name">{user?.name}</span>
                <button onClick={handleLogout} className="logout-btn" title="Logout">
                  <LogOut size={20} />
                </button>
              </div>
            </>
          ) : (
            <div className="auth-btns">
              <Link to="/login" className="nav-link" style={{ marginRight: '1.5rem' }}>Login</Link>
              <Link to="/register" className="btn-premium btn-primary">Register</Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
