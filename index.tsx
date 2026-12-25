import './index.css';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { getPostBySlug } from './utils/blogLoader';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
const render = () => root.render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

// En /blog/:slug, React espera al .md antes de montar: el HTML prerenderizado
// sigue en pantalla en vez de cambiar a "Cargando..." y volver a pintarse.
const slug = window.location.pathname.match(/^\/blog\/([^/]+)/)?.[1];
if (slug) getPostBySlug(slug).then(render, render);
else render();
