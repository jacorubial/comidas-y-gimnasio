// Uso sin internet: guarda la app completa. Subir VERSION (y la de js/app.js) en cada cambio.
const VERSION='gym-7';
const ARCHIVOS=["./", "css/estilo.css", "manifest.webmanifest", "js/app.js", "js/comidas.js", "js/creditos.js", "js/cuerpo.js", "js/datos.js", "js/ejercicios.js", "img/c-albondigas.webp", "img/c-arroz-huevo.webp", "img/c-arroz-leche.webp", "img/c-arroz-pollo.webp", "img/c-avena-nocturna.webp", "img/c-batido-mani.webp", "img/c-bife-quinoa.webp", "img/c-bolitas-mani.webp", "img/c-bolitas.webp", "img/c-bolognesa.webp", "img/c-bowl-quinoa.webp", "img/c-cuadrados-banana.webp", "img/c-ensalada-lentejas.webp", "img/c-fideos-pollo.webp", "img/c-galletitas-avena.webp", "img/c-granola.webp", "img/c-hamburguesa.webp", "img/c-helado.webp", "img/c-huevos-tomate.webp", "img/c-licuado-proteico.webp", "img/c-licuado-saludable.webp", "img/c-mac-pollo.webp", "img/c-napolitana.webp", "img/c-omelette.webp", "img/c-pancakes.webp", "img/c-panqueques-ddl.webp", "img/c-poke.webp", "img/c-pollo-wok.webp", "img/c-porridge.webp", "img/c-postre-banana.webp", "img/c-rapiditas.webp", "img/c-revuelto.webp", "img/c-tostadas-francesas.webp", "img/c-tostadas-palta.webp", "img/c-trufas.webp", "img/c-turron-quaker.webp", "img/c-turron.webp", "img/c-wrap-pollo.webp", "img/c-yogur-bowl.webp", "img/c-zucaritas.webp", "img/ej-abd.webp", "img/ej-abu.webp", "img/ej-adu.webp", "img/ej-ant.webp", "img/ej-baj.webp", "img/ej-bic.webp", "img/ej-car.webp", "img/ej-cua.webp", "img/ej-cue.webp", "img/ej-dor.webp", "img/ej-ent.webp", "img/ej-glu.webp", "img/ej-hom.webp", "img/ej-isq.webp", "img/ej-pan.webp", "img/ej-pec.webp", "img/ej-sup.webp", "img/ej-tra.webp", "img/ej-tri.webp", "img/firma.webp", "img/nexo-192.png", "img/nexo-aviso.png", "fuentes/michroma.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(ARCHIVOS.map(a=>new Request(a,{cache:'reload'})))).then(()=>self.skipWaiting())));
// Al activar una versión nueva, recarga las ventanas que quedaron con la anterior.
self.addEventListener('activate',e=>e.waitUntil((async()=>{const viejas=(await caches.keys()).filter(x=>x.startsWith('gym-')&&x!==VERSION);await Promise.all(viejas.map(x=>caches.delete(x)));await self.clients.claim();if(viejas.length)for(const c of await self.clients.matchAll({type:'window'}))c.navigate(c.url).catch(()=>{})})()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
  const fuente=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(u.origin!==location.origin&&!fuente)return;
  const red=()=>fetch(r,fuente?{}:{cache:'no-cache'}).then(x=>{if(x.ok||x.type==='opaque'){const y=x.clone();e.waitUntil(caches.open(VERSION).then(c=>c.put(r,y)))}return x});
  // Fotos y tipografía: primero lo guardado. Código: primero la red, para recibir los cambios.
  e.respondWith(fuente||u.pathname.includes('/img/')?caches.match(r).then(x=>x||red()):red().catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match('./'))))});

// Notificación del entrenamiento. La app manda el texto; acá se muestra y se espera el fin del descanso.
let turno=0,avisado=0;
const mostrar=(t,op)=>self.registration.showNotification(t,op);
self.addEventListener('message',e=>{const d=e.data||{};if(!d.t)return;if(d.t==='fin'&&avisado===d.luego.fin)return;const n=++turno;
  if(d.t==='cerrar')return e.waitUntil(self.registration.getNotifications({tag:'entreno'}).then(l=>l.forEach(x=>x.close())));
  e.waitUntil((async()=>{if(d.t==='mostrar')await mostrar(d.titulo,d.op);const l=d.luego;if(!l)return;
    await new Promise(r=>setTimeout(r,Math.max(0,l.fin-Date.now())));if(n!==turno||avisado===l.fin)return;avisado=l.fin;
    const v=(await self.clients.matchAll({type:'window',includeUncontrolled:true})).some(c=>c.visibilityState==='visible');
    await mostrar(l.titulo,v?{...l.op,silent:true}:{...l.op,renotify:true,vibrate:[250,120,250]})})())});
self.addEventListener('notificationclick',e=>{const a=e.action||'entrenar';e.waitUntil((async()=>{
  const c=(await self.clients.matchAll({type:'window',includeUncontrolled:true}))[0];if(a==='entrenar')e.notification.close();
  if(c){if(a==='entrenar')await c.focus().catch(()=>{});
    const ok=await new Promise(r=>{const m=new MessageChannel();m.port1.onmessage=()=>r(1);c.postMessage({a},[m.port2]);setTimeout(()=>r(0),1500)});if(ok)return;
    // Suspendida: al traerla al frente recibe el mensaje pendiente.
    if(await c.focus().then(()=>1,()=>0))return;return self.clients.openWindow('./#entrenar')}
  // Si la app está cerrada, se abre y hace lo pedido.
  await self.clients.openWindow('./#'+a)})())});
