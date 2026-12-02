// إشعارات Pureté Team
try{importScripts('en.js')}catch(x){}
const swLang=()=>caches.open('pt-cfg').then(c=>c.match('lang')).then(r=>r?r.text():'ar').catch(()=>'ar');
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){}
 e.waitUntil(Promise.all([self.clients.matchAll({type:'window',includeUncontrolled:true}),swLang()]).then(([C,lg])=>{const en=lg==='en'&&self.I18N;if(en){I18N.set('en');d.title=I18N.tr(d.title||'');d.body=String(d.body||'').split('\n').map(I18N.tr).join('\n')}const on=C.some(c=>c.visibilityState==='visible')&&d.k!=='test';return self.registration.showNotification(d.title||'Pureté Team',{body:d.body||'',icon:'icon.png',badge:'icon.png',tag:(d.k||'n')+'-'+(d.id||Date.now()),renotify:true,silent:on,...(on?{}:{vibrate:[200,100,200]}),dir:en?'ltr':'rtl',lang:en?'en':'ar',data:d})}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const d=e.notification.data||{};
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(async L=>{const c=L[0];if(c){try{await c.focus()}catch(x){}c.postMessage({open:d});return}return self.clients.openWindow('./?n='+encodeURIComponent(d.k||'')+'&r='+encodeURIComponent(d.ref||''))}))});
