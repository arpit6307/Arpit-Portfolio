import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// ==========================================
// CONFIGURATION: Firebase Web Services SDK
// DESCRIPTION: Initializes Auth and Firestore Database connections.
// ==========================================

// TODO: Replace the mock configuration below with your actual Firebase project keys later!
const firebaseConfig = {
  apiKey: "AIzaSyDxO5ctXumxPQFZuVYlAfUplmBWrK-pFMk",
  authDomain: "login-form-453d2.firebaseapp.com",
  projectId: "login-form-453d2",
  storageBucket: "login-form-453d2.firebasestorage.app",
  messagingSenderId: "1096598497605",
  appId: "1:1096598497605:web:2103a8754fdaf5022eb62c"
};

// Initialize Firebase App Instance
const app = initializeApp(firebaseConfig);

// Export Core Modules for global application consumption
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;