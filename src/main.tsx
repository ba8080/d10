import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import './index.css';
import './apple-light.css';
import './studio-premium.css';
import './storefront.css';

const root = document.getElementById('root')!;
const app = <StrictMode><App /></StrictMode>;
// Reuse the prerendered storefront. Legacy policy hashes serve different content.
if (root.hasChildNodes() && !['#privacy', '#returns', '#terms', '#accessibility'].includes(location.hash)) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
