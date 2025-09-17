import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
// import { useUserStore } from './store/useUserStore.js';
// import { useAdminStore } from './store/useAdminStore.js';

// useUserStore.getState().checkAuth();
// useAdminStore.getState().checkAuth();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
