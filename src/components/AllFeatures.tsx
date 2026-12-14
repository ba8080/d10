import { Activity, BatteryWarning, BookOpen, Gauge, Languages, MapPin, Plug, ScanLine, Wallet, Wrench } from 'lucide-react';
import '../features.css';

const features = [
  { Icon: ScanLine, title: 'הסבר תקלות בעברית', text: 'כל קוד תקלה מקבל הסבר פשוט: מה הוא אומר, מה יכול לגרום לו ומה לשאול במוסך.' },
  { Icon: Wallet, title: 'הערכת עלות לתיקון', text: 'טווח מחירים משוער לתיקון בישראל, כדי להגיע למוסך עם ציפיות נכונות.' },
  { Icon: MapPin, title: 'מוסכים קרובים', text: 'הצעות למוסכים באזור שלכם, ישר מתוך התקלה.' },
  { Icon: Gauge, title: 'בדיקת זיוף קילומטראז׳', text: 'הצלבה של נתוני הקילומטראז׳ מהרכב עם המאגרים הפתוחים של משרד התחבורה. שימושי במיוחד לפני קניית רכב יד שנייה.' },
  { Icon: BatteryWarning, title: 'התראה לפני שהמצבר נגמר', text: 'מעקב אחרי מתח המצבר והתראה כשהוא נחלש, לפני שהרכב לא מניע בבוקר.' },
  { Icon: Activity, title: 'נתונים חיים', text: 'סל״ד, טמפרטורת מנוע ומתח מצבר בזמן אמת, בתצוגה אחת ברורה.' },
  { Icon: Wrench, title: 'יומן טיפולים ותזכורות', text: 'היסטוריית הטיפולים של הרכב ותזכורת לטיפול הבא, במקום אחד.' },
  { Icon: BookOpen, title: 'מדריך נורות אזהרה', text: 'מה אומרת כל נורה בלוח המחוונים ומתי צריך לעצור.' },
  { Icon: Plug, title: 'מחברים פעם אחת', text: 'המתאם נשאר מחובר לשקע האבחון, ואפשר לסרוק בכל רגע בלי לחפש אותו בתא הכפפות.' },
  { Icon: Languages, title: 'אייפון ואנדרואיד', text: 'אפליקציה בעברית ובאנגלית, ל־iPhone ול־Android.' },
];

export function AllFeatures() {
  return <section className="all-features" id="capabilities" aria-labelledby="all-features-title">
    <div className="shell">
      <div className="section-heading">
        <div><span className="eyebrow">כל היכולות</span><h2 className="section-title" id="all-features-title">מה D10 AI עושה?</h2></div>
        <p>מתאם <bdi dir="ltr">OBD-II</bdi> אחד ואפליקציה אחת, שמכסים את כל מה שקורה ברכב: מתקלה ועד קנייה של רכב יד שנייה.</p>
      </div>
      <ul className="all-features-grid">
        {features.map(({ Icon, title, text }) => <li key={title} className="all-features-item">
          <span className="all-features-icon"><Icon size={22} aria-hidden="true" /></span>
          <h3>{title}</h3>
          <p>{text}</p>
        </li>)}
      </ul>
      <p className="all-features-note">הנתונים והיכולות הזמינים משתנים לפי יצרן, דגם ושנת ייצור. D10 נותן מידע ואינו מחליף בדיקה מקצועית.</p>
    </div>
  </section>;
}
