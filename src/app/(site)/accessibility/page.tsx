import Link from "next/link";
import type { ReactNode } from "react";
import { Footer, Header } from "@/components/ui";
import { buildPageMetadata, registeredRoute } from "@/lookup/seo";

// Accessibility statement (Israeli Equal Rights for Persons with Disabilities regulations, 2013, reg. 35).
// Text from Nagich BeClick's statement template ("מבוא" through "הבהרה"), per the accessibility project with
// נגיש בקליק (Dec 2026), plus this site's own adjustments and known limitations.
// Update LAST_UPDATED (DD/MM/YYYY) whenever the statement, the coordinator or the physical arrangements change.
// The English translation is in src/views/legal-en.tsx (AccessibilityEn).
const LAST_UPDATED = "11/12/2026";
const CONTACT_PHONE = "03-9766422";
const CONTACT_EMAIL = "Coffeeflow.sales@diplomat-global.com";

const NAGICH_TERMS = "https://www.nagich.co.il/html5/?_id=11827&did=5276&G=11827";
const NAGICH_PRIVACY = "https://www.nagich.co.il/html5/sbs.py?_id=11878&did=5276&G=";

const menuOptions = [
  "התאמה לניווט מקלדת - מתן אפשרות לניווט על ידי מקלדת.",
  "התאמה לקורא מסך - התאמת האתר עבור טכנולוגיות מסייעות כגון NVDA, JAWS.",
  "חסימת הבהובים - עצירת אלמנטים נעים וחסימת הבהובים.",
  "זיהוי תווים אופטי.",
  "הגדלת פונט האתר ל־5 גדלים שונים.",
  "פקודות קוליות.",
  "התאמת ניגודיות - שינוי ניגודיות צבעים על בסיס רקע כהה.",
  "התאמת ניגודיות - שינוי ניגודיות צבעים על בסיס רקע בהיר.",
  "שינוי צבעי האתר - רקע האתר, כותרות ותוכן.",
  "התאמת אתר לעיוורי צבעים.",
  "שינוי פונטים לפונט קריא.",
  "הגדלת הסמן ושינוי צבעו לשחור או לבן.",
  "הגדלת התצוגה לכ־200%.",
  "הדגשת קישורים באתר.",
  "הדגשת כותרות באתר.",
  "הצגת תיאור אלטרנטיבי לתמונות.",
  "הגדלת התוכן שנבחר על ידי הסמן, מוצג בחלונית הסברה.",
  "מציג את תוכן האתר בחלון חדש בצורה ברורה וקריאה.",
  "מאפשר למשתמשים להקליד תוכן באמצעות העכבר.",
];

const siteAdjustments = [
  "קישור \"דילוג לתוכן הראשי\" בתחילת כל עמוד.",
  "מבנה סמנטי: כותרות לפי סדר היררכי, אזורי עמוד מסומנים (כותרת עליונה, ניווט, תוכן ראשי, כותרת תחתונה).",
  "ניווט מלא באמצעות המקלדת, עם סימון ברור של הרכיב הממוקד.",
  "טקסט חלופי לתמונות בעלות משמעות; תמונות עיצוביות מוסתרות מטכנולוגיות מסייעות.",
  "טפסים עם תוויות לכל שדה, סימון שדות חובה והודעות שגיאה המוקראות לקוראי מסך.",
  "אפשרות לעצור את פסי הלוגואים הנעים, וכיבוי אוטומטי של התנועה למי שהגדיר \"הפחתת תנועה\" במכשיר.",
  "הגדרת שפת העמוד (עברית / אנגלית) לטובת קוראי מסך.",
  "גרסה טקסטואלית של הקטלוג הדיגיטלי.",
];

const thirdPartyPolicies: [string, string][] = [
  ["מדיניות הנגישות של פייסבוק", "https://www.facebook.com/help/273947702950567"],
  ["מדיניות הנגישות של יוטיוב", "https://support.google.com/youtube/answer/189278"],
  ["מדיניות הנגישות של אינסטגרם", "https://help.instagram.com/1178723545597542"],
  ["מדיניות הנגישות של טוויטר", "https://help.twitter.com/en/using-twitter/picture-descriptions"],
  ["מדיניות הנגישות של לינקדאין", "https://www.linkedin.com/accessibility"],
];

