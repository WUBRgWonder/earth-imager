// App shell: network first, cached copy when offline. Map tiles and live data always go to the network.
const C='earth-imager-v6',SHELL=['./','./index.html','./play.html','./space.html','./poles.html','./nyc.html','./nav.js','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  const lib=/cdn\.jsdelivr\.net\/npm\/(maplibre-gl|satellite\.js|three|ol|proj4)@|fonts\.(googleapis|gstatic)\.com/.test(u.href);
  if(e.request.method!=='GET'||(u.origin!==location.origin&&!lib))return;
  e.respondWith(fetch(e.request,u.origin===location.origin?{cache:'no-cache'}:{}).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
