import React from 'react';
import { Link } from 'react-router-dom';
import { HiArrowNarrowRight, HiChevronRight } from 'react-icons/hi';

const Home = () => (
  <main>
    <section className="hero container">
      <div className="hero-content">
        <h1 className="hero-title">THE CURATED BRUTALIST</h1>
        <p className="hero-subtitle">Architectural precision meets human-centric ergonomics. We don't just build; we place within environments.</p>
        <Link to="/gallery" className="btn btn-primary" style={{ display: 'inline-flex', alignItems: 'center' }}>
          Explore Projects <HiArrowNarrowRight size={18} style={{ marginLeft: '8px' }} />
        </Link>
      </div>
      <div className="hero-image-dec" style={{ 
        position: 'absolute', 
        right: '0', 
        top: '0', 
        width: '45%', 
        height: '100%', 
        zIndex: 1, 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        overflow: 'hidden' 
      }}>
        <img 
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab" 
          alt="Brutalist Architecture" 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: '40px solid var(--background)', pointerEvents: 'none' }}></div>
      </div>
    </section>

    <section className="section layer-low">
      <div className="container">
        <h2 style={{ marginBottom: '3rem' }}>Our Philosophy</h2>
        <div className="grid">
          <div className="card layer-lowest">
            <h3 className="card-title">01. Tonal Layering</h3>
            <p>We reject standard borders. Depth is achieved through strategic shifts in tonal values and background layering.</p>
          </div>
          <div className="card layer-lowest">
            <h3 className="card-title">02. Intentional Asymmetry</h3>
            <p>Breaking the grid to guide the eye. Our layouts prioritize focus and editorial flow over rigid symmetry.</p>
          </div>
          <div className="card layer-lowest">
            <h3 className="card-title">03. Material Sincerity</h3>
            <p>Honoring the texture of raw materials—concrete, oak, and steel—in both physical and digital space.</p>
          </div>
        </div>
      </div>
    </section>

    <section className="section container">
      <div style={{ display: 'flex', gap: '3rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ flex: '1 1 500px' }}>
          <img 
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0" 
            alt="Architecture detail" 
            style={{ width: '100%', height: '600px', objectFit: 'cover' }}
          />
        </div>
        <div style={{ flex: '1 1 400px' }}>
          <h2 className="hero-title" style={{ fontSize: '3rem' }}>BEYOND THE BOX</h2>
          <p style={{ fontSize: '1.2rem', margin: '2rem 0' }}>Mon_space is more than an architectural firm. We are curators of space, designing environments that breathe and interactions that resonate.</p>
          <Link to="/about" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--secondary)', fontWeight: 700, textDecoration: 'none' }}>
            READ OUR STORY <HiChevronRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  </main>
);

export default Home;