function External({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

// Title, description and the rest of the SEO come from Admin → Pages & SEO.
export function generateMetadata() {
  return buildPageMetadata(registeredRoute("/accessibility"));
}

export default function AccessibilityPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="plain-page legal">
        <h1 className="h2">הצהרת נגישות</h1>

        <h2>מבוא</h2>
        <p>
          האינטרנט מהווה כיום את המאגר הגדול ביותר לחופש המידע עבור כלל המשתמשים, ומשתמשים בעלי מוגבלויות בפרט.
          ככזה, אנו שמים חשיבות רבה במתן אפשרות שווה לאנשים עם מוגבלות לשימוש במידע המוצג באתר, ולאפשר חווית
          גלישה טובה יותר.
        </p>
        <p>
          אנו שואפים להבטיח כי השירותים הדיגיטליים יהיו נגישים לאנשים עם מוגבלויות, ועל כן הושקעו משאבים רבים
          להקל את השימוש באתר עבור אנשים עם מוגבלויות, ככל האפשר, מתוך אמונה כי לכל אדם מגיעה הזכות לחיות
          בשוויון, כבוד, נוחות ועצמאות.
        </p>
        <p>
          הנגשת אתר זה בוצעה על ידי חברת <External href="https://www.nagich.co.il/">הנגשת אתרים</External> -
          &quot;נגיש בקליק&quot;
        </p>
        <p>
          אתר האינטרנט עומד, ככל האפשר, בדרישות תקנות שוויון זכויות לאנשים עם מוגבלות (התאמות נגישות לשירות),
          התשע&quot;ג 2013. התאמות הנגישות בוצעו עפ&quot;י המלצות התקן הישראלי (ת&quot;י 5568) לנגישות תכנים
          באינטרנט ברמת AA ומסמך WCAG2.0 הבינלאומי.
        </p>
        <p>
          האתר מספק מבנה סמנטי עבור טכנולוגיות מסייעות ותמיכה בדפוס השימוש המקובל להפעלה עם מקלדת. לשם קבלת
          חווית גלישה מיטבית עם תוכנת הקראת מסך, אנו ממליצים לשימוש בתוכנת NVDA העדכנית ביותר. אחריות השימוש
          והיישום באתר חלה על בעלי האתר ו/או מי מטעמו לרבות התוכן המוצג באתר בכפוף ל
          <External href={NAGICH_TERMS}>תנאי השימוש בתוכנה</External> ו-
          <Link href="/privacy">מדיניות הפרטיות</Link> של החברה.
        </p>

        <h2>כיצד עובדת ההנגשה באתר?</h2>
        <p>
          אתר זה מופעל על ידי תוכנת הנגשה של חברת &quot;נגיש בקליק&quot; ומופעלת באמצעות שרת הנגשה ייעודי.
          התוכנה מאפשרת לאתר להיצמד להנחיות לנגישות תכנים באינטרנט WCAG 2.1 לרמה AA. התוכנה כפופה ל
          <External href={NAGICH_TERMS}>תנאי השימוש</External> ו-
          <External href={NAGICH_PRIVACY}>מדיניות הפרטיות</External> של היצרן וכן{" "}
          <Link href="/privacy">מדיניות הפרטיות</Link> של בעלי האתר.
        </p>
        <p>
          באתר מוצב תפריט הנגשה. לחיצה על כפתור הנגישות מאפשרת את פתיחת התפריט המכיל כפתורי ההנגשה. לאחר בחירת
          נושא בתפריט יש להמתין לטעינת הדף.
        </p>
        <p>התוכנה פועלת בדפדפנים הפופולריים: Chrome, Firefox, Explorer 10+, Safari, Opera.</p>

        <h2>אפשרויות הנגישות בתפריט</h2>
        <ul>
          {menuOptions.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <h2>התאמות נוספות שבוצעו באתר</h2>
        <ul>
          {siteAdjustments.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <h2>שימוש ברכיבים ואתרי צד שלישי</h2>
        <p>
          כאשר נעשה שימוש ברכיבים או אתרי אינטרנט של צד שלישי באתר כגון פייסבוק, אינסטגרם, יוטיוב, טוויטר,
          צ&apos;אטים חיצוניים ואחרים שאינם בשליטתנו, ייתכן והדבר יציב אתגרים בשימוש באתר בידי אנשים בעלי
          מוגבלויות שאין ביכולתנו לתקן.
        </p>
        <p>להלן מספר דוגמאות למדיניות הנגישות באתרי צד שלישי:</p>
        <ul>
          {thirdPartyPolicies.map(([label, href]) => (
            <li key={href}>
              <External href={href}>{label}</External>
            </li>
          ))}
        </ul>

        <h2>פניה לרכז הנגישות</h2>
        <p>
          אם במהלך הגלישה באתר נתקלתם בקושי בנושא נגישות, צוות הנגישות של החברה עומד לרשותכם במגוון ערוצים
          לפנייה בנושאי נגישות, נשמח לקבל מכם משוב.
        </p>
        <ul>
          <li>
            טלפון: <a href={`tel:${CONTACT_PHONE.replace(/-/g, "")}`}>{CONTACT_PHONE}</a>
          </li>
          <li>
            דוא&quot;ל: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </li>
        </ul>

        <h2>הסדרי נגישות פיזיים</h2>
        <p>במשרדי Coffee Flow לא מתקיימת קבלת קהל.</p>
        <p>
          השירות של Coffee Flow ניתן בבית הלקוח. למידע על הסדרי נגישות בפגישות, בהדגמות או בהתקנות ניתן לפנות
          אלינו בפרטים שלמעלה.
        </p>

        <h2>הבהרה</h2>
        <p>
          חרף מאמצנו לאפשר גלישה באתר נגיש עבור כל דפי האתר, יתכן ויתגלו דפים באתר שטרם הונגשו, או שטרם נמצא
          הפתרון הטכנולוגי המתאים.
        </p>
        <p>
          אנו ממשיכים במאמצים לשפר את נגישות האתר, ככל האפשר, וזאת מתוך אמונה ומחויבות מוסרית לאפשר שימוש באתר
          לכלל האוכלוסייה לרבות אנשים עם מוגבלויות.
        </p>
        <ul>
          <li>
            עמודי הקטלוג הדיגיטלי מוצגים כתמונות. תוכן הקטלוג זמין גם כטקסט בעמוד הקטלוג, תחת &quot;הצגת תוכן
            הקטלוג כטקסט&quot;. קובץ ה-PDF להורדה אינו נגיש לקוראי מסך; ניתן לפנות אלינו ולקבל את המידע בפורמט
            נגיש.
          </li>
        </ul>

        <p>תאריך עדכון אחרון: {LAST_UPDATED}</p>
      </main>
      <Footer />
    </>
  );
}
