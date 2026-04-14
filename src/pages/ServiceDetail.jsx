import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { HiArrowNarrowLeft, HiArrowNarrowRight } from 'react-icons/hi';

const ServiceDetail = () => {
  const { id } = useParams();

  const services = {
    '0': { title: 'Interior Architecture', img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c', subtitle: 'Sculpting functional landscapes within structures.' },
    '1': { title: 'Spatial Curation', img: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0', subtitle: 'Defining the editorial flow of human movement.' },
    '2': { title: 'Material Strategy', img: 'https://images.unsplash.com/photo-1620626011761-9963d7b69763', subtitle: 'Honoring the honest texture of raw components.' },
    '3': { title: 'Industrial Design', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c', subtitle: 'Precision-engineered artifacts for daily ritual.' }
  };

  const service = services[id] || services['0'];

  return (
    <main className="container section">
      <Link to="/services" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '3rem', color: 'var(--secondary)', textDecoration: 'none', fontWeight: 700 }}>
        <HiArrowNarrowLeft /> BACK TO SERVICES
      </Link>

      <div style={{ display: 'flex', gap: '5rem', flexWrap: 'wrap', alignItems: 'flex-start' }}>
        <div style={{ flex: '1 1 600px' }}>
          <h1 className="hero-title" style={{ fontSize: '5rem', marginBottom: '1.5rem' }}>{service.title}</h1>
          <p style={{ fontSize: '1.5rem', opacity: 0.6, marginBottom: '4rem' }}>{service.subtitle}</p>
          <img 
            src={`${service.img}?auto=format&fit=crop&q=80&w=1200`} 
            alt={service.title} 
            style={{ width: '100%', height: '600px', objectFit: 'cover', marginBottom: '4rem' }}
          />
        </div>
        
        <div style={{ flex: '1 1 350px', background: 'var(--surface-low)', padding: '4rem' }}>
          <h3 className="card-title" style={{ marginBottom: '2.5rem' }}>APPROACH</h3>
          <div style={{ marginBottom: '3rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, opacity: 0.5, display: 'block', marginBottom: '1rem' }}>01 / DISCOVERY</span>
            <p>Immersive analysis of existing environment and ritualistic requirements.</p>
          </div>
          <div style={{ marginBottom: '3rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, opacity: 0.5, display: 'block', marginBottom: '1rem' }}>02 / CURATION</span>
            <p>Selection of material palettes and structural interventions.</p>
          </div>
          <div style={{ marginBottom: '4rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, opacity: 0.5, display: 'block', marginBottom: '1rem' }}>03 / EXECUTION</span>
            <p>Precision implementation with local craftsmans and architectural oversight.</p>
          </div>
          <Link to="/contact" className="btn btn-primary" style={{ display: 'block', textAlign: 'center', textDecoration: 'none' }}>START PROJECT</Link>
        </div>
      </div>

      <section className="section" style={{ marginTop: '5rem' }}>
        <h2 className="hero-title" style={{ fontSize: '3rem', marginBottom: '3rem' }}>RELATED WORK</h2>
        <div className="grid">
          {[1, 2].map(n => (
            <div key={n} className="layer-low" style={{ height: '450px' }}>
              {/* Related project image */}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default ServiceDetail;
