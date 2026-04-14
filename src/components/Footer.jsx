import React from 'react';
import { Link } from 'react-router-dom';
import { FaInstagram, FaLinkedin, FaTwitter } from 'react-icons/fa';

const Footer = () => (
  <footer>
    <div className="container">
      <div className="footer-grid">
        <div>
          <h3 className="card-title">MON_SPACE</h3>
          <p style={{ maxWidth: '300px', opacity: 0.8 }}>Redefining the architectural landscape through curated brutalism and tonal precision.</p>
        </div>
        <div>
          <h4 style={{ marginBottom: '1rem' }}>Navigation</h4>
          <ul style={{ listStyle: 'none' }}>
            <li><Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>Home</Link></li>
            <li><Link to="/about" style={{ color: 'inherit', textDecoration: 'none' }}>About</Link></li>
            <li><Link to="/services" style={{ color: 'inherit', textDecoration: 'none' }}>Services</Link></li>
            <li><Link to="/gallery" style={{ color: 'inherit', textDecoration: 'none' }}>Gallery</Link></li>
          </ul>
        </div>
        <div>
          <h4 style={{ marginBottom: '1rem' }}>Contact</h4>
          <ul style={{ listStyle: 'none' }}>
            <li>hello@monspace.com</li>
            <li>+1 (555) 000-0000</li>
            <li>Indore, Tech Valley</li>
          </ul>
        </div>
        <div>
          <h4 style={{ marginBottom: '1rem' }}>Social</h4>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <FaInstagram size={20} style={{ opacity: 0.6 }} />
            <FaTwitter size={20} style={{ opacity: 0.6 }} />
            <FaLinkedin size={20} style={{ opacity: 0.6 }} />
          </div>
        </div>
      </div>
      <div style={{ marginTop: '3rem', opacity: 0.5, fontSize: '0.8rem' }}>
        © 2026 MON_SPACE. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
