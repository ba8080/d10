import { useEffect, useState, useRef, type KeyboardEvent } from 'react';
import {
  Activity, ArrowLeft, ArrowUpLeft, Battery, Cable, Check, ChevronDown, CircleHelp,
  Languages, MapPin, MessageCircle, ScanLine, Search, Smartphone, Thermometer, Wallet, Wrench,
} from 'lucide-react';
import { OrderLink } from './OrderLink';
import '../app-preview.css';

const experiences = [
  {
    id: 'diagnostics', Icon: ScanLine, title: 'מה אומרת נורת המנוע?', short: 'אבחון תקלות',
    text: 'קראו דו״ח לדוגמה וגלו מה כדאי לשאול במוסך לפני שמאשרים תיקון.',
  },
  {
    id: 'live', Icon: Activity, title: 'נתוני הרכב בזמן אמת', short: 'נתוני רכב',
    text: 'רואים את מהירות סיבוב המנוע, טמפרטורת נוזל הקירור ומתח המצבר.',
  },
  {
    id: 'maintenance', Icon: Wrench, title: 'מתי הטיפול הבא?', short: 'יומן טיפולים',
    text: 'מרכזים את היסטוריית הטיפולים והתזכורות במקום אחד.',
  },
];

const reportNotes = [
  { Icon: Search, title: 'מה יכול לגרום לזה?', text: 'דליפה במערכת הפליטה, חיישן חמצן תקול או ממיר שחוק.' },
  { Icon: Activity, title: 'מה מרגישים בנסיעה?', text: 'לרוב רק הנורה נדלקת. לפעמים צריכת הדלק עולה.' },
  { Icon: MessageCircle, title: 'מה לשאול במוסך?', text: '״לפני שמחליפים ממיר, בדקתם דליפות וחיישני חמצן?״' },
];

function SampleReport() {
  return <>
    <div className="report-finding">
      <div className="finding-header">
        <span>קוד תקלה <bdi dir="ltr">P0420</bdi></span>
        <span>מומלץ לבדוק במוסך</span>
      </div>
      <h3>בעיה במערכת הפליטה</h3>
      <p>מחשב הרכב זיהה ירידה ביעילות של הממיר הקטליטי, שתפקידו להפחית את זיהום האוויר. הקוד לבדו לא קובע איזה חלק צריך להחליף.</p>
    </div>
    <dl className="report-notes">
      {reportNotes.map(({ Icon, title, text }) => <div key={title}>
        <dt><Icon size={20} aria-hidden="true" />{title}</dt>
        <dd>{text}</dd>
      </div>)}
    </dl>
    <details className="estimate" id="sample-report">
      <summary className="report-button">
        <Wallet size={20} aria-hidden="true" />כמה זה עשוי לעלות?
        <ChevronDown size={19} aria-hidden="true" />
      </summary>
      <div className="estimate-body">
        <p>המחיר תלוי במה שימצאו במוסך. הנה שתי דוגמאות לתיקונים שונים בעקבות אותו קוד.</p>
        <dl>
          <div><dt>החלפת חיישן חמצן</dt><dd><bdi dir="ltr">₪600–1,400</bdi></dd></div>
          <div><dt>ממיר קטליטי (חלק בלבד)</dt><dd><bdi dir="ltr">₪1,500–7,000+</bdi></dd></div>
        </dl>
        <p>הטווחים להמחשה בלבד. המחיר בפועל תלוי בדגם הרכב, במחיר החלק, בעבודה ובמע״מ.</p>
        <a href="https://www.google.com/maps/search/?api=1&query=מוסך+דיאגנוסטיקה+רכב" target="_blank" rel="noopener noreferrer">
          <MapPin size={18} aria-hidden="true" /> <span>מוסכים ב־<bdi>Google Maps</bdi></span>
          <ArrowUpLeft size={16} aria-hidden="true" />
        </a>
      </div>
    </details>
  </>;
}

