import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { db } from '../firebase';
import { doc, onSnapshot } from 'firebase/firestore';

// ==========================================================================
// COMPONENT: Avant-Garde Holographic Hero Section (Luxury Gold Vibe)
// DESCRIPTION: Features an advanced overlapping cyber geometric vector frame,
//              with real-time view re-triggers and professional custom inline SVGs.
// ==========================================================================
const Hero = () => {
  const [profileData, setProfileData] = useState({
    name: 'Arpit Singh Yadav',
    badge: 'Full-Stack Developer',
    tagline: 'Architecting Scalable Cloud Micro-Systems.',
    description: 'Main modern enterprise web solutions frontend aur backend dono levels par design karta hoon. Clean architecture pipelines aur interactive data panels build karna meri unique coding strength hai.',
    location: 'Lucknow, IN',
    stackBadge: 'MERN Stack Stack',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600'
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const docRef = doc(db, 'profile', 'arpit_details');
    const unsubscribe = onSnapshot(docRef, (docSnap) => {
      if (docSnap.exists()) {
        setProfileData(docSnap.data());
      }
      setLoading(false);
    }, (error) => {
      console.error("Firestore Core Handshake Error Exception:", error);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  if (loading) return null; // Controlled view state for global skeleton synchronization loops

  return (
    <section 
      id="home" 
      className="d-flex align-items-center justify-content-center min-vh-100 position-relative overflow-hidden"
      style={{ paddingTop: '80px', background: 'var(--bg-primary)' }}
    >
      
      {/* Background Micro Tech Grid Base Layer Lines */}
      <div 
        className="position-absolute w-100 h-100 top-0 start-0"
        style={{
          opacity: 0.05,
          backgroundImage: 'linear-gradient(rgba(214, 175, 55, 0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(214, 175, 55, 0.15) 1px, transparent 1px)',
          backgroundSize: '45px 45px',
          zIndex: 0
        }}
      />

      <div className="container position-relative" style={{ zIndex: 10 }}>
        <div className="row align-items-center justify-content-between gy-5">
          
          {/* 📝 LEFT ROW: HIGHLY PROFESSIONAL ENTERPRISE TEXT ENGINE */}
          <div className="col-lg-6 text-center text-lg-start">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.2 }}
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.7, staggerChildren: 0.12, ease: [0.16, 1, 0.3, 1] }
                }
              }}
            >
              {/* Professional Custom Technical Badge Tag (Replaces raw emoji) */}
              <motion.div 
                variants={{ hidden: { opacity: 0, scale: 0.9 }, visible: { opacity: 1, scale: 1 } }}
                className="d-inline-flex align-items-center px-3 py-1.5 mb-3 text-uppercase font-monospace"
                style={{
                  background: 'rgba(214, 175, 55, 0.03)',
                  color: 'var(--accent-color)',
                  border: '1px solid var(--border-glass)',
                  borderRadius: '30px',
                  fontSize: '0.75rem',
                  letterSpacing: '1.5px'
                }}
              >
                <svg className="me-2 text-warning" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                </svg>
                {profileData.badge}
              </motion.div>

              {/* Dynamic Luxury Monogram Name Typography Header */}
              <motion.h1 
                variants={{ hidden: { opacity: 0, x: -30 }, visible: { opacity: 1, x: 0 } }}
                className="display-4 fw-bold mb-3 tracking-tight"
                style={{ color: 'var(--text-main)' }}
              >
                Hi, I am <span style={{
                  background: 'linear-gradient(135deg, #f3e5ab 0%, #d4af37 50%, #aa7c11 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  fontWeight: '800'
                }}>{profileData.name}</span>
              </motion.h1>

              {/* Dynamic Tagline Core */}
              <motion.h2 
                variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
                className="h4 mb-4 fw-normal"
                style={{ color: 'var(--text-main)', opacity: 0.9, letterSpacing: '0.3px', lineHeight: '1.4' }}
              >
                {profileData.tagline}
              </motion.h2>

              {/* Main Structural Bio Paragraph */}
              <motion.p 
                variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
                className="lead mx-auto mx-lg-0 mb-5"
                style={{ color: 'var(--text-muted)', maxWidth: '550px', fontSize: '0.98rem', lineHeight: '1.7' }}
              >
                {profileData.description}
              </motion.p>

              {/* Action Call to Deployment Links */}
              <motion.div 
                variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                className="d-flex flex-wrap justify-content-center justify-content-lg-start gap-3"
              >
                <a 
                  href="#projects" 
                  className="btn px-4 py-2.5 rounded-pill font-monospace"
                  style={{
                    background: 'var(--accent-gradient)',
                    color: '#050508',
                    fontSize: '0.8rem',
                    fontWeight: '700',
                    letterSpacing: '0.5px',
                    boxShadow: '0 4px 15px var(--accent-glow)',
                    transition: 'all 0.3s'
                  }}
                  onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
                  onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                >
                  Explore Masterpieces
                </a>
                <a 
                  href="#contact" 
                  className="btn px-4 py-2.5 rounded-pill font-monospace"
                  style={{
                    background: 'rgba(255, 255, 255, 0.01)',
                    border: '1px solid var(--border-glass)',
                    color: 'var(--text-main)',
                    fontSize: '0.8rem',
                    fontWeight: '600',
                    transition: 'all 0.3s'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.borderColor = 'var(--accent-color)';
                    e.target.style.background = 'rgba(214,175,55,0.02)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.borderColor = 'var(--border-glass)';
                    e.target.style.background = 'rgba(255, 255, 255, 0.01)';
                  }}
                >
                  Secure Handshake
                </a>
              </motion.div>
            </motion.div>
          </div>

          {/* 🪐 RIGHT ROW: THE AVANT-GARDE CYBER-SHIELD COUPLING GRAPHIC FRAME (ZERO PARTICLES) */}
          <div className="col-lg-5 d-flex justify-content-center">
            <div className="position-relative d-flex align-items-center justify-content-center" style={{ width: '400px', height: '400px' }}>
              
              {/* Dynamic Geometric Matrix Concentric Border Ring I */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
                className="position-absolute rounded-circle"
                style={{
                  width: '360px',
                  height: '360px',
                  border: '1px solid rgba(214, 175, 55, 0.15)',
                  borderTopColor: 'var(--accent-color)',
                  borderBottomColor: 'var(--accent-color)'
                }}
              />

              {/* Dynamic Geometric Matrix Concentric Border Ring II */}
              <motion.div 
                animate={{ rotate: -360 }}
                transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
                className="position-absolute rounded-circle"
                style={{
                  width: '310px',
                  height: '310px',
                  border: '1px dashed rgba(255, 255, 255, 0.06)',
                  borderLeftColor: 'var(--accent-color)'
                }}
              />

              {/* Main Luxury Central Shield Reactor Sphere */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="position-relative d-flex align-items-center justify-content-center"
                style={{ width: '240px', height: '240px', zIndex: 5 }}
              >
                {/* Solid Ambient Aura Shadow Core */}
                <div 
                  className="position-absolute w-100 h-100 rounded-circle"
                  style={{
                    background: 'radial-gradient(circle, var(--accent-glow) 0%, rgba(0,0,0,0) 75%)',
                    filter: 'blur(20px)',
                    zIndex: -1
                  }}
                />

                {/* Perfect High-Contrast Circle Image Mask */}
                <div 
                  className="w-100 h-100 rounded-circle overflow-hidden"
                  style={{
                    border: '3px solid var(--accent-color)',
                    boxShadow: '0 20px 50px rgba(0,0,0,0.85)',
                    background: '#050508'
                  }}
                >
                  <img 
                    src={profileData.imageUrl} 
                    alt="Arpit Identity Target" 
                    className="w-100 h-100 object-cover"
                    style={{ transition: 'transform 0.4s ease-in-out' }}
                    onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                    onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                  />
                </div>

                {/* Localized Info Overlay (Professional Custom Location Vector Icon) */}
                <div 
                  className="position-absolute glass-card px-3 py-1 d-flex align-items-center gap-1.5"
                  style={{
                    bottom: '-12px',
                    borderRadius: '8px',
                    border: '1px solid var(--accent-color)',
                    background: 'rgba(5, 5, 8, 0.9)',
                    fontSize: '0.72rem',
                    fontWeight: '700',
                    color: 'var(--text-main)',
                    letterSpacing: '0.5px'
                  }}
                >
                  <svg className="text-warning flex-shrink-0" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25s-7.5-4.108-7.5-11.25a7.5 7.5 0 1115 0z" />
                  </svg>
                  {profileData.location}
                </div>

                {/* Core Stack Badge Layer Component (Replaces ribbon look) */}
                <div 
                  className="position-absolute glass-card px-2.5 py-1 d-flex align-items-center gap-1"
                  style={{
                    top: '15px',
                    left: '-40px',
                    borderRadius: '6px',
                    border: '1px solid rgba(255,255,255,0.08)',
                    fontSize: '0.68rem',
                    fontWeight: '700',
                    color: 'var(--text-main)'
                  }}
                >
                  <svg className="text-info" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
                  </svg>
                  {profileData.stackBadge}
                </div>

              </motion.div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;