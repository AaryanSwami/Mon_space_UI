import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { HiArrowNarrowLeft, HiCheck } from 'react-icons/hi';

const ProjectDetail = () => {
  const { id } = useParams();

  // Mock data for projects
  const projects = {
    '1': { title: 'MONO_HOUSE', type: 'RESIDENTIAL', img: 'https://images.unsplash.com/photo-1544033327-0c58e08d67a9', year: '2024', location: 'Indore, India' },
    '2': { title: 'BRUT_OFFICE', type: 'COMMERCIAL', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c', year: '2023', location: 'Indore, India' },
    '3': { title: 'CUR_GALLERY', type: 'CULTURAL', img: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24', year: '2024', location: 'Indore, India' },
    '4': { title: 'STARK_LOFT', type: 'RESIDENTIAL', img: 'https://images.unsplash.com/photo-1512918766671-ed6a07be357e', year: '2023', location: 'Indore, India' },
    '5': { title: 'TONAL_STUDIO', type: 'WORKSPACE', img: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174', year: '2024', location: 'Indore, India' },
    '6': { title: 'VOID_PLAZA', type: 'PUBLIC', img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab', year: '2023', location: 'Indore, India' }
  };

  const project = projects[id] || projects['1'];

  return (
    <main className="container section">
      <Link to="/gallery" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '3rem', color: 'var(--secondary)', textDecoration: 'none', fontWeight: 700 }}>
        <HiArrowNarrowLeft /> BACK TO GALLERY
      </Link>

      <div className="grid" style={{ gridTemplateColumns: '1.2fr 0.8fr', gap: '5rem', alignItems: 'start' }}>
        <div>
          <h1 className="hero-title" style={{ fontSize: '5rem', marginBottom: '2rem' }}>{project.title}</h1>
          <img 
            src={`${project.img}?auto=format&fit=crop&q=80&w=1200`} 
            alt={project.title} 
            style={{ width: '100%', height: '700px', objectFit: 'cover', marginBottom: '4rem' }}
          />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem' }}>
            <div>
              <h3 className="card-title">PROJECT SPECS</h3>
              <ul style={{ listStyle: 'none', marginTop: '2rem' }}>
                <li style={{ padding: '1rem 0', borderBottom: '1px solid var(--outline-variant)', display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ opacity: 0.5 }}>CLIENT</span>
                  <strong>PRIVATE RESIDENCE</strong>
                </li>
                <li style={{ padding: '1rem 0', borderBottom: '1px solid var(--outline-variant)', display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ opacity: 0.5 }}>STATUS</span>
                  <strong style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><HiCheck /> COMPLETED</strong>
                </li>
              </ul>
            </div>
            <div>
              <p style={{ opacity: 0.8, lineHeight: '1.8' }}>
                A deep dive into the material sincerity of raw concrete and oak. This project explores the boundary between private solitude and architectural openness.
              </p>
            </div>
          </div>
        </div>

        <div className="layer-low" style={{ padding: '3rem', position: 'sticky', top: '120px' }}>
          <h3 className="card-title" style={{ marginBottom: '2rem' }}>DETAILS</h3>
          <div style={{ marginBottom: '2rem' }}>
            <span style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, opacity: 0.5, letterSpacing: '2px' }}>CATEGORY</span>
            <span style={{ fontSize: '1.2rem', fontWeight: 600 }}>{project.type}</span>
          </div>
          <div style={{ marginBottom: '2rem' }}>
            <span style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, opacity: 0.5, letterSpacing: '2px' }}>LOCATION</span>
            <span style={{ fontSize: '1.2rem', fontWeight: 600 }}>{project.location}</span>
          </div>
          <div style={{ marginBottom: '3rem' }}>
            <span style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, opacity: 0.5, letterSpacing: '2px' }}>YEAR</span>
            <span style={{ fontSize: '1.2rem', fontWeight: 600 }}>{project.year}</span>
          </div>
          <button className="btn btn-primary" style={{ width: '100%' }}>REQUEST SPECS</button>
        </div>
      </div>

      <section className="section" style={{ borderTop: '1px solid var(--outline-variant)', marginTop: '5rem' }}>
        <h2 className="hero-title" style={{ fontSize: '3rem', marginBottom: '3rem' }}>PROCESS WORK</h2>
        <div className="grid">
          {[1, 2, 3].map(n => (
            <div key={n} style={{ height: '400px', background: 'var(--surface-highest)' }}>
              {/* Construction/Sketch placeholder */}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default ProjectDetail;
