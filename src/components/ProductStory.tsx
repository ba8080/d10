import { useState, useRef, type KeyboardEvent } from 'react';
import { ArrowLeft, ArrowUpLeft, Check, CheckCheck, Activity, ScanLine, Wrench, Cable, Smartphone, MessageCircle, Truck, ShieldCheck, CreditCard, Languages, CircleHelp, Gauge, Battery, Thermometer, Bluetooth, ChevronDown, MapPin, Wallet } from 'lucide-react';

const experiences = [
  {id:'diagnostics', Icon:ScanLine, number:'01', title:'מה אומרת נורת המנוע?', short:'אבחון תקלות', text:'סיבות אפשריות, שאלות למוסך והערכת עלות לתיקון.'},
  {id:'live', Icon:Activity, number:'02', title:'כל הנתונים, במבט אחד.', short:'נתוני רכב', text:'סל״ד, טמפרטורה ונתוני מצבר — מרוכזים בתצוגה נוחה. הנתונים הזמינים תלויים בדגם הרכב.'},
  {id:'maintenance', Icon:Wrench, number:'03', title:'גם לטיפול הבא יש מקום.', short:'מעקב טיפולים', text:'מרכזים את היסטוריית הטיפולים והתזכורות, ושומרים את הדברים שחשוב לזכור במקום אחד.'},
];
function AppDemo({ active }: { active:number }) {
  const [expanded, setExpanded] = useState(false);
  return <div className="demo-stage" onPointerMove={event=>{ if(event.pointerType!=="mouse") return; const rect=event.currentTarget.getBoundingClientRect(); event.currentTarget.style.setProperty("--tilt-x", `${(event.clientY-rect.top-rect.height/2)/-45}deg`); event.currentTarget.style.setProperty("--tilt-y", `${(event.clientX-rect.left-rect.width/2)/45}deg`); }} onPointerLeave={event=>{event.currentTarget.style.setProperty("--tilt-x","0deg");event.currentTarget.style.setProperty("--tilt-y","0deg");}}>
    <div className="demo-stage-label"><span className="eyebrow">כל המידע. ממש כאן.</span><span dir="ltr">LIVE INTERFACE / DEMO</span></div>
    <div className="app-window">
      <div className="app-header"><span className="app-logo" dir="ltr">D10<span>AI</span></span><span className="app-connected"><Bluetooth size={12}/> תצוגה לדוגמה</span><span className="app-avatar" aria-hidden="true">ד</span></div>
      <div className="app-car"><div><span>הרכב שלי</span><strong>מידע מהרכב</strong></div><div className="car-icon"><Gauge size={27} strokeWidth={1.3}/></div></div>
      <div className="app-tabs" aria-hidden="true">{experiences.map((item,i)=><span className={active===i?'active':''} key={item.id}>{item.short}</span>)}</div>
      {experiences.map((item,index)=><div className="app-panel" id={`experience-${item.id}`} key={item.id} role="tabpanel" hidden={active!==index} aria-labelledby={`tab-${item.id}`} tabIndex={0}>
        {index===0 && <>
          <div className="scan-complete"><span><CheckCheck size={18}/> האבחון הושלם</span><span>דוגמה להמחשה</span></div>
          <div className="diagnostic-card">
            <div className="diagnostic-top"><span className="engine-icon"><ScanLine size={23}/></span><span className="status-tag">מומלץ לבדוק במוסך</span></div>
            <span className="app-label">קוד תקלה <bdi dir="ltr">P0420</bdi></span>
            <h3>יעילות הממיר הקטליטי נמוכה</h3>
            <p>הרכב מזהה ירידה ביעילות מערכת הפחתת הפליטות. הסיבה יכולה להיות גם דליפת פליטה או חיישן תקול.</p>
            <button className="report-button" onClick={()=>setExpanded(!expanded)} aria-expanded={expanded} aria-controls="sample-report">
              {expanded?'סגירת ניתוח התקלה':'מה לבדוק וכמה זה יכול לעלות?'}<ArrowLeft size={16}/>
            </button>
            <div className="sample-report" id="sample-report" hidden={!expanded}>
              <strong>מה הסיבות האפשריות?</strong>
              <ul><li>דליפה במערכת הפליטה</li><li>חיישן חמצן שמדווח נתונים לא תקינים</li><li>ממיר קטליטי בלוי או תקלה בפעולת המנוע</li></ul>
              <strong>מה כדאי לעשות?</strong>
              <p>מבקשים מהמוסך לבדוק קודים נוספים, נזילות ונתוני חיישנים לפני שמחליפים חלק.</p>
              <strong><Wallet size={12} aria-hidden="true" style={{display:'inline',verticalAlign:'middle'}}/> כמה זה עשוי לעלות?</strong>
              <p>החלפת חיישן חמצן עשויה לעלות <bdi>₪600–1,400</bdi>. ממיר קטליטי (חלק בלבד) עשוי לעלות <bdi>₪1,500–7,000+</bdi>.</p>
              <a className="demo-garage-link" href="https://www.google.com/maps/search/?api=1&query=%D7%9E%D7%95%D7%A1%D7%9A%20%D7%93%D7%99%D7%90%D7%92%D7%A0%D7%95%D7%A1%D7%98%D7%99%D7%A7%D7%94%20%D7%A8%D7%9B%D7%91" target="_blank" rel="noopener noreferrer"><MapPin size={14} aria-hidden="true" /> חיפוש מוסך ב־Google Maps <ArrowUpLeft size={13} aria-hidden="true"/></a>
              <small>טווחי המחיר להמחשה בלבד והם תלויים בדגם, בעבודה ובמע״מ. אין להסיק מהקוד לבדו מהו החלק התקול.</small>
            </div>
          </div>
          <div className="app-hint"><CircleHelp size={15}/><span>מבינים את הגורמים, את הפעולות האפשריות ואת טווחי המחיר — לא רק את הקוד.</span></div>
        </>}
        {index===1 && <>
          <div className="scan-complete"><span><Activity size={18}/> תמונת מצב של הרכב</span><span>נתונים לדוגמה</span></div>
          <div className="live-gauge"><div className="gauge-arc"><span>סיבובי מנוע</span><strong dir="ltr">820</strong><small>RPM</small></div><div className="gauge-ticks" aria-hidden="true"><span>0</span><span>8,000</span></div></div>
          <svg className="live-signal" viewBox="0 0 320 38" aria-hidden="true"><path d="M0 26H24L30 17L37 29L45 22H65L73 5L82 34L90 20H119L130 13L143 25L150 20H185L195 5L205 35L214 21H255L265 15L278 27L285 22H320"/></svg><div className="live-readings"><div><Thermometer size={18}/><span>טמפרטורת נוזל קירור</span><bdi>88°C</bdi></div><div><Battery size={18}/><span>מתח מצבר</span><bdi>12.6V</bdi></div></div>
          <div className="app-hint"><CircleHelp size={15}/><span>זמינות הנתונים תלויה ברכב ובתמיכת המערכות.</span></div>
        </>}
        {index===2 && <>
          <div className="scan-complete"><span><Wrench size={18}/> היומן של הרכב</span><span>נתונים לדוגמה</span></div>
          <div className="maintenance-head"><span>מוכנים לקילומטרים הבאים.</span><h3>טיפול קטן בזיכרון.<br/>סדר גדול בראש.</h3></div>
          <div className="maintenance-rows">{[{title:'החלפת שמן ומסנן',sub:'הטיפול האחרון',state:'תועד',done:true},{title:'טיפול תקופתי',sub:'התזכורת הבאה',state:'מתוכנן',done:false},{title:'בדיקת צמיגים',sub:'להוסיף ליומן הרכב',state:'למעקב',done:false}].map(row=><div key={row.title}><span className={row.done?'maintenance-dot complete':'maintenance-dot'}>{row.done?<Check size={12}/>:<Wrench size={11}/>}</span><div><b>{row.title}</b><span>{row.sub}</span></div><small>{row.state}</small></div>)}</div>
        </>}
      </div>)}
      <div className="app-bottom"><span dir="ltr">D10 AI</span><span>הדמיית ממשק · לא סריקה של רכב אמיתי</span></div>
    </div>
    <p className="demo-caption">לחצו על היכולות וגלו את החוויה <ArrowUpLeft size={14}/></p>
  </div>;
}
export function ProductExperience() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement|null)[]>([]);
  function onTabKey(event:KeyboardEvent<HTMLButtonElement>, index:number) {
    let next = index;
    if(event.key==='ArrowDown'||event.key==='ArrowRight') next=(index+1)%3;
    else if(event.key==='ArrowUp'||event.key==='ArrowLeft') next=(index+2)%3;
    else if(event.key==='Home') next=0;
    else if(event.key==='End') next=2;
    else return;
    event.preventDefault();setActive(next);tabs.current[next]?.focus();
  }
  return <section className="experience-section shell" id="features" aria-labelledby="experience-title">
    <div className="section-heading"><div><span className="eyebrow">הדגמה אינטראקטיבית</span><h2 className="section-title" id="experience-title">מה רואים באפליקציה?</h2></div><p>בחרו תצוגה ונסו את האפליקציה לדוגמה לפני שמזמינים.</p></div>
    <div className="experience-layout">
      <div className="experience-options" role="tablist" aria-label="בחרו יכולת להדגמה" aria-orientation="vertical">
        {experiences.map(({id,Icon,number,title,text},index)=><button key={id} ref={el=>{tabs.current[index]=el;}} id={`tab-${id}`} role="tab" aria-selected={active===index} aria-controls={`experience-${id}`} tabIndex={active===index?0:-1} onKeyDown={event=>onTabKey(event,index)} onClick={()=>setActive(index)} className={`experience-option ${active===index?'selected':''}`}><div className="experience-option-top"><Icon size={22} strokeWidth={1.5}/><span>{number}</span></div><h3>{title}</h3><p>{text}</p><span className="experience-see">לצפייה בהדגמה <ArrowLeft size={15}/></span></button>)}
      </div>
      <AppDemo active={active}/>
    </div>
    <div className="more-capabilities"><span>עוד באפליקציה</span><div><Battery size={16}/> נתוני מצבר</div><div><CircleHelp size={16}/> מדריך נורות</div><div><Languages size={16}/> עברית ואנגלית</div><a href="#compatibility">מה מתאים לרכב שלי? <ArrowLeft size={15}/></a></div>
  </section>;
}
export function HowItWorks() {
  return <section className="how-section" id="how" aria-labelledby="how-title"><div className="shell">
    <div className="section-heading"><div><span className="eyebrow">התקנה ושימוש</span><h2 className="section-title" id="how-title">איך זה עובד?</h2></div><a href="#compatibility" className="text-link">נתחיל מבדיקת התאמה <ArrowLeft size={18}/></a></div>
    <div className="steps-grid">
      {[{Icon:Cable,num:'01',title:'מחברים פעם אחת',description:'כשהרכב כבוי מחברים את D10 לשקע האבחון OBD-II, שנמצא בדרך כלל מתחת להגה. בשימוש יומיומי משאירים אותו מחובר.',detail:'בחנייה ארוכה מומלץ לנתק.'},{Icon:Smartphone,num:'02',title:'מקשרים לטלפון',description:'מתקינים את אפליקציית D10, מפעילים Bluetooth ועוקבים אחר ההנחיות לחיבור הראשוני.',detail:'הצוות זמין לעזרה בוואטסאפ.'},{Icon:MessageCircle,num:'03',title:'סורקים בחנייה',description:'כשהרכב חונה במקום בטוח, סורקים באפליקציה ומקבלים הסבר בעברית על קוד התקלה ועל מה שכדאי לבדוק במוסך.',detail:'המידע תלוי בדגם הרכב.'}].map(({Icon,num,title,description,detail})=><article className="step" key={num}><div className="step-top"><span>{num}</span><Icon size={29} strokeWidth={1.3}/></div><h3>{title}</h3><p>{description}</p><span className="step-detail">{detail}</span></article>)}
    </div>
  </div></section>;
}
export function FinalInvitation() {
  return <section className="final-invitation shell"><div><span className="eyebrow">מתאם ומנוי Pro לשנה · משלוח חינם</span><h2>מחברים פעם אחת.<br/><span>מגיעים מוכנים למוסך.</span></h2><a className="button button-primary" href="#pricing">לבחירת חבילה <ArrowLeft size={18}/></a></div><div className="final-monogram" aria-hidden="true" dir="ltr">D10<span>AI</span></div></section>;
}
