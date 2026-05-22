import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ==========================================================================
// COMPONENT: Avant-Garde Gold Rocket Scroll Engine (Black & Gold Theme)
// DESCRIPTION: Dynamic circular scroll progress path with a high-fidelity
//              escaping custom SVG rocket engine that adapts to global theme nodes.
// ==========================================================================
const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isBlasting, setIsBlasting] = useState(false);
  const [isSystemDark, setIsSystemDark] = useState(true);

  useEffect(() => {
    const handleScrollAndThemeCalculation = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const currentScrollPosition = window.scrollY;
      
      if (totalHeight > 0) {
        setScrollProgress((currentScrollPosition / totalHeight) * 100);
      }

      // Track whether the root document contains the 'dark' utility token live
      const currentTheme = document.documentElement.classList.contains('dark');
      setIsSystemDark(currentTheme);

      // Display container widget when scrolled below 200px threshold bounds
      if (currentScrollPosition > 200) {
        setIsVisible(true);
      } else if (currentScrollPosition <= 10 && !isBlasting) {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScrollAndThemeCalculation);
    // Trigger once initially to capture current runtime configurations context
    handleScrollAndThemeCalculation();
    
    return () => window.removeEventListener('scroll', handleScrollAndThemeCalculation);
  }, [isBlasting]);

  const executeBlastOff = () => {
    if (isBlasting) return; // Block input duplication distortions

    setIsBlasting(true);

    // Dynamic fluid acceleration window viewport jump
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });

    // Synchronize flight coordinates timeout with the scroll tracking velocity duration
    setTimeout(() => {
      setIsBlasting(false);
      setIsVisible(false);
    }, 850); 
  };

  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (scrollProgress / 100) * circumference;

  return (
    <AnimatePresence>
      {isVisible && (
        <div
          className="position-fixed d-flex align-items-center justify-content-center"
          style={{
            bottom: '40px',
            right: '40px',
            width: '60px',
            height: '60px',
            zIndex: 4000,
            pointerEvents: isBlasting ? 'none' : 'auto' // Interaction block locks during active flight
          }}
        >
          {/* MAIN LUXURY CAPSULE RADIAL CONTAINER CHASSIS */}
          <motion.div
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.4 }}
            onClick={executeBlastOff}
            className="w-100 h-100 d-flex align-items-center justify-content-center position-relative"
            style={{
              cursor: 'pointer',
              borderRadius: '50%',
              background: isSystemDark ? '#050508' : '#fbf9f5',
              border: isSystemDark ? '1px solid rgba(214, 175, 55, 0.2)' : '1px solid rgba(170, 124, 17, 0.2)',
              boxShadow: isSystemDark 
                ? '0 15px 40px rgba(0,0,0,0.85), inset 0 2px 4px rgba(255,255,255,0.02)' 
                : '0 15px 35px rgba(170,124,17,0.1), inset 0 2px 4px rgba(255,255,255,0.8)',
              transition: 'background 0.3s, border-color 0.3s, box-shadow 0.3s'
            }}
          >
            {/* SVG REAL-TIME GRADIENT PROGRESS RING CIRCLE TRACK */}
            <svg className="position-absolute" width="60" height="60" style={{ transform: 'rotate(-90deg)' }}>
              <circle 
                cx="30" 
                cy="30" 
                r={radius} 
                fill="transparent" 
                stroke={isSystemDark ? 'rgba(214, 175, 55, 0.03)' : 'rgba(170, 124, 17, 0.03)'} 
                strokeWidth="3.5"
              />
              <motion.circle 
                cx="30" 
                cy="30" 
                r={radius} 
                fill="transparent" 
                stroke={isSystemDark ? '#d4af37' : '#aa7c11'} 
                strokeWidth="3.5"
                strokeDasharray={circumference}
                animate={{ strokeDashoffset: strokeDashoffset }}
                transition={{ type: "tween", ease: "easeOut" }}
                strokeLinecap="round"
                style={{ filter: isSystemDark ? 'drop-shadow(0 0 5px rgba(214,175,55,0.4))' : 'none' }}
              />
            </svg>

            {/* 🔥 HIGH-FIDELITY ESCAPING CUSTOM VECTOR SVG ROCKET ENGINE */}
            <motion.div
              style={{ 
                zIndex: 10,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                width: '24px',
                height: '24px'
              }}
              // Multi-stage velocity physics path mapping definitions
              animate={isBlasting ? {
                y: -750, // Shoots straight layout boundaries cleanly up
                scale: [1, 1.25, 0.7],
                opacity: [1, 1, 0]
              } : {
                y: [0, -4, 0] // Soft infinite continuous hovering baseline
              }}
              transition={isBlasting ? {
                duration: 0.85,
                ease: [0.4, 0, 0.2, 1] // Aggressive snap execution curve
              } : {
                repeat: Infinity,
                duration: 1.8,
                ease: "easeInOut"
              }}
            >
              {/* Premium Highly-Polished Symmetrical Rocket SVG */}
              <svg 
                width="24" 
                height="24" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke={isSystemDark ? '#d4af37' : '#aa7c11'} 
                strokeWidth="2.2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
                style={{ transition: 'stroke 0.3s' }}
              >
                <path d="M4.5 16.5c-1.5 1.25-2.5 3.5-2.5 3.5s2.25-1 3.5-2.5M19.5 7.5c1.5-1.25 2.5-3.5 2.5-3.5s-2.25 1-3.5 2.5" />
                <path d="M12 2s5 2 7 7-2 11-7 13c-5-2-9-8-7-13s7-7 7-7z" />
                <path d="M9 15l3-3 3 3" />
              </svg>
              
              {/* Luxury Liquid-Gold Flame Thrust Exhaust Array (Active during flight triggers) */}
              {isBlasting && (
                <motion.div 
                  initial={{ opacity: 0, scaleY: 0.3 }}
                  animate={{ opacity: [1, 0.6, 0], scaleY: [1, 1.5, 0.5] }}
                  className="position-absolute"
                  style={{
                    bottom: '-16px',
                    width: '6px',
                    height: '22px',
                    background: isSystemDark 
                      ? 'linear-gradient(to bottom, #d4af37, rgba(214,175,55,0))' 
                      : 'linear-gradient(to bottom, #aa7c11, rgba(170,124,17,0))',
                    transformOrigin: 'top center',
                    filter: 'blur(1px)',
                    zIndex: -1
                  }}
                />
              )}
            </motion.div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ScrollToTop;