function AppDemo({ active }: { active: number }) {
  return <div className="demo-stage">
    <div className="app-window">
      <div className="app-header">
        <span className="app-logo" dir="ltr">D10<span>AI</span></span>
        <span>{active === 0 ? 'דו״ח תקלה לדוגמה' : 'נתונים לדוגמה'}</span>
      </div>
      {experiences.map((item, index) => <div className="app-panel" id={`experience-${item.id}`} key={item.id}
        role="tabpanel" hidden={active !== index} aria-labelledby={`tab-${item.id}`} tabIndex={0}>
        {index === 0 && <SampleReport />}
        {index === 1 && <LiveData />}
        {index === 2 && <MaintenanceLog />}
      </div>)}
    </div>
  </div>;
}

function LiveData() {
  return <>
    <div className="scan-complete"><span><Activity size={18} aria-hidden="true" />תמונת מצב של הרכב</span></div>
    <div className="live-gauge">
      <div className="gauge-arc"><span>סיבובי מנוע</span><strong dir="ltr">820</strong><small>RPM</small></div>
      <div className="gauge-ticks" dir="ltr" aria-hidden="true"><span>0</span><span>8,000</span></div>
    </div>
    <svg className="live-signal" viewBox="0 0 320 38" aria-hidden="true">
      <path d="M0 26H24L30 17L37 29L45 22H65L73 5L82 34L90 20H119L130 13L143 25L150 20H185L195 5L205 35L214 21H255L265 15L278 27L285 22H320"/>
    </svg>
    <div className="live-readings">
      <div><Thermometer size={18} aria-hidden="true" /><span>טמפרטורת נוזל קירור</span><bdi>88°C</bdi></div>
      <div><Battery size={18} aria-hidden="true" /><span>מתח מצבר</span><bdi>13.8V</bdi></div>
    </div>
    <div className="app-hint"><CircleHelp size={17} aria-hidden="true" />זמינות הנתונים תלויה ברכב ובתמיכת המערכות.</div>
  </>;
}

function MaintenanceLog() {
  const entries = [
    { title: 'החלפת שמן ומסנן', sub: 'הטיפול האחרון', state: 'תועד', done: true },
    { title: 'טיפול תקופתי', sub: 'התזכורת הבאה', state: 'מתוכנן', done: false },
    { title: 'בדיקת צמיגים', sub: 'להוסיף ליומן הרכב', state: 'למעקב', done: false },
  ];
  return <>
    <div className="scan-complete"><span><Wrench size={18} aria-hidden="true" />היומן של הרכב</span></div>
    <div className="maintenance-head"><span>התזכורת הבאה</span><h3>טיפול תקופתי</h3></div>
    <div className="maintenance-rows">
      {entries.map(row => <div key={row.title}>
        <span className={row.done ? 'maintenance-dot complete' : 'maintenance-dot'} aria-hidden="true">
          {row.done ? <Check size={15} /> : <Wrench size={14} />}
        </span>
        <div><b>{row.title}</b><span>{row.sub}</span></div>
        <small>{row.state}</small>
      </div>)}
    </div>
  </>;
}

