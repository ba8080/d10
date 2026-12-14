import { MessageCircle, ShieldCheck, Languages, Wrench } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../packages';

/**
 * Real customer reviews only. Add an entry only with the reviewer's permission.
 * If the reviewer got the adapter for free (pilot), set `pilot: true` so it is disclosed.
 * The section stays hidden until there are at least MIN_REVIEWS entries.
 */
export type Review = { quote: string; name: string; city: string; car: string; finding?: string; pilot?: boolean };
export const REVIEWS: Review[] = [];
const MIN_REVIEWS = 3;

export function ReviewsSection() {
  if (REVIEWS.length < MIN_REVIEWS) return null;
  return (
    <section id="reviews" className="ts-section" dir="rtl" aria-labelledby="ts-reviews-title">
      <div className="ts-inner">
        <p className="ts-kicker">נהגים מספרים</p>
        <h2 id="ts-reviews-title">מה D10 מצא אצלם ברכב</h2>
        <div className="ts-reviews">
          {REVIEWS.map((r, i) => (
            <figure className="ts-review" key={i}>
              <blockquote>“{r.quote}”</blockquote>
              {r.finding && <p className="ts-finding">🔍 {r.finding}</p>}
              <figcaption>{r.name}, {r.city} · {r.car}{r.pilot && <span className="ts-pilot"> · קיבל מתאם לניסיון</span>}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MadeInIsraelSection() {
  return (
    <section id="about" className="ts-section ts-about" dir="rtl" aria-labelledby="ts-about-title">
      <div className="ts-inner">
        <p className="ts-kicker">מי אנחנו</p>
        <h2 id="ts-about-title">פותח בישראל, על ידי מהנדסים ישראלים</h2>
        <p className="ts-lead">גם אנחנו מכירים את הרגע שבו נדלקת נורה ולא ברור מה לשאול במוסך. פיתחנו את D10 כדי שכל נהג יוכל לקרוא בעברית מה מחשב הרכב זיהה ולהבין מה כדאי לברר לפני שמאשרים תיקון.</p>
        <ul className="ts-points">
          <li><Languages size={20} aria-hidden="true" /><span><b>בעברית ולשוק הישראלי</b> — הסברים, הערכות עלות ומוסכים בארץ.</span></li>
          <li><Wrench size={20} aria-hidden="true" /><span><b>מידע לפני התיקון.</b> אנחנו לא מרוויחים מהתיקון שלכם.</span></li>
          <li><ShieldCheck size={20} aria-hidden="true" /><span><b>אחריות לשנה</b> על פגמי ייצור במתאם. <a href="/returns/">תנאי ביטול והחזרה</a></span></li>
          <li><MessageCircle size={20} aria-hidden="true" /><span><b>תמיכה בעברית</b> <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">כתבו לנו בוואטסאפ</a> ונחזור אליכם.</span></li>
        </ul>
      </div>
    </section>
  );
}
