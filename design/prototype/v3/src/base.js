/* Shared by the three prototypes: sample data, storage, texts, icons and helpers. */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const DAY=864e5,KEY='loyalty-proto-v3';
const disk={get(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}},del(k){try{localStorage.removeItem(k)}catch{}}};

const seed=()=>{const n=Date.now(),d=x=>n+x*DAY;return{
 v:4,
 locs:{sentrum:{name:'Lumo Sentrum',prog:'pizza'},havna:{name:'Lumo Havna',prog:'pizza'},torget:{name:'Café Torget',prog:'cafe'}},
 progs:{pizza:{name:'Lumo Pizzerías',color:'#A8431F',rate:10,months:24,claim:1},cafe:{name:'Lumo Café',color:'#6B4A2B',rate:10,months:24,claim:1}},
 darkOn:true,
 customer:{name:'Ingrid Solberg',email:'ingrid@example.com',code:'K7PM-4RQX',joined:['pizza']},
 other:{name:'Lars Berg',code:'W3HT-9ZNC',joined:[]},
 ledger:[
  {who:'K7PM-4RQX',prog:'pizza',type:'earn',pts:62,loc:'sentrum',at:d(-3)},
  {who:'K7PM-4RQX',prog:'pizza',type:'redeem',pts:-40,loc:'havna',what:'espresso',at:d(-3.1)},
  {who:'K7PM-4RQX',prog:'pizza',type:'earn',pts:88,loc:'havna',at:d(-19)},
  {who:'K7PM-4RQX',prog:'pizza',type:'adjust',pts:10,loc:'sentrum',at:d(-30)},
  {who:'K7PM-4RQX',prog:'pizza',type:'expire',pts:-15,loc:'sentrum',at:d(-41)},
  {who:'K7PM-4RQX',prog:'pizza',type:'earn',pts:45,loc:'sentrum',at:d(-58)}],
 sales:[
  {code:'GA89-BU3F',amt:500,ticket:'4821',loc:'sentrum',at:n-36e5,open:true,by:'Emil'},
  {code:'CF27-MX4K',amt:120,ticket:'0317',loc:'torget',at:n-72e5,open:true,by:'Nora'},
  {code:'PD63-VK9A',amt:845,ticket:'4819',loc:'sentrum',at:n-5e6,open:false,by:'Emil',pts:85}],
 reds:[
  {code:'TQ4M-82HD',rid:'ten',who:'M6JD-3TEV',name:'Maja Holm',loc:'sentrum',cost:120,exp:d(30),st:'open',at:n},
  {code:'HX7C-55NB',rid:'espresso',who:'M6JD-3TEV',name:'Maja Holm',loc:'sentrum',cost:40,exp:d(30),st:'done',at:n-4e6}],
 rewards:[
  {id:'tiramisu',es:'Tiramisú de la casa',en:'House tiramisu',art:'tiramisu',cat:'food',prog:'pizza',loc:'',cost:100,offer:{cost:60,from:d(-7),to:d(30)},kind:'item'},
  {id:'ten',es:'10 % en todo el pedido',en:'10% off the whole order',art:'percent',cat:'discount',prog:'pizza',loc:'',cost:120,kind:'order',pct:10},
  {id:'marg',es:'Pizza Margherita gratis',en:'Free Margherita pizza',art:'pizza',cat:'food',prog:'pizza',loc:'',cost:180,kind:'product',pct:100},
  {id:'espresso',es:'Espresso',en:'Espresso',art:'coffee',cat:'drink',prog:'pizza',loc:'',cost:40,kind:'item'},
  {id:'lemon',es:'Limonada con albahaca',en:'Basil lemonade',art:'lemon',cat:'drink',prog:'pizza',loc:'havna',cost:45,kind:'item'},
  {id:'cap',es:'Gorra Lumo',en:'Lumo cap',art:'cap',cat:'merch',prog:'pizza',loc:'',cost:250,kind:'item',stock:{sentrum:6,havna:0}},
  {id:'roll',es:'Rol de canela',en:'Cinnamon roll',art:'roll',cat:'food',prog:'cafe',loc:'',cost:50,kind:'item'},
  {id:'twenty',es:'20 % en un café',en:'20% off a coffee',art:'percent',cat:'discount',prog:'cafe',loc:'',cost:30,kind:'product',pct:20}],
 survey:{on:true,anon:false,every:'each',qs:[{es:'¿Cómo fue la atención?',en:'How was the service?',scale:true,text:'none'},{es:'¿Qué se podría mejorar?',en:'What could be better?',scale:false,text:'opt'}]},
 answers:[],
 staff:[{name:'Marta Lunde',email:'marta@example.com',role:'admin',loc:'',st:'active'},{name:'Jonas Vik',email:'jonas@example.com',role:'manager',loc:'sentrum',st:'active'},{name:'Emil Aas',email:'emil@example.com',role:'waiter',loc:'sentrum',num:'12',st:'active'},{name:'Sofie Dahl',email:'sofie@example.com',role:'waiter',loc:'havna',num:'7',st:'invited'}]
}};
let db=disk.get(KEY);if(!db||db.v!==4){db=seed();disk.set(KEY,db)}
let LOCS=db.locs;
const save=()=>disk.set(KEY,db);
const resetDemo=()=>{disk.del(KEY);Object.keys(localStorage||{}).filter(k=>k.startsWith(KEY)).forEach(k=>disk.del(k));location.reload()};
addEventListener('storage',e=>{if(e.key===KEY&&e.newValue){db=JSON.parse(e.newValue);LOCS=db.locs;window.onShared?.()}});

