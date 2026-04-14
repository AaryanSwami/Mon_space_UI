import React from 'react';
import { HiMail, HiPhone, HiMap } from 'react-icons/hi';

const Contact = () => (
  <main className="container section">
    <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '5rem' }}>
      <div>
        <h1 className="hero-title" style={{ fontSize: '4rem', lineHeight: '0.9' }}>LET'S <br /> ALIGN</h1>
        <div style={{ marginTop: '3rem' }}>
          <div style={{ padding: '2rem 0', borderBottom: '1px solid var(--outline-variant)' }}>
            <p style={{ display: 'flex', alignItems: 'center', gap: '12px', fontWeight: 600 }}>
              <HiMail size={20} /> hello@monspace.com
            </p>
          </div>
          <div style={{ padding: '2rem 0', borderBottom: '1px solid var(--outline-variant)' }}>
            <p style={{ display: 'flex', alignItems: 'center', gap: '12px', fontWeight: 600 }}>
              <HiPhone size={20} /> +1 (555) 000-0123
            </p>
          </div>
          <div style={{ padding: '2rem 0' }}>
            <p style={{ display: 'flex', alignItems: 'center', gap: '12px', fontWeight: 600 }}>
              <HiMap size={20} /> 404 Architect St, Indore Tech Valley
            </p>
          </div>
        </div>
      </div>
      <div className="layer-low" style={{ padding: '3rem' }}>
        <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <input type="text" placeholder="NAME" style={{ padding: '1rem', background: 'var(--surface-lowest)', border: 'none', fontFamily: 'inherit' }} />
          <input type="email" placeholder="EMAIL" style={{ padding: '1rem', background: 'var(--surface-lowest)', border: 'none', fontFamily: 'inherit' }} />
          <textarea placeholder="MESSAGE" rows="5" style={{ padding: '1rem', background: 'var(--surface-lowest)', border: 'none', fontFamily: 'inherit' }}></textarea>
          <button type="submit" className="btn btn-primary">SEND ENQUIRY</button>
        </form>
      </div>
    </div>
  </main>
);

export default Contact;
