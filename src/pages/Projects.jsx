import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { db } from '../firebase';
import { collection, onSnapshot } from 'firebase/firestore';

// ==========================================================================
// COMPONENT: Luxury Project Showcase Engine (Black & Gold Theme Matrix)
// DESCRIPTION: Displays real-time synchronized repository cards from Firestore.
//              Features responsive multi-row touch auto-scroll grids for mobile layout.
// ==========================================================================
const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  // Sync projects dynamically from Firestore database instances live
  useEffect(() => {
    const projectsCollection = collection(db, 'projects');
    const unsubscribe = onSnapshot(projectsCollection, (snapshot) => {
      const projectsList = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      
      if (projectsList.length === 0) {
        setProjects([
          { id: '1', title: 'SmartPunch Ultra Modern', description: 'Real-time corporate attendance system with automated dashboard analytics.', category: 'Full-Stack', isPinned: true, image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=500', githubUrl: 'https://github.com', liveUrl: 'https://vercel.com' },
          { id: '2', title: 'Foundit Architecture Web', description: 'Interactive biometric sync dashboard with modular structural panels.', category: 'Full-Stack', isPinned: true, image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=500', githubUrl: 'https://github.com', liveUrl: 'https://vercel.com' },
          { id: '3', title: 'Lucknowi Thread E-Com', description: 'Premium luxury apparel enterprise site featuring modern payment configurations.', category: 'Frontend', isPinned: true, image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=500', githubUrl: 'https://github.com', liveUrl: 'https://vercel.com' },
          { id: '4', title: 'Elite Pickleball Open Platform', description: 'Tournament bracket management and live sports registration engine.', category: 'Frontend', isPinned: true, image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&q=80&w=500', githubUrl: 'https://github.com', liveUrl: 'https://vercel.com' },
          { id: '5', title: 'Financial Gateway Integration', description: 'Highly secure API gateway wrapper for standard payment systems.', category: 'Full-Stack', isPinned: true, image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&q=80&w=500', githubUrl: 'https://github.com', liveUrl: 'https://vercel.com' },
          { id: '6', title: 'Inventory Analytics Engine', description: 'Advanced box packaging tracker and stock shortage reporting asset.', category: 'Full-Stack', isPinned: false, image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=500', githubUrl: 'https://github.com', liveUrl: 'https://vercel.com' }
        ]);
      } else {
        setProjects(projectsList);
      }
      setLoading(false);
    }, (error) => {
      console.error("Firestore Projects Streaming Error Exception:", error);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  if (loading) return null;

  // Filter Arrays Pipeline Logic
  const pinnedMasterpieces = projects.filter(p => p.isPinned);
  const archiveProjects = projects.filter(p => !p.isPinned && (activeFilter === 'All' || p.category === activeFilter));

  // Shared internal function card renderer tool blueprint node logic
  const renderProjectCard = (project, isFeaturedDeck = false) => (
    <motion.div 
      whileHover={{ y: -6, borderColor: 'var(--accent-color)', boxShadow: '0 12px 35px var(--accent-glow)' }}
      className="glass-card h-100 position-relative overflow-hidden d-flex flex-column justify-content-between"
      style={{ 
        background: 'rgba(255, 255, 255, 0.01)', 
        border: '1px solid var(--border-glass)',
        borderRadius: '20px',
        width: !isFeaturedDeck && window.innerWidth <= 991 ? '290px' : '100%', // Elegant scaling card bounds constraint setup on mobile sliders
        flexShrink: 0,
        transition: 'border-color 0.3s, box-shadow 0.3s, transform 0.3s'
      }}
    >
      {isFeaturedDeck && (
        <span 
          className="position-absolute badge font-monospace py-1.5 px-2.5 m-3 d-flex align-items-center gap-1" 
          style={{ zIndex: 10, top: 0, left: 0, background: 'rgba(5, 5, 8, 0.85)', border: '1px solid var(--accent-color)', color: 'var(--accent-color)', fontSize: '0.65rem', borderRadius: '8px' }}
        >
          <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
            <path d="M11.48 3.499c.151-.39 1.15-.39 1.301 0l2.399 6.2 6.6 1.012c.422.065.588.583.283.897l-4.756 4.904 1.118 6.593c.071.42-.371.74-.746.543l-5.914-3.105-5.914 3.105c-.375.197-.817-.123-.746-.543l1.118-6.593-4.756-4.904c-.305-.314-.139-.832.283-.897l6.6-1.012 2.399-6.2z" />
          </svg>
          Featured Pinned
        </span>
      )}

      <div className="overflow-hidden position-relative" style={{ height: '180px', borderRadius: '18px 18px 0 0' }}>
        <img src={project.image} alt={project.title} className="w-100 h-100 object-cover" style={{ transition: 'transform 0.5s' }} />
      </div>

      <div className="p-4 d-flex flex-column flex-grow-1 justify-content-between">
        <div>
          <span className="badge font-monospace mb-2" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border-glass)', color: 'var(--text-muted)', fontSize: '0.68rem' }}>{project.category}</span>
          <h4 className="h6 text-white fw-bold mb-2" style={{ color: 'var(--text-main)', fontSize: '0.95rem' }}>{project.title}</h4>
          <p className="small mb-4" style={{ color: 'var(--text-muted)', fontSize: '0.8rem', lineHeight: '1.6', textAlign: 'justify' }}>{project.description}</p>
        </div>
        
        {/* 🔗 FULLY WORKING DEMO & REPOSITORY BUTTON CHANNELS */}
        <div className="d-flex justify-content-between align-items-center pt-2 border-top" style={{ borderColor: 'rgba(214,175,55,0.06)' }}>
          <a 
            href={project.githubUrl || '#'} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-decoration-none d-flex align-items-center gap-1.5 small" 
            style={{ color: 'var(--text-muted)', fontSize: '0.78rem', transition: 'color 0.2s' }}
            onMouseEnter={(e) => e.target.style.color = 'var(--accent-color)'}
            onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 18l6-6-6-6M8 6l-6 6 6 6" /></svg>
            Repository
          </a>
          <a 
            href={project.liveUrl || '#'} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-decoration-none d-flex align-items-center gap-1 small fw-bold font-monospace" 
            style={{ color: 'var(--accent-color)', fontSize: '0.78rem' }}
          >
            Launch Demo 
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" /></svg>
          </a>
        </div>
      </div>
    </motion.div>
  );

  return (
    <section 
      id="projects" 
      className="py-5 position-relative" 
      style={{ background: 'var(--bg-primary)', borderTop: '1px solid var(--border-glass)' }}
    >
      <div className="container py-4 px-3 px-sm-0">
        
        {/* SECTION HEADER */}
        <div className="text-center mb-5">
          <div className="d-inline-flex align-items-center gap-2 mb-2">
            <svg style={{ color: 'var(--accent-color)' }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
            </svg>
            <span className="text-uppercase font-monospace tracking-wider small fw-bold" style={{ color: 'var(--accent-color)', fontSize: '0.75rem' }}>Production Portfolio</span>
          </div>
          <h2 className="display-6 fw-bold text-white tracking-tight" style={{ color: 'var(--text-main)' }}>
            My Portfolio <span style={{ color: 'var(--accent-color)', textShadow: '0 0 15px var(--accent-glow)' }}>Masterpieces</span>
          </h2>
        </div>

        {/* 🏆 SUB-SECTION 1: PINNED FEATURED ITEMS (Desktop Grid / Mobile Horizontal Swipe Grid) */}
        {pinnedMasterpieces.length > 0 && (
          <div className="mb-5 overflow-hidden-mobile">
            <div className="d-flex align-items-center gap-2 mb-4">
              <svg style={{ color: 'var(--accent-color)' }} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499c.151-.39 1.15-.39 1.301 0l2.399 6.2 6.6 1.012c.422.065.588.583.283.897l-4.756 4.904 1.118 6.593c.071.42-.371.74-.746.543l-5.914-3.105-5.914 3.105c-.375.197-.817-.123-.746-.543l1.118-6.593-4.756-4.904c-.305-.314-.139-.832.283-.897l6.6-1.012 2.399-6.2z" />
              </svg>
              <h3 className="h6 text-white m-0 fw-bold tracking-wider text-uppercase" style={{ color: 'var(--text-main)' }}>Featured Masterpieces (Top 5)</h3>
            </div>

            {/* Desktop View Cards Grid Layout Grid */}
            <div className="d-none d-lg-flex row g-4">
              {pinnedMasterpieces.map((project, idx) => (
                <div className="col-lg-4 col-md-6" key={project.id || idx}>
                  {renderProjectCard(project, true)}
                </div>
              ))}
            </div>

            {/* Mobile Touch Carousel Track Horizon */}
            <div className="d-block d-lg-none position-relative overflow-auto" style={{ webkitOverflowScrolling: 'touch', paddingBottom: '15px' }}>
              <div className="d-flex gap-3" style={{ width: 'max-content' }}>
                {pinnedMasterpieces.map((project, idx) => (
                  <div key={project.id || idx}>
                    {renderProjectCard(project, true)}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <hr className="my-5" style={{ borderColor: 'var(--border-glass)', opacity: 0.3 }} />

        {/* 🔍 ARCHIVE FILTER CONTROLS TABS */}
        <div className="d-flex justify-content-center gap-2 mb-4 flex-wrap">
          {['All', 'Frontend', 'Full-Stack'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveFilter(tab)}
              className="btn btn-sm px-4 py-2 rounded-pill font-monospace"
              style={{
                fontSize: '0.78rem',
                fontWeight: '700',
                letterSpacing: '0.5px',
                background: activeFilter === tab ? 'var(--accent-gradient)' : 'rgba(255,255,255,0.01)',
                color: activeFilter === tab ? '#050508' : 'var(--text-muted)',
                border: activeFilter === tab ? 'none' : '1px solid var(--border-glass)',
                boxShadow: activeFilter === tab ? '0 4px 15px var(--accent-glow)' : 'none',
                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* 🏆 SUB-SECTION 2: DYNAMIC FILTERED ARCHIVE GRID (Desktop Grid / Mobile Horizontal Swipe) */}
        <div className="overflow-hidden-mobile mt-2">
          {/* Desktop Filter Execution Deck */}
          <div className="d-none d-lg-flex row g-4">
            <AnimatePresence mode="popLayout">
              {archiveProjects.map((project, idx) => (
                <motion.div 
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="col-lg-4 col-md-6" 
                  key={project.id || idx}
                >
                  {renderProjectCard(project, false)}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Mobile Filter Horizontal Touch Track Horizon */}
          <div className="d-block d-lg-none position-relative overflow-auto" style={{ webkitOverflowScrolling: 'touch', paddingBottom: '15px' }}>
            <div className="d-flex gap-3" style={{ width: 'max-content' }}>
              <AnimatePresence mode="popLayout">
                {archiveProjects.map((project, idx) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.3 }}
                    key={project.id || idx}
                  >
                    {renderProjectCard(project, false)}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Projects;