import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ClipboardCheck, ArrowLeft, ArrowUpLeft, CarFront, ChevronDown, MessageCircle, ShieldCheck, Smartphone, Truck } from 'lucide-react';
import { trackCheckout, trackWhatsAppOrder, SALES_PAGE_URL } from '../utils';
import { packages, useSelectedPackage, getOrderWhatsAppUrl, WHATSAPP_NUMBER } from '../packages';
import { OrderLink } from './OrderLink';
import { VehicleCoverage } from './VehicleCoverage';
import '../purchase.css';

const generalWhatsApp = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('היי, אשמח לקבל פרטים על D10')}`;

type CarDetails = { brand: string; model: string; year: string; platform: string; port: string };
const emptyCar: CarDetails = { brand: '', model: '', year: '', platform: '', port: '' };

function ModelInquiry() {
  const [car, setCar] = useState<CarDetails>(emptyCar);
  const [requestUrl, setRequestUrl] = useState('');
  const [error, setError] = useState('');
  const resultRef = useRef<HTMLDivElement>(null);
  const hasPhone = car.platform === 'Android' || car.platform === 'iPhone (iOS)';
  const hasPort = car.port === 'כן';
  const lastYear = new Date().getFullYear() + 1;

  useEffect(() => {
    if (requestUrl) resultRef.current?.focus();
  }, [requestUrl]);

  const updateCar = (key: keyof CarDetails, value: string) => {
    setCar((previous) => ({ ...previous, [key]: value }));
    setRequestUrl('');
    setError('');
  };

  const checkRequirements = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!car.brand.trim() || !car.model.trim()) {
      setError('יש למלא שם יצרן ודגם, לדוגמה טויוטה קורולה.');
      event.currentTarget.querySelector<HTMLInputElement>(!car.brand.trim() ? '#ps-brand' : '#ps-model')?.focus();
      return;
    }
    const message = `היי צוות D10, אשמח למידע על הדגם שלי.\nיצרן: ${car.brand.trim()}\nדגם: ${car.model.trim()}\nשנת ייצור: ${car.year}\nטלפון: ${car.platform}\nשקע OBD-II: ${car.port || "לא בטוח"}\nהאם הרכב והטלפון נתמכים, ואילו יכולות זמינות לדגם שלי?`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    setRequestUrl(url);
    setError('');
  };

  return (
    <form className="ps-compatibility-form" onSubmit={checkRequirements}>
      <div className="ps-form-heading"><h3>בדיקת דרישות החיבור</h3></div>
      <div className="ps-form-grid">
        <label htmlFor="ps-brand">יצרן הרכב
          <input id="ps-brand" name="brand" autoComplete="off" placeholder="למשל, טויוטה" maxLength={60} required value={car.brand} onChange={(event) => updateCar('brand', event.target.value)} />
        </label>
        <label htmlFor="ps-model">דגם
          <input id="ps-model" name="model" autoComplete="off" placeholder="למשל, קורולה" maxLength={80} required value={car.model} onChange={(event) => updateCar('model', event.target.value)} />
        </label>
        <label htmlFor="ps-year">שנת ייצור
          <input id="ps-year" name="year" type="number" inputMode="numeric" min="1900" max={lastYear} placeholder="למשל, 2020" required value={car.year} onChange={(event) => updateCar('year', event.target.value)} />
        </label>
        <label htmlFor="ps-platform">סוג הטלפון
          <span className="ps-select-wrap"><select id="ps-platform" name="platform" required value={car.platform} onChange={(event) => updateCar('platform', event.target.value)}>
            <option value="" disabled>בחרו סוג טלפון</option>
            <option value="iPhone (iOS)">iPhone (iOS)</option>
            <option value="Android">Android</option>
            <option value="אחר / לא בטוח">אחר / לא בטוח</option>
          </select><ChevronDown size={16} aria-hidden="true" /></span>
        </label>
        <label htmlFor="ps-port" className="ps-port">יש ברכב שקע OBD-II? (לא חובה)
          <span className="ps-select-wrap">
            <select id="ps-port" name="port" value={car.port} onChange={event => updateCar('port', event.target.value)}>
              <option value="">לא בטוחים</option>
              <option value="כן">כן</option>
              <option value="לא">לא</option>
            </select>
            <ChevronDown size={16} aria-hidden="true" />
          </span>
        </label>
      </div>
      <button className="button ps-prepare-button" type="submit" aria-describedby="ps-whatsapp-info">
        <ClipboardCheck size={18} aria-hidden="true" />בדיקה ראשונית
      </button>
      <p className="ps-form-note" id="ps-whatsapp-info">הבדיקה מתבססת על הפרטים שמילאתם ואינה מאמתת דגם מול מאגר רכבים. הפרטים נשארים בדפדפן עד שתבחרו לפתוח את וואטסאפ.</p>
      <div className="ps-form-status" aria-live="polite" aria-atomic="true">
        {error && <p className="ps-form-error">{error}</p>}
        {requestUrl && <div ref={resultRef} className="ps-request-ready" tabIndex={-1}>
          <h4><bdi>{car.brand.trim()} {car.model.trim()} · {car.year}</bdi></h4>
          <p>{car.port === 'לא'
            ? 'המתאם דורש שקע OBD-II. אם אין שקע כזה ברכב, אין אפשרות לחבר אליו את D10.'
            : !hasPhone
              ? 'האפליקציה דורשת אייפון או טלפון Android בגרסה נתמכת, עם Bluetooth פעיל.'
              : hasPort
                ? 'לפי הפרטים שמילאתם, יש ברכב שקע מתאים וסוג הטלפון נתמך. נדרשים גם Bluetooth וגרסת מערכת נתמכת.'
                : Number(car.year) >= 2004
                  ? 'ברוב הרכבים שנמכרו בישראל משנת 2004 יש שקע OBD-II. חפשו את השקע מתחת להגה או בספר הרכב.'
                  : 'ברכב מהשנתון הזה כדאי לוודא בספר הרכב שקיים שקע OBD-II, או לפנות לצוות עם הדגם המדויק.'}</p>
          <p>הצוות יוכל לברר אילו נתונים זמינים בדגם שלכם.</p>
          <a href={requestUrl} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={18} aria-hidden="true" />בירור בוואטסאפ לפי הדגם<ArrowUpLeft size={16} aria-hidden="true" />
          </a>
        </div>}
      </div>
    </form>
  );
}

export function CompatibilitySection() {
  return (
    <section id="compatibility" className="ps-compatibility" dir="rtl" aria-labelledby="ps-compatibility-title">
      <div className="shell ps-compatibility-layout">
        <div className="ps-compatibility-copy">
          <span className="eyebrow">חיבור לרכב ולטלפון</span>
          <h2 id="ps-compatibility-title" className="section-title"><VehicleCoverage /></h2>
          <p>לפי נתוני D10. אפשר להזמין ישירות, בלי למלא פרטי רכב. הנתונים שאפשר לקרוא משתנים לפי דגם ושנת ייצור.</p>
          <OrderLink className="store-order" />
        </div>
        <div className="ps-connection">
          <div className="ps-compatibility-detail">
            <CarFront size={23} aria-hidden="true" />
            <div>
              <h3>שקע אבחון <bdi dir="ltr">OBD-II</bdi></h3>
              <p>השקע נמצא בדרך כלל מתחת להגה. הוא קיים ברוב הרכבים שנמכרו בישראל משנת 2004 בערך.</p>
            </div>
          </div>
          <div className="ps-compatibility-detail">
            <Smartphone size={23} aria-hidden="true" />
            <div>
              <h3>טלפון עם <bdi>Bluetooth</bdi></h3>
              <p>האפליקציה פועלת בגרסאות נתמכות של <bdi>iOS</bdi> ו־<bdi>Android</bdi>. לחלק מהפעולות נדרש גם חיבור לאינטרנט.</p>
            </div>
          </div>
          <details className="ps-model-help">
            <summary>
              <ClipboardCheck size={19} aria-hidden="true" />
              מפרט טכני ושימוש יומיומי
              <ChevronDown size={18} aria-hidden="true" />
            </summary>
            <dl className="ps-specs">
              <div><dt>חיבור לרכב</dt><dd>מתאם לשקע <bdi>OBD-II</bdi>. מחברים ומנתקים כשהרכב כבוי. בשימוש יומיומי משאירים את המתאם מחובר.</dd></div>
              <div><dt>קישור לטלפון</dt><dd>מפעילים <bdi>Bluetooth</bdi> ועוקבים אחר הוראות החיבור באפליקציה. בחיבור הראשון ודאו שאתם בוחרים במתאם שלכם.</dd></div>
              <div><dt>מה קוראים</dt><dd>קודי תקלות במנוע ובמערכת הפליטה. נתוני חיישנים כמו טמפרטורה ומתח המצבר תלויים ברכב. ייתכן שלא תהיה גישה למערכות כמו כריות אוויר ו־<bdi>ABS</bdi>.</dd></div>
              <div><dt>צריכת חשמל</dt><dd>המתאם מקבל חשמל מהרכב. אם הרכב עומד תקופה ממושכת, מומלץ לנתק את המתאם כדי לצמצם את צריכת החשמל מהמצבר.</dd></div>
            </dl>
          </details>
          <details className="ps-model-help ps-inquiry">
            <summary>
              <MessageCircle size={19} aria-hidden="true" />
              בדיקת חיבור ובירור לפי דגם
              <ChevronDown size={18} aria-hidden="true" />
            </summary>
            <ModelInquiry />
          </details>
        </div>
      </div>
    </section>
  );
}

export function PurchaseSection() {
  const { selected, selectPackage } = useSelectedPackage();

  return (
    <section id="pricing" className="ps-purchase" dir="rtl" aria-labelledby="ps-purchase-title">
      <div className="shell">
        <div className="ps-purchase-heading">
          <div><span className="eyebrow">הזמנת D10</span><h2 id="ps-purchase-title" className="section-title">חבילות ומחירים</h2></div>
          <p>רכב נוסף בבית? מתאם לכל רכב מאפשר להשאיר אותו מחובר בלי להעביר בין הרכבים. כל חבילה כוללת <bdi>Pro</bdi> לשנה ומשלוח חינם. <strong>אין חידוש אוטומטי.</strong></p>
        </div>
        <div className="ps-purchase-layout">
          <fieldset className="ps-packages">
            <legend>בחרו חבילה כדי לראות את הסכום לתשלום</legend>
            {packages.map((item) => (
              <label key={item.id} className={`ps-package ${selected.id === item.id ? 'ps-package-selected' : ''}`}>
                <input type="radio" name="d10-package" value={item.id} checked={selected.id === item.id} onChange={() => selectPackage(item.id)} />
                <span className="ps-package-info">
                  <span className="ps-package-name">{item.title}</span>
                  <span className="ps-package-description">{item.description}</span>
                  {item.saving > 0 && <span className="ps-package-saving">חוסכים <bdi>₪{item.saving}</bdi> לעומת קנייה בנפרד</span>}
                </span>
                <span className="ps-package-price">
                  <strong><bdi>₪{item.price}</bdi></strong>
                  <span>{item.quantity === 1 ? 'מחיר החבילה' : <><bdi>₪{item.perUnit}</bdi> למתאם</>}</span>
                </span>
              </label>
            ))}
          </fieldset>

          <aside id="order-summary" className="ps-order" aria-label="סיכום החבילה">
            <div className="ps-order-totals" aria-live="polite" aria-atomic="true">
              <h3>{selected.description}</h3>
              <div className="ps-order-total"><span>סה״כ כולל מע״מ</span><strong><bdi>₪{selected.price}</bdi></strong></div>
            </div>
            <ul className="ps-order-benefits">
              <li><CarFront size={18} aria-hidden="true" /><span><VehicleCoverage /></span></li>
              <li><Truck size={18} aria-hidden="true" /><span>משלוח חינם עד הבית תוך <bdi>3–4</bdi> ימי עסקים</span></li>
              <li><ShieldCheck size={18} aria-hidden="true" /><span>שנה אחריות על פגמי ייצור</span></li>
            </ul>
            <p className="ps-handoff" id="ps-handoff" aria-live="polite">
              {selected.quantity === 1
                ? <>בעמוד התשלום של HYP כבר מסומן מתאם אחד. מלאו את פרטי המשלוח והתשלום.</>
                : <>ב־HYP מסומן מתאם אחד. תחת ״פריטים בהזמנה״ בטלו את הסימון שלו. {selected.quantity === 4 && <>לחצו על ״הצג עוד״. </>}בחרו חבילה של {selected.quantity} מתאמים. לפני התשלום ודאו שהסכום הוא <strong><bdi>₪{selected.price}</bdi></strong>.</>}
            </p>
            <a className="button button-primary ps-checkout-button" href={SALES_PAGE_URL} aria-describedby="ps-handoff" onClick={() => trackCheckout(selected.price)}>
              {selected.quantity === 1 ? 'להזמנה מאובטחת' : 'לבחירת החבילה ב־HYP'}<ArrowLeft size={19} aria-hidden="true" />
            </a>
            <a className="ps-order-chat" href={getOrderWhatsAppUrl(selected)} target="_blank" rel="noopener noreferrer" onClick={trackWhatsAppOrder}>
              <MessageCircle size={18} aria-hidden="true" />הזמנה בוואטסאפ עם צוות D10
            </a>
            <p className="ps-checkout-note">בתום השנה תוכלו לבחור אם להמשיך עם Pro בכ־20 ₪ לחודש. אין חיוב אוטומטי.</p>
            <p className="ps-payment-info">התשלום מתבצע בחיבור מוצפן דרך <bdi>HYP</bdi>. פרטי הכרטיס אינם נשמרים אצל <bdi>D10</bdi>.</p>
            <div className="ps-policies">
              <a className="ps-returns-link" href="/returns/">ביטולים והחזרות</a>
              <a className="ps-returns-link" href="/terms/" target="_blank" rel="noopener noreferrer">תקנון הרכישה</a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

const faqs = [
  { question: 'למה צריך מתאם אם אפשר לצלם את הנורה ולשלוח לצ׳אט?', answer: <>אותה נורת מנוע נדלקת בגלל תקלות שונות. בתמונה רואים את הסמל, אבל קוד התקלה שמור במחשב הרכב. המתאם קורא את הקוד ומעביר אותו לטלפון. האפליקציה נעזרת בבינה מלאכותית כדי להסביר בעברית מה עשוי לגרום לתקלה ומה כדאי לשאול במוסך. <a href="#features">לדו״ח לדוגמה</a></> },
  { question: 'מה צריך כדי לחבר את D10?', answer: <>שקע אבחון <bdi dir="ltr">OBD-II</bdi> וטלפון עם <bdi>Bluetooth</bdi> בגרסה נתמכת של <bdi>iOS</bdi> או <bdi>Android</bdi>. אפשר להזמין ישירות. לשאלה על רכב מסוים אפשר לפנות לצוות דרך <a href="#compatibility">בירור לפי דגם</a>.</> },
  { question: 'איך מתחילים להשתמש?', answer: <>כשהרכב כבוי, מחברים את המתאם לשקע OBD-II לפי ההוראות. מתקינים את האפליקציה ומבצעים חיבור ראשוני. משתמשים באפליקציה רק כשהרכב חונה במקום בטוח.</> },
  { question: 'אפשר להשאיר את המתאם מחובר? מה לגבי המצבר?', answer: <>בשימוש יומיומי מחברים פעם אחת ומשאירים מחובר. אם הרכב עומד זמן ממושך, מומלץ לנתק את המתאם כדי למנוע צריכת חשמל מהמצבר. מחברים ומנתקים רק כשהרכב כבוי.</> },
  { question: 'האם כל היכולות זמינות בכל רכב?', answer: <>קריאת קודי תקלות במנוע ובמערכת הפליטה היא הבסיס. נתונים נוספים, כמו טמפרטורה ונתוני מצבר, תלויים בדגם, בשנת הייצור ובמערכות הרכב.</> },
  { question: 'צריך לשלם מנוי חודשי?', answer: <>כל חבילה כוללת מנוי Pro לשנה מיום ההפעלה באפליקציה. אין חידוש או חיוב אוטומטי. בסוף השנה תוכלו לבחור אם להמשיך בכ־20 ₪ לחודש. המחיר המדויק יוצג לפני ההצטרפות. בלי חידוש, יכולות Pro לא יהיו זמינות.</> },
  { question: 'מתי ההזמנה מגיעה ומה לגבי אחריות והחזרות?', answer: <>המשלוח עד הבית בחינם, תוך <bdi>3–4</bdi> ימי עסקים מאישור התשלום וקבלת כתובת מלאה, בכפוף לאזורי השירות של חברת השילוח. המתאם מגיע עם אחריות לשנה על פגמי ייצור. לתנאי ביטול עסקה והחזרת מוצר, ראו את <a href="/returns/">מדיניות הביטולים וההחזרות</a>. לשאלה לגבי הזמנה אפשר לפנות לצוות.</> },
  { question: 'האם החבילה כוללת ייצוא נתונים או גישה ל־API?', answer: <>החבילות באתר מיועדות לצפייה בנתוני הרכב באפליקציה. ייצוא לקובץ או חיבור למערכת חיצונית אינם מובטחים כחלק מהחבילה. אם אתם צריכים פורמט או חיבור מסוים, <a href="mailto:support@d10.store">בררו עם הצוות לפני הרכישה</a>.</> },
  { question: 'האם D10 מחליף בדיקה במוסך?', answer: <>D10 מספק מידע ממערכות הרכב ועוזר להבין אותו. הוא אינו תחליף לאבחון מקצועי, לבדיקה מכנית או לבדיקה לפני קנייה, ואינו קובע אם בטוח להמשיך בנסיעה. במקרה של תקלה או נורת אזהרה, פועלים לפי ספר הרכב ופונים לאיש מקצוע.</> },
];

export function FAQSection() {
  return (
    <section id="faq" className="ps-faq" dir="rtl" aria-labelledby="ps-faq-title">
      <div className="shell ps-faq-layout">
        <div className="ps-faq-heading"><span className="eyebrow">טוב לדעת</span><h2 id="ps-faq-title" className="section-title">שאלות נפוצות</h2><a className="ps-faq-contact" href={generalWhatsApp} target="_blank" rel="noopener noreferrer">יש עוד שאלה? אנחנו כאן<ArrowUpLeft size={17} aria-hidden="true" /></a></div>
        <div className="ps-faq-list">
          {faqs.map((item, index) => <details className="ps-faq-item" key={item.question}><summary><span className="ps-faq-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><span>{item.question}</span><ChevronDown size={19} aria-hidden="true" /></summary><div className="ps-faq-answer"><p>{item.answer}</p></div></details>)}
        </div>
      </div>
    </section>
  );
}
