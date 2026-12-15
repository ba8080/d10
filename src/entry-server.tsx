import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { AccessibilityStatement, PrivacyPolicy, ReturnsCancellationPolicy } from './components/LegalPages';

/** Renders the home page to static HTML at build time, so crawlers and AI engines see the content without running JavaScript. */
export function render() {
  return renderToString(<StrictMode><App /></StrictMode>);
}

export const policyPages = [
  { slug: 'privacy', title: 'מדיניות פרטיות', description: 'איזה מידע נאסף באתר ובאפליקציה של D10, איך מנוהלות העדפות מדידה ואיך מגישים בקשת עיון, תיקון או מחיקת מידע.', Component: PrivacyPolicy },
  { slug: 'returns', title: 'ביטולים והחזרות', description: 'תנאי ביטול עסקה והחזרת מתאם D10, דרכי הפנייה לצוות ומידע על אחריות.', Component: ReturnsCancellationPolicy },
  { slug: 'accessibility', title: 'הצהרת נגישות', description: 'אפשרויות נגישות באתר D10 ודרכי פנייה לצוות לקבלת עזרה.', Component: AccessibilityStatement },
].map(({ Component, ...meta }) => ({ ...meta, html: renderToString(<Component />) }));
