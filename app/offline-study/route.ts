import { catalog, skills, tips } from "@/lib/career";
import ui from "@/lib/interface.json";
import learning from "@/lib/learning.json";
export const dynamic = "force-static";
const translations = new Map(Object.entries({ ...learning, ...ui }));
function text(value: string) {
  const pair = translations.get(value.trim()) ?? [value, value];
  return [value, ...pair]
    .map(
      (s, i) =>
        '<span lang="' +
        ["en", "si", "ta"][i] +
        '">' +
        s.replaceAll("&", "&amp;").replaceAll("<", "&lt;") +
        "</span>",
    )
    .join("");
}
export function GET() {
  return new Response(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>SkillBridge</title>
<style>body{max-width:48rem;background:#f5f3ff;color:#242040;font:1rem/1.65 system-ui;margin:auto;padding:1rem;overflow-wrap:anywhere}section{background:white;padding:1.25rem;margin:1rem 0;border-radius:1.2rem}a,b{color:#5b21b6}h2{margin:0}select,input,button{padding:.7rem;font:inherit;max-width:100%;box-sizing:border-box;border-radius:.75rem;border:1px solid #b8abd9;background:white;color:#452694}header{display:flex;align-items:center;justify-content:space-between;gap:.5rem;flex-wrap:wrap}html[lang=en] span:not([lang=en]),html[lang=si] span:not([lang=si]),html[lang=ta] span:not([lang=ta]){display:none}summary{cursor:pointer;color:#5b21b6;font-weight:bold}</style></head>
<body><header><a href="/dashboard">SkillBridge</a><select aria-label="Language"><option value="en">English</option><option value="si">සිංහල</option><option value="ta">தமிழ்</option></select></header>
<h1>${text("Offline lessons")}</h1><p>${text("These public exercises work without a connection after the app saves this page. Bookmarks stay in this browser.")}</p><p id="status" role="status"></p>
<header><input type="search" aria-label="Find a skill" placeholder="Find a skill"><label><input type="checkbox"> ${text("Bookmarks only")}</label></header>
${skills.map((s, i) => `<section data-id="${i}"><header><h2 data-skill="${s}">${text(s)}</h2><button aria-pressed="false"></button></header><p>${text(catalog[s][1])}</p><details><summary>${text("How to start")}</summary><p>${text(tips[s])}</p></details></section>`).join("")}
<script>
const sel=document.querySelector("select"),search=document.querySelector("[type=search]"),only=document.querySelector("[type=checkbox]"),statusLine=document.querySelector("#status");
const strings=${JSON.stringify(Object.fromEntries(Object.entries(ui).filter(([key]) => ["Find a skill", "Remove bookmark", "Bookmark", "Storage unavailable", "Saved for offline use", "Connect and reopen to save lessons", "Offline storage unavailable", "Language", "Offline lessons"].includes(key))))}
let state=""
function tr(key){return strings[key]?.[sel.value==="si"?0:sel.value==="ta"?1:2]||key}
function statusText(key){state=key;statusLine.textContent=tr(key)}
let saved=new Set()
try{saved=new Set(JSON.parse(localStorage.getItem("lessonBookmarks")||"[]"));sel.value=localStorage.getItem("language")||"en"}catch{}
function update(){
 document.documentElement.lang=sel.value||'en'
 document.title="SkillBridge | "+tr("Offline lessons")
 search.placeholder=tr("Find a skill")
 search.setAttribute("aria-label",search.placeholder)
 sel.setAttribute("aria-label",tr("Language"))
 statusText(state)
 for(const section of document.querySelectorAll("section")){
 const skill=section.querySelector("h2").dataset.skill,button=section.querySelector("button"),active=saved.has(skill)
 section.hidden=(only.checked&&!active)||!section.querySelector("h2").textContent.toLowerCase().includes(search.value.toLowerCase())
 button.textContent=tr(active?"Remove bookmark":"Bookmark")
 button.setAttribute("aria-pressed",String(active))
 button.onclick=()=>{if(active)saved.delete(skill);else saved.add(skill);try{localStorage.setItem("lessonBookmarks",JSON.stringify([...saved]))}catch{statusText("Storage unavailable")}update()}
 }
}
sel.onchange=()=>{try{localStorage.setItem("language",sel.value)}catch{statusText("Storage unavailable")}update()}
search.oninput=only.onchange=update;update()
if("serviceWorker" in navigator)navigator.serviceWorker.register("/sw.js").then(()=>navigator.serviceWorker.ready).then(()=>caches.match("/offline-study")).then(r=>statusText(r?"Saved for offline use":"Connect and reopen to save lessons")).catch(()=>statusText("Offline storage unavailable"))
</script></body></html>`,
    { headers: { "Content-Type": "text/html; charset=utf-8" } },
  );
}
