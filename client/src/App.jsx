import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCurrentUser } from './redux/authSlice';
import { motion, AnimatePresence } from 'framer-motion';

// Components
import Navbar from './components/Navbar';
// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import PostItem from './pages/PostItem';
import ProductDetails from './pages/ProductDetails';
import About from './pages/About';
import Contact from './pages/Contact';
import Cart from './pages/Cart';
import MyProducts from './pages/MyProducts';
import AdminDashboard from './pages/AdminDashboard';

import './App.css';

// Page Transition Wrapper
const PageWrapper = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.5, ease: "easeInOut" }}
    className="page-container"
  >
    {children}
  </motion.div>
);

const AnimatedRoutes = () => {
  const location = useLocation();
  const { isAuthenticated } = useSelector(state => state.auth);

  const ProtectedRoute = ({ children }) => {
    const { isAuthenticated, loading } = useSelector(state => state.auth);
    
    if (loading) {
      return (
        <div className="ocean-loader-container">
          <div className="ocean-spinner"></div>
        </div>
      );
    }
    
    return isAuthenticated ? children : <Navigate to="/login" replace />;
  };

  const AdminRoute = ({ children }) => {
    const { user, isAuthenticated, loading } = useSelector(state => state.auth);

    if (loading) {
      return (
        <div className="ocean-loader-container">
          <div className="ocean-spinner"></div>
        </div>
      );
    }

    return isAuthenticated && user?.role === 'admin' ? children : <Navigate to="/" replace />;
  };

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
        <Route path="/login" element={<PageWrapper><Login /></PageWrapper>} />
        <Route path="/register" element={<PageWrapper><Register /></PageWrapper>} />
        <Route path="/post" element={
          <ProtectedRoute>
            <PageWrapper><PostItem /></PageWrapper>
          </ProtectedRoute>
        } />
        <Route path="/product/:id" element={<PageWrapper><ProductDetails /></PageWrapper>} />
        <Route path="/about" element={<PageWrapper><About /></PageWrapper>} />
        <Route path="/contact" element={<PageWrapper><Contact /></PageWrapper>} />
        <Route path="/cart" element={<PageWrapper><Cart /></PageWrapper>} />
        <Route path="/my-products" element={
          <ProtectedRoute>
            <PageWrapper><MyProducts /></PageWrapper>
          </ProtectedRoute>
        } />
        <Route path="/admin" element={
          <AdminRoute>
            <PageWrapper><AdminDashboard /></PageWrapper>
          </AdminRoute>
        } />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    if (localStorage.getItem('token')) {
      dispatch(fetchCurrentUser());
    }
  }, [dispatch]);

  return (
    <Router>
      <div className="app-container">
        {/* Oceanic Background Effects */}
        <div className="ocean-bg">
          <div className="ocean-blob blob-1"></div>
          <div className="ocean-blob blob-2"></div>
        </div>
        
        <Navbar />
        <main>
          <AnimatedRoutes />
        </main>
      </div>
    </Router>
  );
}

export default App;
