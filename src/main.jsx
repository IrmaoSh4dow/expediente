import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { assertAllCases } from './data/case/index.js';
import './styles/global.css';
import './styles/cover.css';
import './styles/game.css';

assertAllCases();

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
