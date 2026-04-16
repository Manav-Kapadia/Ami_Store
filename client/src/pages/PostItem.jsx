import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createProduct } from '../redux/productSlice';
import { useNavigate } from 'react-router-dom';
import { Upload, Plus, Tag, Info, IndianRupee, MapPin, Package, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import './PostItem.css';

const PostItem = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Electronics',
    price: '',
    condition: 'Used',
    location: ''
  });
  const [images, setImages] = useState([]);
  const [previews, setPreviews] = useState([]);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading } = useSelector((state) => state.products);

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setImages(files);
    
    // Create previews
    const filePreviews = files.map(file => URL.createObjectURL(file));
    setPreviews(filePreviews);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.keys(formData).forEach(key => data.append(key, formData[key]));
    images.forEach(image => data.append('images', image));

    dispatch(createProduct(data)).then((res) => {
      if (!res.error) {
        navigate('/my-products');
      }
    });
  };

  return (
    <div className="post-item-container">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="post-header"
      >
        <h1>Sell Treasure</h1>
        <p>Give your premium items a second life within our community.</p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="post-card"
      >
        <form onSubmit={handleSubmit}>
          <div className="post-form-grid">
            <div className="field-group full-width">
              <label><Tag size={18} /> Product Title</label>
              <input 
                type="text" 
                placeholder="Ex: MacBook Pro M2, Sony WH-1000XM5..."
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                required
              />
            </div>

            <div className="field-group full-width">
              <label><Info size={18} /> Description</label>
              <textarea 
                rows="4" 
                placeholder="Include details about use, age, and any accessories included..."
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                required
              />
            </div>

            <div className="field-group">
              <label><Package size={18} /> Category</label>
              <select 
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
              >
                <option value="Electronics">Electronics</option>
                <option value="Books">Books</option>
                <option value="Sports">Sports</option>
                <option value="Furniture">Furniture</option>
                <option value="Others">Others</option>
              </select>
            </div>

            <div className="field-group">
              <label><Check size={18} /> Condition</label>
              <select 
                value={formData.condition}
                onChange={(e) => setFormData({...formData, condition: e.target.value})}
              >
                <option value="New">New</option>
                <option value="Like New">Like New</option>
                <option value="Used">Used</option>
              </select>
            </div>

            <div className="field-group">
              <label><IndianRupee size={18} /> Listing Price (₹)</label>
              <input 
                type="number" 
                placeholder="0.00"
                value={formData.price}
                onChange={(e) => setFormData({...formData, price: e.target.value})}
                required
              />
            </div>

            <div className="field-group">
              <label><MapPin size={18} /> Location</label>
              <input 
                type="text" 
                placeholder="Hostel, Block, or Landmark"
                value={formData.location}
                onChange={(e) => setFormData({...formData, location: e.target.value})}
                required
              />
            </div>

            <div className="field-group full-width">
              <label style={{ marginBottom: '0.25rem' }}>Product Media</label>
              <label className="image-upload-area">
                <input type="file" multiple onChange={handleImageChange} hidden />
                <Upload size={40} color="var(--primary)" style={{ marginBottom: '1rem' }} />
                <p style={{ fontWeight: 600, color: 'var(--text-main)' }}>Click to upload images</p>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>JPG, PNG, WEBP (Max 5 images)</p>
              </label>
              
              {previews.length > 0 && (
                <div className="preview-grid">
                  {previews.map((src, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="preview-item"
                    >
                      <img src={src} alt="preview" />
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit" 
            className="btn-premium btn-primary btn-post"
            disabled={loading}
          >
            {loading ? 'Submitting to Marketplace...' : 'Publish Listing'}
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
};

export default PostItem;
