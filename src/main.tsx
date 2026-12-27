import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Normalize trailing slash on sub-routes (e.g. /nhatminh/ -> /nhatminh) so relative public assets always resolve from root
if (typeof window !== 'undefined' && window.location.pathname.length > 1 && window.location.pathname.endsWith('/')) {
  const cleanPath = window.location.pathname.replace(/\/+$/, '');
  window.history.replaceState(null, '', `${cleanPath}${window.location.search}${window.location.hash}`);
}

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
