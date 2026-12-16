import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

if (typeof window !== 'undefined') {
  window.addEventListener('error', (event) => {
    if (
      event.filename?.startsWith('chrome-extension://') ||
      event.filename?.startsWith('moz-extension://') ||
      event.message?.includes('Failed to connect to MetaMask')
    ) {
      event.preventDefault();
    }
  });

  window.addEventListener('unhandledrejection', (event) => {
    const reasonText =
      typeof event.reason === 'string'
        ? event.reason
        : event.reason?.message || event.reason?.stack || '';
    if (
      reasonText.includes('chrome-extension://') ||
      reasonText.includes('moz-extension://') ||
      reasonText.includes('Failed to connect to MetaMask')
    ) {
      event.preventDefault();
    }
  });
}

createRoot(document.getElementById('root')!).render(<App />);
