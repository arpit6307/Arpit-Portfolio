import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { db } from '../firebase';
import { doc, onSnapshot } from 'firebase/firestore';

// ==========================================================================
// COMPONENT: Avant-Garde Credentials Operational Workspace (Gold Layout)
// DESCRIPTION: Displays academic timelines and elite certifications synced 
//              dynamically in real-time from Firestore datastore document fields.
// ==========================================================================
const Credentials = () => {
  // Balanced data parameters carrying structural fallbacks for smooth rendering
  const [academicData, setAcademicData] = useState([
    {
      degree: 'Bachelor of Technology (B.Tech)',
      specialization: 'Computer Science & Engineering',
      institution: 'Lucknow Technical Institution',
      duration: '2021 - 2025'
    }
  ]);

  const [certificationData, setCertificationData] = useState([
    {
      title: 'PMP (Project Management Professional) Training',
      authority: 'Master of Project Academy',
      status: 'Professional Certification',
      type: 'management'
    },
    {
      title: 'ISO 27001 Lead Implementer',
      authority: 'Infosec4TC',
      status: 'Information Security Management',
      type: 'security'
    }
  ]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Establishes background sync tunnels to listen to credential updates live
    const docRef = doc(db, 'profile', 'credentials_data');
    const unsubscribe = onSnapshot(docRef, (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        if (data.education) setAcademicData(data.education);
        if (data.certifications) setCertificationData(data.certifications);
      }
      setLoading(false);
    }, (err) => {
      console.error("Firestore Credential Channel Handshake Exception:", err);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  if (loading) return null; // Controlled state to balance out YouTube skeleton layouts execution

  return (
    <section 
      id="credentials" 
      className="py-5 px-3 position-relative" 
      style={{ background: 'var(--bg-primary)', borderTop: '1px solid var(--border-glass)' }}
    >
      <div className="container py-4">
        
        {/* Section Global Header */}
        <div className="text-center mb-5">
          <span className="text-uppercase font-monospace tracking-wider small fw-bold" style={{ color: 'var(--accent-color)', letterSpacing: '2px' }}>Verified Timeline</span>
          <h2 className="display-6 fw-bold text-white mt-2 tracking-tight" style={{ color: 'var(--text-main)' }}>
            Qualifications & <span style={{ color: 'var(--accent-color)', textShadow: '0 0 15px var(--accent-glow)' }}>Accreditation</span>
          </h2>
        </div>

        <div className="row g-5 justify-content-between">
          
          {/* 🎓 LEFT BLOCK: RE-ENGINEERED STEPPER ACADEMIC TIMELINE TREE */}
          <div className="col-lg-5 col-md-6 col-12">
            <div className="d-flex align-items-center gap-2.5 mb-4">
              <svg style={{ color: 'var(--accent-color)' }} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.174L10.721 6.83a2.25 2.25 0 012.558 0l6.46 3.345m-16.46 0A2.25 2.25 0 002.25 12.238v3.25a2.25 2.25 0 001.21 1.982l6.47 3.34a2.25 2.25 0 002.16 0l6.47-3.34a2.25 2.25 0 001.21-1.982v-3.25a2.25 2.25 0 00-1.01-1.821M4.26 10.174l6.47 3.341a2.25 2.25 0 002.16 0l6.47-3.341M12 12v9" />
              </svg>
              <h3 className="h6 text-white m-0 fw-bold tracking-wider text-uppercase" style={{ color: 'var(--text-main)' }}>Academic Timeline</h3>
            </div>

            <div className="position-relative ps-4" style={{ borderLeft: '1.5px solid var(--border-glass)' }}>
              {academicData.map((edu, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: -25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false, amount: 0.3 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="mb-5 position-relative"
                >
                  {/* Glowing Node Point Core Indicator Element */}
                  <div 
                    className="position-absolute rounded-circle"
                    style={{
                      width: '10px',
                      height: '10px',
                      background: 'var(--accent-color)',
                      left: '-26px',
                      top: '6px',
                      boxShadow: '0 0 10px var(--accent-color), 0 0 4px var(--accent-color)'
                    }}
                  />

                  {/* Symmetrical Academic Block */}
                  <div className="glass-card p-4" style={{ background: 'rgba(255, 255, 255, 0.01)' }}>
                    <span 
                      className="badge font-monospace px-2.5 py-1 mb-3 text-uppercase" 
                      style={{ background: 'rgba(214,175,55,0.03)', border: '1px solid var(--border-glass)', color: 'var(--accent-color)', fontSize: '0.68rem' }}
                    >
                      {edu.duration}
                    </span>
                    <h4 className="h6 text-white fw-bold mb-1" style={{ color: 'var(--text-main)', fontSize: '0.95rem' }}>{edu.degree}</h4>
                    <p className="small mb-3 fw-semibold tracking-wide" style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>{edu.specialization}</p>
                    
                    <div className="d-flex align-items-center gap-1.5 text-muted small" style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25s-7.5-4.108-7.5-11.25a7.5 7.5 0 1115 0z" />
                      </svg>
                      {edu.institution}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* 📜 RIGHT BLOCK: PREMIUM CREDENTIAL MATRIX ROW */}
          <div className="col-lg-6 col-md-6 col-12">
            <div className="d-flex align-items-center gap-2.5 mb-4">
              <svg style={{ color: 'var(--accent-color)' }} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0110 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0114 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
              </svg>
              <h3 className="h6 text-white m-0 fw-bold tracking-wider text-uppercase" style={{ color: 'var(--text-main)' }}>Enterprise Credentials</h3>
            </div>

            <div className="d-flex flex-column gap-3">
              {certificationData.map((cert, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: 25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ x: 4, borderColor: 'var(--accent-color)', background: 'rgba(214,175,55,0.02)' }}
                  className="glass-card p-3.5 d-flex align-items-center position-relative overflow-hidden"
                  style={{ 
                    background: 'rgba(255, 255, 255, 0.01)',
                    border: '1px solid var(--border-glass)',
                    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
                  }}
                >
                  {/* Linear Accent Variable Border */}
                  <div className="position-absolute" style={{ top: 0, left: 0, width: '3px', height: '100%', backgroundColor: 'var(--accent-color)' }} />

                  {/* Symmetrical Icon Space Container Framework */}
                  <div 
                    className="d-flex align-items-center justify-content-center me-3 flex-shrink-0"
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '10px',
                      background: 'rgba(214, 175, 55, 0.03)',
                      border: '1px solid var(--border-glass)',
                      color: 'var(--accent-color)'
                    }}
                  >
                    {cert.type === 'management' ? (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 17.25a.75.75 0 01.75-.75h5.5a.75.75 0 010 1.5h-5.5a.75.75 0 01-.75-.75zM13.5 13.25a.75.75 0 01.75-.75h5.5a.75.75 0 010 1.5h-5.5a.75.75 0 01-.75-.75z" />
                      </svg>
                    ) : (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.286z" />
                      </svg>
                    )}
                  </div>

                  {/* Text Information Parameters Elements */}
                  <div className="overflow-hidden">
                    <span className="text-uppercase font-monospace fw-bold tracking-wider" style={{ color: 'var(--accent-color)', fontSize: '0.65rem' }}>
                      {cert.status}
                    </span>
                    <h4 className="h6 text-white fw-bold mb-0.5 mt-0.5 text-truncate" style={{ color: 'var(--text-main)', fontSize: '0.88rem' }}>{cert.title}</h4>
                    <p className="small text-muted m-0 text-truncate" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Issued via: <strong style={{ color: 'var(--text-main)' }}>{cert.authority}</strong></p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Credentials;