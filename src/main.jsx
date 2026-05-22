import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { AuthProvider } from './context/AuthContext.jsx'; // Import Auth Provider Wrapper

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* Global Authentication context wrapped around the entire application network */}
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>,
)