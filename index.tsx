import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { CurrencyProvider } from './contexts/CurrencyContext';
import App from './App';
import './index.css';
import { sendPageViewToServer } from './lib/meta';

// server copy of the PageView, once the page is up (same event ID as the browser pixel's)
const afterLoad = () => ((window as any).requestIdleCallback || setTimeout)(sendPageViewToServer, { timeout: 3000 });
if (document.readyState === 'complete') afterLoad(); else window.addEventListener('load', afterLoad);

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <CurrencyProvider>
        <App />
      </CurrencyProvider>
    </BrowserRouter>
  </React.StrictMode>
);
