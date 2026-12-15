import React from 'react';

const LegalPage = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="legal-page" dir="rtl">
    <div className="shell">
      <a href="/#home" className="legal-back">→ חזרה לאתר</a>
      <h1>{title}</h1>
      <div className="legal-content">{children}</div>
    </div>
  </div>
);

export const PrivacyPolicy = () => (
  <LegalPage title="מדיניות פרטיות">
    <p>עודכן בדצמבר 2026</p>
    <h2 className="text-base font-bold text-white">1. כללי</h2>
    <p><bdi>D10 AI</bdi> מפעילה את האתר <bdi>www.d10.store</bdi> ואת אפליקציית <bdi>D10 AI</bdi>. מדיניות זו מסבירה כיצד אנו אוספים, משתמשים ומגנים על המידע שלכם בהתאם לחוק הגנת הפרטיות, התשמ"א-1981.</p>
    <h2 className="text-base font-bold text-white">2. מידע שאנו אוספים</h2>
    <ul className="list-disc pr-6 space-y-1">
      <li>שם, כתובת דוא"ל ומספר טלפון</li>
      <li>פרטי ההזמנה, כתובת למשלוח ומצב התשלום</li>
      <li>נתוני רכב שנקראים באמצעות האפליקציה, כגון קודי תקלה ונתוני חיישנים</li>
      <li>כתובת <bdi>IP</bdi>, סוג הדפדפן והדפים שבהם ביקרתם</li>
      <li>מידע מכלי מדידה ופרסום בהסכמתכם</li>
    </ul>
    <h2 className="text-base font-bold text-white">3. מטרות</h2>
    <ul className="list-disc pr-6 space-y-1">
      <li>עיבוד הזמנות ואספקת המוצר</li>
      <li>הצגת נתוני הרכב והסברים באפליקציה</li>
      <li>שירות לקוחות ותמיכה טכנית</li>
      <li>שיפור מוצרים ושירותים</li>
      <li>דיוור שיווקי בהסכמה מפורשת בלבד</li>
    </ul>
    <h2 className="text-base font-bold text-white">4. שיתוף מידע</h2>
    <p>איננו מוכרים מידע אישי. אנו משתפים ספקי סליקה, שילוח, אחסון ושירותי בינה מלאכותית במידע הנדרש למתן השירות. אנו מעבירים מידע גם כשהחוק מחייב זאת. מידע על כלי המדידה והפרסום מופיע בסעיף 7.</p>
    <h2 className="text-base font-bold text-white">5. אבטחת מידע</h2>
    <p>החיבור לאתר מוצפן באמצעות <bdi>HTTPS</bdi>. התשלום בכרטיס אשראי מתבצע בעמוד המאובטח של <bdi>HYP</bdi>. איננו שומרים את פרטי כרטיס האשראי. אין אפשרות להבטיח אבטחה מלאה של מידע באינטרנט.</p>
    <h2 className="text-base font-bold text-white">6. עיון, תיקון ומחיקת מידע אישי</h2>
    <p>אפשר לפנות אלינו כדי לעיין במידע שנאסף עליכם, לבקש לתקן מידע שגוי או למחוק מידע אישי בהתאם לדין. אפשר גם לבקש הסרה מרשימות תפוצה בכל עת.</p>
    <p>לפניות בנושא פרטיות כתבו לכתובת <a href="mailto:support@d10.store" dir="ltr">support@d10.store</a>.</p>
    <p><a href={`mailto:support@d10.store?subject=${encodeURIComponent('בקשה למחיקת מידע אישי')}`}>בקשה למחיקת מידע אישי בדוא״ל</a></p>
    <h2 className="text-base font-bold text-white">7. עוגיות (Cookies)</h2>
    <p>אנו שומרים בדפדפן את העדפות הפרטיות והנגישות שלכם ואת החבילה שבחרתם במהלך הביקור.</p>
    <p>כלי המדידה והפרסום <bdi>Meta Pixel</bdi> ו־<bdi>TikTok Pixel</bdi> נטענים רק לאחר אישורכם. הם משמשים למדידת ביקורים, לחיצות על קישורי הזמנה ורכישות. אפשר לשנות את הבחירה בכל עת דרך ״העדפות עוגיות״ בתחתית האתר.</p>
    <p>מידע נוסף מופיע <a href="/terms/#privacy">בסעיף הפרטיות בתקנון</a>.</p>
  </LegalPage>
);

