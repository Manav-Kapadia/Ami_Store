import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Users, Globe, Award } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <div className="about-container container" style={{ padding: '6rem 2rem' }}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="about-header"
        style={{ textAlign: 'center', marginBottom: '6rem' }}
      >
        <span className="gradient-text" style={{ fontWeight: 800, textTransform: 'uppercase', letterSpacing: '2px' }}>Our Mission</span>
        <h1 style={{ fontSize: '4rem', fontFamily: 'Outfit', fontWeight: 800, marginTop: '1rem' }}>Elevating Campus Trade</h1>
        <p style={{ maxWidth: '800px', margin: '2rem auto', color: 'var(--text-muted)', fontSize: '1.2rem', lineHeight: '1.8' }}>
          Ami Store is more than just a marketplace. It's a premium ecosystem built to facilitate secure, high-quality, and sustainable trade within your campus community.
        </p>
      </motion.div>

      <div className="features-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2.5rem' }}>
        {[
          { icon: <Shield size={32} />, title: 'Campus Secure', desc: 'Every user is a verified member of your university community.' },
          { icon: <Users size={32} />, title: 'Peer-to-Peer', desc: 'No middleman. Real people, real items, real conversations.' },
          { icon: <Globe size={32} />, title: 'Zero Waste', desc: 'Promoting sustainability by giving items a second premium life.' },
          { icon: <Award size={32} />, title: 'Premium UX', desc: 'An Apple-level feel designed for the modern student explorer.' }
        ].map((item, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
            className="glass-panel"
            style={{ padding: '3rem', textAlign: 'center' }}
          >
            <div style={{ color: 'var(--accent-aqua)', marginBottom: '1.5rem', display: 'inline-block' }}>{item.icon}</div>
            <h3 style={{ fontFamily: 'Outfit', fontSize: '1.5rem', marginBottom: '1rem' }}>{item.title}</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default About;
