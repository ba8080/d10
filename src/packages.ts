import { useSyncExternalStore } from 'react';

const singlePrice = 299;
export const packages = [
  { id: 'solo', title: 'לרכב אחד', quantity: 1, description: 'מתאם D10 אחד + מנוי Pro לשנה', price: singlePrice },
  { id: 'family', title: 'לשלושה רכבים', quantity: 3, description: '3 מתאמי D10 + Pro לשנה', price: 717 },
  { id: 'four', title: 'לארבעה רכבים', quantity: 4, description: '4 מתאמי D10 + Pro לשנה', price: 800 },
].map(item => ({
  ...item,
  perUnit: item.price / item.quantity,
  saving: singlePrice * item.quantity - item.price,
}));

export const WHATSAPP_NUMBER = '972552674465';
export function getOrderWhatsAppUrl(item: typeof packages[number]) {
  const message = `היי, אשמח להזמין את החבילה ${item.title} (${item.description}) ב־${item.price} ₪ כולל משלוח.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// This is a local comparison. HYP handles the final selection and checkout.
const key = 'd10_selected_package';
const listeners = new Set<() => void>();
function readPackage() {
  try {
    const id = window.sessionStorage.getItem(key);
    return packages.find(item => item.id === id) ?? packages[0];
  } catch { return packages[0]; }
}

let selection = readPackage();
function subscribe(notify: () => void) {
  listeners.add(notify);
  return () => { listeners.delete(notify); };
}

function selectPackage(id: string) {
  const next = packages.find(item => item.id === id);
  if (!next || next === selection) return;
  selection = next;
  try { window.sessionStorage.setItem(key, id); } catch { /* In-memory selection stays available. */ }
  listeners.forEach(notify => notify());
}

export function useSelectedPackage() {
  const selected = useSyncExternalStore(subscribe, () => selection, () => packages[0]);
  return { selected, selectPackage };
}
