// Menteries : garde une copie du jeu pour l'ouvrir sans Internet.
// Réseau d'abord : en ligne, on prend toujours la dernière version publiée.
const V='menteries-20261226210028';
const CORE=['./','index.html','manifest.webmanifest','lib/mqtt-5.17.0.min.js','lib/qrcode-generator-1.4.4.js','orthographe.js','lib/fr-mots-v1.txt','langues/groupe.fr-CA.js','js/groupe.js','finition.css','langues/finition.fr-CA.js','js/finition.js','langues/temps.fr-CA.js','js/temps.js','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).catch(()=>{}))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('menteries-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const timeout=(p,ms)=>new Promise((ok,no)=>{const t=setTimeout(()=>no(new Error('lent')),ms);p.then(r=>{clearTimeout(t);ok(r)},e=>{clearTimeout(t);no(e)})});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET')return;
  const mine=u.origin===location.origin,fonts=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(!mine&&!fonts)return; // relais de partie et le reste : jamais en cache
  e.respondWith((async()=>{
    const c=await caches.open(V);
    try{
      const res=await timeout(fetch(r,mine?{cache:'no-cache'}:undefined),r.mode==='navigate'?6000:10000);
      if(res&&(res.ok||res.type==='opaque'))c.put(r.mode==='navigate'?'index.html':r,res.clone()).catch(()=>{});
      return res;
    }catch(err){
      const hit=await c.match(r.mode==='navigate'?'index.html':r,{ignoreSearch:true});
      if(hit)return hit;throw err;
    }
  })());
});
