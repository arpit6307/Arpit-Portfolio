import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { auth, db } from '../firebase';
import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';
import { doc, setDoc, addDoc, collection, onSnapshot, deleteDoc } from 'firebase/firestore';

// ==========================================================================
// COMPONENT: Dynamic Enterprise Admin Control Panel (Luxury Gold Theme)
// DESCRIPTION: Securely authenticates via Firebase Auth, manages master profile,
//              deploys credential milestones, and handles interactive project pin switches.
// ==========================================================================
const AdminDashboard = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  // 📝 SUB-STATE 1: Profile Customizer Content Forms
  const [profileForm, setProfileForm] = useState({
    name: '', badge: '', tagline: '', description: '', location: '', stackBadge: '', imageUrl: ''
  });
  const [profileStatus, setProfileStatus] = useState('');

  // 🎓 SUB-STATE 2: Credentials Tracker Appends Forms
  const [eduForm, setEduForm] = useState({ degree: '', specialization: '', institution: '', duration: '' });
  const [certForm, setCertForm] = useState({ title: '', authority: '', status: 'Professional Certification', type: 'management' });
  const [credStatus, setCredStatus] = useState('');
  const [globalCredentials, setGlobalCredentials] = useState({ education: [], certifications: [] });

  // 🏆 SUB-STATE 3: Projects Array Live Matrix Publisher Forms
  const [projForm, setProjForm] = useState({ title: '', description: '', category: 'Full-Stack', image: '', githubUrl: '', liveUrl: '', isPinned: false });
  const [projStatus, setProjStatus] = useState('');
  const [currentProjects, setCurrentProjects] = useState([]);

  // ==========================================================================
  // PIEPLINE 1: Track Firebase Authentication State Token Sync
  // ==========================================================================
  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      if (user) {
        setIsLoggedIn(true);
      } else {
        setIsLoggedIn(false);
      }
    });
    return unsubscribeAuth;
  }, []);

  // ==========================================================================
  // PIPELINE 2: Live Snapshot Core Real-time Listener Synced Arrays
  // ==========================================================================
  useEffect(() => {
    if (isLoggedIn) {
      // Node A: Profile Channels Fetch
      const profRef = doc(db, 'profile', 'arpit_details');
      const unsubProf = onSnapshot(profRef, (snap) => {
        if (snap.exists()) setProfileForm(snap.data());
      });

      // Node B: Stepper Credentials Milestones Fetch
      const credRef = doc(db, 'profile', 'credentials_data');
      const unsubCred = onSnapshot(credRef, (snap) => {
        if (snap.exists()) setGlobalCredentials(snap.data());
      });

      // Node C: Projects Showcase Collection Stack Fetch
      const projCollection = collection(db, 'projects');
      const unsubProj = onSnapshot(projCollection, (snap) => {
        const list = snap.docs.map(d => ({ id: d.id, ...d.data() }));
        setCurrentProjects(list);
      });

      return () => {
        unsubProf();
        unsubCred();
        unsubProj();
      };
    }
  }, [isLoggedIn]);

  // ==========================================================================
  // ACTIONS DISPATCH CORE LOGICS
  // ==========================================================================
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoginError('');
    setAuthLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      setIsLoggedIn(true);
    } catch (err) {
      console.error(err.code);
      setLoginError('Incorrect system orchestration tokens verification parameters.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setProfileStatus('saving');
    try {
      await setDoc(doc(db, 'profile', 'arpit_details'), profileForm);
      setProfileStatus('success');
      setTimeout(() => setProfileStatus(''), 3000);
    } catch (err) {
      setProfileStatus('error');
    }
  };

  const commitCredentialAsset = async (type, e) => {
    e.preventDefault();
    setCredStatus('saving');
    try {
      let updatedEdu = globalCredentials.education ? [...globalCredentials.education] : [];
      let updatedCert = globalCredentials.certifications ? [...globalCredentials.certifications] : [];

      if (type === 'education') {
        updatedEdu.push(eduForm);
        setEduForm({ degree: '', specialization: '', institution: '', duration: '' });
      } else {
        updatedCert.push(certForm);
        setCertForm({ title: '', authority: '', status: 'Professional Certification', type: 'management' });
      }

      await setDoc(doc(db, 'profile', 'credentials_data'), {
        education: updatedEdu,
        certifications: updatedCert
      });
      setCredStatus('success');
      setTimeout(() => setCredStatus(''), 3000);
    } catch (err) {
      setCredStatus('error');
    }
  };

  const clearCredentialNode = async (type, index) => {
    try {
      let updatedEdu = [...globalCredentials.education];
      let updatedCert = [...globalCredentials.certifications];

      if (type === 'education') {
        updatedEdu.splice(index, 1);
      } else {
        updatedCert.splice(index, 1);
      }

      await setDoc(doc(db, 'profile', 'credentials_data'), {
        education: updatedEdu,
        certifications: updatedCert
      });
    } catch (err) {
      console.error(err);
    }
  };

  const handleProjectPublish = async (e) => {
    e.preventDefault();
    setProjStatus('saving');
    try {
      await addDoc(collection(db, 'projects'), projForm);
      setProjForm({ title: '', description: '', category: 'Full-Stack', image: '', githubUrl: '', liveUrl: '', isPinned: false });
      setProjStatus('success');
      setTimeout(() => setProjStatus(''), 3000);
    } catch (err) {
      setProjStatus('error');
    }
  };

  const toggleProjectPinLive = async (id, currentPinState) => {
    try {
      const docRef = doc(db, 'projects', id);
      const currentlyPinnedCount = currentProjects.filter(p => p.isPinned).length;

      if (!currentPinState && currentlyPinnedCount >= 5) {
        alert('Constraint Bound Reached: Featured portfolio section limits Max 5 pinned objects!');
        return;
      }
      await setDoc(docRef, { isPinned: !currentPinState }, { merge: true });
    } catch (err) {
      console.error(err);
    }
  };

  const dropProjectDocument = async (id) => {
    if (window.confirm('Are you absolutely sure you want to purge this project record asset from live datastore?')) {
      try {
        await deleteDoc(doc(db, 'projects', id));
      } catch (err) {
        console.error(err);
      }
    }
  };

  const terminateAdminSession = async () => {
    try {
      await signOut(auth);
      setIsLoggedIn(false);
      setEmail('');
      setPassword('');
      window.location.hash = ''; 
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container min-vh-100 py-5 d-flex align-items-center justify-content-center" style={{ marginTop: '50px' }}>
      
      {/* 🔒 PHASE 1: LUXURY CENTRAL SECURITY HANDSHAKE PANEL CARD */}
      {!isLoggedIn ? (
        <div className="row justify-content-center w-100">
          <div className="col-xl-4 col-lg-5 col-md-7 col-sm-10">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} 
              animate={{ opacity: 1, scale: 1 }} 
              className="glass-card p-4 p-sm-5"
              style={{ background: 'rgba(5, 5, 8, 0.5)', borderRadius: '24px', border: '1px solid var(--border-glass)' }}
            >
              <div className="text-center mb-4">
                <div className="d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'rgba(214, 175, 55, 0.04)', border: '1px solid var(--border-glass)' }}>
                  <svg style={{ color: 'var(--accent-color)' }} width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                  </svg>
                </div>
                <h3 className="h5 text-white fw-bold tracking-tight">Console Verification</h3>
                <p className="text-white-50 small m-0">Decrypt secure arrays endpoints control nodes fields.</p>
              </div>

              <form onSubmit={handleLoginSubmit}>
                <div className="mb-3">
                  <label className="form-label text-white-50 small fw-bold tracking-wider" style={{ fontSize: '0.65rem' }}>ADMIN EMAIL IDENTIFICATION</label>
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="form-control py-2.5 rounded-3 bg-transparent text-white border-secondary" placeholder="admin@arpit.dev" disabled={authLoading} required />
                </div>
                <div className="mb-4">
                  <label className="form-label text-white-50 small fw-bold tracking-wider" style={{ fontSize: '0.65rem' }}>ACCREDITATION SECURITY TOKEN</label>
                  <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="form-control py-2.5 rounded-3 bg-transparent text-white border-secondary" placeholder="••••••••••••" disabled={authLoading} required />
                </div>

                {loginError && <p className="text-danger small fw-bold mb-3 text-center" style={{ fontSize: '0.78rem' }}><i className="bi bi-exclamation-octagon"></i> {loginError}</p>}

                <button type="submit" className="btn w-100 py-2.5 text-dark rounded-pill fw-bold" style={{ background: 'var(--accent-gradient)', fontSize: '0.85rem' }} disabled={authLoading}>
                  {authLoading ? (
                    <span><i className="bi bi-arrow-repeat spin me-2"></i> Handshaking Kernel...</span>
                  ) : 'Verify Core Integrity'}
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      ) : (
        
        /* 📊 PHASE 2: GLOBAL FULL-STACK CONTROL OPERATIONAL INTERFACE PANEL */
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="row g-4 w-100 align-self-start" style={{ marginTop: '20px' }}>
          
          {/* Main Control Panel Top Deck Header */}
          <div className="col-12 d-flex justify-content-between align-items-center border-bottom pb-3 mb-2 flex-wrap gap-3" style={{ borderColor: 'var(--border-glass)' }}>
            <div>
              <h2 className="h4 text-white fw-bold m-0" style={{ letterSpacing: '-0.3px' }}>🛠️ Enterprise Production Hub</h2>
              <p className="small text-white-50 m-0">Welcome back, Arpit. Real-time Firebase Firestore instances synced.</p>
            </div>
            <button onClick={terminateAdminSession} className="btn btn-sm btn-outline-danger px-4 py-2 rounded-pill fw-bold font-monospace" style={{ fontSize: '0.75rem' }}>Kill Active Token</button>
          </div>

          {/* 🎛️ ROW DECK BLOCK I: HERO CONFIGURATOR & MEDIA SOURCE PATHS */}
          <div className="col-xl-4 col-lg-6 col-12">
            <div className="glass-card p-4 h-100" style={{ background: 'rgba(255, 255, 255, 0.005)' }}>
              <div className="d-flex align-items-center gap-2 mb-3 border-bottom pb-2" style={{ borderColor: 'rgba(214,175,55,0.08)' }}>
                <svg style={{ color: 'var(--accent-color)' }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <h3 className="h6 text-white m-0 fw-bold tracking-wider text-uppercase">Modify Hero Profile</h3>
              </div>

              <form onSubmit={handleProfileUpdate}>
                <div className="row g-2.5">
                  <div className="col-12">
                    <label className="form-label small text-white-50 fw-bold" style={{ fontSize: '0.62rem' }}>DEVELOPER FULL NAME</label>
                    <input type="text" className="form-control form-control-sm bg-transparent text-white" value={profileForm.name} onChange={(e) => setProfileForm({...profileForm, name: e.target.value})} required />
                  </div>
                  <div className="col-6">
                    <label className="form-label small text-white-50 fw-bold" style={{ fontSize: '0.62rem' }}>TOP LEVEL BADGE</label>
                    <input type="text" className="form-control form-control-sm bg-transparent text-white" value={profileForm.badge} onChange={(e) => setProfileForm({...profileForm, badge: e.target.value})} required />
                  </div>
                  <div className="col-6">
                    <label className="form-label small text-white-50 fw-bold" style={{ fontSize: '0.62rem' }}>CORE STACK SUB-TAG</label>
                    <input type="text" className="form-control form-control-sm bg-transparent text-white" value={profileForm.stackBadge} onChange={(e) => setProfileForm({...profileForm, stackBadge: e.target.value})} required />
                  </div>
                  <div className="col-12">
                    <label className="form-label small text-white-50 fw-bold" style={{ fontSize: '0.62rem' }}>SECURE LOCALIZED LOCATION</label>
                    <input type="text" className="form-control form-control-sm bg-transparent text-white" value={profileForm.location} onChange={(e) => setProfileForm({...profileForm, location: e.target.value})} required />
                  </div>
                  <div className="col-12">
                    <label className="form-label small text-white-50 fw-bold" style={{ fontSize: '0.62rem' }}>DYNAMIC CORE IMAGE PATH TARGET (URL)</label>
                    <input type="text" className="form-control form-control-sm bg-transparent text-white font-monospace" style={{ fontSize: '0.72rem' }} value={profileForm.imageUrl || ''} onChange={(e) => setProfileForm({...profileForm, imageUrl: e.target.value})} required />
                  </div>
                  <div className="col-12">
                    <label className="form-label small text-white-50 fw-bold" style={{ fontSize: '0.62rem' }}>DYNAMIC LAYOUT TAGLINE</label>
                    <input type="text" className="form-control form-control-sm bg-transparent text-white" value={profileForm.tagline} onChange={(e) => setProfileForm({...profileForm, tagline: e.target.value})} required />
                  </div>
                  <div className="col-12">
                    <label className="form-label small text-white-50 fw-bold" style={{ fontSize: '0.62rem' }}>MAIN PORTFOLIO SYSTEM DESCRIPTION</label>
                    <textarea rows="3" className="form-control form-control-sm bg-transparent text-white" value={profileForm.description} onChange={(e) => setProfileForm({...profileForm, description: e.target.value})} required></textarea>
                  </div>
                  <div className="col-12 mt-3">
                    <button type="submit" className="btn btn-sm btn-outline-light w-100 fw-bold text-uppercase py-2 font-monospace" style={{ borderColor: 'var(--accent-color)', color: 'var(--accent-color)', fontSize: '0.72rem' }}>Commit Profile Alterations</button>
                    {profileStatus === 'success' && <p className="small font-monospace text-center text-warning mt-2 mb-0">🏆 Firestore channels synced live!</p>}
                    {profileStatus === 'error' && <p className="small font-monospace text-center text-danger mt-2 mb-0">❌ Network packet transmission error.</p>}
                  </div>
                </div>
              </form>
            </div>
          </div>

          {/* 🎛️ ROW DECK BLOCK II: TIMELINE CREDENTIAL DEPLOYMENT ENGINES */}
          <div className="col-xl-4 col-lg-6 col-12">
            <div className="glass-card p-4 h-100" style={{ background: 'rgba(255, 255, 255, 0.005)' }}>
              <div className="d-flex align-items-center gap-2 mb-3 border-bottom pb-2" style={{ borderColor: 'rgba(214,175,55,0.08)' }}>
                <svg style={{ color: 'var(--accent-color)' }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="h6 text-white m-0 fw-bold tracking-wider text-uppercase">Deploy Credential Nodes</h3>
              </div>

              {/* Form Segment A: Academic Milestone Object Injector */}
              <h5 style={{ fontSize: '0.68rem', color: 'var(--accent-color)', letterSpacing: '0.5px' }} className="text-uppercase fw-bold mb-2">A. Academic Milestone</h5>
              <form onSubmit={(e) => commitCredentialAsset('education', e)} className="mb-4 pb-3 border-bottom border-secondary" style={{ borderColor: 'rgba(255,255,255,0.02) !important' }}>
                <div className="row g-2">
                  <div className="col-7"><input type="text" placeholder="Degree (B.Tech, MBA)" className="form-control form-control-sm" value={eduForm.degree} onChange={(e) => setEduForm({...eduForm, degree: e.target.value})} required /></div>
                  <div className="col-5"><input type="text" placeholder="Duration (2022-26)" className="form-control form-control-sm" value={eduForm.duration} onChange={(e) => setEduForm({...eduForm, duration: e.target.value})} required /></div>
                  <div className="col-12"><input type="text" placeholder="Specialization (Computer Science)" className="form-control form-control-sm" value={eduForm.specialization} onChange={(e) => setEduForm({...eduForm, specialization: e.target.value})} required /></div>
                  <div className="col-12"><input type="text" placeholder="University / Institution Name" className="form-control form-control-sm" value={eduForm.institution} onChange={(e) => setEduForm({...eduForm, institution: e.target.value})} required /></div>
                  <div className="col-12"><button type="submit" className="btn btn-sm btn-dark w-100 border border-secondary font-monospace" style={{ fontSize: '0.7rem' }}>Append Education Array</button></div>
                </div>
              </form>

              {/* Form Segment B: Certifications Certificate Object Injector */}
              <h5 style={{ fontSize: '0.68rem', color: 'var(--accent-color)', letterSpacing: '0.5px' }} className="text-uppercase fw-bold mb-2">B. Certification & Licenses</h5>
              <form onSubmit={(e) => commitCredentialAsset('certification', e)}>
                <div className="row g-2">
                  <div className="col-12"><input type="text" placeholder="Accreditation Certificate Title" className="form-control form-control-sm" value={certForm.title} onChange={(e) => setCertForm({...certForm, title: e.target.value})} required /></div>
                  <div className="col-12"><input type="text" placeholder="Authorized Issuing Authority (e.g. AWS)" className="form-control form-control-sm" value={certForm.authority} onChange={(e) => setCertForm({...certForm, authority: e.target.value})} required /></div>
                  <div className="col-6">
                    <select className="form-select form-select-sm" value={certForm.type} onChange={(e) => setCertForm({...certForm, type: e.target.value})}>
                      <option value="management">Management Layer</option>
                      <option value="security">Security Shield Node</option>
                    </select>
                  </div>
                  <div className="col-6"><button type="submit" className="btn btn-sm btn-dark w-100 border border-secondary font-monospace" style={{ fontSize: '0.7rem' }}>Push Certificate</button></div>
                </div>
              </form>
              {credStatus === 'success' && <p className="small font-monospace text-center text-info mt-2 mb-0">🚀 Milestone lists committed live!</p>}
            </div>
          </div>

          {/* 🎛️ ROW DECK BLOCK III: MASTERPIECE BLUEPRINT PUBLISHER PIPELINES */}
          <div className="col-xl-4 col-lg-12 col-12">
            <div className="glass-card p-4 h-100" style={{ background: 'rgba(255, 255, 255, 0.005)' }}>
              <div className="d-flex align-items-center gap-2 mb-3 border-bottom pb-2" style={{ borderColor: 'rgba(214,175,55,0.08)' }}>
                <svg style={{ color: 'var(--accent-color)' }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18" />
                </svg>
                <h3 className="h6 text-white m-0 fw-bold tracking-wider text-uppercase">Deploy New Masterpiece</h3>
              </div>

              <form onSubmit={handleProjectPublish}>
                <div className="row g-2">
                  <div className="col-12"><input type="text" placeholder="Project Title Designation" className="form-control form-control-sm" value={projForm.title} onChange={(e) => setProjForm({...projForm, title: e.target.value})} required /></div>
                  <div className="col-12"><input type="text" placeholder="Asset Cover Artwork Link (Cloud Image URL)" className="form-control form-control-sm font-monospace" style={{ fontSize: '0.7rem' }} value={projForm.image} onChange={(e) => setProjForm({...projForm, image: e.target.value})} required /></div>
                  <div className="col-6"><input type="text" placeholder="GitHub Repository URL" className="form-control form-control-sm" value={projForm.githubUrl} onChange={(e) => setProjForm({...projForm, githubUrl: e.target.value})} /></div>
                  <div className="col-6"><input type="text" placeholder="Live System URL Link" className="form-control form-control-sm" value={projForm.liveUrl} onChange={(e) => setProjForm({...projForm, liveUrl: e.target.value})} /></div>
                  <div className="col-12">
                    <select className="form-select form-select-sm" value={projForm.category} onChange={(e) => setProjForm({...projForm, category: e.target.value})}>
                      <option value="Full-Stack">Full-Stack Engine Core</option>
                      <option value="Frontend">Frontend Graphical Interface</option>
                    </select>
                  </div>
                  <div className="col-12"><textarea rows="2" placeholder="System Scope Technical Abstract Specifications..." className="form-control form-control-sm" value={projForm.description} onChange={(e) => setProjForm({...projForm, description: e.target.value})} required></textarea></div>
                  <div className="col-12"><button type="submit" className="btn btn-sm btn-info w-100 text-dark fw-bold font-monospace" style={{ fontSize: '0.72rem' }}>Publish Application Blueprint</button></div>
                </div>
              </form>
              {projStatus === 'success' && <p className="small font-monospace text-center text-warning mt-2 mb-0">🏆 Project published live to showcase stream!</p>}
            </div>
          </div>

          {/* ==========================================================================
              📊 LOWER FULL WIDTH DATA RETRIEVAL MANAGEMENT ARRAYS
              ========================================================================== */}
          
          {/* Node A: Live Pin Switches Checklist Manager */}
          <div className="col-xl-6 col-12">
            <div className="glass-card p-4" style={{ background: 'rgba(255, 255, 255, 0.005)' }}>
              <h3 className="h6 text-white fw-bold mb-3 text-uppercase font-monospace tracking-wider" style={{ fontSize: '0.72rem', color: 'var(--accent-color)' }}><i className="bi bi-pin-angle-fill text-warning"></i> Showcase Pin Matrix Configuration (Top 5 Pinned)</h3>
              <div className="table-responsive" style={{ maxHeight: '250px' }}>
                <table className="table table-dark table-hover align-middle small table-borderless m-0">
                  <thead>
                    <tr className="text-white-50 border-bottom font-monospace" style={{ borderColor: 'rgba(255,255,255,0.06)', fontSize: '0.65rem' }}>
                      <th>PROJECT OBJECT NAME</th>
                      <th>CATEGORY STACK</th>
                      <th className="text-center">PIN STATUS</th>
                      <th className="text-end">PURGE ACTION</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentProjects.map((project, index) => (
                      <tr key={project.id || index} className="border-bottom" style={{ borderColor: 'rgba(255,255,255,0.01)' }}>
                        <td className="fw-bold text-white text-truncate" style={{ maxWidth: '160px' }}>{project.title}</td>
                        <td><span className="badge bg-secondary font-monospace" style={{ fontSize: '0.62rem' }}>{project.category}</span></td>
                        <td className="text-center">
                          <div className="form-check form-switch d-inline-block">
                            <input className="form-check-input" type="checkbox" checked={project.isPinned || false} onChange={() => toggleProjectPinLive(project.id, project.isPinned || false)} style={{ cursor: 'pointer' }} />
                          </div>
                        </td>
                        <td className="text-end">
                          <button onClick={() => dropProjectDocument(project.id)} className="btn btn-sm p-1 border-0" style={{ color: 'rgba(255,75,75,0.7)' }}><i className="bi bi-trash3-fill"></i></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Node B: Live Micro Clean Managers for Stepper Arrays */}
          <div className="col-xl-6 col-12">
            <div className="glass-card p-4" style={{ background: 'rgba(255, 255, 255, 0.005)' }}>
              <h3 className="h6 text-white fw-bold mb-3 text-uppercase font-monospace tracking-wider" style={{ fontSize: '0.72rem', color: 'var(--accent-color)' }}><i className="bi bi-eraser-fill text-info"></i> Active Milestones Buffer Purge Core</h3>
              <div className="row g-3">
                
                {/* Academic Lists Purge Table */}
                <div className="col-sm-6">
                  <span className="font-monospace text-white-50 text-uppercase d-block mb-1" style={{ fontSize: '0.62rem' }}>Academic Node Stack</span>
                  <div className="p-2 border border-secondary rounded" style={{ height: '180px', overflowY: 'auto', background: 'rgba(5,5,8,0.2)', borderColor: 'rgba(255,255,255,0.03) !important' }}>
                    {globalCredentials.education && globalCredentials.education.map((edu, idx) => (
                      <div key={idx} className="d-flex align-items-center justify-content-between p-1.5 border-bottom border-dark text-truncate mb-1">
                        <span className="small text-white text-truncate me-2" style={{ fontSize: '0.75rem' }}>{edu.degree}</span>
                        <button onClick={() => clearCredentialNode('education', idx)} className="btn btn-sm p-0 border-0 text-danger" style={{ fontSize: '0.8rem' }}><i className="bi bi-x-circle-fill"></i></button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Certificates Lists Purge Table */}
                <div className="col-sm-6">
                  <span className="font-monospace text-white-50 text-uppercase d-block mb-1" style={{ fontSize: '0.62rem' }}>Certifications Buffer Stack</span>
                  <div className="p-2 border border-secondary rounded" style={{ height: '180px', overflowY: 'auto', background: 'rgba(5,5,8,0.2)', borderColor: 'rgba(255,255,255,0.03) !important' }}>
                    {globalCredentials.certifications && globalCredentials.certifications.map((cert, idx) => (
                      <div key={idx} className="d-flex align-items-center justify-content-between p-1.5 border-bottom border-dark text-truncate mb-1">
                        <span className="small text-white text-truncate me-2" style={{ fontSize: '0.75rem' }}>{cert.title}</span>
                        <button onClick={() => clearCredentialNode('certification', idx)} className="btn btn-sm p-0 border-0 text-danger" style={{ fontSize: '0.8rem' }}><i className="bi bi-x-circle-fill"></i></button>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </div>

        </motion.div>
      )}
    </div>
  );
};

export default AdminDashboard;