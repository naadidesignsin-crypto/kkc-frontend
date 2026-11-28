import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Short shareable link: kkcorg.com/review (also /reviews, /feedback) opens the review form directly.
if (['/review', '/reviews', '/feedback'].includes(location.pathname.replace(/\/+$/, ''))) history.replaceState(null, '', '/#customer-review');

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
