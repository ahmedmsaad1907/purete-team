// قسم "إحالات ورود": إضافة منفصلة على Pureté Team. بيظهر للأدمن بس.
// لو حصل فيه أي خطأ، السيستم الأصلي بيكمل شغله عادي. علشان تشيله: امسح سطر <script src="referrals.js"> من index.html
(()=>{try{
const R={d:null,err:'',busy:false,at:0,pin:null};
async function call(name,args){const{data,error}=await sb.rpc(name,args);if(error)throw new Error(error.message);return data}
async function load(){if(R.busy)return;R.busy=true;try{R.d=await call('ref_admin_data');R.err=''}catch(e){R.err=e.message}R.busy=false;R.at=Date.now();if(page==='refSum'||page==='refOrd')renderSoon()}
const need=()=>{if(!R.busy&&Date.now()-R.at>60000)setTimeout(load)};
const when=t=>t?new Date(t).toLocaleDateString('en-GB',{day:'2-digit',month:'2-digit'}):'';
const n=v=>(Math.round((+v||0)*100)/100).toLocaleString('en')+' ج';
const tbl=(head,rows,empty)=>rows.length?`<div class="tblwrap"><table class="tbl"><thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:`<p class="mute small">${empty}</p>`;
const kpi=(v,l)=>`<div class="card kpi"><span class="n">${v}</span><span class="l">${l}</span></div>`;
const head=(t,s)=>`<div class="pagehead"><div><h1>${t}</h1><p>${s}</p></div><div class="grow" style="flex:1"></div><button class="btn sm" data-a="refLoad">تحديث</button></div>`;
const wait=()=>`<div class="card">${R.err?`<b>تعذر التحميل:</b> ${esc(R.err)}<p class="mute small">لو قاعدة بيانات الإحالات لسه ماتركبتش، ده متوقع.</p>`:'جاري التحميل…'}</div>`;
const btn=(a,id,label,cls)=>`<button class="btn sm ${cls||''}" data-a="${a}" data-id="${id}">${label}</button>`;

function sumV(){need();const d=R.d;if(!d)return head('ملخص الإحالات','')+wait();
 const B=d.bloggers,sum=k=>B.reduce((s,b)=>s+(+b.s[k]||0),0),W=d.withdrawals.filter(w=>w.status==='pending'),done=d.withdrawals.filter(w=>w.status!=='pending').slice(0,20);
 const reqs=[...W.map(w=>['سحب',esc(w.blogger),`<b>${n(w.amount)}</b>`,`${esc(w.method)} <bdi>${esc(w.number)}</bdi> ${esc(w.name)}`,when(w.requested_at),`${+w.available<0?'<span class="chip bad">الرصيد قل</span> ':''}${btn('refPaid',w.id,'اتحول','okb')} ${btn('refReject',w.id,'رفض','bad')}`]),
  ...d.changes.map(c=>['تغيير رقم',esc(c.blogger),'',`${esc(c.method)} <bdi>${esc(c.old||'—')}</bdi> ← <bdi>${esc(c.number)}</bdi> ${esc(c.name)}`,when(c.requested_at),`${btn('refNumOk',c.id,'موافقة','okb')} ${btn('refNumNo',c.id,'رفض','bad')}`])];
 return head('ملخص الإحالات','البلوجرز والعمولات وطلبات السحب')+
 `<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr));margin-bottom:16px">${kpi(sum('orders'),'أوردر بأكواد البلوجرز')}${kpi(sum('delivered'),'اتسلم')}${kpi(n(sum('earned')),'عمولات مستحقة من المتسلم')}${kpi(n(sum('available')+sum('pending')),'لسه ماتدفعش')}</div>`+
 (R.pin?`<div class="card" style="margin-bottom:16px;border-color:var(--sky)"><b>كود دخول ${esc(R.pin.name)}: <bdi style="font-size:22px">${R.pin.pin}</bdi></b><p class="mute small">بيظهر مرة واحدة بس. ابعتيه لها مع لينك صفحتها.</p>${btn('refCopy',0,'نسخ الرسالة','pri')} ${btn('refPinX',0,'تم')}</div>`:'')+
 `<div class="card" style="margin-bottom:16px"><h3>طلبات مستنياك</h3>${tbl(['النوع','البلوجر','المبلغ','التفاصيل','التاريخ',''],reqs,'مفيش طلبات دلوقتي.')}</div>`+
 `<div class="card" style="margin-bottom:16px"><h3>البلوجرز</h3>${tbl(['الاسم','الكود','الأوردرات','اتسلم','العمولة','اتسحب','المتاح',''],B.map(b=>[esc(b.name)+(b.active?'':' <span class="chip bad">موقوف</span>'),`<bdi>${esc(b.code)}</bdi>`,b.s.orders,b.s.delivered,n(b.s.earned),n(b.s.paid),`<b>${n(b.s.available)}</b>`,`${btn('refPin',b.id,'كود دخول جديد')} ${btn('refToggle',b.id,b.active?'إيقاف':'تشغيل')}`]),'لسه مفيش بلوجرز. ضيفي أول واحدة من تحت.')}
 <form data-form="refAdd" class="row" style="gap:8px;margin-top:14px;align-items:flex-end;flex-wrap:wrap"><label>الاسم<input name="name" required></label><label>الموبايل<input name="phone" required inputmode="numeric" pattern="01[0-9]{9}"></label><label>كود الخصم<input name="code" required pattern="[A-Za-z0-9]{3,20}" dir="ltr"></label><button class="btn pri">إضافة</button></form>
 <p class="mute small">لازم نفس الكود يتعمل على موقع ورود كمان.</p></div>`+
 `<div class="card"><h3>آخر التحويلات</h3>${tbl(['البلوجر','المبلغ','الحالة','رقم العملية','التاريخ'],done.map(w=>[esc(w.blogger),n(w.amount),w.status==='paid'?'<span class="chip ok">اتحول</span>':'<span class="chip bad">اترفض</span>',`<bdi>${esc(w.transfer_ref||'')}</bdi>`,when(w.done_at)]),'لسه مفيش.')}</div>`}

