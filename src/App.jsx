import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './pages/Hero';
import About from './pages/About';
import Credentials from './pages/Credentials';
import Projects from './pages/Projects';
import Terminal from './components/Terminal';
import Contact from './pages/Contact';
import Footer from './components/Footer';
import AdminDashboard from './pages/AdminDashboard';
import ScrollToTop from './components/ScrollToTop';

// Import Skeleton Framework Modules
import { HeroSkeleton, InfoSkeleton, ProjectsSkeleton } from './components/SkeletonLoader';
import './App.css';

function App() {
  const [isAdminRoute, setIsAdminRoute] = useState(false);
  const [globalLoading, setGlobalLoading] = useState(true);

  // 1. GLOBAL FIX: Force browser to stay at absolute top on hard refresh/reload
  useEffect(() => {
    // Browser ki automatic scroll-back memory ko block karo
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    // Website load hote hi direct absolute top (Home) par scroll target fix karo
    window.scrollTo(0, 0);

    // Agar URL ke end mein pehle se #contact ya koi aur hash reh gaya ho, toh use safe clean kar do
    if (window.location.hash && window.location.hash !== '#admin') {
      window.history.replaceState(null, null, ' ');
    }
  }, []);

  // 2. Pipeline: Track URL hash change to handle Admin Dashboard switches
  useEffect(() => {
    const handleHashRouteChange = () => {
      if (window.location.hash === '#admin') {
        setIsAdminRoute(true);
      } else {
        setIsAdminRoute(false);
      }
    };

    handleHashRouteChange();
    window.addEventListener('hashchange', handleHashRouteChange);
    return () => window.removeEventListener('hashchange', handleHashRouteChange);
  }, []);

  // 3. Pipeline: Simulate YouTube-Style Data Load latency on initial mount
  useEffect(() => {
    const loaderTimer = setTimeout(() => {
      setGlobalLoading(false);
    }, 2500); // 2.5 seconds optimization window latency

    return () => clearTimeout(loaderTimer);
  }, []);

  return (
    <>
      {isAdminRoute ? (
        <AdminDashboard />
      ) : (
        <>
          {/* Header Navigation UI */}
          <Navbar />
          
          <main style={{ minHeight: '100vh', background: '#0a0f1d' }}>
            {globalLoading ? (
              // Display YouTube-style Skeleton while loading simulation runs
              <div style={{ paddingTop: '100px' }}>
                <HeroSkeleton />
                <InfoSkeleton />
                <ProjectsSkeleton />
              </div>
            ) : (
              // Render production gradient components live after loading finishes
              <>
                <Hero />
                <About />
                <Credentials />
                <Projects />
                <Terminal />
                <Contact />
              </>
            )}
          </main>

          {/* Footer & Scroll Utilities */}
          <Footer />
          <ScrollToTop />
        </>
      )}
    </>
  );
}

export default App;