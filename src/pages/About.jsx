import React from 'react';

const About = () => (
  <main className="container section">
    <h1 className="page-title">CRAFTING <br /> THE VOID</h1>
    <div className="grid">
      <div>
        <h2 style={{ fontSize: '1.25rem', marginBottom: '2rem', fontWeight: 500, textTransform: 'none' }}>
          Founded in the heart of Indore Tech Valley, Mon_space was born from a desire to merge the raw honesty of Brutalism with the sophistication of modern editorial design.
        </h2>
        <p style={{ marginBottom: '1.5rem', opacity: 0.8 }}>
          Our team of architects and designers work at the intersection of structure and soul, ensuring every line drawn serves both a functional and aesthetic purpose.
        </p>
        <div className="quote-box">
          <p className="quote-text">"We don't design rooms; we design the atmosphere between the walls."</p>
        </div>
      </div>
      <div>
        <img 
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab" 
          alt="Architect at work" 
          className="detail-image"
          style={{ height: 'auto', maxHeight: '600px', width: '100%' }}
        />
      </div>
    </div>
  </main>
);

export default About;
