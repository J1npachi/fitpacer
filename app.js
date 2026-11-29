const store={get(k,d){try{return JSON.parse(localStorage.getItem('fp_'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('fp_'+k,JSON.stringify(v))}catch{}},del(k){try{localStorage.removeItem('fp_'+k)}catch{}}};
if(store.get('dark',false))document.documentElement.dataset.theme='dark';
const P={home:'<path d="M3 11l9-8 9 8M5 10v10h14V10"/>',record:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/>',bell:'<path d="M18 9a6 6 0 10-12 0c0 6-2 7-2 7h16s-2-1-2-7M10 20h4"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 15-5 16 0"/>',Run:'<circle cx="15" cy="4" r="2"/><path d="M7 11l4-3 4 2 2 3h3M12 9l-2 6 4 3v4M10 15l-3 4H3"/>',Ride:'<circle cx="5" cy="17" r="4"/><circle cx="19" cy="17" r="4"/><path d="M5 17l5-8h6l3 8M9 6h3l3 11"/>',Walk:'<circle cx="13" cy="4" r="2"/><path d="M12 8l-1 7 4 7M11 15l-4 7M12 8l-4 3v3M12 9l4 4h3"/>',next:'<path d="M9 5l7 7-7 7"/>'};
const icon=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const $=s=>document.querySelector(s);
const clock=s=>[s/3600,s/60%60,s%60].map(n=>String(Math.floor(n)).padStart(2,'0')).join(':');
const profile=()=>store.get('profile',{name:'Cyril'});
// Two sample activities so the app is not empty on first visit
const activities=()=>store.get('activities',[{id:2,type:'Run',km:10.01,sec:2484,sample:true},{id:1,type:'Ride',km:64,sec:8160,sample:true}]);
const row=a=>`<a class="row" href="activity-summary.html?id=${+a.id}">${icon(a.type)}<span class="grow"><b>${esc(a.type)}</b><span class="muted">${a.km.toFixed(2)} km in ${clock(a.sec)}${a.sample?' (sample)':''}</span></span>${icon('next')}</a>`;
const page=document.body.dataset.nav;
if(page)document.body.insertAdjacentHTML('afterbegin','<nav class="nav" aria-label="Main"><span class="brand">FITPACER</span>'+[['home.html','home','Home'],['activity-log.html','record','Record'],['search.html','search','Search'],['notification.html','bell','Alerts'],['profile.html','user','Profile']].map(([h,i,t])=>`<a href="${h}"${page===i?' aria-current="page"':''}>${icon(i)}${t}</a>`).join('')+'</nav>');
document.querySelectorAll('.pw button').forEach(b=>b.onclick=()=>{const i=b.previousElementSibling,show=i.type==='password';i.type=show?'text':'password';b.textContent=show?'Hide':'Show'});
