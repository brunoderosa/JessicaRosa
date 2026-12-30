import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';

// Links antigos no formato /#/sobre continuam funcionando.
if (window.location.hash.startsWith('#/')) {
  const path = window.location.hash.slice(1).replace(/\/?$/, '/');
  window.location.replace(path);
} else {
  const rootElement = document.getElementById('root');
  if (!rootElement) {
    throw new Error('Could not find root element to mount to');
  }

  const app = (
    <React.StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </React.StrictMode>
  );

  // Páginas pré-renderizadas no build são hidratadas; o 404.html é renderizado do zero.
  if (rootElement.firstElementChild) {
    ReactDOM.hydrateRoot(rootElement, app);
  } else {
    ReactDOM.createRoot(rootElement).render(app);
  }
}
