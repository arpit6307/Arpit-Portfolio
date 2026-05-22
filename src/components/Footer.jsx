import React from 'react';

// ==========================================================================
// COMPONENT: Avant-Garde Luxury Footer (Gold Matrix Synced)
// DESCRIPTION: Displays social matrix indexes, updated navigation lines, 
//              operating metadata, and custom signature layout text fields.
// ==========================================================================
const Footer = ({ isDarkMode = true }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer 
      className="py-5 px-3" 
      style={{ 
        background: 'var(--bg-primary)', 
        borderTop: '1px solid var(--border-glass)',
        position: 'relative',
        zIndex: 10
      }}
    >
      <div className="container">
        <div className="row gy-4 justify-content-between align-items-start">
          
          {/* 🏷️ LEFT COLUMN: BRAND LOGO METRICS & ACTIVE LOCATION DECK */}
          <div className="col-lg-4 col-md-6 text-center text-md-start">
            <div className="d-flex align-items-center justify-content-center justify-content-md-start mb-3">
              
              {/* Custom Symmetrical Hex Gold SVG Icon */}
              <svg className="me-2 flex-shrink-0" width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 3L28 10V22L16 29L4 22V10L16 3Z" stroke="var(--accent-color)" strokeWidth="1.5"/>
                <path d="M11 13L16 8L21 13" stroke="var(--accent-color)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="16" cy="16" r="2" fill="var(--accent-color)" />
              </svg>
              
              <span className="fw-bold fs-5 font-monospace" style={{ letterSpacing: '0.5px' }}>
                <span style={{ color: 'var(--text-main)', fontWeight: '700' }}>arpit</span>
                <span style={{ color: 'var(--accent-color)', fontWeight: '800' }}>.dev</span>
              </span>
            </div>
            
            <p className="small mb-4" style={{ color: 'var(--text-muted)', maxWidth: '320px', lineHeight: '1.6', fontSize: '0.85rem' }}>
              Building scalable, optimized enterprise applications using premium clean architecture frameworks and live database pipelines.
            </p>
            
            {/* Professional Vector Location Radar Tracker (Bypasses crude emoji) */}
            <div className="d-flex align-items-center justify-content-center justify-content-md-start gap-2 mt-2" style={{ color: 'var(--text-muted)' }}>
              <span 
                className="spinner-grow spinner-grow-sm" 
                role="status" 
                style={{ width: '6px', height: '6px', animationDuration: '1.2s', backgroundColor: 'var(--accent-color)' }}
              ></span>
              <span className="font-monospace fw-bold tracking-wider" style={{ fontSize: '0.72rem' }}>
                OPERATIONAL NODE: <span style={{ color: 'var(--text-main)' }}>LUCKNOW, IN</span>
              </span>
            </div>
          </div>

          {/* 🔗 CENTER COLUMN: PIPELINES MAPPING ROUTING ARRAYS */}
          <div className="col-lg-3 col-md-6 text-center text-md-start">
            <h5 className="small fw-bold mb-3 font-monospace tracking-widest text-uppercase" style={{ color: 'var(--accent-color)', fontSize: '0.75rem' }}>Quick Pipelines</h5>
            <ul className="list-unstyled d-flex flex-column gap-2.5 m-0">
              {['Home', 'About', 'Credentials', 'Projects', 'Contact'].map((link) => (
                <li key={link}>
                  <a 
                    href={`#${link.toLowerCase()}`} 
                    className="text-decoration-none small font-monospace tracking-wide"
                    style={{ color: 'var(--text-muted)', fontSize: '0.78rem', transition: 'color 0.2s' }}
                    onMouseEnter={(e) => e.target.style.color = 'var(--accent-color)'}
                    onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
                  >
                    <span style={{ color: 'var(--accent-color)', opacity: 0.4 }} className="me-1">&rsaquo;</span> {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 🌐 RIGHT COLUMN: PREMIUM NETWORK CONNECTIONS GLASS TARGETS */}
          <div className="col-lg-3 col-md-12 text-center text-lg-start">
            <h5 className="small fw-bold mb-3 font-monospace tracking-widest text-uppercase" style={{ color: 'var(--accent-color)', fontSize: '0.75rem' }}>Index Networks</h5>
            <div className="d-flex justify-content-center justify-content-lg-start gap-2.5 flex-wrap">
              
              {/* GitHub Connection */}
              <a 
                href="#github" 
                className="d-flex align-items-center justify-content-center glass-card" 
                style={{ width: '38px', height: '38px', borderRadius: '10px', border: '1px solid var(--border-glass)', background: 'rgba(255,255,255,0.01)', transition: 'all 0.3s' }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--accent-color)'; e.currentTarget.style.boxShadow = '0 0 10px var(--accent-glow)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border-glass)'; e.currentTarget.style.boxShadow = 'none'; }}
              >
                <i className="bi bi-github" style={{ color: 'var(--text-main)', fontSize: '1.05rem' }}></i>
              </a>

              {/* LinkedIn Connection */}
              <a 
                href="#linkedin" 
                className="d-flex align-items-center justify-content-center glass-card" 
                style={{ width: '38px', height: '38px', borderRadius: '10px', border: '1px solid var(--border-glass)', background: 'rgba(255,255,255,0.01)', transition: 'all 0.3s' }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--accent-color)'; e.currentTarget.style.boxShadow = '0 0 10px var(--accent-glow)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border-glass)'; e.currentTarget.style.boxShadow = 'none'; }}
              >
                <i className="bi bi-linkedin" style={{ color: 'var(--text-main)', fontSize: '1.05rem' }}></i>
              </a>

              {/* Twitter/X Connection */}
              <a 
                href="#twitter" 
                className="d-flex align-items-center justify-content-center glass-card" 
                style={{ width: '38px', height: '38px', borderRadius: '10px', border: '1px solid var(--border-glass)', background: 'rgba(255,255,255,0.01)', transition: 'all 0.3s' }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--accent-color)'; e.currentTarget.style.boxShadow = '0 0 10px var(--accent-glow)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border-glass)'; e.currentTarget.style.boxShadow = 'none'; }}
              >
                <i className="bi bi-twitter-x" style={{ color: 'var(--text-main)', fontSize: '1.05rem' }}></i>
              </a>

            </div>
          </div>

        </div>

        {/* Universal Line Grid Separator */}
        <hr className="my-4" style={{ borderColor: 'var(--border-glass)', opacity: 0.3 }} />

        {/* 🏆 BOTTOM ROW DECK: RIGHTS METRICS & CUSTOM CREDITS SIGNATURE */}
        <div className="row text-center text-md-between align-items-center small font-monospace" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          
          <div className="col-md-4 text-center text-md-start mb-2 mb-md-0">
            <span>&copy; {currentYear} arpit.dev. All rights reserved.</span>
          </div>
          
          {/* 🔥 THE SPECIAL ARPIT SINGH YADAV SIGNATURE ROW CORE */}
          <div className="col-md-4 text-center mb-2 mb-md-0 d-flex align-items-center justify-content-center gap-1">
            <span>developed with</span> 
            <svg className="text-danger animate-pulse" width="12" height="12" viewBox="0 0 24 24" fill="currentColor" style={{ filter: 'drop-shadow(0 0 4px rgba(255,0,0,0.4))' }}>
              <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
            </svg>
            <span style={{ color: 'var(--text-main)', fontWeight: '700' }}>arpit singh yadav</span>
          </div>

          <div className="col-md-4 text-center text-md-end">
            <span style={{ color: 'var(--accent-color)', fontWeight: '600' }}>Premium Symmetrical Framework</span>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;