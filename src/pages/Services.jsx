import React from 'react';
import { Link } from 'react-router-dom';

const Services = () => {
  const services = [
    { title: 'Interior Architecture', img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c' },
    { title: 'Spatial Curation', img: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0' },
    // { title: 'Material Strategy', img: 'https://images.unsplash.com/photo-1620626011761-9963d7b69763' },
    { title: 'Industrial Design', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c' },
    { title: 'Spatial Curation', img: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0' },
  ];

  return (
    <main className="layer-base section">
      <div className="container">
        <h1 className="hero-title" style={{ fontSize: '4rem', marginBottom: '4rem' }}>SERVICES</h1>
        <div className="grid">
          {services.map((s, i) => (
            <Link key={i} to={`/service/${i}`} className="card layer-low" style={{ padding: '0', overflow: 'hidden', display: 'block', textDecoration: 'none', color: 'inherit' }}>
              <div style={{ height: '250px', overflow: 'hidden' }}>
                <img 
                  src={`${s.img}?auto=format&fit=crop&q=80&w=800`} 
                  alt={s.title} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div style={{ padding: '2rem' }}>
                <span style={{ fontSize: '0.8rem', opacity: 0.5 }}>Service 0{i+1}</span>
                <h3 className="card-title" style={{ marginTop: '0.5rem', fontSize: '1.5rem' }}>{s.title}</h3>
                <p style={{ marginTop: '1rem', opacity: 0.7 }}>Strategic planning and precision execution for high-end environments.</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
};

export default Services;
