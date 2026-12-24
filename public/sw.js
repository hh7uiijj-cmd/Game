// เปิดเว็บได้แม้เน็ตช้า/หลุด: ใช้ของใหม่จากเน็ตก่อน ถ้าเกิน 4 วิ หรือเน็ตหลุด ใช้หน้าที่เก็บไว้ในเครื่อง
const C='quiz-app-1',PAGE='/__page',NAV=/^\/(quiz|game|switcher)\/?(index\.html)?$/,STA=/^\/quiz\/(sfx|tr)\//,FONT=/^https:\/\/fonts\.(googleapis|gstatic)\.com\//;
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>fetch('/quiz/',{cache:'no-cache'}).then(r=>r.ok?c.put(PAGE,new Response(r.body,{headers:{'content-type':'text/html; charset=utf-8'}})):0)).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('quiz-app-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
async function page(e){const c=await caches.open(C),net=fetch(e.request).then(async r=>{if(r.ok&&!r.redirected&&(r.headers.get('content-type')||'').includes('text/html')){const b=await r.clone().blob();await c.put(PAGE,new Response(b,{headers:{'content-type':'text/html; charset=utf-8'}}))}return r});
 e.waitUntil(net.catch(()=>{}));const old=await c.match(PAGE);if(!old)return net;
 return Promise.race([net.then(r=>r.status>=500?old:r).catch(()=>old),new Promise(r=>setTimeout(()=>r(old),4000))])}
async function keep(e,u){const c=await caches.open(C),h=await c.match(u);if(h)return h;const r=await fetch(u,FONT.test(u)?{mode:'cors',credentials:'omit'}:{});if(r.status===200)await c.put(u,r.clone());return r}
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
 if(q.mode==='navigate'&&u.origin===location.origin&&NAV.test(u.pathname))return e.respondWith(page(e));
 if(u.origin===location.origin&&STA.test(u.pathname)||FONT.test(q.url))e.respondWith(keep(e,q.url).catch(()=>fetch(q)))});