export const AccessibilityStatement = () => (
  <LegalPage title="הצהרת נגישות">
    <p>עודכן בדצמבר 2026</p>
    <h2 className="text-base font-bold text-white">מחויבות לנגישות</h2>
    <p>D10 מחויבת להנגיש את האתר לכלל האוכלוסייה, לרבות אנשים עם מוגבלויות, בהתאם לחוק שוויון זכויות לאנשים עם מוגבלות, תשנ"ח-1998 ותקנות הנגישות הרלוונטיות.</p>
    <h2 className="text-base font-bold text-white">רמת נגישות</h2>
    <p>שילבנו באתר את אמצעי הנגישות הבאים.</p>
    <ul className="list-disc pr-6 space-y-1">
      <li>HTML סמנטי ומובנה</li>
      <li>ניווט מלא באמצעות מקלדת</li>
      <li>תמיכה בתוכנות קריאת מסך (ARIA)</li>
      <li>ניגודיות צבעים מספקת</li>
      <li>תמיכה מלאה בכיוון RTL</li>
      <li>אפשרות הגדלת טקסט</li>
      <li>גופן קריא ונגיש</li>
    </ul>
    <h2 className="text-base font-bold text-white">כלי נגישות באתר</h2>
    <p>אפשר להתאים את התצוגה באמצעות כפתור הנגישות באתר.</p>
    <ul className="list-disc pr-6 space-y-1">
      <li>הגדלת טקסט</li>
      <li>הגברת ניגודיות</li>
      <li>החלפה לגופן קריא</li>
      <li>הדגשת קישורים</li>
      <li>הפחתת אנימציות</li>
    </ul>
    <h2 className="text-base font-bold text-white">חריגים ידועים</h2>
    <p>תכנים ושירותים חיצוניים, כגון עמוד התשלום ו־WhatsApp, מופעלים על ידי ספקים אחרים. אם נתקלתם בקושי, ניתן לפנות אלינו לקבלת סיוע.</p>
    <h2 className="text-base font-bold text-white">פניות בנושא נגישות</h2>
    <p>נתקלתם בבעיית נגישות? נשמח לסייע.</p>
    <ul className="list-disc pr-6 space-y-1">
      <li>כתבו לכתובת <a href="mailto:support@d10.store" dir="ltr">support@d10.store</a></li>
      <li>אנו מתחייבים לטפל בכל פנייה תוך 7 ימי עסקים</li>
    </ul>
  </LegalPage>
);

export const ReturnsCancellationPolicy = () => (
  <LegalPage title="ביטולים והחזרות">
    <p>עודכן בדצמבר 2026</p>
    <p>מדיניות זו מבוססת על חוק הגנת הצרכן, התשמ״א-1981, ועל תקנות הגנת הצרכן (ביטול עסקה), התשע״א-2010.</p>

    <h2 className="text-base font-bold text-white">זכות ביטול</h2>
    <p>הלקוח רשאי לבטל את העסקה <strong>בתוך 14 ימים מיום קבלת המוצר או מיום קבלת מסמך הגילוי, לפי המאוחר מביניהם</strong>, וזאת ללא צורך בציון סיבה.</p>

    <h2 className="text-base font-bold text-white">אופן הביטול</h2>
    <p>אפשר לפנות בדוא״ל לכתובת <a href="mailto:support@d10.store" dir="ltr">support@d10.store</a>, <a href="https://wa.me/972552674465">בוואטסאפ</a>, בטלפון <a href="tel:+972552674465" dir="ltr">055-2674465</a> או בכתב. ציינו את שם המזמין ואת מספר ההזמנה או מספר הטלפון.</p>

    <h2 className="text-base font-bold text-white">דמי ביטול</h2>
    <p>במקרה של ביטול שלא בשל פגם או אי-התאמה, העסק רשאי לגבות דמי ביטול בשיעור של <strong>5% ממחיר העסקה או 100 ₪, הנמוך מביניהם</strong>.</p>

    <h2 className="text-base font-bold text-white">תנאים להחזרת המוצר</h2>
    <ul className="list-disc pr-6 space-y-1">
      <li>מחזירים את המוצר שלם ותקין באריזתו המקורית, בצירוף כל האביזרים.</li>
      <li>את הכתובת להחזרה תקבלו משירות הלקוחות.</li>
      <li>עלות ההחזרה חלה על הלקוח, למעט במקרה של פגם או אי־התאמה לתיאור.</li>
    </ul>

    <h2 className="text-base font-bold text-white">החזר כספי</h2>
    <p>ההחזר יתבצע באמצעי התשלום המקורי, <strong>תוך 14 ימים ממועד קבלת הודעת הביטול</strong>, בכפוף להחזרת המוצר.</p>

    <h2 className="text-base font-bold text-white">מוצר פגום / אי-התאמה</h2>
    <p>במקרה של מוצר פגום או שאינו תואם את תיאורו, הלקוח זכאי ל<strong>החלפה או החזר כספי מלא ללא גביית דמי ביטול</strong>. אפשר לפנות אלינו בכתובת <a href="mailto:support@d10.store" dir="ltr">support@d10.store</a>.</p>
    <p><a href="/terms/#cancel">לתנאי הביטול וההחזרה המלאים בתקנון</a></p>

    <h2 className="text-base font-bold text-white">אחריות</h2>
    <p>המוצר מגיע עם אחריות לתקופה של שנה אחת מיום הרכישה. האחריות מכסה פגמי ייצור בלבד ואינה חלה על נזק שנגרם כתוצאה משימוש לא תקין. <a href="/terms/#warranty">לתנאי האחריות המלאים בתקנון</a></p>
  </LegalPage>
);