export function ProductExperience() {
  const [active, setActive] = useState(0);
  const [mobile, setMobile] = useState(false);
  const tabs = useRef<(HTMLButtonElement|null)[]>([]);

  useEffect(() => {
    const layout = window.matchMedia('(max-width: 800px)');
    const update = () => setMobile(layout.matches);
    update();
    layout.addEventListener('change', update);
    return () => layout.removeEventListener('change', update);
  }, []);

  function onTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    const last = experiences.length - 1;
    if (event.key === (mobile ? 'ArrowLeft' : 'ArrowDown')) next = index === last ? 0 : index + 1;
    else if (event.key === (mobile ? 'ArrowRight' : 'ArrowUp')) next = index === 0 ? last : index - 1;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = last;
    else return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return <section className="experience-section shell" id="features" aria-labelledby="experience-title">
    <div className="section-heading">
      <div>
        <span className="eyebrow">הדגמה אינטראקטיבית</span>
        <h2 className="section-title" id="experience-title">מה רואים באפליקציה?</h2>
      </div>
      <p>בצילום רואים שנדלקה נורה. המתאם של <bdi>D10</bdi> קורא את קוד התקלה ישירות ממחשב הרכב, והאפליקציה מסבירה אותו בעברית.</p>
    </div>
    <div className="experience-layout">
      <div className="experience-options" role="tablist" aria-label="בחרו יכולת להדגמה" aria-orientation={mobile ? 'horizontal' : 'vertical'}>
        {experiences.map(({ id, Icon, title, short, text }, index) => <button
          type="button" key={id} ref={el => { tabs.current[index] = el; }}
          id={`tab-${id}`} role="tab" aria-selected={active === index} aria-controls={`experience-${id}`}
          tabIndex={active === index ? 0 : -1} onKeyDown={event => onTabKey(event, index)}
          onClick={() => setActive(index)} className={`experience-option ${active === index ? 'selected' : ''}`}>
          <span className="experience-option-top">
            <Icon size={23} strokeWidth={1.8} aria-hidden="true" />
            <span>{short}</span>
          </span>
          <span className="preview-tab-title">{title}</span>
          <span className="preview-tab-description">{text}</span>
        </button>)}
      </div>
      <AppDemo active={active} />
    </div>
    <div className="more-capabilities"><span>עוד באפליקציה</span><div><Battery size={16}/> נתוני מצבר</div><div><CircleHelp size={16}/> מדריך נורות</div><div><Languages size={16}/> עברית ואנגלית</div><a href="#pricing">לחבילות ולמחירים <ArrowLeft size={15}/></a></div>
  </section>;
}
export function HowItWorks() {
  return <section className="how-section" id="how" aria-labelledby="how-title"><div className="shell">
    <div className="section-heading"><div><span className="eyebrow">התקנה ושימוש</span><h2 className="section-title" id="how-title">איך זה עובד?</h2></div><OrderLink className="text-link" /></div>
    <div className="steps-grid">
      {[{Icon:Cable,num:'01',title:'מחברים פעם אחת',description:'כשהרכב כבוי מחברים את D10 לשקע האבחון OBD-II, שנמצא בדרך כלל מתחת להגה. אפשר להשאיר אותו מחובר גם בחניה ממושכת.',detail:'כשאין שימוש, מצב השינה החכם מופעל אוטומטית.'},{Icon:Smartphone,num:'02',title:'מקשרים לטלפון',description:'מתקינים את אפליקציית D10, מפעילים Bluetooth ועוקבים אחר ההנחיות לחיבור הראשוני.',detail:'הצוות זמין לעזרה בוואטסאפ.'},{Icon:MessageCircle,num:'03',title:'סורקים בחנייה',description:'כשהרכב חונה במקום בטוח, סורקים באפליקציה ומקבלים הסבר בעברית על קוד התקלה ועל מה שכדאי לבדוק במוסך.',detail:'המידע תלוי בדגם הרכב.'}].map(({Icon,num,title,description,detail})=><article className="step" key={num}><div className="step-top"><span>{num}</span><Icon size={29} strokeWidth={1.3}/></div><h3>{title}</h3><p>{description}</p><span className="step-detail">{detail}</span></article>)}
    </div>
  </div></section>;
}
export function FinalInvitation() {
  return <section className="final-invitation shell"><div><span className="eyebrow">מתאם ומנוי Pro לשנה · משלוח חינם</span><h2>מחברים פעם אחת.<br/><span>מגיעים מוכנים למוסך.</span></h2><OrderLink className="button button-primary" /></div><div className="final-monogram" aria-hidden="true" dir="ltr">D10<span>AI</span></div></section>;
}
