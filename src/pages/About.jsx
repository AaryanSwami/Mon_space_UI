import React from 'react';

const About = () => (
  <main className="container section">
    <h1 className="hero-title" style={{ fontSize: '4rem', marginBottom: '2rem' }}>CRAFTING <br /> THE VOID</h1>
    <div className="grid">
      <div>
        <p style={{ fontSize: '1.25rem', marginBottom: '2rem', fontWeight: 500 }}>Founded in the heart of Indore Tech Valley, Mon_space was born from a desire to merge the raw honesty of Brutalism with the sophistication of modern editorial design.</p>
        <p style={{ marginBottom: '1.5rem', opacity: 0.8 }}>Our team of architects and designers work at the intersection of structure and soul, ensuring every line drawn serves both a functional and aesthetic purpose.</p>
        <div style={{ marginTop: '3rem', padding: '2rem', borderLeft: '4px solid var(--secondary)', background: 'var(--surface-low)' }}>
          <p style={{ fontStyle: 'italic', fontSize: '1.1rem' }}>"We don't design rooms; we design the atmosphere between the walls."</p>
        </div>
      </div>
      <div style={{ position: 'relative' }}>
        <img 
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab" 
          alt="Architect at work" 
          style={{ width: '100%', height: '600px', objectFit: 'cover' }}
        />
      </div>
    </div>
  </main>
);

export default About;
