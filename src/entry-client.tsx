import './index.css';
import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';

const rootEl = document.getElementById('root')!;
const hasSsrContent =
  rootEl.innerHTML.trim().length > 0 && rootEl.innerHTML.trim() !== '<!--app-html-->';

if (hasSsrContent) {
  hydrateRoot(rootEl, <App />);
} else {
  createRoot(rootEl).render(<App />);
}
