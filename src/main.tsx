import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './index.css';

// Recover automatically once when Vite fails to fetch a stale hashed chunk after a new deploy.
const CHUNK_RELOAD_KEY = 'mh_chunk_reload_once';
window.addEventListener('vite:preloadError', (event) => {
  try {
    if (window.sessionStorage.getItem(CHUNK_RELOAD_KEY) !== '1') {
      window.sessionStorage.setItem(CHUNK_RELOAD_KEY, '1');
      event.preventDefault();
      window.location.reload();
    }
  } catch {
    // Ignore storage errors
  }
});

// Clear the one-shot guard once the app boots cleanly on the latest build.
window.addEventListener('load', () => {
  try {
    window.sessionStorage.removeItem(CHUNK_RELOAD_KEY);
  } catch {
    // Ignore storage errors
  }
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
