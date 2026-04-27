import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom'; // 1. Import this
import App from './App';
import './index.css';

// 1. Import Bootstrap CSS
import 'bootstrap/dist/css/bootstrap.min.css';

// 2. Import Bootstrap Bundle JS (Crucial for nav toggles and modals)
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

// 3. Import your custom luxury styles
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter> {/* 2. Wrap the App component */}
      <App />
    </BrowserRouter>
  </React.StrictMode>
);