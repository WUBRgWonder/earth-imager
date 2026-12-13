/* Earth Imager app shell: shared tab bar + native-feel touches */
(()=>{
const css=`
html{-webkit-tap-highlight-color:transparent;-webkit-text-size-adjust:100%}
body{overscroll-behavior:none;-webkit-font-smoothing:antialiased}
button,a,nav,header,.pill,.chips,.seg,.top{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
button,a{touch-action:manipulation}
@view-transition{navigation:auto}
::view-transition-old(root),::view-transition-new(root){animation-duration:.2s}
html.has-nav{--nav:calc(60px + env(safe-area-inset-bottom));--navd:0px}
#appnav{position:fixed;z-index:40;left:0;right:0;bottom:0;height:var(--nav);padding-bottom:env(safe-area-inset-bottom);display:flex;background:rgba(7,10,18,.96);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);border-top:1px solid rgba(255,255,255,.08)}
#appnav a{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;color:#7d89a3;text-decoration:none;font:500 11px/1 "Space Grotesk",system-ui,sans-serif;transition:color .15s}
#appnav svg{width:24px;height:24px;stroke:currentColor;fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;transition:transform .15s}
#appnav a:active svg{transform:scale(.88)}
#appnav a.on{color:#eef3ff}
#appnav a.on svg{stroke:#5fd4ff}
@media(min-width:721px){
  html.has-nav{--nav:0px;--navd:64px}
  #appnav{left:12px;right:auto;bottom:12px;height:50px;padding:0 4px;border:1px solid rgba(255,255,255,.1);border-radius:16px;gap:2px}
  #appnav a{flex:none;flex-direction:row;gap:7px;padding:0 13px;font-size:13px;border-radius:12px}
  #appnav a:hover{background:rgba(255,255,255,.06);color:#eef3ff}
  #appnav svg{width:18px;height:18px}
}
@media(display-mode:standalone){.back{display:none!important}}
`;
const I={
 globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="3.8" ry="9"/><path d="M3 12h18"/>',
 space:'<circle cx="12" cy="12" r="4.2"/><ellipse cx="12" cy="12" rx="10" ry="3.6" transform="rotate(-24 12 12)"/><circle cx="19.6" cy="6.4" r="1.1" fill="currentColor"/>',
 poles:'<path d="M12 2.5v19M3.8 7.25l16.4 9.5M3.8 16.75l16.4-9.5M9.2 4.4 12 6.2l2.8-1.8M9.2 19.6 12 17.8l2.8 1.8"/>',
 nyc:'<path d="M3 21h18M5.5 21V11l3-1.6V21M10.5 21V6.5L13 4l2.5 2.5V21M17.5 21v-7.5l2-1V21"/>',
 play:'<rect x="2.5" y="7" width="19" height="11" rx="5.5"/><path d="M7.5 10.5v4M5.5 12.5h4"/><circle cx="15.8" cy="11.3" r=".9" fill="currentColor"/><circle cx="18" cy="13.7" r=".9" fill="currentColor"/>'
};
const L=[['globe','Globe','./'],['space','Space','space.html'],['poles','Poles','poles.html'],['nyc','NYC','nyc.html'],['play','Play','play.html']];
const f=(location.pathname.split('/').pop()||'index.html').replace(/\.html$/,'');
const cur=(f===''||f==='index'||f==='weather')?'globe':f==='sky'?'space':f;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const n=document.createElement('nav');n.id='appnav';n.setAttribute('aria-label','Sections');
n.innerHTML=L.map(([k,t,h])=>`<a href="${h}"${k===cur?' class="on" aria-current="page"':''}><svg viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg><span>${t}</span></a>`).join('');
const mount=()=>{document.body.appendChild(n);document.documentElement.classList.add('has-nav')};
if(document.body)mount();else addEventListener('DOMContentLoaded',mount);
n.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&a.classList.contains('on')){e.preventDefault();dispatchEvent(new Event('appnav-reselect'))}});
window.appNav={hide(h){n.style.display=h?'none':'';document.documentElement.classList.toggle('has-nav',!h)}};
})();
