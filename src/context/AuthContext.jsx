import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase';

// Create Global Auth Context Hook
const AuthContext = createContext();

// ==========================================
// PROVIDER: AuthContext Provider Engine
// DESCRIPTION: Listens to real-time Firebase Auth token changes globally.
// ==========================================
export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Firebase listener to track if admin is logged in or out
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });

    return unsubscribe; // Cleanup listener on unmount
  }, []);

  return (
    <AuthContext.Provider value={{ currentUser }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

// Custom Hook to consume Auth state anywhere easily
export const useAuth = () => useContext(AuthContext);