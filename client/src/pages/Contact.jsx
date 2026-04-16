import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, User, CheckCircle2, AlertCircle } from 'lucide-react';
import axios from 'axios';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });

  const [status, setStatus] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', text: '' });

    try {
      const response = await axios.post('http://localhost:5000/api/contact', {
        name: `${formData.firstName} ${formData.lastName}`.trim(),
        email: formData.email,
        subject: formData.subject,
        message: formData.message
      });

      setStatus({ type: 'success', text: response.data.message });
      setFormData({ firstName: '', lastName: '', email: '', subject: 'General Inquiry', message: '' });
    } catch (error) {
      setStatus({ 
        type: 'error', 
        text: error.response?.data?.message || 'Failed to send query. Please try again later.' 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-container container" style={{ padding: '6rem 2rem' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '5rem', alignItems: 'center' }}>
        
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="gradient-text" style={{ fontWeight: 800, textTransform: 'uppercase', letterSpacing: '2px' }}>Get In Touch</span>
          <h1 style={{ fontSize: '4rem', fontFamily: 'Outfit', fontWeight: 800, marginTop: '1rem', lineHeight: '1.1' }}>We're here for the ocean.</h1>
          <p style={{ margin: '2rem 0', color: 'var(--text-muted)', fontSize: '1.2rem' }}>
            Have questions about a listing or technical issues? Our campus support crew is available 24/7.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginTop: '4rem' }}>
            {[
              { icon: <User />, label: 'Lead Developer', val: 'Manav Kapadia' },
              { icon: <Mail />, label: 'Email Support', val: 'manavkapadia001@gmail.com' },
              { icon: <Phone />, label: 'Phone Line', val: '+91 8000461846' }
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                <div style={{ width: 50, height: 50, borderRadius: '12px', background: 'var(--glass-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-aqua)' }}>
                  {item.icon}
                </div>
                <div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>{item.label}</p>
                  <p style={{ fontSize: '1.1rem', fontWeight: 600 }}>{item.val}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass-panel"
          style={{ padding: '4rem' }}
        >
          <AnimatePresence>
            {status.text && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                style={{ 
                  padding: '1rem', 
                  borderRadius: '12px', 
                  marginBottom: '2rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  background: status.type === 'success' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                  border: `1px solid ${status.type === 'success' ? '#10b981' : '#ef4444'}`,
                  color: status.type === 'success' ? '#10b981' : '#ef4444'
                }}
              >
                {status.type === 'success' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
                {status.text}
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
              <div className="field-group">
                <label style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '8px', display: 'block' }}>First Name</label>
                <input 
                  type="text" 
                  placeholder="John" 
                  value={formData.firstName}
                  onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                  required
                  style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', color: 'white', borderRadius: '12px' }} 
                />
              </div>
              <div className="field-group">
                <label style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '8px', display: 'block' }}>Last Name</label>
                <input 
                  type="text" 
                  placeholder="Doe" 
                  value={formData.lastName}
                  onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                  required
                  style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', color: 'white', borderRadius: '12px' }} 
                />
              </div>
            </div>
            
            <div className="field-group">
              <label style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '8px', display: 'block' }}>Email</label>
              <input 
                type="email" 
                placeholder="john@university.edu" 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
                style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', color: 'white', borderRadius: '12px' }} 
              />
            </div>

            <div className="field-group">
              <label style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '8px', display: 'block' }}>Subject</label>
              <select 
                value={formData.subject}
                onChange={(e) => setFormData({...formData, subject: e.target.value})}
                style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', color: 'white', borderRadius: '12px', appearance: 'none' }}
              >
                <option value="General Inquiry">General Inquiry</option>
                <option value="Technical Support">Technical Support</option>
                <option value="Billing/Refunds">Billing/Refunds</option>
                <option value="Bug Report">Bug Report</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="field-group">
              <label style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '8px', display: 'block' }}>Message</label>
              <textarea 
                rows="4" 
                placeholder="How can we help you?" 
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                required
                style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', color: 'white', borderRadius: '12px' }}
              ></textarea>
            </div>

            <motion.button 
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-premium btn-primary"
              disabled={loading}
              style={{ width: '100%', padding: '1.2rem', justifyContent: 'center' }}
            >
              {loading ? (
                <div className="spinner-small" style={{ width: 20, height: 20, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
              ) : (
                <>
                  <Send size={18} style={{ marginRight: 10 }} /> Send Message
                </>
              )}
            </motion.button>
          </form>
        </motion.div>

      </div>
    </div>
  );
};

export default Contact;