function ordV(){need();const L=S.orders.filter(o=>o.wshopify).sort((a,b)=>String(b.ts).localeCompare(String(a.ts))),m={};((R.d||{}).orders||[]).forEach(o=>m[o.order_id]=o);
 return head('أوردرات ورود','أوردرات موقع ورود وحالتها من السيستم')+(R.err?wait():'')+`<div class="card">${tbl(['الأوردر','التاريخ','العميلة','المنتجات','المنتجات ج','الشحن','الحالة','البلوجر','العمولة'],
  L.slice(0,300).map(o=>{const r=m[o.id];return [`<a href="#" data-a="order" data-id="${esc(o.id)}"><bdi>${esc(o.id)}</bdi></a>`,when(o.ts),esc(o.name),esc(o.order),n(o.amount),n(o.delivery),ST[o.status]?stchip(o.status):esc(o.status),r?`${esc(r.blogger)} <bdi>${esc(r.code)}</bdi>`:'—',r?n(r.commission):'—']}),'لسه مفيش أوردرات من موقع ورود.')}</div>`}

const nav0=navItems;navItems=function(u){const g=nav0(u);try{if(u.role==='admin'&&!u.viewer){const p=((R.d||{}).withdrawals||[]).filter(w=>w.status==='pending').length+((R.d||{}).changes||[]).length;
 g.splice(Math.max(1,g.length-1),0,{t:'إحالات ورود',items:[{id:'refSum',l:'ملخص الإحالات',i:'users',c:p||undefined},{id:'refOrd',l:'أوردرات ورود',i:'list'}]})}}catch(e){}return g};
if(!ICON.users)ICON.users=ICON.home;
PAGES.refSum=()=>{try{return sumV()}catch(e){return `<div class="card">خطأ في صفحة الإحالات: ${esc(e.message)}</div>`}};
PAGES.refOrd=()=>{try{return ordV()}catch(e){return `<div class="card">خطأ في صفحة الإحالات: ${esc(e.message)}</div>`}};

const act=async(fn,ok)=>{try{await fn();if(ok)toast(ok)}catch(e){toast(e.message)}R.at=0;await load()};
const who=id=>R.d.bloggers.find(b=>String(b.id)===String(id));
A.refLoad=()=>{R.at=0;load()};
A.refPaid=el=>{const t=prompt('اتأكد إنك حولت المبلغ فعلًا، واكتب رقم عملية التحويل:');if(t&&t.trim())act(()=>call('ref_decide_withdrawal',{p_id:+el.dataset.id,p_paid:true,p_ref:t.trim()}),'اتسجل التحويل')};
A.refReject=el=>{if(confirm('ترفض طلب السحب؟ الرصيد هيرجع للبلوجر.'))act(()=>call('ref_decide_withdrawal',{p_id:+el.dataset.id,p_paid:false}),'اترفض')};
A.refNumOk=el=>{if(confirm('اتأكدت من البلوجر إنها هي اللي طلبت تغيير الرقم؟'))act(()=>call('ref_decide_number',{p_id:+el.dataset.id,p_ok:true}),'اتوافق')};
A.refNumNo=el=>act(()=>call('ref_decide_number',{p_id:+el.dataset.id,p_ok:false}),'اترفض');
A.refPin=el=>{const b=who(el.dataset.id);if(b&&confirm('تعمل كود دخول جديد لـ '+b.name+'؟ القديم هيقف.'))act(async()=>{R.pin={name:b.name,phone:b.phone,pin:await call('ref_reset_pin',{p_id:b.id})}})};
A.refToggle=el=>{const b=who(el.dataset.id);if(b&&confirm((b.active?'توقف ':'تشغل ')+b.name+'؟'))act(()=>call('ref_set_active',{p_id:b.id,p_on:!b.active}),'تم')};
A.refPinX=()=>{R.pin=null;render()};
A.refCopy=()=>{const p=R.pin;if(!p)return;const url=new URL('partner.html',location.href.split('?')[0]).href;navigator.clipboard.writeText(`صفحتك: ${url}\nالموبايل: ${p.phone}\nكود الدخول: ${p.pin}`).then(()=>toast('اتنسخت'),()=>toast('انسخيها بإيدك'))};
document.addEventListener('submit',e=>{const f=e.target;if(f.dataset.form!=='refAdd')return;e.preventDefault();const d=new FormData(f),a={p_name:String(d.get('name')),p_phone:String(d.get('phone')),p_code:String(d.get('code'))};
 act(async()=>{R.pin={name:a.p_name,phone:a.p_phone,pin:await call('ref_add_blogger',a)}},'اتضافت')});
}catch(e){console.error('referrals',e)}})();
