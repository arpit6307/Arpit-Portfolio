import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

// ==========================================================================
// COMPONENT: Avant-Garde Cyber Command Shell (Terminal Simulator)
// DESCRIPTION: Interactive command-line simulation engine supporting luxury
//              theme context toggles and automated falling gold matrix streams.
// ==========================================================================
const Terminal = () => {
  const [input, setInput] = useState('');
  const [isMatrixActive, setIsMatrixActive] = useState(false);
  const [history, setHistory] = useState([
    { command: 'system.init()', output: 'arpit-kernel v2.1.6 successfully initialized. Type "help" to view executable matrix protocols.' }
  ]);
  
  const terminalEndRef = useRef(null);
  const consoleAreaRef = useRef(null);

  // Smooth auto-scroll tracking engine for continuous outputs logs
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history, isMatrixActive]);

  // Handle continuous golden matrix code fall generator loop intervals
  useEffect(() => {
    if (!isMatrixActive) return;

    const matrixInterval = setInterval(() => {
      const hexTokens = '0123456789ABCDEF⚡⚡💎💻🚀🔥';
      let rowString = '';
      for (let i = 0; i < 6; i++) {
        rowString += hexTokens.charAt(Math.floor(Math.random() * hexTokens.length)) + ' ';
      }
      
      setHistory(prev => [
        ...prev.slice(-30), // Slices top buffers to prevent infinity crash overflows
        { command: 'matrix.stream()', output: `[CORE STREAM]: ${rowString} DECRYPTING ASSETS CONTROLS...` }
      ]);
    }, 120);

    return () => clearInterval(matrixInterval);
  }, [isMatrixActive]);

  // Terminal Script Core Computation Switches Logic
  const handleCommandSubmit = (e) => {
    e.preventDefault();
    const trimmedInput = input.trim().toLowerCase();
    let response = '';

    if (trimmedInput === '') return;

    if (isMatrixActive) {
      if (trimmedInput === 'stop' || trimmedInput === 'exit') {
        setIsMatrixActive(false);
        setHistory([{ command: 'matrix.terminate()', output: 'Matrix feed core shutdown completed. System operational.' }]);
        setInput('');
        return;
      }
    }

    switch (trimmedInput) {
      case 'help':
        response = 'AVAILABLE SYSTEM PROTOCOLS:\n  > about    - Summarized biographical matrix profiles.\n  > skills   - Active enterprise technology asset listings.\n  > matrix   - Execute continuous digital gold falling streams.\n  > clear    - Flush and clear terminal logs memory arrays.\n  > contact  - Trigger live end-point pipeline references.';
        break;
      case 'about':
        response = 'IDENTITY: Arpit Singh Yadav\nSECTOR  : Full-Stack Cloud Systems Developer\nLOCALITY: Lucknow, Uttar Pradesh, India 🇮🇳\nOBJECTIVE: Designing robust frontend modules coupled with real-time Firebase databases.';
        break;
      case 'skills':
        response = 'CORE FRAMEWORK ARRAYS:\n  - Frontend Core : React.js (Vite Engine), Tailwind CSS, Bootstrap Matrix\n  - Cloud Services: Firebase Datastore Clusters, Real-time Authentication\n  - Media Systems : Cloudinary CDN Optimization Pipelines\n  - Architecture  : Git Workflow Management, Distributed Version Controls';
        break;
      case 'matrix':
        setIsMatrixActive(true);
        setInput('');
        return;
      case 'contact':
        response = 'INITIALIZING SYSTEM HANDSHAKE PROTOCOLS... Please execute scrolling adjustments down to register active form inputs directly!';
        break;
      case 'clear':
        setHistory([]);
        setInput('');
        return;
      default:
        response = `Handshake error: Command "${input}" not registered. Type "help" for valid execution pipelines.`;
    }

    setHistory([...history, { command: trimmedInput, output: response }]);
    setInput('');
  };

  return (
    <section 
      id="terminal" 
      className="py-5 px-3 position-relative overflow-hidden" 
      style={{ background: 'var(--bg-primary)', borderTop: '1px solid var(--border-glass)' }}
    >
      <div className="container">
        
        {/* Component Title Module Header (Professional Vector Layout) */}
        <div className="mb-4 d-flex align-items-center justify-content-between flex-wrap gap-3">
          <div>
            <h3 className="h6 text-white fw-bold d-flex align-items-center gap-2 m-0" style={{ color: 'var(--text-main)' }}>
              <svg style={{ color: 'var(--accent-color)' }} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h16.5A2.25 2.25 0 0022.5 18V6A2.25 2.25 0 0020.25 3.75H3.75A2.25 2.25 0 001.5 6v12a2.25 2.25 0 002.25 2.25z" />
              </svg>
              Core Kernel Console Simulator
            </h3>
            <p className="small m-0 mt-1" style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Interact directly with my local system directories via secure script protocols.</p>
          </div>
          
          {isMatrixActive && (
            <motion.span 
              animate={{ opacity: [1, 0.4, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="badge font-monospace text-dark px-2.5 py-1"
              style={{ background: 'var(--accent-color)', fontSize: '0.68rem', fontWeight: '700' }}
            >
              ⌨️ TYPE 'STOP' TO EXIT MATRIX STREAM
            </motion.span>
          )}
        </div>

        {/* 💻 THE ULTRA-LUXURY GLASS TERMINAL CASE FRAME WORK */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-100 overflow-hidden glass-card"
          style={{
            borderRadius: '16px',
            border: '1px solid var(--border-glass)',
            boxShadow: '0 20px 50px rgba(0,0,0,0.8)',
            background: 'rgba(5, 5, 8, 0.5)'
          }}
        >
          {/* Terminal Top Window Title Bar Decoration */}
          <div 
            className="d-flex align-items-center justify-content-between px-3 py-2.5" 
            style={{ 
              background: 'rgba(214, 175, 55, 0.02)', 
              borderBottom: '1px solid var(--border-glass)' 
            }}
          >
            {/* Mac Dot Triple Nodes */}
            <div className="d-flex gap-1.5">
              <span className="rounded-circle d-inline-block" style={{ width: '10px', height: '10px', background: '#ff5f56', opacity: 0.8 }} />
              <span className="rounded-circle d-inline-block" style={{ width: '10px', height: '10px', background: '#ffbd2e', opacity: 0.8 }} />
              <span className="rounded-circle d-inline-block" style={{ width: '10px', height: '10px', background: '#27c93f', opacity: 0.8 }} />
            </div>
            
            {/* Center Dynamic Label Prompt */}
            <span className="font-monospace small" style={{ fontSize: '0.75rem', color: 'var(--accent-color)', fontWeight: '600', letterSpacing: '0.5px' }}>
              arpit@kernel-nodes:~{isMatrixActive ? '/matrix_stream' : ''}
            </span>
            
            <div style={{ width: '38px' }} />
          </div>

          {/* Terminal Operational Text Logs Display Console Area */}
          <div 
            ref={consoleAreaRef}
            className="p-3" 
            style={{ 
              minHeight: '280px', 
              maxHeight: '420px', 
              overflowY: 'auto', 
              fontFamily: 'monospace', 
              fontSize: '0.85rem', 
              lineHeight: '1.7' 
            }}
          >
            {history.map((item, index) => (
              <div key={index} className="mb-2.5">
                <div style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>
                  <span style={{ color: 'var(--accent-color)', fontWeight: '700' }}>arpit-dev:~$</span> {item.command}
                </div>
                <div 
                  className="ps-3 mt-0.5" 
                  style={{ 
                    whiteSpace: 'pre-wrap', 
                    color: item.command.includes('matrix') ? 'var(--accent-color)' : 'var(--text-main)',
                    fontWeight: item.command.includes('matrix') ? '600' : '400',
                    opacity: item.command.includes('matrix') ? 0.95 : 0.85
                  }}
                >
                  {item.output}
                </div>
              </div>
            ))}
            
            {/* Live Interactive Text Input Element Inline Prompt Form */}
            <form onSubmit={handleCommandSubmit} className="d-flex align-items-center mt-3">
              <span className="me-2 fw-bold" style={{ color: 'var(--accent-color)' }}>arpit-dev:~$</span>
              <input 
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-grow-1 bg-transparent border-0 p-0 text-white outline-none"
                style={{ 
                  outline: 'none', 
                  boxShadow: 'none',
                  caretColor: 'var(--accent-color)',
                  color: 'var(--text-main)',
                  fontWeight: '600'
                }}
                autoFocus
                placeholder={isMatrixActive ? "type 'stop' to pause loop..." : "type 'help' to unlock system..."}
              />
            </form>
            
            <div ref={terminalEndRef} />
          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default Terminal;