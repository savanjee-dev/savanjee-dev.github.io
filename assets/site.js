(()=>{"use strict";
const root=document.documentElement;
const themeButton=document.querySelector("[data-theme-toggle]");
const themeLabel=document.querySelector("[data-theme-label]");
const themeIcon=document.querySelector("[data-theme-icon]");
const themes=["system","dark","light"];
const systemPreference=window.matchMedia("(prefers-color-scheme: dark)");
let theme="system";
try{theme=localStorage.getItem("savan-theme")||"system"}catch(e){}
if(!themes.includes(theme))theme="system";
const resolvedTheme=()=>theme==="system"?(systemPreference.matches?"dark":"light"):theme;
const applyTheme=()=>{
  root.dataset.theme=theme;
  if(themeLabel)themeLabel.textContent=resolvedTheme()[0].toUpperCase()+resolvedTheme().slice(1);
  if(themeIcon)themeIcon.textContent=theme==="light"?"☼":theme==="dark"?"☾":"◐";
  if(themeButton){const nextTheme=resolvedTheme()==="dark"?"light":"dark";themeButton.title="Switch to "+nextTheme+" mode";themeButton.setAttribute("aria-label","Switch to "+nextTheme+" mode");themeButton.setAttribute("aria-pressed",String(resolvedTheme()==="dark"));}
  const meta=document.querySelector('meta[name="theme-color"]');
  if(meta)meta.content=resolvedTheme()==="dark"?"#10131b":"#f4f2ec";
  const canvas=document.querySelector("[data-drishyam-brand]");
  if(canvas)canvas.dataset.theme=resolvedTheme();
  const fallback=document.querySelector(".brand-mark-fallback path");
  if(fallback)fallback.setAttribute("fill",resolvedTheme()==="dark"?"#f4f4f1":"#080808");
};
const remountBrand=()=>{
  const canvas=document.querySelector("canvas[data-drishyam-brand]");
  if(!canvas||!window.Drishyam3DLoader||!window.THREE)return;
  window.Drishyam3DLoader.dispose();
  canvas.dataset.theme=resolvedTheme();
  window.Drishyam3DLoader.mount(canvas,{theme:resolvedTheme(),duration:5200});
};
applyTheme();
themeButton?.addEventListener("click",()=>{
  theme=resolvedTheme()==="dark"?"light":"dark";
  applyTheme();
  try{localStorage.setItem("savan-theme",theme)}catch(e){}
  remountBrand();
});
const onSystemThemeChange=()=>{if(theme==="system"){applyTheme();remountBrand()}};
if(systemPreference.addEventListener)systemPreference.addEventListener("change",onSystemThemeChange);
else if(systemPreference.addListener)systemPreference.addListener(onSystemThemeChange);

const menuButton=document.querySelector("[data-menu-toggle]");
const nav=document.querySelector("#main-nav");
const closeMenu=()=>{
  nav?.classList.remove("is-open");
  menuButton?.setAttribute("aria-expanded","false");
  menuButton?.setAttribute("aria-label","Open navigation");
};
menuButton?.addEventListener("click",()=>{
  const open=menuButton.getAttribute("aria-expanded")==="true";
  menuButton.setAttribute("aria-expanded",String(!open));
  menuButton.setAttribute("aria-label",open?"Open navigation":"Close navigation");
  nav?.classList.toggle("is-open",!open);
});
nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));
document.addEventListener("keydown",event=>{if(event.key==="Escape")closeMenu()});
document.querySelectorAll("[data-year]").forEach(el=>el.textContent=String(new Date().getFullYear()));

const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const reveal=document.querySelectorAll("[data-reveal]");
if(reveal.length&&!reduce&&"IntersectionObserver"in window){
  document.body.classList.add("reveal-ready");
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target)}
  }),{threshold:.12,rootMargin:"0px 0px -35px 0px"});
  reveal.forEach(el=>observer.observe(el));
}
})();