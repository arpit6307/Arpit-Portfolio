import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { db } from '../firebase'; 
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

// ==========================================================================
// COMPONENT: Luxury Contact Command Center (Gold Vibe Connected)
// DESCRIPTION: Production code linked to EmailJS, Firebase, and Telegram API.
//              Maintains structural dark/light visibility layout properties.
// ==========================================================================
const Contact = ({ isDarkMode = true }) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (!window.location.hash || window.location.hash === '#contact') {
      window.scrollTo(0, 0);
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      return;
    }

    try {
      // PIPELINE I: Save Data to Firebase Firestore Database
      const messagesCollection = collection(db, 'messages');
      await addDoc(messagesCollection, {
        name: formData.name,
        email: formData.email,
        message: formData.message,
        timestamp: serverTimestamp()
      });

      // PIPELINE II: Dispatch Email via EmailJS
      const emailjsServiceId = "service_cilo6mb";
      const emailjsTemplateId = "template_7s95f6v";
      const emailjsPublicKey = "vZRdVM2MkaXYS_9xA";

      await emailjs.send(
        emailjsServiceId,
        emailjsTemplateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          to_name: "Arpit Singh Yadav"
        },
        emailjsPublicKey
      );

      // PIPELINE III: Trigger Instant Phone Notification (Telegram Gateway)
      const telegramBotToken = "8389876422:AAF4yUgiyxseyJghg9L7qF3×TeL7Ul2rN1Y";
      const telegramChatId = "7490805299";
      const alertMessage = `🔥 *New Portfolio Inquiry!*\n\n👤 *Name:* ${formData.name}\n📧 *Email:* ${formData.email}\n💬 *Message:* ${formData.message}`;

      await fetch(`https://api.telegram.org/bot${telegramBotToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: telegramChatId,
          text: alertMessage,
          parse_mode: 'Markdown'
        })
      });

      setStatus('success');
      setFormData({ name: '', email: '', message: '' });

    } catch (error) {
      console.error("Infrastructure Sync Error Matrix Exception:", error);
      setStatus('server-error');
    }
  };

  return (
    <section 
      id="contact" 
      className="py-5 px-3 position-relative overflow-hidden" 
      style={{ background: 'var(--bg-primary)', borderTop: '1px solid var(--border-glass)' }}
    >
      {/* Structural Tech Symmetrical Dot Grids */}
      <div 
        className="position-absolute w-100 h-100 top-0 start-0"
        style={{
          opacity: 0.03,
          backgroundImage: 'radial-gradient(var(--accent-color) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          zIndex: 0
        }}
      />

      <div className="container py-4 position-relative" style={{ zIndex: 10 }}>
        
        {/* Section Heading Deck */}
        <div className="text-center mb-5">
          <div className="d-inline-flex align-items-center gap-2 mb-2">
            <svg style={{ color: 'var(--accent-color)' }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
            </svg>
            <span className="text-uppercase font-monospace tracking-wider small fw-bold" style={{ color: 'var(--accent-color)', fontSize: '0.75rem' }}>Secure Link</span>
          </div>
          <h2 className="display-6 fw-bold tracking-tight" style={{ color: 'var(--text-main)' }}>
            Let's Secure A <span style={{ color: 'var(--accent-color)', textShadow: '0 0 15px var(--accent-glow)' }}>Partnership</span>
          </h2>
          <p className="mx-auto mt-2 small" style={{ color: 'var(--text-muted)', maxWidth: '500px' }}>
            Enterprise architectures aur project modules sync karne ke liye inputs execute karein. Direct live alerts operational hubs par redirect honge.
          </p>
        </div>

        <div className="row justify-content-center">
          <div className="col-xl-7 col-lg-8 col-md-10 col-12">
            
            {/* Elegant Luxury Glassmorphic Form Card ケース */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              className="glass-card p-4 p-md-5"
              style={{ background: 'rgba(255, 255, 255, 0.005)', border: '1px solid var(--border-glass)', borderRadius: '24px' }}
            >
              <form onSubmit={handleSubmit}>
                <div className="row g-4">
                  
                  {/* Name Input Component Field */}
                  <div className="col-md-6 col-12">
                    <label className="form-label small fw-bold tracking-wider font-monospace" style={{ color: 'var(--text-muted)', fontSize: '0.68rem' }}>YOUR NAME OR COMPANY</label>
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="form-control bg-transparent py-2.5 px-3 rounded-3" 
                      style={{ transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)' }}
                      placeholder="Arpit's Client"
                      disabled={status === 'sending'}
                      autoComplete="off"
                    />
                  </div>

                  {/* Email Input Component Field */}
                  <div className="col-md-6 col-12">
                    <label className="form-label small fw-bold tracking-wider font-monospace" style={{ color: 'var(--text-muted)', fontSize: '0.68rem' }}>EMAIL ADDRESS VECTOR</label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="form-control bg-transparent py-2.5 px-3 rounded-3" 
                      placeholder="client@company.com"
                      disabled={status === 'sending'}
                      autoComplete="off"
                    />
                  </div>

                  {/* Message Input Component Area */}
                  <div className="col-12">
                    <label className="form-label small fw-bold tracking-wider font-monospace" style={{ color: 'var(--text-muted)', fontSize: '0.68rem' }}>PROJECT DESCRIPTION ABSTRACT SPECS</label>
                    <textarea 
                      name="message"
                      rows="4" 
                      value={formData.message}
                      onChange={handleChange}
                      className="form-control bg-transparent py-2.5 px-3 rounded-3" 
                      placeholder="Describe your system requirements, cloud constraints or architectural objectives..."
                      disabled={status === 'sending'}
                    ></textarea>
                  </div>

                  {/* Submit Button & Real-time Processing Logs */}
                  <div className="col-12 text-center mt-4">
                    <button 
                      type="submit" 
                      className="btn px-5 py-2.5 font-monospace text-dark rounded-pill fw-bold"
                      style={{
                        background: 'var(--accent-gradient)',
                        boxShadow: '0 4px 20px var(--accent-glow)',
                        fontSize: '0.8rem',
                        letterSpacing: '0.5px',
                        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
                      }}
                      disabled={status === 'sending'}
                      onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
                      onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                    >
                      {status === 'sending' ? (
                        <span><i className="bi bi-arrow-repeat spin me-2"></i> Deploying Packets...</span>
                      ) : 'Secure Connection'}
                    </button>

                    {/* DYNAMIC METRIC STATUS MESSAGES POOLS (ZERO EMOJIS) */}
                    <div className="mt-3.5">
                      {status === 'success' && (
                        <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className="small fw-bold d-flex align-items-center justify-content-center gap-1.5" style={{ color: 'var(--accent-color)' }}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                          Data layers deployed. Telegram gateway notify and email transmission synchronized.
                        </motion.div>
                      )}
                      {status === 'error' && (
                        <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className="text-danger small fw-bold d-flex align-items-center justify-content-center gap-1.5">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                          Validation failure. Please populate all required token inputs!
                        </motion.div>
                      )}
                      {status === 'server-error' && (
                        <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className="text-warning small fw-bold d-flex align-items-center justify-content-center gap-1.5">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                          Infrastructure Handshake Exception. Check active channel authorization credentials.
                        </motion.div>
                      )}
                    </div>

                  </div>
                </div>
              </form>
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;