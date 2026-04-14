import React from 'react';
import { HiMail, HiPhone, HiMap } from 'react-icons/hi';

const Contact = () => (
  <main className="container section">
    <div className="grid-2">
      <div>
        <h1 className="page-title">LET'S <br /> ALIGN</h1>
        <div style={{ marginTop: '2rem' }}>
          <div className="contact-info-item">
            <p style={{ display: 'flex', alignItems: 'center', gap: '12px', fontWeight: 600 }}>
              <HiMail size={20} /> hello@monspace.com
            </p>
          </div>
          <div className="contact-info-item">
            <p style={{ display: 'flex', alignItems: 'center', gap: '12px', fontWeight: 600 }}>
              <HiPhone size={20} /> +1 (555) 000-0123
            </p>
          </div>
          <div className="contact-info-item">
            <p style={{ display: 'flex', alignItems: 'center', gap: '12px', fontWeight: 600 }}>
              <HiMap size={20} /> 404 Architect St, Indore Tech Valley
            </p>
          </div>
        </div>
      </div>
      
      <div className="layer-low" style={{ padding: 'clamp(1.5rem, 5vw, 3rem)' }}>
        <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <input type="text" placeholder="NAME" className="input-field" />
          <input type="email" placeholder="EMAIL" className="input-field" />
          <textarea placeholder="MESSAGE" rows="5" className="input-field"></textarea>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>SEND ENQUIRY</button>
        </form>
      </div>
    </div>
  </main>
);

export default Contact;
