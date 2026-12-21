import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import ErrorBoundary from './components/common/ErrorBoundary';
import { ModalProvider } from './context/ModalContext';
import { SettingsProvider } from './context/SettingsContext';
import { initAnalytics } from './utils/analytics';
import './index.css';

initAnalytics();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <ModalProvider>
          <SettingsProvider>
            <App />
          </SettingsProvider>
        </ModalProvider>
      </BrowserRouter>
    </ErrorBoundary>
  </React.StrictMode>
);
