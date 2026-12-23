// Earth Imager service worker
// Libraries, fonts and static Earth textures: cache first (they never change at a given URL).
// App pages: network first, but fall back to the saved copy after 2.5 s so launches stay fast on weak signal.
// Map tiles, live feeds and data APIs always go straight to the network.
const prefix=self.registration.scope.endsWith('/beta/')?'beta-earth-imager-':'earth-imager-';
const C=prefix+'v18';
const SHELL=['./','./index.html','./globe.html','./apollo17.jpg','./play.html','./space.html','./poles.html','./nyc.html','./weather.html','./sky.html','./orbit-worker.js','./nav.js','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
const STATIC=/cdn\.jsdelivr\.net\/npm\/[^/]+@\d|fonts\.(googleapis|gstatic)\.com|raw\.githubusercontent\.com\/WUBRgWonder\/earth-imager\/data\/earth-/;
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith(prefix)).map(x=>caches.delete(x)))));self.clients.claim()});
const put=(req,res)=>{if(res&&res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(req,cp))}return res};
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const u=new URL(req.url);
  if(u.href.startsWith(new URL('beta/',self.registration.scope).href))return;
  if(STATIC.test(u.href)){e.respondWith(caches.match(req).then(m=>m||fetch(req).then(r=>put(req,r))));return}
  if(u.origin!==location.origin)return;
  e.respondWith(new Promise(resolve=>{
    let done=false;const finish=r=>{if(!done&&r){done=true;resolve(r)}};
    const fallback=()=>caches.match(req,{ignoreSearch:true});
    const t=setTimeout(()=>fallback().then(finish),2500);
    fetch(req,{cache:'no-cache'}).then(r=>{clearTimeout(t);finish(put(req,r))})
      .catch(()=>fallback().then(m=>{clearTimeout(t);finish(m||Response.error())}));
  }));
});
