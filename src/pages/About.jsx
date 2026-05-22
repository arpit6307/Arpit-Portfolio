import React from 'react';
import { motion } from 'framer-motion';

// ==========================================================================
// COMPONENT: Cyber-Grid Technical Matrix (About Section Upgrade)
// DESCRIPTION: Displays luxury symmetric profile metrics alongside a responsive 
//              auto-scrolling brand tech slider engineered specifically for mobile nodes.
// ==========================================================================
const About = () => {
  
  // High-performance operational core asset technology stack array (With Real Brand Vectors)
  const technologyMatrix = [
    { name: 'React.js (Vite)', level: 'Core Frontend Engine', iconPath: 'M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10zm0-2a8 8 0 100-16 8 8 0 000 16z M8 12h8m-4-4v8' },
    { name: 'Bootstrap CSS', level: 'Symmetrical Layout Matrix', iconPath: 'M4.5 3.75h15a2.25 2.25 0 012.25 2.25v12a2.25 2.25 0 01-2.25 2.25h-15A2.25 2.25 0 012.25 18V6A2.25 2.25 0 014.5 3.75zM12 9v6m-3-3h6' },
    { name: 'Tailwind CSS', level: 'Atomic Utility Classes', iconPath: 'M12 3v18M3 12h18M5.22 5.22l13.56 13.56M5.22 18.78L18.78 5.22' },
    { name: 'JavaScript ES6+', level: 'Functional Server Engine', iconPath: 'M3 3h18v18H3V3zm15 11v1m-3-4v5m-3-3v3' },
    { name: 'HTML5 & CSS3', level: 'Spatial Interface Framework', iconPath: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5' },
    { name: 'Firebase Database', level: 'Real-time Datastore Sync', iconPath: 'M12 22a10 10 0 100-20 10 10 0 000 20zm1-13H11v3H8v2h3v3h2v-3h3v-2h-3V9z' },
    { name: 'Cloudinary API', level: 'CDN Optimized Media Engine', iconPath: 'M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.23 1.415A4.5 4.5 0 002.25 15z' },
    { name: 'Git & GitHub Control', level: 'CI/CD Automated Operations', iconPath: 'M12 2A10 10 0 002 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z' },
    { name: 'Flutter Core Engine', level: 'Native Mobile Framework', iconPath: 'M12 21a9 9 0 100-18 9 9 0 000 18z M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5' }
  ];

  return (
    <section 
      id="about" 
      className="py-5 position-relative overflow-hidden"
      style={{ background: 'var(--bg-primary)', borderTop: '1px solid var(--border-glass)' }}
    >
      
      {/* Background Graphic Space Matrix Line Vector */}
      <div 
        className="position-absolute w-100 h-100 top-0 start-0"
        style={{
          opacity: 0.02,
          backgroundImage: 'radial-gradient(circle at center, var(--accent-color) 0%, transparent 80%)',
          zIndex: 0
        }}
      />

      <div className="container py-4 position-relative" style={{ zIndex: 10 }}>
        <div className="row gy-5 align-items-start justify-content-between">
          
          {/* 📝 LEFT COLUMN: ASYMMETRIC BIOGRAPHY + THE REDESIGNED METRIC INDEX DECKS */}
          <div className="col-xl-5 col-lg-6 col-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="d-flex align-items-center gap-2 mb-3">
                <svg className="flex-shrink-0" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent-color)" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                </svg>
                <span className="font-monospace text-uppercase tracking-wider fw-bold" style={{ color: 'var(--accent-color)', fontSize: '0.78rem' }}>Operational Biography</span>
              </div>

              <h2 className="display-6 fw-bold mb-4 tracking-tight" style={{ color: 'var(--text-main)' }}>
                About My <span style={{ color: 'var(--accent-color)', textShadow: '0 0 12px var(--accent-glow)' }}>Craft System</span>
              </h2>
              
              <p className="mb-4" style={{ color: 'var(--text-muted)', lineHeight: '1.8', fontSize: '0.98rem', textAlign: 'justify' }}>
                Main ek passionate Full-Stack Systems Developer hoon jo dynamic, scalable aur cross-platform compatible digital architectures build karne mein specialized expertise rakhta hoon. High-performance React dashboards ko responsive structures ke sath blend karna aur secure Firebase cloud database integration se workflow data streams automation control setup karna mera real development objective hai.
              </p>

              {/* 🔥 THE BRAND NEW HIGH-END ASYMMETRIC INTERACTIVE STAT CARD DECKS */}
              <div className="d-flex flex-column gap-3 mt-4">
                
                {/* Metric Node 1: Architectural Integrity */}
                <div 
                  className="glass-card p-3 d-flex align-items-center justify-content-between position-relative overflow-hidden"
                  style={{ background: 'rgba(255,255,255,0.01)', borderRadius: '14px', borderLeft: '4px solid var(--accent-color)' }}
                >
                  <div className="d-flex align-items-center gap-3">
                    <div className="p-2.5 rounded-3 d-flex align-items-center justify-content-center" style={{ background: 'rgba(214,175,55,0.04)', color: 'var(--accent-color)' }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="m-0 small fw-bold" style={{ color: 'var(--text-main)', fontSize: '0.9rem' }}>Architectural Integrity</h4>
                      <p className="m-0 text-muted small mt-0.5" style={{ fontSize: '0.75rem' }}>Clean, fully documented production ready files asset guarantee.</p>
                    </div>
                  </div>
                  <span className="font-monospace fw-extrabold h4 m-0 px-2" style={{ color: 'var(--accent-color)' }}>100%</span>
                </div>

                {/* Metric Node 2: Cross-Device Layout Matrix */}
                <div 
                  className="glass-card p-3 d-flex align-items-center justify-content-between position-relative overflow-hidden"
                  style={{ background: 'rgba(255,255,255,0.01)', borderRadius: '14px', borderLeft: '4px solid var(--text-main)' }}
                >
                  <div className="d-flex align-items-center gap-3">
                    <div className="p-2.5 rounded-3 d-flex align-items-center justify-content-center" style={{ background: 'rgba(255,255,255,0.04)', color: 'var(--text-main)' }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="m-0 small fw-bold" style={{ color: 'var(--text-main)', fontSize: '0.9rem' }}>Cross-Device Layout Matrix</h4>
                      <p className="m-0 text-muted small mt-0.5" style={{ fontSize: '0.75rem' }}>Fluid scaling metrics certified across responsive viewports.</p>
                    </div>
                  </div>
                  <span className="font-monospace fw-extrabold h4 m-0 px-2" style={{ color: 'var(--text-main)' }}>Fluid</span>
                </div>

              </div>
            </motion.div>
          </div>

          {/* 🪐 RIGHT COLUMN: DESKTOP EXPERT MATRIX SYSTEM / AUTOMATIC HORIZONTAL SCROLL FOR MOBILE */}
          <div className="col-xl-6 col-lg-6 col-12 overflow-hidden w-100-mobile">
            
            {/* 🖥️ DESKTOP DISPLAY LAYOUT NODE (Visible on Desktop Screen resolutions min-width: 992px) */}
            <div className="d-none d-lg-grid row g-2.5">
              <div className="row g-2.5 m-0 p-0">
                {technologyMatrix.map((tech, index) => (
                  <div className="col-6" key={index}>
                    <motion.div
                      whileHover={{ y: -4, borderColor: 'var(--accent-color)', boxShadow: '0 8px 25px var(--accent-glow)' }}
                      className="glass-card p-3 d-flex align-items-center position-relative overflow-hidden"
                      style={{
                        cursor: 'pointer',
                        borderRadius: '12px',
                        background: 'rgba(255, 255, 255, 0.01)',
                        border: '1px solid var(--border-glass)',
                        transition: 'background 0.3s, border-color 0.3s, box-shadow 0.3s'
                      }}
                    >
                      <div className="position-absolute" style={{ top: 0, left: 0, width: '3px', height: '100%', backgroundColor: 'var(--accent-color)' }} />
                      <div className="d-flex align-items-center justify-content-center me-3 flex-shrink-0" style={{ width: '42px', height: '42px', borderRadius: '10px', background: 'rgba(214, 175, 55, 0.03)', border: '1px solid var(--border-glass)' }}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent-color)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d={tech.iconPath} />
                        </svg>
                      </div>
                      <div className="overflow-hidden">
                        <h4 className="h6 fw-bold m-0 text-truncate" style={{ color: 'var(--text-main)', fontSize: '0.88rem' }}>{tech.name}</h4>
                        <p className="m-0 text-muted small text-truncate mt-0.5" style={{ fontSize: '0.7rem' }}>{tech.level}</p>
                      </div>
                    </motion.div>
                  </div>
                ))}
              </div>
            </div>

            {/* 📱 🔥 THE UNIQUE HORIZONTAL INFINITE AUTOMATIC CAROUSEL SLIDER (Mobile viewports max-width: 991px) */}
            <div className="d-block d-lg-none position-relative mt-4">
              {/* Left/Right Fade Mask Overlays to keep glass edge reflections clean */}
              <div className="position-absolute h-100 start-0 top-0" style={{ width: '40px', background: 'linear-gradient(to right, var(--bg-primary), transparent)', zIndex: 5, pointerEvents: 'none' }} />
              <div className="position-absolute h-100 end-0 top-0" style={{ width: '40px', background: 'linear-gradient(to left, var(--bg-primary), transparent)', zIndex: 5, pointerEvents: 'none' }} />
              
              <motion.div 
                className="d-flex gap-3"
                animate={{ x: [0, -1200] }}
                transition={{
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 22, // Tightly calculated latency duration velocity for zero-lag smooth infinite speed
                  ease: "linear"
                }}
                style={{ width: 'max-content', padding: '10px 0' }}
              >
                {/* Mapping double arrays continuously to create a seamless infinite circular loop track */}
                {[...technologyMatrix, ...technologyMatrix].map((tech, index) => (
                  <div 
                    key={index} 
                    className="glass-card p-3 d-flex align-items-center position-relative overflow-hidden flex-shrink-0"
                    style={{
                      width: '240px',
                      borderRadius: '12px',
                      background: 'rgba(255, 255, 255, 0.02)',
                      border: '1px solid var(--border-glass)'
                    }}
                  >
                    <div className="position-absolute" style={{ top: 0, left: 0, width: '3px', height: '100%', backgroundColor: 'var(--accent-color)' }} />
                    <div className="d-flex align-items-center justify-content-center me-2.5 flex-shrink-0" style={{ width: '38px', height: '38px', borderRadius: '8px', background: 'rgba(214, 175, 55, 0.03)', border: '1px solid var(--border-glass)' }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-color)" strokeWidth="2">
                        <path d={tech.iconPath} />
                      </svg>
                    </div>
                    <div className="overflow-hidden">
                      <h4 className="fw-bold m-0 text-truncate" style={{ color: 'var(--text-main)', fontSize: '0.82rem' }}>{tech.name}</h4>
                      <p className="m-0 text-muted small text-truncate style-monospace" style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>{tech.level}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default About;