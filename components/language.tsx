"use client";
import ui from "@/lib/interface.json";
import learning from "@/lib/learning.json";
import { useSyncExternalStore } from "react";
const entries = new Map(
  `
Cover letter|අයදුම් ලිපිය|விண்ணப்பக் கடிதம்
Letter|ලිපිය|கடிதம்
Weekly timetable|සතිපතා කාලසටහන|வார அட்டவணை
Timetable|කාලසටහන|அட்டவணை
Coding challenges|කේත අභියෝග|நிரலாக்க சவால்கள்
Coding|කේතනය|நிரலாக்கம்
Certificates|සහතික|சான்றிதழ்கள்
Offline lessons|නොබැඳි පාඩම්|இணையமில்லா பாடங்கள்
Offline|නොබැඳි|இணையமின்றி
Monday|සඳුදා|திங்கள்
Tuesday|අඟහරුවාදා|செவ்வாய்
Wednesday|බදාදා|புதன்
Thursday|බ්‍රහස්පතින්දා|வியாழன்
Friday|සිකුරාදා|வெள்ளி
Saturday|සෙනසුරාදා|சனி
Sunday|ඉරිදා|ஞாயிறு
My account|මගේ ගිණුම|என் கணக்கு
Sign in or register|පිවිසෙන්න හෝ ලියාපදිංචි වන්න|உள்நுழையவும் அல்லது பதிவு செய்யவும்
New here? Create account|නව ගිණුමක් සාදන්න|புதிய கணக்கை உருவாக்குங்கள்
Already registered? Sign in|ගිණුමක් තිබේද? පිවිසෙන්න|கணக்கு உள்ளதா? உள்நுழையுங்கள்
Your practice roadmap|ඔබේ පුහුණු මාර්ගය|உங்கள் பயிற்சிப் பாதை
Practice projects|පුහුණු ව්‍යාපෘති|பயிற்சித் திட்டங்கள்
Interview practice|සම්මුඛ පරීක්ෂණ පුහුණුව|நேர்காணல் பயிற்சி
My portfolio|මගේ නිර්මාණ|என் படைப்புகள்
Save application|අයදුම්පත සුරකින්න|விண்ணப்பத்தைச் சேமி
Company|ආයතනය|நிறுவனம்
Job title|තනතුර|பதவி
Job link (optional)|රැකියා සබැඳිය (විකල්ප)|வேலை இணைப்பு (விருப்பம்)
Build your learning plan|ඉගෙනුම් සැලැස්ම සාදන්න|கற்றல் திட்டத்தை உருவாக்கு
Create my plan|සැලැස්ම සාදන්න|திட்டம் உருவாக்கு
Update my plan|සැලැස්ම යාවත්කාලීන කරන්න|திட்டத்தைப் புதுப்பி
Print / Save PDF|මුද්‍රණය / PDF සුරකින්න|அச்சிடு / PDF சேமி
Today|අද|இன்று
Overdue|කල් ඉකුත් වී ඇත|காலக்கெடு முடிந்தது
Apply by|අවසන් දිනය|கடைசி நாள்
Follow up|විමසන්න|தொடர்பு கொள்
Streak|අඛණ්ඩ දින|தொடர் நாட்கள்
Best|හොඳම|சிறந்தது
Write a tiny working example and explain one choice.|කුඩා ක්‍රියාකාරී උදාහරණයක් ලියා එක් තේරීමක් පැහැදිලි කරන්න.|சிறு உதாரணம் எழுதி ஒரு தேர்வை விளக்குங்கள்.
Describe a common mistake and show how to fix it.|පොදු වැරැද්දක් හා එය නිවැරදි කරන ආකාරය පෙන්වන්න.|பொதுவான தவறையும் அதைத் திருத்தும் முறையையும் காட்டுங்கள்.
Explain this skill to a beginner in three sentences.|මෙම කුසලතාව නවකයෙකුට වාක්‍ය තුනකින් පැහැදිලි කරන්න.|இந்தத் திறனைப் புதிதாகக் கற்பவருக்கு மூன்று வாக்கியங்களில் விளக்குங்கள்.
Test an edge case and record the result.|සීමා අවස්ථාවක් පරීක්ෂා කර ප්‍රතිඵලය ලියන්න.|ஒரு எல்லை நிலையைச் சோதித்து முடிவைப் பதிவு செய்யுங்கள்.
Find a real use case and sketch a solution.|සැබෑ භාවිතයක් සොයා විසඳුමක් සැලසුම් කරන්න.|நடைமுறைப் பயன்பாட்டைக் கண்டறிந்து தீர்வை வரையுங்கள்.
Home|මුල් පිටුව|முகப்பு
Dashboard|පාලක පුවරුව|முகப்புப் பலகை
My dashboard|මගේ පුවරුව|என் பலகை
Analyzer|විශ්ලේෂණය|பகுப்பாய்வு
Roadmap|ඉගෙනුම් මඟ|கற்றல் பாதை
Projects|ව්‍යාපෘති|திட்டங்கள்
Jobs|රැකියා|வேலைகள்
Portfolio|නිර්මාණ|படைப்புகள்
Interview|සම්මුඛ පරීක්ෂණය|நேர்காணல்
Settings|සැකසුම්|அமைப்புகள்
Tools|මෙවලම්|கருவிகள்
Features|විශේෂාංග|அம்சங்கள்
How it works|ක්‍රියා කරන ආකාරය|எப்படிச் செயல்படுகிறது
Learning resources|ඉගෙනුම් සම්පත්|கற்றல் வளங்கள்
Résumé|ජීව දත්ත|சுயவிவரம்
Tracker|අයදුම්පත්|விண்ணப்பங்கள்
Quizzes|ප්‍රශ්නාවලි|வினாடி வினா
Progress|ප්‍රගතිය|முன்னேற்றம்
Profile|පැතිකඩ|சுயவிவரப் பக்கம்
My profile|මගේ පැතිකඩ|என் விவரங்கள்
Install|ස්ථාපනය|நிறுவு
Install app|යෙදුම ස්ථාපනය|செயலியை நிறுவு
Account|ගිණුම|கணக்கு
Career tools|වෘත්තීය මෙවලම්|தொழில் கருவிகள்
Résumé builder|ජීව දත්ත සාදන්න|சுயவிவரம் உருவாக்கு
Application tracker|අයදුම්පත් බලන්න|விண்ணப்பக் கண்காணிப்பு
Skill quizzes|කුසලතා පරීක්ෂණ|திறன் தேர்வுகள்
Progress analytics|ප්‍රගති විශ්ලේෂණය|முன்னேற்றப் பகுப்பாய்வு
Privacy|පෞද්ගලිකත්වය|தனியுரிமை
Feedback|ප්‍රතිචාර|கருத்து
Send feedback|ප්‍රතිචාර යවන්න|கருத்தை அனுப்பு
Message|පණිවිඩය|செய்தி
Category|වර්ගය|வகை
Build my plan|මගේ සැලැස්ම සාදන්න|என் திட்டத்தை உருவாக்கு
Guided setup|මඟපෙන්වීමෙන් අරඹන්න|வழிகாட்டலுடன் தொடங்கு
Explore remote jobs|දුරස්ථ රැකියා සොයන්න|தொலைவேலைகளைத் தேடு
Start as a guest or sync across devices|අමුත්තෙකු ලෙස හෝ ගිණුමක් සමඟ අරඹන්න|விருந்தினராக அல்லது கணக்குடன் தொடங்குங்கள்
Turn a job description into|රැකියා විස්තරයෙන්|வேலை விவரத்திலிருந்து
a weekly learning plan|සතිපතා ඉගෙනුම් සැලැස්මක්|வாராந்திரக் கற்றல் திட்டம்
Pick a role, check the skills you already have and get exercises that fit your week.|රැකියාව සහ ඔබේ කුසලතා තෝරා සතියට ගැළපෙන අභ්‍යාස ලබාගන්න.|வேலையையும் உங்கள் திறன்களையும் தேர்ந்தெடுத்து வாரத்திற்கேற்ற பயிற்சிகளைப் பெறுங்கள்.
Personalize your plan|ඔබේ සැලැස්ම සකසන්න|உங்கள் திட்டத்தைத் தனிப்பயனாக்குங்கள்
Private profile|පුද්ගලික පැතිකඩ|தனிப்பட்ட விவரங்கள்
Display name|පෙන්වන නම|காட்டப்படும் பெயர்
My goal|මගේ ඉලක්කය|என் இலக்கு
Target role|අපේක්ෂිත රැකියාව|விரும்பும் வேலை
Hours per week|සතියකට පැය|வாரத்திற்கு மணிநேரம்
Skills I already have|මා සතු කුසලතා|என்னிடம் உள்ள திறன்கள்
Save and open dashboard|සුරැකීමෙන් පසු පුවරුව විවෘත කරන්න|சேமித்துப் பலகையைத் திற
Daily challenge|දෛනික අභියෝගය|தினசரி சவால்
Mark complete|අවසන් ලෙස ලකුණු කරන්න|முடித்ததாகக் குறி
Completed today|අද අවසන් කළා|இன்று முடித்தது
Application reminders|අයදුම්පත් සිහිකැඳවීම්|விண்ணப்ப நினைவூட்டல்கள்
Application deadline|අයදුම් කිරීමේ අවසන් දිනය|விண்ணப்பிக்கக் கடைசி நாள்
Follow-up date|විමසන දිනය|தொடர்பு கொள்ளும் நாள்
Add application|අයදුම්පත එක් කරන්න|விண்ணப்பம் சேர்
Private notes|පුද්ගලික සටහන්|தனிப்பட்ட குறிப்புகள்
Stage|අදියර|நிலை
Edit my plan|සැලැස්ම වෙනස් කරන්න|திட்டத்தைத் திருத்து
Edit|සංස්කරණය|திருத்து
Delete|මකන්න|நீக்கு
Cancel|අවලංගු කරන්න|ரத்துசெய்
My progress|මගේ ප්‍රගතිය|என் முன்னேற்றம்
Job description|රැකියා විස්තරය|வேலை விவரம்
Add detected skills|හඳුනාගත් කුසලතා එක් කරන්න|கண்டறிந்த திறன்களைச் சேர்
Template|ආකෘතිය|வார்ப்புரு
Full name|සම්පූර්ණ නම|முழுப் பெயர்
Professional title|තනතුර|பதவி
Email, phone and links|ඊමේල්, දුරකථන සහ සබැඳි|மின்னஞ்சல், தொலைபேசி மற்றும் இணைப்புகள்
Professional summary|වෘත්තීය සාරාංශය|தொழில் சுருக்கம்
Work experience|සේවා පළපුරුද්ද|வேலை அனுபவம்
Skills|කුසලතා|திறன்கள்
Education|අධ්‍යාපනය|கல்வி
Certifications|සහතික|சான்றிதழ்கள்
Clear draft|කෙටුම්පත මකන්න|வரைவை நீக்கு
Email|ඊමේල්|மின்னஞ்சல்
Password|මුරපදය|கடவுச்சொல்
Sign in|පිවිසෙන්න|உள்நுழை
Sign out|ඉවත් වන්න|வெளியேறு
Create account|ගිණුමක් සාදන්න|கணக்கை உருவாக்கு
Continue as guest|අමුත්තෙකු ලෙස ඉදිරියට යන්න|விருந்தினராகத் தொடரவும்
Find jobs|රැකියා සොයන්න|வேலை தேடு
Delete guest data|අමුත්තාගේ දත්ත මකන්න|விருந்தினர் தரவை நீக்கு
`
    .trim()
    .split("\n")
    .map((row) => {
      const [key, ...values] = row.split("|");
      return [key, values];
    }),
);
for (const [key, pair] of Object.entries(learning)) if (!entries.has(key)) entries.set(key, pair);
for (const [key, pair] of Object.entries(ui)) entries.set(key, pair);
let temporary: string | undefined;
function read() {
  if (temporary) return temporary;
  try {
    const value = localStorage.getItem("language");
    return value === "si" || value === "ta" ? value : "en";
  } catch {
    return "en";
  }
}
function subscribe(fn: () => void) {
  window.addEventListener("storage", fn);
  return () => window.removeEventListener("storage", fn);
}
export function useLanguage() {
  const lang = useSyncExternalStore(subscribe, read, () => "en");
  const t = (key: string) => {
    if (lang === "en") return key;
    const translated = (entries.get(key.trim()) ?? entries.get(key.trim().replace(/\s+/g, " ")))?.[
      lang === "si" ? 0 : 1
    ];
    return translated ? key.replace(key.trim(), () => translated) : key;
  };
  return { lang, t };
}
export function T({ v }: { v: string }) {
  return useLanguage().t(v);
}
export function Language() {
  const { lang, t } = useLanguage();
  return (
    <select
      aria-label={t("Language")}
      className="rounded-xl border bg-background p-2 text-sm"
      value={lang}
      onChange={(e) => {
        try {
          localStorage.setItem("language", e.target.value);
          temporary = undefined;
        } catch {
          temporary = e.target.value;
        }
        window.dispatchEvent(new Event("storage"));
      }}
    >
      <option value="en">English</option>
      <option value="si">සිංහල</option>
      <option value="ta">தமிழ்</option>
    </select>
  );
}
