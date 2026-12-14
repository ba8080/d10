import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';

/** Renders the home page to static HTML at build time, so crawlers and AI engines see the content without running JavaScript. */
export function render() {
  return renderToString(<StrictMode><App /></StrictMode>);
}
