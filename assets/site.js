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
  if(themeIcon){const dark=resolvedTheme()==="dark";const shape=dark?'<path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z"/>':'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>';themeIcon.innerHTML='<svg class="savan-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+shape+'</svg>';}
  if(themeButton){const nextTheme=resolvedTheme()==="dark"?"light":"dark";themeButton.title="Switch to "+nextTheme+" mode";themeButton.setAttribute("aria-label","Switch to "+nextTheme+" mode");themeButton.setAttribute("aria-pressed",String(resolvedTheme()==="dark"));}
  const meta=document.querySelector('meta[name="theme-color"]');
  if(meta)meta.content=resolvedTheme()==="dark"?"#101512":"#f5f7f3";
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

/* SAVAN. 2.3 — crafted directional and theme icons */
const savanArrowPaths={
  northeast:'<path d="M7 17 17 7M7 7h10v10"/>',
  southeast:'<path d="M7 7 17 17M7 17h10V7"/>',
  east:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
  south:'<path d="M12 4v15m-6-6 6 6 6-6"/>',
  north:'<path d="M12 20V5m-6 6 6-6 6 6"/>'
};
const makeSavanIcon=(kind,label)=>{
  const path=savanArrowPaths[kind]||savanArrowPaths.northeast;
  return '<svg class="savan-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+path+'</svg>';
};
const arrowMap={'↗':'northeast','↘':'southeast','→':'east','↓':'south','↑':'north'};
document.querySelectorAll('a span,button span,a b,button b,.art-open,.interest-item>b,.scroll-cue span').forEach(el=>{
  if(el.matches('[data-theme-icon]'))return;
  const glyph=el.textContent.trim();
  if(!arrowMap[glyph]||el.children.length)return;
  el.innerHTML=makeSavanIcon(arrowMap[glyph]);
  if(el.classList.contains('scroll-cue'))el.classList.add('direction-icon');
});

/* Convert remaining plain-text arrows in links into the same crafted icon set. */
document.querySelectorAll('a,button,[role="button"]').forEach(control=>{
  Array.from(control.childNodes).forEach(node=>{
    if(node.nodeType!==Node.TEXT_NODE||!/[↗↘→↓↑]/.test(node.textContent))return;
    const fragment=document.createDocumentFragment();
    node.textContent.split(/([↗↘→↓↑])/).forEach(part=>{
      if(arrowMap[part]){
        const wrapper=document.createElement('span');
        wrapper.className='savan-inline-icon';
        wrapper.innerHTML=makeSavanIcon(arrowMap[part]);
        fragment.appendChild(wrapper);
      }else if(part)fragment.appendChild(document.createTextNode(part));
    });
    node.replaceWith(fragment);
  });
});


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

/* SAVAN. 2.1 — expressive motion and connected navigation */
const mobileMenu=window.matchMedia("(max-width: 680px)");
const closeMenuOnOutside=event=>{
  if(menuButton?.getAttribute("aria-expanded")==="true"&&!nav?.contains(event.target)&&!menuButton?.contains(event.target))closeMenu();
};
document.addEventListener("pointerdown",closeMenuOnOutside);
const onMenuViewportChange=event=>{if(!event.matches)closeMenu()};
if(mobileMenu.addEventListener)mobileMenu.addEventListener("change",onMenuViewportChange);
else if(mobileMenu.addListener)mobileMenu.addListener(onMenuViewportChange);

const navigationKind=(()=>{
  try{
    const saved=sessionStorage.getItem("savan-nav-kind");
    sessionStorage.removeItem("savan-nav-kind");
    return saved==="project"?"project":"full";
  }catch(e){return "full"}

/* Pointer-driven artwork depth: gentle, bounded tilt on desktop only. */
if(!reduce&&window.matchMedia("(hover:hover) and (pointer:fine)").matches){
  document.querySelectorAll(".project-grid .project-card").forEach(card=>{
    const art=card.querySelector(".project-art");
    if(!art)return;
    card.addEventListener("pointermove",event=>{
      const rect=art.getBoundingClientRect();
      const x=(event.clientX-rect.left)/rect.width-.5;
      const y=(event.clientY-rect.top)/rect.height-.5;
      card.style.setProperty("--tilt-x",(x*5).toFixed(2)+"deg");
      card.style.setProperty("--tilt-y",(-y*4).toFixed(2)+"deg");
      card.classList.add("is-tilting");
    });
    card.addEventListener("pointerleave",()=>{
      card.classList.remove("is-tilting");
      card.style.removeProperty("--tilt-x");
      card.style.removeProperty("--tilt-y");
    });
  });
}

})();
root.dataset.navigationKind=navigationKind;
document.addEventListener("click",event=>{
  if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  const link=event.target.closest?.("a[href]");
  if(!link||link.target==="_blank"||link.hasAttribute("download"))return;
  let destination;
  try{destination=new URL(link.href,window.location.href)}catch(e){return}
  if(destination.origin!==window.location.origin)return;
  if(destination.pathname===location.pathname&&destination.search===location.search&&destination.hash)return;
  const isProject=link.matches(".project-card,.page-project")||(Boolean(destination.hash)&&destination.pathname!==location.pathname);
  try{sessionStorage.setItem("savan-nav-kind",isProject?"project":"full")}catch(e){}
},true);

const extraReveal=document.querySelectorAll(".page-hero > *, .inner-section > *, .page-project, .principle-card, .contact-method, .archive-entry, .photo-hold");
extraReveal.forEach(el=>el.setAttribute("data-reveal",""));

/* Reveal only content below the opening viewport.
   Everything already on the first screen is visible immediately on page entry. */
const revealTargets=[...new Set([...document.querySelectorAll("[data-reveal]"),...extraReveal])];
if(revealTargets.length&&!reduce&&"IntersectionObserver"in window){
  const openingFold=window.innerHeight||document.documentElement.clientHeight;
  revealTargets.forEach(el=>{
    if(el.getBoundingClientRect().top<openingFold)el.classList.add("is-visible");
  });
  document.body.classList.add("reveal-ready");
  const pendingReveal=revealTargets.filter(el=>!el.classList.contains("is-visible"));
  if(pendingReveal.length){
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target)}
    }),{threshold:.12,rootMargin:"0px 0px -35px 0px"});
    pendingReveal.forEach(el=>observer.observe(el));
  }
}


/* Selected-work motion: run decorative scenes only while their cards are in view. */
const projectScenes=document.querySelectorAll(".project-grid .project-card");
if(projectScenes.length&&"IntersectionObserver"in window){
  const sceneObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      entry.target.classList.toggle("art-in-view",entry.isIntersecting);
    });
  },{threshold:.08,rootMargin:"80px 0px 80px 0px"});
  projectScenes.forEach(card=>sceneObserver.observe(card));
}else{
  projectScenes.forEach(card=>card.classList.add("art-in-view"));
}
})();