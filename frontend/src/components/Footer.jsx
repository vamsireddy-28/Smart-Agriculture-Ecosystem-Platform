import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{
      backgroundColor: 'var(--text-primary)',
      color: '#ffffff',
      padding: '4rem 2rem 2rem',
      marginTop: 'auto'
    }}>
      <div className="container" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '3rem',
        marginBottom: '3rem'
      }}>
        {/* Brand Section */}
        <div>
          <Link to="/" style={{ 
            fontSize: '1.5rem', 
            fontWeight: 'bold', 
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            marginBottom: '1rem'
          }}>
            <Leaf size={28} color="var(--accent-color)" />
            Smart<span style={{ color: 'var(--accent-color)' }}>Farmer</span>
          </Link>
          <p style={{ color: '#9ca3af', lineHeight: '1.6' }}>
            Empowering the agricultural community with AI-driven insights, sustainable practices, and seamless market connectivity.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 style={{ color: '#ffffff', marginBottom: '1.5rem', fontSize: '1.2rem' }}>Quick Links</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <li><Link to="/" style={{ color: '#9ca3af', transition: 'color 0.2s' }}>Home</Link></li>
            <li><Link to="/dashboard" style={{ color: '#9ca3af', transition: 'color 0.2s' }}>Dashboard</Link></li>
            <li><Link to="/ai" style={{ color: '#9ca3af', transition: 'color 0.2s' }}>AI Center</Link></li>
            <li><Link to="/register" style={{ color: '#9ca3af', transition: 'color 0.2s' }}>Join Network</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 style={{ color: '#ffffff', marginBottom: '1.5rem', fontSize: '1.2rem' }}>Contact Us</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#9ca3af' }}>
              <MapPin size={20} color="var(--accent-color)" />
              123 Agri-Tech Park, Pune, MH
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#9ca3af' }}>
              <Phone size={20} color="var(--accent-color)" />
              +91 98765 43210
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#9ca3af' }}>
              <Mail size={20} color="var(--accent-color)" />
              support@smartfarmer.com
            </li>
          </ul>
        </div>
      </div>

      <div style={{
        borderTop: '1px solid #374151',
        paddingTop: '2rem',
        textAlign: 'center',
        color: '#9ca3af',
        fontSize: '0.9rem'
      }}>
        <p>&copy; {new Date().getFullYear()} Smart Farmer Ecosystem. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
