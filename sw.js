// إشعارات Pureté Team
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){}
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(C=>{const on=C.some(c=>c.visibilityState==='visible')&&d.k!=='test';return self.registration.showNotification(d.title||'Pureté Team',{body:d.body||'',icon:'icon.png',badge:'icon.png',tag:(d.k||'n')+'-'+(d.id||Date.now()),renotify:true,silent:on,...(on?{}:{vibrate:[200,100,200]}),dir:'rtl',lang:'ar',data:d})}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const d=e.notification.data||{};
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(async L=>{const c=L[0];if(c){try{await c.focus()}catch(x){}c.postMessage({open:d});return}return self.clients.openWindow('./?n='+encodeURIComponent(d.k||'')+'&r='+encodeURIComponent(d.ref||''))}))});
