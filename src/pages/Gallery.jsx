import React from 'react';
import { Link } from 'react-router-dom';
import { HiArrowNarrowRight } from 'react-icons/hi';

const Gallery = () => {
  const projects = [
    // { id: 1, title: 'MONO_HOUSE', type: 'RESIDENTIAL', img: 'https://images.unsplash.com/photo-1544033327-0c58e08d67a9' },
    { id: 2, title: 'BRUT_OFFICE', type: 'COMMERCIAL', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c' },
    { id: 3, title: 'CUR_GALLERY', type: 'CULTURAL', img: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24' },
    // { id: 4, title: 'STARK_LOFT', type: 'RESIDENTIAL', img: 'https://images.unsplash.com/photo-1512918766671-ed6a07be357e' },
    { id: 5, title: 'TONAL_STUDIO', type: 'WORKSPACE', img: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174' },
    { id: 6, title: 'VOID_PLAZA', type: 'PUBLIC', img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab' },
    { id: 2, title: 'BRUT_OFFICE', type: 'COMMERCIAL', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c' },
    { id: 5, title: 'TONAL_STUDIO', type: 'WORKSPACE', img: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174' },


  ];

  return (
    <main className="container section">
      <h1 className="hero-title" style={{ fontSize: '4rem', marginBottom: '3rem' }}>SELECTED <br /> WORKS</h1>
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))', gap: '2rem' }}>
        {projects.map(p => (
          <Link key={p.id} to={`/project/${p.id}`} className="gallery-item" style={{ 
            height: '450px', 
            position: 'relative',
            overflow: 'hidden',
            display: 'block',
            textDecoration: 'none'
          }}>
            <img 
              src={`${p.img}?auto=format&fit=crop&q=80&w=1000`} 
              alt={p.title} 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <div style={{ 
              position: 'absolute', 
              top: 0, 
              left: 0, 
              width: '100%', 
              height: '100%', 
              background: 'linear-gradient(to top, rgba(28, 27, 25, 0.8), transparent)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              padding: '2.5rem',
              color: 'white'
            }}>
              <span style={{ fontSize: '0.75rem', letterSpacing: '2px', opacity: 0.8 }}>{p.type} | INDORE</span>
              <h3 className="card-title" style={{ marginTop: '0.5rem', fontSize: '1.75rem' }}>{p.title}</h3>
              <div style={{ marginTop: '1.5rem' }}>
                <HiArrowNarrowRight size={24} />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
};

export default Gallery;
