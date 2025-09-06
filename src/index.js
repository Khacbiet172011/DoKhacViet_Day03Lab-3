import React from 'react';
import ReactDOM from 'react-dom/client';
import DkvApp from './DkvApp';   // 👈 import default (không có {})

const root = ReactDOM.createRoot(document.getElementById('Dkv-root'));
root.render(
  <React.StrictMode>
    <DkvApp />
  </React.StrictMode>
);