/* Interface preferences of each prototype */
const APP=document.body.dataset.app;
const pref=Object.assign({lang:'es',dark:matchMedia('(prefers-color-scheme: dark)').matches},disk.get(KEY+APP));
const setPref=(k,v)=>{pref[k]=v;disk.set(KEY+APP,pref);paint()};
const L=(es,en)=>pref.lang==='en'?en:es;
const tx=o=>pref.lang==='en'?o.en||o.es:o.es;
const loc=()=>pref.lang==='en'?'en-GB':'es-ES';
const nf=n=>new Intl.NumberFormat(loc(),{useGrouping:true}).format(n);
const nok=n=>nf(n)+' NOK';
const date=t=>new Date(t).toLocaleDateString(loc(),{day:'numeric',month:'short'});
const time=t=>new Date(t).toLocaleTimeString(loc(),{hour:'2-digit',minute:'2-digit'});
const pts=n=>`${nf(n)} ${n===1?L('punto','point'):L('puntos','points')}`;

/* Domain rules used by the demonstration */
const earned=(amt,prog)=>Math.ceil(amt/db.progs[prog].rate);
const balance=(prog,who=db.customer.code)=>db.ledger.filter(x=>x.who===who&&x.prog===prog).reduce((a,x)=>a+x.pts,0);
const onOffer=r=>!!r.offer&&r.offer.from<=Date.now()&&r.offer.to>=Date.now();
const costOf=r=>onOffer(r)?r.offer.cost:r.cost;
const reward=id=>db.rewards.find(r=>r.id===id)||{es:'Recompensa retirada',en:'Removed reward',art:'percent',kind:'item',cost:0};
/* Customers only see programs that already have a location */
const openProgs=()=>Object.keys(db.progs).filter(k=>Object.values(LOCS).some(l=>l.prog===k));
const placesOf=r=>r.loc?[r.loc]:Object.keys(LOCS).filter(k=>LOCS[k].prog===r.prog);
const inStock=(r,l)=>!r.stock||(r.stock[l]??0)>0;
const newCode=()=>{const a='ABCDEFGHJKMNPQRSTUVWXYZ23456789',c=[...crypto.getRandomValues(new Uint8Array(8))].map(b=>a[b%a.length]).join('');return c.slice(0,4)+'-'+c.slice(4)};
const cleanCode=s=>{const c=String(s).toUpperCase().replace(/[^A-Z0-9]/g,'');return c.slice(0,4)+'-'+c.slice(4)};
const expiry=(at,m)=>{const d=new Date(at);d.setMonth(d.getMonth()+m);return d.getTime()};

/* Tenant theme: the color is adjusted until its contrast is at least 4.5:1 */
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const hex=a=>'#'+a.map(x=>Math.round(x).toString(16).padStart(2,'0')).join('');
const lum=h=>{const [r,g,b]=rgb(h).map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b};
const contrast=(a,b)=>{const [x,y]=[lum(a),lum(b)].sort((m,n)=>n-m);return (x+.05)/(y+.05)};
const adapt=(c,dark)=>{const to=dark?255:0,base=dark?'#24201C':'#F6F1EA';let k=0,o=c;while(contrast(o,base)<4.7&&k<1){k+=.04;o=hex(rgb(c).map(v=>v+(to-v)*k))}return o};
const tenant=(color,dark,el)=>{el.style.setProperty('--color-primary',adapt(color,dark));el.style.setProperty('--color-on-primary',dark?'#1A1714':'#FFFFFF')};

