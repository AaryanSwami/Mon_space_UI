import React from 'react';
import { Link } from 'react-router-dom';
import { HiArrowNarrowRight } from 'react-icons/hi';

const Gallery = () => {
  const projects = [
    { id: 2, title: 'BRUT_OFFICE', type: 'COMMERCIAL', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c' },
    { id: 3, title: 'CUR_GALLERY', type: 'CULTURAL', img: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24' },
    { id: 5, title: 'TONAL_STUDIO', type: 'WORKSPACE', img: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174' },
    { id: 6, title: 'VOID_PLAZA', type: 'PUBLIC', img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab' },
    { id: 7, title: 'BRUT_OFFICE_2', type: 'COMMERCIAL', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c' },
    { id: 8, title: 'TONAL_STUDIO_2', type: 'WORKSPACE', img: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174' },
  ];

  return (
    <main className="container section">
      <h1 className="page-title">SELECTED <br /> WORKS</h1>
      <div className="grid gallery-grid">
        {projects.map(p => (
          <Link key={p.id} to={`/project/${p.id}`} className="gallery-item">
            <img 
              src={`${p.img}?auto=format&fit=crop&q=80&w=1000`} 
              alt={p.title} 
              className="gallery-img"
            />
            <div className="gallery-overlay">
              <div className="gallery-info">
                <span className="gallery-type">{p.type} | INDORE</span>
                <h3 className="gallery-title">{p.title}</h3>
                <div className="gallery-icon">
                  <HiArrowNarrowRight size={24} />
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
};

export default Gallery;
