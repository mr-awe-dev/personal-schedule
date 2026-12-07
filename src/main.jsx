import './faro.js';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import { FaroErrorBoundary } from '@grafana/faro-react';
import App from './App.jsx';
import { faroEnabled } from './faro.js';
import './index.css';

registerSW({ immediate: true });

const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

ReactDOM.createRoot(document.getElementById('root')).render(
  faroEnabled ? <FaroErrorBoundary>{app}</FaroErrorBoundary> : app
);
