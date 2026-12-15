import { lazy, Suspense, useEffect, useState } from 'react';
import { CircleCheck, Layers3, Move3D, Pause, Play, ScanLine } from 'lucide-react';

function DevicePreviewFallback() {
  return <div className="preview-fallback" role="status">
    <img loading="lazy" src="/images/d10-hero.jpg" width="1536" height="1024" alt="מתאם D10 AI" />
    <span>התצוגה התלת־ממדית לא נטענה. אפשר עדיין לנסות סריקה לדוגמה.</span>
  </div>;
}

// A failed WebGL chunk download must not take down the storefront.
const DeviceScene = lazy(() => import('./DeviceScene').catch(() => ({ default: DevicePreviewFallback })));

export function ProductViewer() {
  const [exploded, setExploded] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!scanning) return;
    const started = performance.now();
    const timer = window.setInterval(() => {
      const next = Math.min(100, Math.round((performance.now() - started) / 20));
      setProgress(next);
      if (next === 100) setScanning(false);
    }, 80);
    return () => window.clearInterval(timer);
  }, [scanning]);

  return (
    <div className="studio-device-card">
      <div className="studio-device-top">
        <div className="studio-device-brand" dir="ltr"><strong>D10</strong><span>AI</span></div>
      </div>
      <div className="studio-device-viewer">
        <Suspense fallback={<div className="studio-device-loading" role="status"><span />טוענים את הדגם התלת־ממדי…</div>}>
          <DeviceScene exploded={exploded} scanning={scanning} paused={paused} onReady={() => setReady(true)} />
        </Suspense>
      </div>
      <div className="studio-device-bottom">
        <div className="studio-device-hint"><Move3D size={16} aria-hidden="true" /><span>{ready ? 'גררו את המתאם לסיבוב 360°' : 'המחשת מוצר אינטראקטיבית'}</span></div>
        <button type="button" disabled={!ready} className="studio-motion-button" onClick={() => setPaused(value => !value)} aria-label={paused ? 'הפעלת תנועת המודל' : 'עצירת תנועת המודל'} aria-pressed={paused}>
          {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
        </button>
      </div>
      <div className="studio-device-controls" aria-label="התנסות בדגם המוצר">
        <button type="button" disabled={!ready} aria-pressed={exploded} onClick={() => setExploded(value => !value)}>
          <Layers3 size={17} aria-hidden="true" /> {exploded ? 'סגירת המכשיר' : 'לגלות מה בפנים'}
        </button>
        <button type="button" disabled={scanning} onClick={() => { setProgress(0); setScanning(true); }}>
          {progress === 100 && !scanning ? <CircleCheck size={17} aria-hidden="true" /> : <ScanLine size={17} aria-hidden="true" />}
          {scanning ? 'סריקה לדוגמה ' + progress + '%' : progress === 100 ? 'סריקה נוספת' : 'הדגמת סריקה'}
        </button>
      </div>
      <div className="studio-demo-caption" aria-live="polite">
        <span>{exploded ? 'המבנה הפנימי הוא להמחשה בלבד.' : 'המחשה תלת־ממדית של המוצר. הסריקה היא הדגמה בלבד.'}</span>
        <span className="studio-demo-progress" aria-hidden="true"><span style={{ width: progress + '%' }} /></span>
      </div>
      <div aria-live="polite">
        {progress === 100 && !scanning && <div className="scan-outcome">
          <strong>תוצאה לדוגמה · <bdi dir="ltr">P0420</bdi></strong>
          <p>יעילות הממיר הקטליטי נמוכה. כדאי לבקש במוסך בדיקה של חיישני החמצן ודליפות במערכת הפליטה לפני החלפת ממיר.</p>
          <small>המחשה בלבד. האבחון בפועל דורש בדיקה מקצועית.</small>
        </div>}
      </div>
    </div>
  );
}
