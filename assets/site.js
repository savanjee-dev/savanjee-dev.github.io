(()=>{"use strict";
const root=document.documentElement;
const themeButton=document.querySelector("[data-theme-toggle]");
const themeLabel=document.querySelector("[data-theme-label]");
const themeIcon=document.querySelector("[data-theme-icon]");
const themes=["system","dark","light"];
let theme="system";
try{theme=localStorage.getItem("savan-theme")||"system"}catch(e){}
if(!themes.includes(theme))theme="system";
const applyTheme=()=>{root.dataset.theme=theme;if(themeLabel)themeLabel.textContent=theme[0].toUpperCase()+theme.slice(1);if(themeIcon)themeIcon.textContent=theme==="light"?"☼":theme==="dark"?"☾":"◐";if(themeButton)themeButton.title="Theme: "+theme[0].toUpperCase()+theme.slice(1);};
applyTheme();
themeButton?.addEventListener("click",()=>{theme=themes[(themes.indexOf(theme)+1)%themes.length];applyTheme();try{localStorage.setItem("savan-theme",theme)}catch(e){}});
const menuButton=document.querySelector("[data-menu-toggle]");
const nav=document.querySelector("#main-nav");
menuButton?.addEventListener("click",()=>{const open=menuButton.getAttribute("aria-expanded")==="true";menuButton.setAttribute("aria-expanded",String(!open));menuButton.setAttribute("aria-label",open?"Open navigation":"Close navigation");nav?.classList.toggle("is-open",!open)});
nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("is-open");menuButton?.setAttribute("aria-expanded","false");menuButton?.setAttribute("aria-label","Open navigation")}));
document.querySelectorAll("[data-year]").forEach(el=>el.textContent=String(new Date().getFullYear()));
const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const reveal=document.querySelectorAll("[data-reveal]");
if(reveal.length&&!reduce&&"IntersectionObserver"in window){document.body.classList.add("reveal-ready");const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target)}}),{threshold:.12,rootMargin:"0px 0px -35px 0px"});reveal.forEach(el=>observer.observe(el))}
})();