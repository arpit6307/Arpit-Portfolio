import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ==========================================================================
// COMPONENT: Ultra-Premium Floating Navbar (Redesigned with Gold Theme Matrix)
// DESCRIPTION: Retains luxury capsule shape, injects bottom-to-top mobile menu draw,
//              and features the native Day/Night toggle control perfectly integrated.
// ==========================================================================
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true); 
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sync theme changes with global HTML document layout trees
  const activateThemeToggle = () => {
    const nextThemeState = !isDarkMode;
    setIsDarkMode(nextThemeState);
    if (nextThemeState) {
      document.documentElement.classList.add('dark');
      document.body.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('dark');
    }
  };

  const navItems = ['Home', 'About', 'Credentials', 'Projects', 'Contact'];

  return (
    <>
      {/* 💻 MAIN CAPSULE DESKTOP & MOBILE WRAPPER DECK */}
      <motion.nav 
        initial={{ y: -100, x: "-50%", opacity: 0 }}
        animate={{ y: 0, x: "-50%", opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="navbar navbar-expand-lg fixed-top px-4"
        style={{
          width: '92%',
          maxWidth: '1250px',
          left: '50%',
          top: '20px',
          borderRadius: '50px',
          background: scrolled 
            ? (isDarkMode ? 'rgba(5, 5, 8, 0.9)' : 'rgba(251, 249, 245, 0.9)') 
            : (isDarkMode ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.02)'),
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: isDarkMode ? '1px solid rgba(214, 175, 55, 0.25)' : '1px solid rgba(170, 124, 17, 0.25)',
          boxShadow: scrolled ? '0 10px 30px rgba(214, 175, 55, 0.08)' : 'none',
          transition: 'background 0.3s ease, border 0.3s ease, box-shadow 0.3s ease',
          zIndex: 3000
        }}
      >
        <div className="container-fluid d-flex justify-content-between align-items-center flex-nowrap p-0">
          
          {/* Logo Brand Platform */}
          <a className="navbar-brand d-flex align-items-center fw-bold fs-5 m-0" href="#home" style={{ letterSpacing: '0.5px' }}>
            <svg className="me-2 flex-shrink-0" width="26" height="26" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M16 3L28 10V22L16 29L4 22V10L16 3Z" stroke={isDarkMode ? '#d4af37' : '#aa7c11'} strokeWidth="1.5"/>
              <path d="M11 13L16 8L21 13" stroke={isDarkMode ? '#d4af37' : '#aa7c11'} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M11 19L16 24L21 19" stroke={isDarkMode ? '#f8f9fa' : '#111622'} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="16" cy="16" r="2.5" fill="#d4af37" />
            </svg>
            <span style={{ color: isDarkMode ? '#f8f9fa' : '#111622', fontWeight: '700' }}>arpit</span>
            <span style={{ color: isDarkMode ? '#d4af37' : '#aa7c11', fontWeight: '800', textShadow: '0 0 8px rgba(214, 175, 55, 0.3)' }}>.dev</span>
          </a>

          {/* Center Links (Desktop Version only) */}
          <div className="collapse navbar-collapse justify-content-center d-none d-lg-flex" id="navbarNav">
            <ul className="navbar-nav gap-3">
              {navItems.map((item) => (
                <li className="nav-item" key={item}>
                  <a 
                    className="nav-link text-uppercase px-2" 
                    href={`#${item.toLowerCase()}`}
                    style={{
                      color: isDarkMode ? 'rgba(248, 249, 25a, 0.7)' : 'rgba(17, 22, 34, 0.7)',
                      fontSize: '0.78rem',
                      fontWeight: '600',
                      letterSpacing: '1px',
                      transition: 'color 0.2s'
                    }}
                    onMouseEnter={(e) => e.target.style.color = isDarkMode ? '#d4af37' : '#aa7c11'}
                    onMouseLeave={(e) => e.target.style.color = isDarkMode ? '#f8f9fa' : '#111622'}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Interface Controls (Desktop Display layout) */}
          <div className="d-flex align-items-center gap-2 gap-sm-3">
            
            {/* Nate Donato Engine - Desktop Holder */}
            <div className="theme-toggle-wrapper flex-shrink-0 d-none d-lg-block">
              <div className={`outerBorder ${isDarkMode ? 'outer-active' : ''}`} style={{ margin: 0, transform: 'scale(0.48)', transformOrigin: 'right center' }}>
                <div onClick={activateThemeToggle} className="toggle-outer" role="button" tabIndex="0">
                  <div id="center">
                    <div className={`toggle-inner ${isDarkMode ? 'toggle-active' : ''}`}>
                      <div className="toggle-inner-overlay">
                        <div className="spot1"></div>
                        <div className="spot2"></div>
                        <div className="spot3"></div>
                      </div>
                    </div>
                    <div className="halo1"></div>
                    <div className="halo2"></div>
                    <div className="halo3"></div>
                  </div>

                  <div className={`clouds ${isDarkMode ? 'clouds-active' : ''}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" version="1.2" viewBox="0 0 170 60" width="170" height="60">
                      <g fill="#ffffff">
                        <path d="M153 65.5c-9.7 0-17.5-7.8-17.5-17.5 0-9.7 7.8-17.5 17.5-17.5 9.7 0 17.5 7.8 17.5 17.5 0 9.7-7.8 17.5-17.5 17.5z" />
                        <path d="M143 72.5c-9.7 0-17.5-7.8-17.5-17.5 0-9.7 7.8-17.5 17.5-17.5 9.7 0 17.5 7.8 17.5 17.5 0 9.7-7.8 17.5-17.5 17.5z" />
                        <path d="M159 73.5c-9.7 0-17.5-7.8-17.5-17.5 0-9.7 7.8-17.5 17.5-17.5 9.7 0 17.5 7.8 17.5 17.5 0 9.7-7.8 17.5-17.5 17.5z" />
                      </g>
                    </svg>
                  </div>
                  <div className="stars">
                    <svg xmlns="http://www.w3.org/2000/svg" version="1.2" viewBox="0 0 170 60" width="170" height="60">
                      <g fill="#ffffff">
                        <path d="m57 20l1.4 3.6 3.6 1.4-3.6 1.4-1.4 3.6-1.4-3.6-3.6-1.4 3.6-1.4z" />
                        <path d="m65 39l1.4 3.6 3.6 1.4-3.6 1.4-1.4 3.6-1.4-3.6-3.6-1.4 3.6-1.4z" />
                        <path d="m89 11l1.4 3.6 3.6 1.4-3.6 1.4-1.4 3.6-1.4-3.6-3.6-1.4 3.6-1.4z" />
                      </g>
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Console Route Node */}
            <a 
              href="#admin" 
              className="btn btn-sm px-3 py-2 rounded-pill d-flex align-items-center gap-1"
              style={{
                background: isDarkMode ? 'rgba(255, 255, 255, 0.03)' : 'rgba(0, 0, 0, 0.03)',
                border: isDarkMode ? '1px solid rgba(214, 175, 55, 0.4)' : '1px solid rgba(170, 124, 17, 0.4)',
                fontSize: '0.78rem',
                fontWeight: '700',
                color: isDarkMode ? '#d4af37' : '#aa7c11',
                letterSpacing: '0.5px',
                transition: 'all 0.3s'
              }}
            >
              <i className="bi bi-person-gear fs-6"></i> <span className="d-none d-sm-inline">Console</span>
            </a>

            {/* 📱 MOBILE HAMBURGER TOGGLE BUTTON ICON */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="btn d-inline-block d-lg-none p-1 ms-1 border-0"
              style={{ color: isDarkMode ? '#d4af37' : '#aa7c11' }}
            >
              <i className={`bi ${isMobileMenuOpen ? 'bi-x-lg' : 'bi-list'} fs-4`}></i>
            </button>

          </div>
        </div>
      </motion.nav>

      {/* 📱 CINEMATIC BOTTOM-TO-TOP MOBILE DRAWER FULL OVERLAY MENU */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{ type: "spring", bounce: 0.15, duration: 0.6 }}
            style={{
              position: 'fixed',
              bottom: 0,
              left: 0,
              right: 0,
              width: '100%',
              height: '82vh', // Sits elegantly under screen top margins
              background: isDarkMode ? 'rgba(5, 5, 8, 0.96)' : 'rgba(251, 249, 245, 0.96)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              borderTop: isDarkMode ? '1px solid rgba(214, 175, 55, 0.3)' : '1px solid rgba(170, 124, 17, 0.3)',
              borderRadius: '32px 32px 0 0',
              zIndex: 2800,
              boxShadow: '0 -15px 40px rgba(0,0,0,0.4)',
              padding: '40px 30px'
            }}
            className="d-flex flex-column justify-content-between d-lg-none"
          >
            {/* Top Close Drag Indicator Line */}
            <div className="mx-auto" style={{ width: '40px', height: '4px', background: 'rgba(214,175,55,0.2)', borderRadius: '10px', marginTop: '-15px', marginBottom: '25px' }} />

            {/* Vertical Link Navigation Arrays */}
            <div className="d-flex flex-column align-items-center gap-4 mt-2">
              {navItems.map((item, index) => (
                <motion.a
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-decoration-none text-uppercase fw-bold"
                  style={{
                    fontSize: '1.25rem',
                    letterSpacing: '1.5px',
                    color: isDarkMode ? '#f8f9fa' : '#111622'
                  }}
                  whileTap={{ scale: 0.95, color: '#d4af37' }}
                >
                  {item}
                </motion.a>
              ))}
            </div>

            {/* 🔥 LOWER FOOTER INTERACTION ZONE: NATE DONATO ENGINE SITUATED AT BOTTOM OF DRAWER */}
            <div className="d-flex flex-column align-items-center gap-3 border-top pt-4" style={{ borderColor: 'rgba(214,175,55,0.1)' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: '700', letterSpacing: '1px', color: isDarkMode ? '#d4af37' : '#aa7c11' }} className="text-uppercase">Switch Core Theme</span>
              
              <div className="theme-toggle-wrapper-mobile">
                <div className={`outerBorder ${isDarkMode ? 'outer-active' : ''}`} style={{ transform: 'scale(0.6)' }}>
                  <div onClick={activateThemeToggle} className="toggle-outer" role="button" tabIndex="0">
                    <div id="center">
                      <div className={`toggle-inner ${isDarkMode ? 'toggle-active' : ''}`}>
                        <div className="toggle-inner-overlay">
                          <div className="spot1"></div>
                          <div className="spot2"></div>
                          <div className="spot3"></div>
                        </div>
                      </div>
                      <div className="halo1"></div>
                      <div className="halo2"></div>
                      <div className="halo3"></div>
                    </div>

                    <div className={`clouds ${isDarkMode ? 'clouds-active' : ''}`}>
                      <svg xmlns="http://www.w3.org/2000/svg" version="1.2" viewBox="0 0 170 60" width="170" height="60">
                        <g fill="#ffffff">
                          <path d="M153 65.5c-9.7 0-17.5-7.8-17.5-17.5 0-9.7 7.8-17.5 17.5-17.5 9.7 0 17.5 7.8 17.5 17.5 0 9.7-7.8 17.5-17.5 17.5z" />
                          <path d="M143 72.5c-9.7 0-17.5-7.8-17.5-17.5 0-9.7 7.8-17.5 17.5-17.5 9.7 0 17.5 7.8 17.5 17.5 0 9.7-7.8 17.5-17.5 17.5z" />
                          <path d="M159 73.5c-9.7 0-17.5-7.8-17.5-17.5 0-9.7 7.8-17.5 17.5-17.5 9.7 0 17.5 7.8 17.5 17.5 0 9.7-7.8 17.5-17.5 17.5z" />
                        </g>
                      </svg>
                    </div>
                    <div className="stars">
                      <svg xmlns="http://www.w3.org/2000/svg" version="1.2" viewBox="0 0 170 60" width="170" height="60">
                        <g fill="#ffffff">
                          <path d="m57 20l1.4 3.6 3.6 1.4-3.6 1.4-1.4 3.6-1.4-3.6-3.6-1.4 3.6-1.4z" />
                          <path d="m65 39l1.4 3.6 3.6 1.4-3.6 1.4-1.4 3.6-1.4-3.6-3.6-1.4 3.6-1.4z" />
                          <path d="m89 11l1.4 3.6 3.6 1.4-3.6 1.4-1.4 3.6-1.4-3.6-3.6-1.4 3.6-1.4z" />
                        </g>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;