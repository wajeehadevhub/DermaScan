import React from 'react';
import ReactDOM from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));

// StrictMode helps catch bugs early during development
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);