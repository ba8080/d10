import { useEffect, useRef, useState } from 'react';
import { CircleCheck, Languages, MessageCircle, Play, Rotate3D, ShieldCheck, Truck, CalendarCheck, X } from 'lucide-react';
import { useSelectedPackage, getOrderWhatsAppUrl } from '../packages';
import { trackWhatsAppOrder } from '../utils';
import { OrderLink } from './OrderLink';
import { VehicleCoverage } from './VehicleCoverage';
import { ProductViewer } from './ProductViewer';

type Preview = 'film' | 'device';

function DemoDialog({ mode, dismiss }: { mode: Preview; dismiss: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const isFilm = mode === 'film';
  const [filmError, setFilmError] = useState(false);
  useEffect(() => {
    const panel = dialog.current!;
    panel.showModal();
    const close = () => panel.close();
    window.addEventListener('hashchange', close);
    return () => window.removeEventListener('hashchange', close);
  }, []);

  return <dialog ref={dialog} className={`product-dialog product-dialog--${mode}`}
    aria-label={isFilm ? 'סרטון הדגמה של D10' : 'הדגמת מתאם D10'} onClose={dismiss}
    onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}>
    <div className="product-dialog-inner">
      <button type="button" className="demo-close" aria-label="סגירת ההדגמה" onClick={() => dialog.current?.close()}>
        <X size={20} aria-hidden="true" />
      </button>
      {isFilm && filmError && <div role="status" className="film-error">
        <p>הסרטון לא נטען.</p>
        <button type="button" onClick={() => setFilmError(false)}>נסו שוב</button>
      </div>}
      {isFilm && !filmError && <video controls playsInline autoPlay width="540" height="960"
        src="/media/d10-demo.mp4" onError={() => setFilmError(true)}>
        <track kind="captions" srcLang="he" label="עברית" src="/media/d10-he.vtt" />
        <a href="/media/d10-demo.mp4">פתיחת הסרטון</a>
      </video>}
      {!isFilm && <ProductViewer />}
      <div className="demo-order">
        <OrderLink className="store-order" onClick={() => dialog.current?.close()} />
      </div>
    </div>
  </dialog>;
}

export function Hero() {
  const [preview, setPreview] = useState<Preview | null>(null);
  const { selected } = useSelectedPackage();
  return <>
    <section className="store-hero" aria-labelledby="hero-title">
      <div className="store-layout shell">
        <div className="store-title">
          <p className="engine-light">
            <svg viewBox="0 0 26 22" width="25" height="23" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M1 9v8m0-4h3m0-4v8h3l2 3h9v-5h2l2 2h3V8h-3l-2 2h-2V7l-2-2H8L6 9H4M10 5V1h4m-7 0h4" />
            </svg>
            נדלקה נורת מנוע?
          </p>
          <h1 id="hero-title">מחברים פעם אחת.<br /><span>מגיעים מוכנים למוסך.</span></h1>
        </div>
        <div className="store-product">
          <picture>
            <source type="image/avif" sizes="(max-width: 840px) 100vw, min(82vw, 1332px)"
              srcSet="/images/d10-660.avif 660w, /images/d10-1008.avif 1008w, /images/d10-1536.avif 1536w" />
            <img src="/images/d10-hero.jpg" fetchPriority="high" width="1536" height="1024"
              alt="מתאם D10 AI שמתחבר לשקע האבחון ברכב" />
          </picture>
          <button type="button" className="inspect-device" aria-haspopup="dialog" onClick={() => setPreview('device')}>
            <Rotate3D size={19} aria-hidden="true" />תצוגת <bdi dir="ltr">360°</bdi>
          </button>
        </div>
        <div className="store-offer">
          <p className="store-coverage">
            <CircleCheck size={21} strokeWidth={2.3} aria-hidden="true" />
            <strong><VehicleCoverage /></strong>
          </p>
          <p className="store-intro">מתאם <bdi>D10</bdi> מחבר את הטלפון למחשב הרכב. בסריקה בחניה מקבלים הסבר בעברית על התקלה והערכת מחיר לתיקון.</p>
          <p className="store-contents">
            {selected.quantity === 1 ? 'מתאם + Pro לשנה' : selected.description} <span>·</span> משלוח חינם
          </p>
          <div className="store-actions">
            <OrderLink className="store-order" />
            <button className="store-film" type="button" aria-haspopup="dialog" onClick={() => setPreview('film')}>
              <Play size={16} fill="currentColor" aria-hidden="true" />
              <span>צפו בהדגמה</span> <bdi dir="ltr">0:27</bdi>
            </button>
          </div>
          <div className="store-help">
            <a href="#features">לדו״ח לדוגמה</a>
            <a className="store-whatsapp" href={getOrderWhatsAppUrl(selected)} onClick={trackWhatsAppOrder} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={16} aria-hidden="true" /> הזמנה בוואטסאפ
            </a>
          </div>
        </div>
      </div>
    </section>
    <section className="studio-benefits" aria-label="מה כלול בהזמנה">
      <div className="shell studio-benefits-grid">
        {[
          { Icon: Truck, name: 'משלוח חינם עד הבית', detail: 'תוך 3–4 ימי עסקים' },
          { Icon: CalendarCheck, name: 'Pro לשנה', detail: 'ללא חיוב אוטומטי בהמשך' },
          { Icon: ShieldCheck, name: 'שנה אחריות', detail: 'על פגמי ייצור במתאם' },
          { Icon: Languages, name: 'אפליקציה בעברית', detail: 'הסברים בשפה פשוטה' }
        ].map(({ Icon, name, detail }) => <div className="studio-benefit" key={name}>
          <span className="studio-benefit-icon"><Icon size={24} strokeWidth={1.75} aria-hidden="true" /></span>
          <span><strong>{name}</strong><small>{detail}</small></span>
        </div>)}
      </div>
    </section>
    {preview && <DemoDialog mode={preview} dismiss={() => setPreview(null)} />}
  </>;
}