const P={home:'M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6',gift:'M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7S10 2 7.500 3.500 9 7 12 7zM12 7s2-5 4.500-3.500S15 7 12 7z',scan:'M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M4 12h16',list:'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01',user:'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 3.500-6 8-6s8 2 8 6',plus:'M12 5v14M5 12h14',minus:'M5 12h14',clock:'M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2',check:'M5 12.500l4.500 4.500L19 7',x:'M6 6l12 12M18 6L6 18',back:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',info:'M12 21a9 9 0 100-18 9 9 0 000 18zM12 11v5M12 8h.01',warn:'M12 4l9 16H3zM12 10v4M12 17h.01',pin:'M12 21s7-6 7-12a7 7 0 10-14 0c0 6 7 12 7 12zM12 11.500a2.500 2.500 0 100-5 2.500 2.500 0 000 5z',swap:'M4 8h14l-4-4M20 16H6l4 4',edit:'M4 20h4L19 9l-4-4L4 16zM13 7l4 4',cash:'M3 6h18v12H3zM12 15a3 3 0 100-6 3 3 0 000 6z',chart:'M4 20h16M7 16v-5M12 16V6M17 16v-8',team:'M9 11a3.500 3.500 0 100-7 3.500 3.500 0 000 7zM2.500 20c0-4 3-6 6.500-6s6.500 2 6.500 6M16 4.500a3.500 3.500 0 010 6.500M18 14.500c2.200.8 3.500 2.700 3.500 5.500',store:'M4 10v10h16V10M3 10l2-6h14l2 6zM10 20v-5h4v5',chat:'M4 5h16v11H9l-5 4z',brush:'M14 4l6 6-8 8H6v-6zM4 20h16',menu:'M4 6h16M4 12h16M4 18h16',star:'M12 3l2.700 5.700 6.300.9-4.500 4.400 1 6.200L12 17.300 6.500 20.200l1-6.200L3 9.600l6.300-.9z',trash:'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13',mail:'M3 6h18v12H3zM3 7l9 7 9-7'};
const ico=n=>`<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;
const TYPES={earn:['plus','--color-earn',()=>L('Puntos ganados','Points earned')],redeem:['gift','--color-redeem',()=>L('Canje','Redemption')],expire:['clock','--color-expire',()=>L('Vencimiento','Expired')],adjust:['edit','--color-adjust',()=>L('Ajuste','Adjustment')]};
const dot=t=>`<span class="dot" style="--k:var(${TYPES[t][1]})">${ico(TYPES[t][0])}</span>`;

/* Flat drawings: they stand in for the photographs of each restaurant */
const ART={
 pizza:'<circle cx="60" cy="50" r="34" fill="var(--a)"/><circle cx="60" cy="50" r="27" fill="var(--b)"/><g fill="var(--c)"><circle cx="50" cy="42" r="5"/><circle cx="70" cy="40" r="5"/><circle cx="66" cy="60" r="5"/><circle cx="48" cy="60" r="4"/></g><path d="M60 50V16M60 50l29 17M60 50L31 67" stroke="var(--a)" stroke-width="2"/>',
 tiramisu:'<path d="M28 40h64v36H28z" fill="var(--b)"/><path d="M28 34h64v10H28z" fill="var(--c)"/><path d="M28 54h64v7H28z" fill="var(--a)"/><path d="M20 78h80" stroke="var(--c)" stroke-width="4" stroke-linecap="round"/><circle cx="60" cy="30" r="4" fill="var(--a)"/>',
 percent:'<circle cx="60" cy="50" r="32" fill="var(--a)"/><path d="M48 64l24-28" stroke="var(--b)" stroke-width="5" stroke-linecap="round"/><circle cx="49" cy="40" r="6" fill="var(--b)"/><circle cx="71" cy="60" r="6" fill="var(--b)"/>',
 coffee:'<path d="M34 38h44v18a20 20 0 01-20 20h-4a20 20 0 01-20-20z" fill="var(--a)"/><path d="M78 43h6a8 8 0 010 16h-7" fill="none" stroke="var(--a)" stroke-width="5"/><ellipse cx="56" cy="39" rx="22" ry="5" fill="var(--c)"/><path d="M48 28c-4-5 4-7 0-12M62 28c-4-5 4-7 0-12" fill="none" stroke="var(--b)" stroke-width="3" stroke-linecap="round"/>',
 lemon:'<path d="M42 28h36l-5 52H47z" fill="var(--b)"/><path d="M44 44h32l-3 36H47z" fill="var(--a)" opacity=".75"/><circle cx="78" cy="30" r="12" fill="var(--a)"/><circle cx="78" cy="30" r="7" fill="var(--b)"/><path d="M58 60l8-46" stroke="var(--c)" stroke-width="3" stroke-linecap="round"/>',
 cap:'<path d="M32 60a27 27 0 0154 0z" fill="var(--a)"/><path d="M30 60h62c10 0 14 6 14 10H30z" fill="var(--c)"/><circle cx="59" cy="33" r="4" fill="var(--c)"/>',
 roll:'<circle cx="60" cy="50" r="31" fill="var(--a)"/><path d="M60 50c0-6 9-5 9 2s-9 12-17 7-9-20 2-26 28 2 28 18-14 26-27 25" fill="none" stroke="var(--b)" stroke-width="5" stroke-linecap="round"/>'};
const art=k=>`<svg class="art" viewBox="0 0 120 100" aria-hidden="true" preserveAspectRatio="xMidYMid slice">${ART[k]||ART.percent}</svg>`;
const qr=c=>{let h=7;for(const x of c)h=(h*31+x.charCodeAt(0))>>>0;let d='';const eye=(x,y)=>x<8&&y<8||x>12&&y<8||x<8&&y>12;for(let y=0;y<21;y++)for(let x=0;x<21;x++){h=(Math.imul(h,1664525)+1013904223)>>>0;if(!eye(x,y)&&h>>>31)d+=`M${x} ${y}h1v1h-1z`}for(const [x,y] of [[0,0],[14,0],[0,14]])d+=`M${x} ${y}h7v7h-7zM${x+1} ${y+1}v5h5v-5zM${x+2} ${y+2}h3v3h-3z`;return `<div class="qr"><svg viewBox="0 0 21 21" role="img" aria-label="${L('QR ilustrativo del código','Illustrative QR of the code')} ${c}"><path fill="currentColor" shape-rendering="crispEdges" d="${d}"/></svg></div>`};

let toastT;const toast=m=>{$('#toast').textContent=m;clearTimeout(toastT);toastT=setTimeout(()=>$('#toast').textContent='',3600)};
const modal=h=>{const d=$('#dlg');d.innerHTML=h;if(!d.open)d.showModal()};
const closeModal=()=>$('#dlg').close();
const langs=()=>`<div class="chips" role="group" aria-label="${L('Idioma','Language')}">${[['es','Español'],['en','English']].map(([k,n])=>`<button class="chip" data-a="lang" data-v="${k}" aria-pressed="${pref.lang===k}">${n}</button>`).join('')}</div>`;
const sw=(label,on,a,v='')=>`<label class="switch"><span>${label}</span><input type="checkbox" role="switch" data-c="${a}" data-v="${v}" ${on?'checked':''}></label>`;

/* Events: data-a on click, data-c on change, data-f on submit */
const A={lang:v=>setPref('lang',v),reset:resetDemo,close:closeModal},C={dark:(v,el)=>setPref('dark',el.checked)},F={};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled)A[b.dataset.a]?.(b.dataset.v,b)});
document.addEventListener('change',e=>{const b=e.target.closest('[data-c]');if(b)C[b.dataset.c]?.(b.dataset.v,b)});
document.addEventListener('submit',e=>{const f=e.target.closest('[data-f]');if(f){e.preventDefault();$$('.err[role=alert]',f).forEach(x=>x.textContent='');F[f.dataset.f]?.(Object.fromEntries(new FormData(f)),f)}});
const fail=(f,m)=>{const x=$('.err',f);x.innerHTML=ico('warn')+`<span>${esc(m)}</span>`;f.querySelector('input:not([type=hidden])')?.focus()};
const err='<p class="err" role="alert"></p>';
function paint(){document.documentElement.lang=pref.lang;document.documentElement.dataset.theme=pref.dark?'dark':'light';render()}
