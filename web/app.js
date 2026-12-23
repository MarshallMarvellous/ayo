const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const fmt=n=>'₦'+Math.round(n).toLocaleString('en-NG');

/* ---------- art ---------- */
const SEAL='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#4EC3DE"/><path d="M7 12.600l3.600 3.500L17.200 8.900" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const STAR='50,6 61,37 94,38 68,58 77,90 50,71 23,90 32,58 6,38 39,37';
const BOW='<path d="M0 0C-26-30-50-14-40 4C-32 16-10 8 0 0Z" fill="url(#lRed)" stroke="#F2BC2F" stroke-width="1.500"/><path d="M0 0C26-30 50-14 40 4C32 16 10 8 0 0Z" fill="url(#lRed)" stroke="#F2BC2F" stroke-width="1.500"/><path d="M-3 3C-12 22-22 36-16 52L-5 44 0 6Z" fill="url(#lRed)" stroke="#F2BC2F" stroke-width="1.200"/><path d="M3 3C12 22 22 36 16 52L5 44 0 6Z" fill="url(#lRed)" stroke="#F2BC2F" stroke-width="1.200"/><ellipse cx="0" cy="2" rx="7" ry="6" fill="url(#lRed)" stroke="#8A0B17"/><path d="M-32-8C-36-2-32 4-25 5M32-8C36-2 32 4 25 5" stroke="#FFB0B7" stroke-width="2" fill="none" opacity=".75"/>';
const ART={
peanut:`<svg viewBox="0 0 100 100"><g class="pea"><g transform="rotate(-30 50 50)"><ellipse cx="29" cy="50" rx="20" ry="16" fill="url(#lTan)"/><ellipse cx="71" cy="50" rx="20" ry="16" fill="url(#lTan)"/><ellipse cx="50" cy="50" rx="15" ry="12" fill="url(#lTan)"/><ellipse cx="27" cy="43" rx="10" ry="4" fill="#fff" opacity=".45"/><ellipse cx="73" cy="43" rx="10" ry="4" fill="#fff" opacity=".45"/><g fill="#9A6A2E" opacity=".7"><circle cx="24" cy="55" r="1.600"/><circle cx="33" cy="58" r="1.600"/><circle cx="70" cy="56" r="1.600"/><circle cx="78" cy="53" r="1.600"/><circle cx="50" cy="53" r="1.600"/><circle cx="16" cy="49" r="1.600"/></g></g></g></svg>`,
hat:`<svg viewBox="0 0 100 100"><g class="hat"><path d="M16 72C20 36 40 14 68 16C72 38 80 56 84 72Z" fill="url(#lRed)"/><path d="M68 16C72 38 80 56 84 72L70 72C66 54 62 34 56 17Z" fill="#6A0912" opacity=".35"/><path d="M26 66C28 44 38 28 50 20" stroke="#FFA0A8" stroke-width="4" stroke-linecap="round" fill="none" opacity=".7"/><rect x="10" y="64" width="80" height="20" rx="10" fill="url(#lWhite)"/><circle class="pom" cx="70" cy="14" r="10" fill="url(#bWhite)"/></g></svg>`,
bells:`<svg viewBox="0 0 100 100"><g class="b1"><path d="M18 74C18 48 28 30 40 30C52 30 62 48 62 74L68 82H12Z" fill="url(#lGold)" stroke="#8A5A0C" stroke-width="1.200"/><path d="M13 81H67" stroke="#FFF0A0" stroke-width="2.500"/><path d="M24 70C24 52 30 40 36 35" stroke="#fff" stroke-width="3.500" stroke-linecap="round" fill="none" opacity=".65"/><circle cx="40" cy="86" r="5" fill="url(#bGold)"/></g><g class="b2"><path d="M46 76C46 54 55 40 66 40C77 40 86 54 86 76L91 83H41Z" fill="url(#lGold)" stroke="#8A5A0C" stroke-width="1.200"/><path d="M42 82H90" stroke="#FFF0A0" stroke-width="2.500"/><path d="M52 72C52 58 58 48 63 44" stroke="#fff" stroke-width="3.500" stroke-linecap="round" fill="none" opacity=".65"/><circle cx="66" cy="87" r="5" fill="url(#bGold)"/></g><g transform="translate(52 22) scale(.5)">${BOW}</g></svg>`,
box:`<svg viewBox="0 0 100 100"><g class="gems" fill="url(#lGold)"><polygon class="gem" style="--x:-34px;--y:-46px;--dl:.6s" points="50,34 52,40 58,40 53,44 55,50 50,46 45,50 47,44 42,40 48,40"/><polygon class="gem" style="--x:30px;--y:-52px;--dl:.8s" points="50,34 52,40 58,40 53,44 55,50 50,46 45,50 47,44 42,40 48,40"/><polygon class="gem" style="--x:-6px;--y:-60px;--dl:1s" points="50,34 52,40 58,40 53,44 55,50 50,46 45,50 47,44 42,40 48,40"/><polygon class="gem" style="--x:44px;--y:-26px;--dl:1.2s" points="50,34 52,40 58,40 53,44 55,50 50,46 45,50 47,44 42,40 48,40"/></g><rect x="16" y="46" width="68" height="42" rx="5" fill="url(#lRed)"/><rect x="16" y="46" width="12" height="42" rx="5" fill="#fff" opacity=".14"/><rect x="44" y="46" width="12" height="42" fill="url(#lGold)"/><g class="lid"><rect x="11" y="32" width="78" height="16" rx="5" fill="url(#lRed)" stroke="#8A0B17" stroke-width="1"/><rect x="11" y="32" width="78" height="5" rx="3" fill="#fff" opacity=".25"/><rect x="44" y="32" width="12" height="16" fill="url(#lGold)"/><g transform="translate(50 31) scale(.55)">${BOW}</g></g></svg>`,
tree:`<svg viewBox="0 0 100 100"><ellipse cx="50" cy="96" rx="34" ry="4" fill="#000" opacity=".2"/><rect x="43" y="86" width="14" height="10" rx="2" fill="#6B3F1D"/><g class="t t3"><polygon points="50,46 90,88 10,88" fill="url(#lGreen)"/><polygon points="50,46 10,88 50,88" fill="#fff" opacity=".1"/><path d="M18 78Q50 66 82 78" stroke="#FFD65A" stroke-width="2.500" fill="none"/></g><g class="t t2"><polygon points="50,28 78,66 22,66" fill="url(#lGreen)"/><polygon points="50,28 22,66 50,66" fill="#fff" opacity=".1"/><path d="M32 56Q50 48 68 56" stroke="#FFD65A" stroke-width="2.500" fill="none"/></g><g class="t t1"><polygon points="50,14 68,44 32,44" fill="url(#lGreen)"/><polygon points="50,14 32,44 50,44" fill="#fff" opacity=".1"/></g><g class="orn" style="animation-delay:1s"><circle cx="30" cy="82" r="4" fill="url(#bRed)"/><circle cx="29" cy="80.800" r="1" fill="#fff" opacity=".85"/></g><g class="orn" style="animation-delay:1.1s"><circle cx="52" cy="76" r="4" fill="url(#bGold)"/><circle cx="51" cy="74.800" r="1" fill="#fff" opacity=".85"/></g><g class="orn" style="animation-delay:1.2s"><circle cx="72" cy="83" r="4" fill="url(#bBlue)"/><circle cx="71" cy="81.800" r="1" fill="#fff" opacity=".85"/></g><g class="orn" style="animation-delay:1.3s"><circle cx="40" cy="60" r="3.500" fill="url(#bGold)"/><circle cx="39" cy="58.900" r=".9" fill="#fff" opacity=".85"/></g><g class="orn" style="animation-delay:1.4s"><circle cx="62" cy="58" r="3.500" fill="url(#bRed)"/><circle cx="61" cy="56.900" r=".9" fill="#fff" opacity=".85"/></g><g class="orn" style="animation-delay:1.5s"><circle cx="50" cy="38" r="3.200" fill="url(#bRed)"/><circle cx="49" cy="37" r=".8" fill="#fff" opacity=".85"/></g><g><circle class="lt" style="animation-delay:.1s" cx="22" cy="86" r="1.800" fill="#FFF3A6"/><circle class="lt" style="animation-delay:.3s" cx="62" cy="72" r="1.800" fill="#FFF3A6"/><circle class="lt" style="animation-delay:.5s" cx="84" cy="86" r="1.800" fill="#FFF3A6"/><circle class="lt" style="animation-delay:.2s" cx="36" cy="70" r="1.800" fill="#FFF3A6"/><circle class="lt" style="animation-delay:.4s" cx="58" cy="46" r="1.800" fill="#FFF3A6"/><circle class="lt" style="animation-delay:.6s" cx="46" cy="24" r="1.800" fill="#FFF3A6"/></g><g class="tstar"><polygon points="${STAR}" transform="translate(41 1) scale(.18)" fill="url(#lGold)" stroke="#B98310" stroke-width="5"/></g></svg>`,
phone:`<svg viewBox="0 0 100 100"><g class="ph"><rect x="27" y="6" width="46" height="88" rx="10" fill="url(#lOrange)" stroke="#B9561A" stroke-width="1.500"/><rect x="30" y="9" width="40" height="82" rx="8" fill="#fff" opacity=".12"/><rect x="31" y="11" width="28" height="28" rx="8" fill="#D9731F" stroke="#FFC890" stroke-width="1"/><circle cx="40" cy="20" r="5.800" fill="url(#lens)" stroke="#4A3A2C" stroke-width="1.500"/><circle cx="40" cy="31" r="5.800" fill="url(#lens)" stroke="#4A3A2C" stroke-width="1.500"/><circle cx="51" cy="25.500" r="5.800" fill="url(#lens)" stroke="#4A3A2C" stroke-width="1.500"/><circle cx="65" cy="16" r="2.600" fill="#FFF3D0"/><polygon class="gloss" points="30,9 50,9 40,91 30,91" fill="#fff" opacity="0"/><rect x="73" y="26" width="2" height="12" rx="1" fill="#B9561A"/><rect x="25" y="26" width="2" height="8" rx="1" fill="#B9561A"/><rect x="25" y="38" width="2" height="12" rx="1" fill="#B9561A"/></g></svg>`,
star:`<svg viewBox="0 0 100 100"><g class="rays" stroke="#FFE27A" stroke-width="3" stroke-linecap="round" opacity=".85"><path d="M50 2V12M50 88V98M2 50H12M88 50H98M16 16l7 7M77 77l7 7M84 16l-7 7M23 77l-7 7"/></g><polygon points="${STAR}" fill="url(#lGold)" stroke="#B98310" stroke-width="3" stroke-linejoin="round"/><polygon points="50,6 61,37 50,50 39,37" fill="#fff" opacity=".45"/><polygon points="50,71 77,90 68,58 50,50" fill="#7A4E06" opacity=".3"/></svg>`
};
const GIFTS=[
 {id:'peanut',name:'Peanut',price:50,verb:'a peanut',rain:14},
 {id:'hat',name:'Santa hat',price:300,verb:'a Santa hat',rain:10},
 {id:'bells',name:'Jingle bells',price:1000,verb:'jingle bells',rain:10},
 {id:'box',name:'Gift box',price:2500,verb:'a gift box',rain:10},
 {id:'tree',name:'Christmas tree',price:5000,verb:'a Christmas tree',rain:10},
 {id:'phone',name:'iPhone',price:15000,verb:'an iPhone',rain:14},
 {id:'star',name:'Golden star',price:50000,verb:'a golden star',rain:12}
];
const G=id=>GIFTS.find(g=>g.id===id);
const tint=(id)=>ART[id].replace(/class="[^"]*"/g,'').replace(/ style="[^"]*"/g,'');   // static copy for tiles


/* ---------- decoration: glossy baubles, pine branch ---------- */
function rng(seed){let x=seed;return()=>((x=(x*16807)%2147483647)-1)/2147483646}
function baubleAt(x,y,sc,color,kind){
  const stripe=kind==='stripe'?'<path d="M2 40Q30 52 58 40M1 50Q30 62 59 50" stroke="#F4CB55" stroke-width="3.500" fill="none" opacity=".95"/>':kind==='dots'?[[16,36],[30,30],[44,36],[22,52],[38,50],[30,64],[14,56],[46,58]].map(d=>`<circle cx="${d[0]}" cy="${d[1]}" r="1.700" fill="#F4CB55"/>`).join(''):'';
  return `<g transform="translate(${x} ${y}) scale(${sc})"><path d="M30 -30V10" stroke="#C9A24A" stroke-width="1.500"/><rect x="23" y="6" width="14" height="9" rx="2.500" fill="url(#lGold)" stroke="#8A5A0C" stroke-width=".8"/><circle cx="30" cy="46" r="30" fill="url(#${color})"/>${stripe}<ellipse cx="19" cy="31" rx="9" ry="5.500" transform="rotate(-35 19 31)" fill="#fff" opacity=".6"/><circle cx="42" cy="66" r="9" fill="#fff" opacity=".07"/></g>`}
function starAt(x,y,sc,cls){return `<polygon class="${cls||''}" points="${STAR}" transform="translate(${x-50*sc} ${y-50*sc}) scale(${sc})" fill="url(#lGold)" stroke="#B98310" stroke-width="3" stroke-linejoin="round"/>`}
function coneAt(x,y,rot,sc){let sk='';for(let k=-17;k<=17;k+=6)sk+=`<path d="M-11 ${k}Q0 ${k+8} 11 ${k}" stroke="#2E1A0A" stroke-width="1.800" fill="none" opacity=".75"/><path d="M-10 ${k+2}Q0 ${k+10} 10 ${k+2}" stroke="#D7A872" stroke-width="1" fill="none" opacity=".6"/>`;
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${sc})"><ellipse rx="13" ry="22" fill="url(#cone)"/>${sk}</g>`}
function branchSVG(){
  const r=rng(11),P0=[310,-10],C=[210,70],P1=[70,200];
  const B=t=>[(1-t)**2*P0[0]+2*(1-t)*t*C[0]+t*t*P1[0],(1-t)**2*P0[1]+2*(1-t)*t*C[1]+t*t*P1[1]];
  const T=t=>{const dx=2*(1-t)*(C[0]-P0[0])+2*t*(P1[0]-C[0]),dy=2*(1-t)*(C[1]-P0[1])+2*t*(P1[1]-C[1]);return Math.atan2(dy,dx)};
  const cols=['#173F24','#24592F','#3A7A3F','#5E9A52'];const d=cols.map(()=>'');
  const needles=(x,y,ang,len,step)=>{for(let u=step;u<len;u+=step){const px=x+Math.cos(ang)*u,py=y+Math.sin(ang)*u,tp=1-u/len*.55;
    for(const sd of[-1,1]){const a=ang+sd*(0.85+r()*.35),L=(12+r()*7)*tp,k=(r()*4)|0;d[k]+=`M${px.toFixed(1)} ${py.toFixed(1)}l${(Math.cos(a)*L).toFixed(1)} ${(Math.sin(a)*L).toFixed(1)}`}}};
  const stem=[];for(let t=.02;t<=1;t+=.04)stem.push(B(t));
  let stemD='M'+stem.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L');
  for(let t=.06;t<.98;t+=.075){for(const sd of[-1,1]){const [x,y]=B(t),ang=T(t)+sd*(1.0+r()*.35),len=(78-t*34)+r()*22;
    stemD+=`M${x.toFixed(1)} ${y.toFixed(1)}l${(Math.cos(ang)*len).toFixed(1)} ${(Math.sin(ang)*len).toFixed(1)}`;needles(x,y,ang,len,4.2)}}
  needles(P0[0],P0[1],T(0),380,4);
  const paths=d.map((q,i)=>`<path d="${q}" stroke="${cols[i]}" stroke-width="2.600" stroke-linecap="round" fill="none"/>`).join('');
  const [bx,by]=B(.26);
  return `<svg viewBox="0 -20 330 300" aria-hidden="true"><path d="${stemD}" stroke="#3B2A18" stroke-width="2" fill="none" opacity=".8"/>${paths}
   ${coneAt(215,62,-35,1)}${coneAt(125,150,28,.85)}
   ${baubleAt(176,74,.62,'bRed','dots')}${baubleAt(108,150,.5,'bGold','stripe')}
   <g class="sw" style="transform-origin:236px 20px">${baubleAt(236,26,.42,'bGold')}</g>
   <g transform="translate(${bx+10} ${by+6}) rotate(-8)">${BOW}</g>
   ${starAt(158,30,.16,'tw')}${starAt(66,150,.12,'tw tw2')}${starAt(282,128,.13,'tw tw3')}</svg>`}
const BRANCH=branchSVG();
function decorate(){$$('.screen').forEach(sc=>{if(!sc.querySelector(':scope>.deco'))sc.insertAdjacentHTML('afterbegin',`<div class="deco ${sc.id==='s-wishes'?'':'sm'}">${BRANCH}</div>`)})}

/* ---------- connection to the server (Supabase) ---------- */
const CFG=window.AYO_CONFIG||{};
const SPLIT=(Number.isFinite(CFG.WISH_SHARE_PERCENT)?CFG.WISH_SHARE_PERCENT:50)/100;   // display only; the server decides the real split
const configured=!!window.supabase&&/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(CFG.SUPABASE_URL||'')&&String(CFG.SUPABASE_ANON_KEY||'').length>20;
const sb=configured?window.supabase.createClient(CFG.SUPABASE_URL,CFG.SUPABASE_ANON_KEY,{auth:{persistSession:true,autoRefreshToken:true}}):null;
const SITE=(CFG.SITE_URL||location.origin).replace(/\/$/,'');

/* ---------- state ---------- */
let wishes=[],wall=[],myGifts=[],myWishes=[],adminWishes=[],adminStats=null,wallet=null,myWd=[],adminWd=[];
let me=null,isAdm=false,freshWall=false;
const S={i:0,sel:'tree',qty:1,tab:'wishes',filter:'all',playing:null,timer:null,audio:null};
const user=()=>me, isAdmin=()=>isAdm;
const findWish=id=>wishes.find(x=>x.id===id)||myWishes.find(x=>x.id===id)||adminWishes.find(x=>x.id===id);
const initials=n=>String(n).split(' ').map(x=>x[0]||'').join('').slice(0,2).toUpperCase();
const seedOf=id=>{let h=0;for(const c of String(id))h=(h*31+c.charCodeAt(0))%997;return h%20+1};
const daysLeft=t=>Math.max(0,Math.ceil((new Date(t)-Date.now())/864e5));
function mapWish(r,counts){
  return {id:r.id,name:r.person_name,init:initials(r.person_name),place:r.place||'',wish:r.wish,need:r.need,goal:r.goal_kobo/100,raised:r.raised_kobo/100,
   gifters:r.gifters,days:daysLeft(r.ends_at),payTo:r.pay_to,dur:r.voice_seconds||8,voice:r.has_voice!==undefined?!!r.has_voice:!!r.voice_path,voicePath:r.voice_path||null,
   seed:seedOf(r.id),verified:!!r.verified,badge:r.badge||'',docs:r.docs||{id:false,phone:false,quote:false},status:r.status||'live',gifts:(counts&&counts[r.id])||{}}}
async function loadWishes(){
  if(!sb)return;
  const [a,b]=await Promise.all([sb.from('wishes_public').select('*').order('created_at',{ascending:false}).limit(60),sb.from('wish_gift_counts').select('*')]);
  if(a.error){toast('Could not load wishes. Check your connection.');return}
  const c={};(b.data||[]).forEach(x=>{(c[x.wish_id]=c[x.wish_id]||{})[x.gift_type]=x.qty});
  wishes=a.data.map(r=>mapWish(r,c));
  if(S.i>=wishes.length)S.i=0;
}
async function loadWall(){
  if(!sb)return;const {data}=await sb.from('gift_wall').select('*');
  wall=(data||[]).filter(x=>G(x.gift_type)).map(x=>({name:x.gifter_name,gift:x.gift_type,qty:x.qty,to:x.to_first_name,at:new Date(x.paid_at).getTime()}));
}
async function refreshUser(){
  if(!sb){me=null;isAdm=false;return}
  const {data:{session}}=await sb.auth.getSession();
  if(!session){me=null;isAdm=false;myGifts=[];myWishes=[];return}
  const u=session.user;
  const {data:p}=await sb.from('profiles').select('display_name').eq('id',u.id).maybeSingle();
  const nm=(p&&p.display_name)||(u.user_metadata&&u.user_metadata.name)||String(u.email||'Friend').split('@')[0];
  me={id:u.id,email:u.email||'',name:nm};
  const {data:a}=await sb.from('admins').select('user_id').eq('user_id',u.id).maybeSingle();
  isAdm=!!a;
}

/* ---------- small helpers ---------- */
const cleanName=t=>String(t).replace(/[^\p{L}\p{M}\s.'-]/gu,'').replace(/\s+/g,' ').trim().slice(0,40);
const EMAIL=/^[^\s<>"'&@]+@[^\s<>"'&@]+\.[^\s<>"'&@]+$/;
let fails=0,lockUntil=0;
const locked=()=>Date.now()<lockUntil;
const strike=()=>{if(++fails>=5){lockUntil=Date.now()+30000;fails=0}};
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shortName=n=>{const p=String(n).trim().split(/\s+/);return p.length>1?p[0]+' '+p[1][0].toUpperCase()+'.':p[0]};
const NOSERVER='<div class="muted" style="padding:14px 0">This site is not connected to its server yet. Open <b>config.js</b> and add your Supabase details (see SETUP.md).</div>';

/* ---------- toast / sheet ---------- */
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2200)}
const sheet=$('#sheet'),scrim=$('#scrim');
function openSheet(html){sheet.innerHTML='<div class="grab"></div>'+html;sheet.classList.add('on');scrim.classList.add('on')}
function closeSheet(){sheet.classList.remove('on');scrim.classList.remove('on');sheet.style.zIndex='';scrim.style.zIndex=''}
scrim.onclick=closeSheet;

/* ---------- tabs ---------- */
function drawTabs(){
  const t=[['wishes','Wishes','<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M9 12h6M12 9v6"/>'],['make','Make a wish','<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'],['me','Me','<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.500 4-6 8-6s7 1.500 8 6"/>']];
  if(isAdmin()) t.push(['admin','Admin','<path d="M12 3 5 6v5c0 4.500 3 8 7 10 4-2 7-5.500 7-10V6l-7-3Z"/><path d="m9 12 2 2 4-4"/>']);
  $('#tabbar').innerHTML=t.map(x=>`<button class="tab ${S.tab===x[0]?'on':''}" data-tab="${x[0]}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${x[2]}</svg>${x[1]}</button>`).join('');
  $$('.tab').forEach(b=>b.onclick=()=>go(b.dataset.tab));
  const u=user(), w=$('#whoBtn');
  w.innerHTML=u?`<span class="mini">${u.name[0].toUpperCase()}</span>${u.name.split(' ')[0]}`:'Log in';
}
function go(t){stopVoice();S.tab=t;$$('.screen').forEach(s=>s.classList.toggle('on',s.id==='s-'+t));drawTabs();
  if(t==='me'){renderMe();loadMe().then(renderMe)} if(t==='admin'){renderAdmin();loadAdmin().then(renderAdmin)} $('.screens').scrollTop=0;$('#s-'+t).scrollTop=0}
$('#whoBtn').onclick=()=>user()?go('me'):openAuth();

/* ---------- discover ---------- */
function bars(seed){let a=[],x=seed*9301;for(let k=0;k<34;k++){x=(x*49297+233280)%233280;a.push(18+Math.round((x/233280)*82));}return a}
const ICON={play:'<svg viewBox="0 0 14 14" fill="currentColor"><path d="M3 1.500v11a.7.7 0 0 0 1.100.6l8.200-5.500a.7.7 0 0 0 0-1.200L4.100.9A.7.7 0 0 0 3 1.500Z"/></svg>',
  pause:'<svg viewBox="0 0 14 14" fill="currentColor"><rect x="2.500" y="1.500" width="3.200" height="11" rx="1"/><rect x="8.300" y="1.500" width="3.200" height="11" rx="1"/></svg>',
  shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 5 6v5c0 4.500 3 8 7 10 4-2 7-5.500 7-10V6l-7-3Z"/><path d="m9 12 2 2 4-4"/></svg>',
  clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>'};
ICON.share='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.600 13.500 6.800 4M15.400 6.500l-6.800 4"/></svg>';
function badgeHTML(w){return w.verified?`<span class="chip v"><span class="seal" style="margin:0;width:15px;height:15px;vertical-align:0">${SEAL}</span>${esc(w.badge||'Verified')}</span>`:`<span class="chip p">${ICON.clock}Awaiting verification</span>`}
function paperHTML(w){const n=String(w.wish).length,fs=n<60?38:n<100?33:n<150?28:24;
  return `<div class="paper"><p style="font-size:${fs}px">${esc(w.wish)}</p></div>`}
function card(w,cls){
  const pct=Math.min(100,w.raised/w.goal*100);
  const wall=Object.entries(w.gifts||{}).sort((a,b)=>G(b[0]).price-G(a[0]).price).slice(0,4).map(([k,n])=>`<span>${tint(k)}×${n}</span>`).join('');
  return `<article class="card ${cls||''}" data-id="${w.id}"><span class="stamp g">Send gift</span><span class="stamp s">Skip</span>
   <div class="who"><div class="av">${esc(w.init)}</div><div><b>${esc(w.name)}${w.verified?`<span class="seal">${SEAL}</span>`:''}</b><span>${esc(w.place)}</span><div>${badgeHTML(w)}</div></div><button class="sharebtn" data-share="${w.id}" aria-label="Share this wish">${ICON.share}</button></div>
   ${w.voice===false?paperHTML(w):`<p class="wish">${esc(w.wish)}</p>
   <div class="voice"><button class="play" data-play="${w.id}" aria-label="Play voice hello">${ICON.play}</button><div class="wave" id="wave-${w.id}">${bars(w.seed).map(h=>`<i style="height:${h}%"></i>`).join('')}</div><span class="dur num" id="dur-${w.id}">0:${String(w.dur).padStart(2,'0')}</span></div>`}
   <div class="need"><div class="row"><b>${esc(w.need)}</b><b class="num">${fmt(w.goal)}</b></div>
    <div class="direct">${ICON.shield}Paid straight to ${esc(w.payTo)}</div>
    <div class="bar"><i style="width:${pct}%"></i></div>
    <div class="row"><span class="muted num">${fmt(w.raised)} raised · ${w.gifters} gifters</span><span class="muted">${w.days} days left</span></div>
    <div class="wall">${wall||'<em>Be the first to send a gift</em>'}</div></div></article>`;
}
let swiped=false;try{swiped=localStorage.getItem('ayo_swiped')==='1'}catch(e){}
function markSwiped(){if(swiped)return;swiped=true;try{localStorage.setItem('ayo_swiped','1')}catch(e){}const h=$('#swipeHint');if(h)h.classList.add('done');const t=$('#pagerTxt');if(t)t.textContent=(S.i+1)+' of '+wishes.length}
function renderStack(){
  const st=$('#stack'),live=wishes;
  const msg=(t,p,btn)=>{st.innerHTML=`<div class="empty"><div><div class="xmas" style="font-size:30px">${t}</div><p style="margin:8px 0 16px">${p}</p>${btn||''}</div></div>`;$('#actions').style.display='none'};
  if(!sb){msg('Almost ready','Add your Supabase details in config.js to load real wishes.');return}
  if(!live.length){msg('No wishes yet','Be the first to make a wish. It goes live the moment you post it.','<button class="btn dark" id="firstWish" style="max-width:220px;margin:auto">Make a wish</button>');$('#firstWish').onclick=()=>go('make');return}
  if(S.i>=live.length){msg('All heard!','New wishes arrive every day.','<button class="btn dark" id="again" style="max-width:220px;margin:auto">Start again</button>');$('#again').onclick=()=>{S.i=0;$('#actions').style.display='';renderStack()};return}
  $('#actions').style.display='';
  const w=live[S.i],n=live[S.i+1];
  st.innerHTML=(n?card(n,'back'):'')+card(w)+`<div class="swipehint${swiped?' done':''}" id="swipeHint" aria-live="polite"><span class="ar l">&#8249;&#8249;</span><span id="pagerTxt">${swiped?(S.i+1)+' of '+live.length:'Swipe for more wishes'}</span><span class="ar r">&#8250;&#8250;</span></div>`;
  const top=st.querySelector('.card:last-of-type')||st.lastElementChild;attachDrag(top);
  if(!swiped&&live.length>1){top.classList.add('nudge');top.addEventListener('animationend',()=>top.classList.remove('nudge'),{once:true})}
}
function renderTray(){
  $('#tray').innerHTML=GIFTS.map(g=>`<button class="tile ${S.sel===g.id?'on':''}" data-g="${g.id}">${tint(g.id)}<b>${g.name}</b><span class="num">${fmt(g.price)}</span></button>`).join('');
  $$('.tile').forEach(t=>t.onclick=()=>{S.sel=t.dataset.g;renderTray();drawGiftBtn()});
  drawGiftBtn();
}
function drawGiftBtn(){const g=G(S.sel);$('#bGift').innerHTML=`Send ${g.name.toLowerCase()} · ${fmt(g.price)}`}
function stopVoice(){
  clearInterval(S.timer);S.timer=null;
  if(S.audio){try{S.audio.pause()}catch(e){}S.audio=null}
  if(S.playing){document.querySelectorAll(`[data-play="${S.playing}"]`).forEach(p=>p.innerHTML=ICON.play);
    $$(`#wave-${S.playing} i`).forEach(x=>x.classList.remove('d'));const w=findWish(S.playing),d=$('#dur-'+S.playing);if(w&&d)d.textContent='0:'+String(w.dur).padStart(2,'0')}
  S.playing=null;
}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-play]');if(!b)return;
  const id=b.dataset.play,w=findWish(id);if(!w||!w.voicePath||!sb)return;
  if(S.playing===id){stopVoice();return}
  stopVoice();S.playing=id;b.innerHTML=ICON.pause;
  const {data,error}=await sb.storage.from('voices').createSignedUrl(w.voicePath,300);
  if(S.playing!==id)return;
  if(error||!data){stopVoice();toast('Could not load the voice note');return}
  const a=new Audio(data.signedUrl);S.audio=a;
  const wave=$$(`#wave-${id} i`),dur=$('#dur-'+id);
  a.ontimeupdate=()=>{const t=a.duration||w.dur,k=Math.floor(a.currentTime/t*wave.length);wave.forEach((x,j)=>x.classList.toggle('d',j<k));if(dur)dur.textContent='0:'+String(Math.max(0,Math.ceil(t-a.currentTime))).padStart(2,'0')};
  a.onended=()=>stopVoice();a.onerror=()=>{stopVoice();toast('Could not play the voice note')};
  a.play().catch(()=>{stopVoice();toast('Tap play again')});
});
function attachDrag(el){let sx=0,dx=0,drag=false;const g=el.querySelector('.stamp.g'),s=el.querySelector('.stamp.s');
  el.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;drag=true;sx=e.clientX;el.classList.add('dragging');el.setPointerCapture(e.pointerId)});
  el.addEventListener('pointermove',e=>{if(!drag)return;dx=e.clientX-sx;el.style.transform=`translateX(${dx}px) rotate(${dx/22}deg)`;g.style.opacity=Math.max(0,Math.min(1,dx/90));s.style.opacity=Math.max(0,Math.min(1,-dx/90))});
  const end=()=>{if(!drag)return;drag=false;el.classList.remove('dragging');if(Math.abs(dx)>40)markSwiped();
    if(dx>90){el.style.transform='';g.style.opacity=s.style.opacity=0;requestSend()}else if(dx<-90){fly(-1)}else{el.style.transform='';g.style.opacity=s.style.opacity=0}dx=0};
  el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end)}
function fly(dir){markSwiped();$('#shared').hidden=true;const el=$('#stack .card:last-of-type');if(!el||el.classList.contains('empty'))return;stopVoice();el.style.transform=`translateX(${dir*480}px) rotate(${dir*18}deg)`;el.style.opacity=0;setTimeout(()=>{S.i++;renderStack()},260)}
function goPrev(){if(S.i<=0){toast('This is the first wish');return}markSwiped();stopVoice();$('#shared').hidden=true;S.i--;renderStack()}
$('#bPrev').onclick=goPrev;$('#bSkip').onclick=()=>fly(-1);
document.addEventListener('keydown',e=>{if(S.tab!=='wishes'||sheet.classList.contains('on')||/INPUT|TEXTAREA|SELECT/.test((e.target||{}).tagName||''))return;if(e.key==='ArrowLeft')goPrev();else if(e.key==='ArrowRight')fly(-1)});$('#bGift').onclick=()=>requestSend();

/* ---------- auth ---------- */
function openAuth(after,mode){
  mode=mode||'login';
  if(!sb){openSheet(`<h2>Not connected</h2>${NOSERVER}`);return}
  openSheet(`<h2>${after?'Log in to send your gift':'Welcome to Ayo'}</h2><div class="muted">${mode==='login'?'Log in to your account.':'Create an account in a few seconds.'}</div>
   <div class="seg"><button class="${mode==='login'?'on':''}" data-m="login">Log in</button><button class="${mode==='signup'?'on':''}" data-m="signup">Create account</button></div>
   ${mode==='signup'?'<div class="field"><input id="aName" placeholder="Full name" autocomplete="name" maxlength="40"></div>':''}
   <div class="field"><input id="aEmail" type="email" placeholder="Email" autocomplete="email" maxlength="80"></div>
   <div class="field"><input id="aPw" type="password" placeholder="Password (8+ characters, letters and numbers)" maxlength="72" autocomplete="${mode==='login'?'current-password':'new-password'}"></div>
   <div class="err" id="aErr"></div>
   <button class="btn" id="aGo" style="width:100%;max-width:none">${mode==='login'?'Log in':'Create account'}</button>
   ${mode==='login'?'<div class="muted" style="text-align:center;margin-top:12px"><button id="aForgot" style="color:var(--red);font-weight:600">Forgot password?</button></div>':''}`);
  $$('#sheet .seg button').forEach(b=>b.onclick=()=>openAuth(after,b.dataset.m));
  const f=$('#aForgot');if(f)f.onclick=async()=>{const email=$('#aEmail').value.trim().toLowerCase(),err=$('#aErr');
    if(!EMAIL.test(email)){err.textContent='Type your email above first.';return}
    await sb.auth.resetPasswordForEmail(email,{redirectTo:SITE+'/'});err.style.color='var(--green,#1A8750)';err.textContent='If that email has an account, a reset link is on its way.'};
  $('#aGo').onclick=async()=>{
    const err=$('#aErr'),btn=$('#aGo'),email=$('#aEmail').value.trim().toLowerCase(),pw=$('#aPw').value;err.style.color='';
    if(locked()){err.textContent='Too many attempts. Wait 30 seconds and try again.';return}
    if(!EMAIL.test(email)||email.length>80){err.textContent='Enter a valid email address.';return}
    if(pw.length<8||!/[A-Za-z]/.test(pw)||!/\d/.test(pw)){err.textContent='Use at least 8 characters with letters and numbers.';return}
    btn.disabled=true;
    try{
      if(mode==='signup'){
        const name=cleanName($('#aName').value);if(name.length<2){err.textContent='Enter your name (letters only).';btn.disabled=false;return}
        const {data,error}=await sb.auth.signUp({email,password:pw,options:{data:{name},emailRedirectTo:SITE+'/'}});
        if(error){err.textContent=/registered|exists/i.test(error.message)?'That email already has an account. Log in instead.':'Could not create the account. Try again.';btn.disabled=false;return}
        if(data.user&&data.user.identities&&data.user.identities.length===0){err.textContent='That email already has an account. Log in instead.';btn.disabled=false;return}
        if(!data.session){openSheet(`<h2>Check your email</h2><div class="muted">We sent a link to <b>${esc(email)}</b>. Tap it to confirm your account, then log in.</div><button class="btn" id="okc" style="width:100%;max-width:none;margin-top:16px">Done</button>`);$('#okc').onclick=closeSheet;return}
      }else{
        const {error}=await sb.auth.signInWithPassword({email,password:pw});
        if(error){strike();err.textContent=/confirm/i.test(error.message)?'Please confirm your email first. Check your inbox.':'Email or password is incorrect.';btn.disabled=false;return}
        fails=0;
      }
    }catch(e){err.textContent='Network problem. Try again.';btn.disabled=false;return}
    await refreshUser();closeSheet();drawTabs();toast('Welcome, '+me.name.split(' ')[0]);
    if(S.tab==='me')go('me'); if(after)setTimeout(after,350)};
}
function openNewPassword(){
  openSheet(`<h2>Choose a new password</h2><div class="field" style="margin-top:14px"><input id="npw" type="password" placeholder="New password (8+ characters, letters and numbers)" maxlength="72" autocomplete="new-password"></div><div class="err" id="npErr"></div><button class="btn" id="npGo" style="width:100%;max-width:none">Save password</button>`);
  $('#npGo').onclick=async()=>{const pw=$('#npw').value,err=$('#npErr');
    if(pw.length<8||!/[A-Za-z]/.test(pw)||!/\d/.test(pw)){err.textContent='Use at least 8 characters with letters and numbers.';return}
    const {error}=await sb.auth.updateUser({password:pw});if(error){err.textContent='Could not save. Open the reset link again.';return}
    closeSheet();toast('Password updated')};
}
async function logout(){if(sb)await sb.auth.signOut();me=null;isAdm=false;myGifts=[];myWishes=[];adminWishes=[];S.tab='wishes';go('wishes');toast('Logged out')}
if(sb)sb.auth.onAuthStateChange((ev)=>{
  if(ev==='PASSWORD_RECOVERY')setTimeout(openNewPassword,0);
  else if(ev==='SIGNED_IN'||ev==='SIGNED_OUT')setTimeout(async()=>{await refreshUser();drawTabs();if(S.tab==='me')renderMe()},0)});

/* ---------- checkout (payment happens on Bachs's own page) ---------- */
function requestSend(){stopVoice();openCheckout()}
const CK={name:'',email:'',anon:false,msg:'',err:''};
const MIN_PAY=100;   // Bachs does not take NGN payments under N100
const minQty=g=>Math.max(1,Math.ceil(MIN_PAY/g.price));
function openCheckout(){
  const w=wishes[S.i];if(!w)return;const g=G(S.sel);CK.msg='';CK.err='';
  const draw=()=>{const total=g.price*S.qty,u=user();
    sheet.innerHTML=`<div class="grab"></div><h2>Send to ${esc(w.name.split(' ')[0])}</h2><div class="muted">${esc(w.need)} · ${fmt(Math.max(0,w.goal-w.raised))} still needed</div>
    <div class="pre">${tint(g.id)}<div><b>${g.name}</b><span class="muted num">${fmt(g.price)} each</span><div class="qty"><button id="qm" aria-label="Fewer">−</button><b class="num" id="q">${S.qty}</b><button id="qp" aria-label="More">+</button></div></div></div>
    ${u?`<div class="muted">Gifting as <b style="color:var(--ink)">${esc(u.name)}</b></div>`:`<label class="l" for="gName">Your name</label><div class="field"><input id="gName" placeholder="Shown on the gift wall" value="${esc(CK.name)}" autocomplete="name" maxlength="40"></div><div class="field"><input id="gEmail" type="email" placeholder="Email for your receipt (optional)" value="${esc(CK.email)}" autocomplete="email" maxlength="80"></div><div class="muted">No account needed. <button id="gLogin" style="color:var(--red);font-weight:600">I have an account</button></div>`}
    <div class="opt2"><span>Give anonymously</span><button class="tg ${CK.anon?'on':''}" id="swA" aria-label="Give anonymously"></button></div>
    <label class="l" for="msg">Add a message (optional)</label><div class="field"><input id="msg" maxlength="60" placeholder="Merry Christmas, stay strong" value="${esc(CK.msg)}"></div>
    <div class="total num"><span>Total</span><span>${fmt(total)}</span></div>
    <div class="err" id="ckErr">${esc(CK.err)}</div>
    <button class="btn" id="payBtn" style="width:100%;max-width:none">Gift ${fmt(total)}</button>
    <div class="muted" style="text-align:center;margin-top:10px">You will pay on Bachs's secure page.</div>`;
    $('#qm').onclick=()=>{S.qty=Math.max(minQty(g),S.qty-1);draw()};$('#qp').onclick=()=>{S.qty=Math.min(10,S.qty+1);draw()};
    $('#swA').onclick=()=>{CK.anon=!CK.anon;draw()};
    $('#msg').oninput=e=>CK.msg=e.target.value;
    if(!u){$('#gName').oninput=e=>CK.name=e.target.value;$('#gEmail').oninput=e=>CK.email=e.target.value;$('#gLogin').onclick=()=>openAuth(openCheckout)}
    $('#payBtn').onclick=async()=>{
      const showErr=t=>{CK.err=t;$('#ckErr').textContent=t};
      if(!sb){showErr('This site is not connected to its server yet.');return}
      if(!u&&!CK.anon&&!CK.name.trim()){showErr('Enter your name, or switch on "Give anonymously".');return}
      const b=$('#payBtn');b.disabled=true;b.textContent='Opening secure payment…';
      try{
        const {data:{session}}=await sb.auth.getSession();
        const r=await fetch(CFG.SUPABASE_URL+'/functions/v1/init-gift',{method:'POST',
          headers:{'Content-Type':'application/json',apikey:CFG.SUPABASE_ANON_KEY,Authorization:'Bearer '+((session&&session.access_token)||CFG.SUPABASE_ANON_KEY)},
          body:JSON.stringify({wish_id:w.id,gift_type:g.id,qty:S.qty,anonymous:CK.anon,message:CK.msg.trim(),guest_name:CK.name,guest_email:CK.email.trim()})});
        const j=await r.json().catch(()=>({}));
        if(!r.ok||!j.authorization_url)throw new Error(j.error||'Could not start the payment.');
        if(!/^https:\/\/([a-z0-9-]+\.)*bachs\.io\//i.test(j.authorization_url))throw new Error('Unexpected payment address.');
        location.href=j.authorization_url;
      }catch(e){b.disabled=false;b.textContent='Gift '+fmt(total);showErr(e.message||'Could not start the payment.')}
    };
  };
  S.qty=minQty(g);draw();sheet.classList.add('on');scrim.classList.add('on');
}
/* back from Bachs: ?gift=ayo_xxxx  -> ask the server if it was paid, then play the animation */
async function handleReturn(){
  const m=/ayo_[a-f0-9]{32}/.exec(location.search);if(!m||!sb)return;const ref=m[0];
  history.replaceState(null,'',location.pathname+location.hash);
  openSheet(`<h2>Confirming your gift…</h2><div class="muted">This takes a few seconds. Please keep this page open.</div>`);
  let j=null;
  for(let k=0;k<15;k++){
    try{const r=await fetch(CFG.SUPABASE_URL+'/functions/v1/gift-status?ref='+ref,{headers:{apikey:CFG.SUPABASE_ANON_KEY,Authorization:'Bearer '+CFG.SUPABASE_ANON_KEY}});j=await r.json()}catch(e){j=null}
    if(j&&(j.status==='paid'||j.status==='failed'))break;
    await new Promise(r=>setTimeout(r,2000));
  }
  closeSheet();
  if(j&&j.status==='paid'&&G(j.gift_type)){await Promise.all([loadWishes(),loadWall()]);renderStack();renderWall();playGift({name:j.to_first_name||'them'},G(j.gift_type),j.qty,j.message||'',true)}
  else if(j&&j.status==='failed')openSheet(`<h2>Payment did not go through</h2><div class="muted">You were not charged. You can try again.</div><button class="btn" id="okf" style="width:100%;max-width:none;margin-top:16px">Close</button>`),$('#okf').onclick=closeSheet;
  else openSheet(`<h2>Still confirming</h2><div class="muted">Your payment is taking longer than usual. If you were charged, your gift will appear on the gift wall shortly.</div><button class="btn" id="okp" style="width:100%;max-width:none;margin-top:16px">Close</button>`),$('#okp').onclick=closeSheet;
}
function guestPrompt(){
  openSheet(`<h2>Thank you for giving</h2><div class="muted">Create a free account to keep your receipts and see every gift you send.</div>
   <button class="btn" id="gpSign" style="width:100%;max-width:none;margin-top:16px">Create account</button><button class="btn sec" id="gpNo" style="width:100%;max-width:none;margin-top:8px">Maybe later</button>`);
  $('#gpSign').onclick=()=>openAuth(null,'signup');$('#gpNo').onclick=closeSheet;
}

/* ---------- gift animation ---------- */
function confetti(ms){const cv=$('#cv'),app=$('#app');cv.width=app.clientWidth;cv.height=app.clientHeight;const c=cv.getContext('2d');
  const cols=['#FFD65A','#F2BC2F','#CF1F2E','#fff','#2BA86B'];
  const P=Array.from({length:150},()=>({x:cv.width/2,y:cv.height*.38,vx:(Math.random()-.5)*14,vy:-Math.random()*14-3,w:5+Math.random()*6,h:3+Math.random()*5,r:Math.random()*6,vr:(Math.random()-.5)*.5,c:cols[Math.random()*cols.length|0]}));
  const t0=performance.now();(function f(t){const k=t-t0;c.clearRect(0,0,cv.width,cv.height);
    P.forEach(p=>{p.vy+=.35;p.x+=p.vx;p.y+=p.vy;p.vx*=.992;p.r+=p.vr;c.save();c.globalAlpha=Math.max(0,1-k/ms);c.translate(p.x,p.y);c.rotate(p.r);c.fillStyle=p.c;c.fillRect(-p.w/2,-p.h/2,p.w,p.h);c.restore()});
    if(k<ms)requestAnimationFrame(f);else c.clearRect(0,0,cv.width,cv.height)})(t0)}
function playGift(w,g,qty,msg,fromReturn){
  const fx=$('#fx');fx.hidden=false;requestAnimationFrame(()=>fx.classList.add('on'));
  $('#snow').innerHTML=Array.from({length:34},()=>`<i style="left:${Math.random()*100}%;--s:${2+Math.random()*4}px;--d:${5+Math.random()*6}s;--dl:${-Math.random()*8}s;--x:${(Math.random()-.5)*60}px"></i>`).join('');
  const big=$('#big');big.dataset.g=g.id;big.innerHTML=ART[g.id];
  const n=Math.min(g.rain*Math.min(qty,3),36);
  $('#rainbox').innerHTML=Array.from({length:n},()=>`<div class="rain" style="left:${Math.random()*92}%;--d:${2.6+Math.random()*2.4}s;--dl:${.2+Math.random()*2.4}s;--sz:${26+Math.random()*26}px;--r:${(Math.random()-.5)*540}deg">${tint(g.id)}</div>`).join('');
  $('#fxtxt').innerHTML=`<h3>${qty>1?qty+' × ':''}${g.name} sent!</h3><p>to <b>${esc(w.name)}</b> · <span class="num">${fmt(g.price*qty)}</span></p><p class="muted2 num">${fmt(g.price*qty*SPLIT)} goes to their wish</p>${msg?`<p>"${esc(msg)}"</p>`:''}<div class="sc">Merry Christmas</div><div class="thx"><button class="btn gold" id="thxBtn" type="button">Share my gift</button></div>`;
  $('#thxBtn').onclick=()=>openThanks(w,g,qty);
  confetti(3800);setTimeout(()=>confetti(2600),1300);
  $('#fxdone').onclick=()=>{fx.classList.remove('on');setTimeout(()=>{fx.hidden=true;$('#rainbox').innerHTML='';if(!fromReturn)S.i++;renderStack();drawTabs();renderWall();if(!user())setTimeout(guestPrompt,300)},350)};
}

/* ---------- me ---------- */
async function loadMe(){
  if(!sb||!me)return;
  const [g,w,wl,wd]=await Promise.all([sb.from('my_gifts').select('*').order('paid_at',{ascending:false}).limit(50),sb.from('wishes').select('*').eq('owner',me.id).order('created_at',{ascending:false}).limit(20),sb.rpc('my_wallet'),sb.from('withdrawals').select('*').eq('user_id',me.id).order('created_at',{ascending:false}).limit(20)]);
  myGifts=g.data||[];myWishes=(w.data||[]).map(r=>mapWish(r));wallet=wl.data||null;myWd=wd.data||[];
}
const WD_LABEL={pending:'Waiting to be paid',paid:'Paid',rejected:'Rejected'};
const BANKS=['Access Bank','Citibank Nigeria','Ecobank Nigeria','Fidelity Bank','First Bank of Nigeria','First City Monument Bank (FCMB)','Globus Bank','Guaranty Trust Bank (GTBank)','Heritage Bank','Keystone Bank','Kuda Microfinance Bank','Lotus Bank','Moniepoint Microfinance Bank','Opay','Palmpay','Parallex Bank','Polaris Bank','Providus Bank','Stanbic IBTC Bank','Standard Chartered Bank','Sterling Bank','SunTrust Bank','TAJ Bank','Titan Trust Bank','Union Bank','United Bank for Africa (UBA)','Unity Bank','Wema Bank','Zenith Bank'];
const MIN_WD=1000;   // naira. The database enforces the same minimum.
function walletHTML(){
  const a=wallet?wallet.available_kobo/100:0,pend=wallet?wallet.pending_kobo/100:0,has=myWd.some(x=>x.status==='pending');
  return `<div class="wallet"><small>Your balance</small><strong class="num">${fmt(a)}</strong>
    <span class="wsub">${pend?fmt(pend)+' waiting to be paid to your bank. ':''}This is what your wishes have received.</span>
    <button class="btn" id="wdBtn" ${has||a<MIN_WD?'disabled':''} style="width:100%;max-width:none;margin-top:10px">${has?'Withdrawal waiting':'Withdraw'}</button>
    ${!has&&a<MIN_WD?`<span class="wsub">You can withdraw from ${fmt(MIN_WD)}.</span>`:''}</div>`;
}
function openWithdraw(){
  const a=wallet?Math.floor(wallet.available_kobo/100):0;
  openSheet(`<h2>Withdraw to your bank</h2><div class="muted">Available: <b class="num" style="color:var(--ink)">${fmt(a)}</b>. Smallest withdrawal: ${fmt(MIN_WD)}.</div>
   <label class="l" for="wdAmt">Amount (₦)</label><div class="field"><input id="wdAmt" inputmode="numeric" value="${a}" maxlength="9"></div>
   <label class="l" for="wdBank">Bank</label><div class="field"><input id="wdBank" list="bankList" placeholder="Start typing your bank" maxlength="60" autocomplete="off"><datalist id="bankList">${BANKS.map(b=>`<option value="${esc(b)}">`).join('')}</datalist></div>
   <label class="l" for="wdNo">Account number</label><div class="field"><input id="wdNo" inputmode="numeric" maxlength="10" placeholder="10 digits" autocomplete="off"></div>
   <label class="l" for="wdName">Account name</label><div class="field"><input id="wdName" maxlength="60" placeholder="Exactly as your bank shows it" autocomplete="off"></div>
   <div class="err" id="wdErr" role="alert"></div>
   <button class="btn" id="wdGo" style="width:100%;max-width:none">Request withdrawal</button>
   <div class="muted" style="text-align:center;margin-top:10px">Payouts are sent to your bank by our team. Check your details twice, because a wrong account number can send money to someone else.</div>`);
  $('#wdGo').onclick=async()=>{
    const err=$('#wdErr'),btn=$('#wdGo'),amt=parseInt($('#wdAmt').value.replace(/\D/g,''),10)||0,bank=$('#wdBank').value.trim(),no=$('#wdNo').value.trim(),nm=$('#wdName').value.trim();
    err.textContent='';
    if(amt<MIN_WD){err.textContent='The smallest withdrawal is '+fmt(MIN_WD)+'.';return}
    if(amt>a){err.textContent='That is more than your balance.';return}
    if(bank.length<2){err.textContent='Choose your bank.';return}
    if(!/^\d{10}$/.test(no)){err.textContent='The account number must be 10 digits.';return}
    if(nm.length<2){err.textContent='Enter the account name.';return}
    btn.disabled=true;btn.textContent='Sending…';
    const {error}=await sb.rpc('request_withdrawal',{p_amount_kobo:amt*100,p_bank_name:bank,p_account_number:no,p_account_name:nm});
    if(error){err.textContent=error.message&&!/^(permission|new row|JWT|PGRST)/i.test(error.message)?error.message:'Could not send the request. Try again.';btn.disabled=false;btn.textContent='Request withdrawal';return}
    closeSheet();toast('Withdrawal requested');await loadMe();renderMe();
  };
}
const STATUS_LABEL=w=>w.status==='closed'?'Closed':w.status==='live'?(w.verified?'Live and verified':'Live'):'Waiting for verification';
function renderMe(){
  const u=user(),el=$('#s-me');
  if(!u){el.innerHTML=`<div class="hero"><div class="k">Your account</div><div class="xmas" style="font-size:34px">Join Ayo</div><div class="script">give, wish, and be heard</div></div>
    <div class="welcome">${tint('tree')}<h1 class="t" style="margin-top:0">Create an account</h1><p class="sub">Send animated gifts, make a wish and keep every receipt.</p>
    <button class="btn" id="mSign" style="width:100%;max-width:none">Create account</button><button class="btn sec" id="mLog" style="width:100%;max-width:none;margin-top:10px">Log in</button></div>`;
    $('#mSign').onclick=()=>openAuth(null,'signup');$('#mLog').onclick=()=>openAuth();return}
  const total=myGifts.reduce((a,s)=>a+s.amount_kobo/100,0);
  el.innerHTML=`<div class="prof"><div class="av">${esc(u.name[0].toUpperCase())}</div><div><b style="font:700 18px var(--display)">${esc(u.name)}</b><small>${esc(u.email)}</small></div></div>
   <div class="sum"><div><small>Total given</small><strong class="num">${fmt(total)}</strong></div><div><small>Gifts sent</small><strong class="num">${myGifts.reduce((a,s)=>a+s.qty,0)}</strong></div></div>
   ${walletHTML()}
   ${myWishes.length?`<div class="trayh" style="margin-top:0"><b>My wishes</b></div>${myWishes.map(w=>`<div class="li"><div style="min-width:0"><b>${esc(w.need)}</b><span class="muted">${STATUS_LABEL(w)} · ${fmt(w.raised)} of ${fmt(w.goal)}</span></div>${w.status==='live'?`<button class="btn sec" style="margin-left:auto;padding:8px 14px;min-height:0" data-share="${w.id}">Share</button>`:''}</div>`).join('')}`:''}
   ${myWd.length?`<div class="trayh" style="margin-top:${myWishes.length?'18px':'0'}"><b>My withdrawals</b></div>${myWd.map(x=>`<div class="li"><div style="min-width:0"><b class="num">${fmt(x.amount_kobo/100)}</b><span class="muted">${esc(x.bank_name)} · ${esc(x.account_number.slice(0,3))}****${esc(x.account_number.slice(-3))} · ${WD_LABEL[x.status]}${x.status==='rejected'&&x.admin_note?': '+esc(x.admin_note):''}</span></div></div>`).join('')}`:''}
   <div class="trayh" style="margin-top:${myWishes.length||myWd.length?'18px':'0'}"><b>My gifts</b></div>
   ${myGifts.length?myGifts.map(s=>G(s.gift_type)?`<div class="li">${tint(s.gift_type).replace('<svg','<svg class="ga"')}<div><b>${s.qty>1?s.qty+' × ':''}${G(s.gift_type).name}</b><span class="muted">to ${esc(s.to_first_name)}${s.message?' · "'+esc(s.message)+'"':''}</span></div><span class="amt num">${fmt(s.amount_kobo/100)}</span></div>`:'').join(''):'<div class="muted" style="padding:16px 0">No gifts yet. Send your first one from the Wishes tab.</div>'}
   ${isAdm?'<button class="btn sec" id="adm" style="width:100%;max-width:none;margin-top:14px">Admin panel</button>':''}<button class="btn sec" id="out" style="width:100%;max-width:none;margin-top:8px">Log out</button>`;
  const a=$('#adm');if(a)a.onclick=()=>go('admin');
  const wb=$('#wdBtn');if(wb)wb.onclick=openWithdraw;
  $('#out').onclick=logout;
}

/* ---------- admin (the server decides who is an admin; the buttons below only work for real admins) ---------- */
async function loadAdmin(){
  if(!sb||!isAdm)return;
  const [w,s,d]=await Promise.all([sb.from('wishes').select('*').order('created_at',{ascending:false}).limit(100),sb.rpc('admin_stats'),sb.from('withdrawals').select('*').order('created_at',{ascending:false}).limit(50)]);
  adminWishes=(w.data||[]).map(r=>mapWish(r));adminStats=s.data||null;adminWd=d.data||[];
}
function renderAdmin(){
  if(!isAdmin()){$('#s-admin').innerHTML='';return}
  const st=adminStats||{waiting:0,verified:0,gifted_kobo:0,platform_kobo:0};
  const list=adminWishes.filter(w=>S.filter==='all'||(S.filter==='pending'?!w.verified:w.verified));
  $('#s-admin').innerHTML=`<div class="head"><span class="tagadm">Admin</span></div><h1 class="t">Verification</h1><p class="sub">Give a verified badge once you have checked the person and their quote. The wish goes live when you do.</p>
   <div class="sum"><div><small>Waiting</small><strong class="num">${st.waiting}</strong></div><div><small>Verified</small><strong class="num">${st.verified}</strong></div><div style="grid-column:1/-1;background:var(--black);color:#fff;border-color:var(--black)"><small style="color:#CFC8AE">Ayo earnings (${Math.round((1-SPLIT)*100)}% of gifts)</small><strong class="num" style="color:var(--bar)">${fmt(st.platform_kobo/100)}</strong><small style="color:#CFC8AE">${fmt(st.gifted_kobo/100)} gifted in total</small></div></div>
   ${adminWd.filter(x=>x.status==='pending').length?`<div class="trayh" style="margin-top:0"><b>Withdrawals to pay</b></div>${adminWd.filter(x=>x.status==='pending').map(x=>`<div class="acard" data-wd="${x.id}"><div class="head2"><div class="av">${esc(initials(x.user_name))}</div><div style="min-width:0"><b>${esc(x.user_name)}</b><div class="muted num">${fmt(x.amount_kobo/100)}</div></div></div>
     <p class="muted" style="margin:0 0 10px">${esc(x.bank_name)}<br><b class="num" style="color:var(--ink)">${esc(x.account_number)}</b><br>${esc(x.account_name)}</p>
     <button class="btn" data-wdact="paid">I have sent the money</button><button class="btn sec" data-wdact="rejected" style="margin-top:8px">Reject</button></div>`).join('')}`:''}
   <div class="filters">${[['all','All'],['pending','Waiting'],['verified','Verified']].map(f=>`<button class="${S.filter===f[0]?'on':''}" data-f="${f[0]}">${f[1]}</button>`).join('')}</div>
   ${list.map(w=>{const missing=Object.entries({id:'ID',phone:'phone',quote:'quote'}).filter(([k])=>!w.docs[k]).map(x=>x[1]);
    return `<div class="acard" data-id="${w.id}"><div class="head2"><div class="av">${esc(w.init)}</div><div style="min-width:0"><b>${esc(w.name)}${w.verified?`<span class="seal">${SEAL}</span>`:''}</b><div class="muted">${esc(w.need)} · ${fmt(w.goal)} · ${STATUS_LABEL(w)}</div></div></div>
     <p class="muted" style="margin:0 0 10px">${esc(w.wish)}<br>Pay to: ${esc(w.payTo)}</p>
     ${w.voice?`<div class="voice" style="margin-bottom:10px"><button class="play" data-play="${w.id}" aria-label="Play voice hello">${ICON.play}</button><div class="wave" id="wave-${w.id}">${bars(w.seed).map(h=>`<i style="height:${h}%"></i>`).join('')}</div><span class="dur num" id="dur-${w.id}">0:${String(w.dur).padStart(2,'0')}</span></div>`:''}
     <div class="docs">${[['id','ID document checked'],['phone','Phone number confirmed'],['quote','Quote or invoice checked']].map(d=>`<label><input type="checkbox" data-d="${d[0]}" ${w.docs[d[0]]?'checked':''}>${d[1]}</label>`).join('')}</div>
     ${w.verified?`<div style="margin-bottom:10px">${badgeHTML(w)}</div><button class="btn sec" data-act="revoke">Remove badge</button>`
      :`<select data-sel aria-label="Badge label"><option>Verified person</option><option>Verified student</option><option>Verified business</option></select>
        ${missing.length?`<div class="muted" style="margin-bottom:8px">Not yet checked: ${missing.join(', ')}</div>`:''}<button class="btn" data-act="give"><span class="seal" style="margin:0;vertical-align:-3px">${SEAL}</span>Give verified badge</button>`}
     ${w.status!=='closed'?`<button class="btn sec" data-act="close" style="margin-top:8px">Close this wish</button>`:''}</div>`}).join('')||'<div class="muted">Nothing here.</div>'}`;
  $$('.filters button').forEach(b=>b.onclick=()=>{S.filter=b.dataset.f;renderAdmin()});
  $$('[data-wd]').forEach(c=>{const x=adminWd.find(y=>y.id===c.dataset.wd);if(!x)return;
    c.querySelectorAll('[data-wdact]').forEach(b=>b.onclick=()=>{const st=b.dataset.wdact;
      openSheet(`<h2>${st==='paid'?'Confirm payment':'Reject this request'}</h2><div class="muted">${st==='paid'?`Only confirm after you have sent <b class="num">${fmt(x.amount_kobo/100)}</b> to <b>${esc(x.account_name)}</b>, ${esc(x.bank_name)} ${esc(x.account_number)}.`:'The money goes back to the person\'s balance. Tell them why.'}</div>
        <div class="field" style="margin-top:12px"><input id="wdNote" maxlength="200" placeholder="${st==='paid'?'Note (optional), such as your transfer reference':'Reason, shown to the person'}"></div><div class="err" id="wdnErr"></div>
        <button class="btn" id="wdOk" style="width:100%;max-width:none">${st==='paid'?'Yes, mark as paid':'Reject request'}</button>`);
      $('#wdOk').onclick=async()=>{const note=$('#wdNote').value.trim();if(st==='rejected'&&!note){$('#wdnErr').textContent='Give a short reason.';return}
        $('#wdOk').disabled=true;const {error}=await sb.rpc('admin_set_withdrawal',{p_id:x.id,p_status:st,p_note:note});
        if(error){$('#wdnErr').textContent='Could not save: '+(error.message||'try again');$('#wdOk').disabled=false;return}
        closeSheet();toast(st==='paid'?'Marked as paid':'Request rejected');await loadAdmin();renderAdmin()}})});
  const run=async(p,ok)=>{const {error}=await p;if(error){toast('Not allowed or failed');return}toast(ok);await Promise.all([loadAdmin(),loadWishes()]);renderAdmin();renderStack()};
  $$('.acard').forEach(c=>{const w=adminWishes.find(x=>x.id===c.dataset.id);if(!w)return;
    c.querySelectorAll('[data-d]').forEach(i=>i.onchange=()=>run(sb.rpc('admin_set_docs',{p_wish:w.id,p_docs:{...w.docs,[i.dataset.d]:i.checked}}),'Saved'));
    const g=c.querySelector('[data-act=give]');if(g)g.onclick=()=>run(sb.rpc('admin_set_wish',{p_wish:w.id,p_status:'live',p_badge:c.querySelector('[data-sel]').value}),'Badge given to '+w.name.split(' ')[0]);
    const r=c.querySelector('[data-act=revoke]');if(r)r.onclick=()=>run(sb.rpc('admin_set_wish',{p_wish:w.id,p_status:w.status,p_badge:null}),'Badge removed');
    const x=c.querySelector('[data-act=close]');if(x)x.onclick=()=>run(sb.rpc('admin_set_wish',{p_wish:w.id,p_status:'closed',p_badge:w.verified?w.badge:null}),'Wish closed')});
}

/* ---------- make a wish ---------- */
let lastWishId=null,mr=null,recStream=null,chunks=[],recBlob=null,recType='',rt=0,rtimer=null,mkMode='voice';
function stopRec(){clearInterval(rtimer);rtimer=null;if(mr&&mr.state!=='inactive')mr.stop()}
$('#mic').onclick=async function(){
  const mic=this,txt=$('#recText');
  if(mr&&mr.state==='recording'){stopRec();return}
  if(!navigator.mediaDevices||!window.MediaRecorder){txt.textContent='Recording is not supported in this browser. Choose Text only.';return}
  try{recStream=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){txt.textContent='Microphone is blocked. Allow it in your browser, or choose Text only.';return}
  const mime=['audio/webm;codecs=opus','audio/webm','audio/mp4'].find(t=>MediaRecorder.isTypeSupported(t))||'';
  chunks=[];recBlob=null;rt=0;mr=new MediaRecorder(recStream,mime?{mimeType:mime}:undefined);
  mr.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
  mr.onstop=()=>{recStream.getTracks().forEach(t=>t.stop());recType=((mr&&mr.mimeType)||mime||'audio/webm').split(';')[0];recBlob=new Blob(chunks,{type:recType});mic.classList.remove('on');
    if(rt<1||recBlob.size<500){recBlob=null;txt.textContent='That was too short. Tap to try again.'}else txt.textContent='Recorded '+rt+' seconds. Tap to redo.'};
  mr.start();mic.classList.add('on');txt.textContent='Recording… 0s';
  rtimer=setInterval(()=>{rt++;txt.textContent='Recording… '+rt+'s';if(rt>=15)stopRec()},1000);
};
const prev=()=>{$('#mkPrev').innerHTML=paperHTML({wish:$('#wishIn').value.trim()||'Your wish appears here.'})};
$$('#mkMode button').forEach(b=>b.onclick=()=>{mkMode=b.dataset.m;$$('#mkMode button').forEach(x=>x.classList.toggle('on',x===b));
  $('.rec').hidden=mkMode==='text';$('#mkPrev').hidden=mkMode==='voice';if(mkMode==='text'){stopRec();prev()}});
$('#wishIn').oninput=()=>{if(mkMode==='text')prev()};
$$('#needChips button').forEach(b=>b.onclick=()=>{$$('#needChips button').forEach(x=>x.classList.remove('on'));b.classList.add('on')});
$('#submitWish').onclick=async()=>{
  const err=$('#mkErr'),btn=$('#submitWish');err.textContent='';
  if(!sb){err.textContent='This site is not connected to its server yet.';return}
  if(!user())return openAuth(()=>$('#submitWish').click());
  const wish=$('#wishIn').value.trim(),place=$('#placeIn').value.trim().slice(0,60),payTo=$('#payTo').value.trim(),
    goal=+($('#amtIn').value.replace(/\D/g,''))||0,need=($('#needChips .on')||{}).textContent||'';
  if(wish.length<3){err.textContent='Write your wish (at least a few words).';return}
  if(goal<1000||goal>5000000){err.textContent='The amount must be between ₦1,000 and ₦5,000,000.';return}
  if(payTo.length<2){err.textContent='Say who we should pay (a shop, school or business).';return}
  if(!need){err.textContent='Choose the type of need.';return}
  if(mkMode==='voice'&&!recBlob){err.textContent='Record your voice hello, or choose Text only.';return}
  btn.disabled=true;btn.textContent='Sending…';
  try{
    let path=null;
    if(mkMode==='voice'&&recBlob){
      const ext=/mp4|aac/.test(recType)?'m4a':/ogg/.test(recType)?'ogg':'webm';
      path=me.id+'/'+crypto.randomUUID()+'.'+ext;
      const up=await sb.storage.from('voices').upload(path,recBlob,{contentType:recType||'audio/webm',upsert:false});
      if(up.error)throw new Error('Could not upload your voice note. Try again, or choose Text only.');
    }
    const {data:ins,error}=await sb.from('wishes').insert({owner:me.id,status:'live',person_name:me.name,place,wish:wish.slice(0,200),need:need.slice(0,60),goal_kobo:goal*100,pay_to:payTo.slice(0,60),voice_path:path,voice_seconds:path?Math.min(30,Math.max(1,rt)):null}).select('id').single();
    if(error){console.error('wish insert failed',error);throw new Error(/row-level security|policy/i.test(error.message||'')?'Your wish was blocked by the server rules. The latest database update (0005) has not been applied yet.':'Could not post your wish. Check the details and try again.')}
    lastWishId=ins&&ins.id;await Promise.all([loadWishes(),loadMe()]);renderStack();
    $('#makeForm').hidden=true;$('#makeDone').hidden=false;
  }catch(e){err.textContent=e.message}
  btn.disabled=false;btn.textContent='Post my wish';
};
$('#shareNew').onclick=()=>{const w=findWish(lastWishId);if(w)openShare(w)};
$('#makeBack').onclick=()=>{$('#makeForm').hidden=false;$('#makeDone').hidden=true;recBlob=null;$('#wishIn').value='';$('#placeIn').value='';$('#amtIn').value='';$('#payTo').value='Merry Christmas';$('#recText').textContent='Tap to record a 15 second hello';go('wishes')};

/* ---------- gift wall ---------- */
function ago(t){const m=Math.max(1,Math.round((Date.now()-t)/60000));return m<60?m+' min ago':m<1440?Math.round(m/60)+' h ago':Math.round(m/1440)+' d ago'}
function renderWall(){
  const el=$('#wall');if(!sb){el.innerHTML='';return}
  if(!wall.length){el.innerHTML=`<div class="trayh"><b>Gift wall</b><span class="live"><i></i>Live</span></div><div class="muted" style="padding:6px 0 0">Gifts will appear here as people send them.</div>`;return}
  const tot={};wall.forEach(x=>{if(x.name!=='Anonymous')tot[x.name]=(tot[x.name]||0)+G(x.gift).price*x.qty});
  const top=Object.entries(tot).sort((a,b)=>b[1]-a[1]).slice(0,3);
  el.innerHTML=`<div class="trayh"><b>Gift wall</b><span class="live"><i></i>Live</span></div>
   ${top.length?`<div class="board">${top.map((t,k)=>`<div class="bd"><span class="rk r${k}">${k+1}</span><b>${esc(t[0])}</b><small class="num">${fmt(t[1])}</small></div>`).join('')}</div>`:''}
   ${wall.slice(0,6).map(x=>`<div class="li wi">${tint(x.gift).replace('<svg','<svg class="ga"')}<div><b>${esc(x.name)}</b><span class="muted">sent ${x.qty>1?x.qty+' × ':''}${G(x.gift).name.toLowerCase()} to ${esc(x.to)}</span></div><span class="muted" style="margin-left:auto;white-space:nowrap">${ago(x.at)}</span></div>`).join('')}`;
}
setInterval(async()=>{if(document.hidden||!sb||S.tab!=='wishes'||sheet.classList.contains('on')||!$('#fx').hidden)return;await loadWall();renderWall()},30000);

/* ---------- share ---------- */
const FONT="'Bricolage Grotesque','Inter',Arial,sans-serif";
const shareLink=w=>location.origin+location.pathname+'#wish-'+w.id;
const shareCaption=(w,l)=>`Help ${w.name.split(' ')[0]} make this wish come true on Ayo. Hear their voice and send a Christmas gift. ${l}`;
function copyText(t){
  const fb=()=>{const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();try{document.execCommand('copy');toast('Copied')}catch(e){toast('Press and hold to copy')}a.remove()};
  try{navigator.clipboard.writeText(t).then(()=>toast('Copied'),fb)}catch(e){fb()}
}
function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
function wrap(x,t,maxW){const out=[];let line='';t.split(' ').forEach(wd=>{const test=line?line+' '+wd:wd;if(x.measureText(test).width>maxW&&line){out.push(line);line=wd}else line=test});if(line)out.push(line);return out}
function cBauble(x,cx,cy,r,st){const g=x.createRadialGradient(cx-r*.32,cy-r*.36,r*.08,cx,cy,r);st.forEach((c,i)=>g.addColorStop([0,.25,.65,1][i],c));
  x.strokeStyle='#C9A24A';x.lineWidth=2;x.beginPath();x.moveTo(cx,-10);x.lineTo(cx,cy-r-8);x.stroke();
  x.fillStyle='#E9B521';rr(x,cx-r*.22,cy-r-10,r*.44,14,4);x.fill();
  x.fillStyle=g;x.beginPath();x.arc(cx,cy,r,0,7);x.fill();
  x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.ellipse(cx-r*.38,cy-r*.4,r*.28,r*.17,-.6,0,7);x.fill()}
function cStar(x,cx,cy,r){const pts=STAR.split(' ').map(p=>p.split(',').map(Number));x.beginPath();pts.forEach((p,i)=>{const px=cx+(p[0]-50)*r/44,py=cy+(p[1]-50)*r/44;i?x.lineTo(px,py):x.moveTo(px,py)});x.closePath();
  const g=x.createLinearGradient(0,cy-r,0,cy+r);g.addColorStop(0,'#FFF0A0');g.addColorStop(.5,'#E9B521');g.addColorStop(1,'#946208');x.fillStyle=g;x.fill();x.strokeStyle='#B98310';x.lineWidth=2;x.stroke()}
function drawShareCard(w){
  const W=720,H=900,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),first=w.name.split(' ')[0];
  x.fillStyle='#fff';x.fillRect(0,0,W,H);x.strokeStyle='rgba(22,19,12,.055)';x.lineWidth=1;
  for(let i=0;i<=W;i+=36){x.beginPath();x.moveTo(i,0);x.lineTo(i,H);x.stroke()}for(let j=0;j<=H;j+=36){x.beginPath();x.moveTo(0,j);x.lineTo(W,j);x.stroke()}
  cBauble(x,612,122,46,['#FF9E9E','#E8343F','#A5101E','#560410']);cBauble(x,678,212,30,['#FFF8C8','#F4CB55','#C48C16','#6B4606']);cBauble(x,548,204,26,['#FF9E9E','#E8343F','#A5101E','#560410']);cStar(x,490,60,22);cStar(x,420,140,12);
  x.fillStyle='#16130C';x.beginPath();x.arc(58,60,20,0,7);x.fill();x.strokeStyle='#FFC72C';x.lineWidth=4;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(49,60);x.lineTo(56,67);x.lineTo(68,53);x.stroke();
  x.fillStyle='#16130C';x.font=`800 34px ${FONT}`;x.textBaseline='alphabetic';x.fillText('Ayo',90,72);
  x.font=`800 72px ${FONT}`;['Help '+first,'make a wish','come true'].forEach((t,i)=>x.fillText(t,36,178+i*76));
  
  x.save();x.shadowColor='rgba(70,40,0,.25)';x.shadowBlur=30;x.shadowOffsetY=14;x.fillStyle='#fff';rr(x,36,396,648,426,36);x.fill();x.restore();
  x.strokeStyle='#ECE8DE';x.lineWidth=2;rr(x,36,396,648,426,36);x.stroke();
  const ag=x.createLinearGradient(0,448,0,516);ag.addColorStop(0,'#FFF3B8');ag.addColorStop(1,'#F6D567');x.fillStyle=ag;x.beginPath();x.arc(100,470,34,0,7);x.fill();x.strokeStyle='#E6B020';x.lineWidth=3;x.stroke();
  x.fillStyle='#9A6A0E';x.font=`800 26px ${FONT}`;x.textAlign='center';x.fillText(w.init,100,479);x.textAlign='left';
  x.fillStyle='#16130C';x.font=`700 30px ${FONT}`;x.fillText(w.name,152,466);const nw=x.measureText(w.name).width;
  if(w.verified){x.fillStyle='#4EC3DE';x.beginPath();x.arc(152+nw+20,457,13,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=3.200;x.beginPath();x.moveTo(152+nw+13.500,457.500);x.lineTo(152+nw+18.500,462);x.lineTo(152+nw+26.500,452.500);x.stroke()}
  x.fillStyle='#645E4D';x.font=`500 22px ${FONT}`;x.fillText(w.place,152,498);
  if(w.voice===false){const px=68,py=530,pw=584,ph=212,SF="'EB Garamond',Georgia,'Times New Roman',serif";
    const pg=x.createLinearGradient(px,py,px+pw,py+ph);pg.addColorStop(0,'#F1F4F2');pg.addColorStop(1,'#E1E8E4');x.fillStyle=pg;rr(x,px,py,pw,ph,24);x.fill();
    x.save();rr(x,px,py,pw,ph,24);x.clip();x.strokeStyle='rgba(60,80,70,.08)';x.lineWidth=1;for(let i=-ph;i<pw;i+=4){x.beginPath();x.moveTo(px+i,py+ph);x.lineTo(px+i+ph*.5,py);x.stroke()}
    x.strokeStyle='rgba(255,255,255,.5)';for(let i=-ph;i<pw;i+=5){x.beginPath();x.moveTo(px+i+2,py);x.lineTo(px+i+2+ph*.4,py+ph);x.stroke()}x.restore();
    let fs=46;x.font=`500 ${fs}px ${SF}`;let ls=wrap(x,w.wish,pw-52);while(ls.length*fs*1.08>ph-44&&fs>24){fs-=2;x.font=`500 ${fs}px ${SF}`;ls=wrap(x,w.wish,pw-52)}
    x.fillStyle='#0E0D0A';const ly=py+ph-26-(ls.length-1)*fs*1.08;ls.forEach((l,i)=>x.fillText(l,px+26,ly+i*fs*1.08))}
  else{x.fillStyle='#16130C';x.font=`700 31px ${FONT}`;wrap(x,w.wish,584).slice(0,3).forEach((l,i)=>x.fillText(l,68,566+i*42));
  x.fillStyle='#0E0D0A';rr(x,68,676,584,64,32);x.fill();x.fillStyle='#FFC72C';x.beginPath();x.arc(102,708,24,0,7);x.fill();
  x.fillStyle='#0E0D0A';x.beginPath();x.moveTo(95,697);x.lineTo(95,719);x.lineTo(114,708);x.closePath();x.fill();
  const bs=bars(w.seed);bs.forEach((h,i)=>{const hh=6+h*.34;x.fillStyle=i<10?'#FFC72C':'#5A5546';rr(x,144+i*12,708-hh/2,7,hh,3);x.fill()});
  x.fillStyle='#E8E2CC';x.font=`500 20px ${FONT}`;x.textAlign='right';x.fillText('0:'+String(w.dur).padStart(2,'0'),634,715);x.textAlign='left';
  }
  x.fillStyle='#ECE8DE';rr(x,68,764,584,12,6);x.fill();const pg=x.createLinearGradient(68,0,652,0);pg.addColorStop(0,'#E6B020');pg.addColorStop(1,'#CF1F2E');x.fillStyle=pg;rr(x,68,764,Math.max(14,584*Math.min(1,w.raised/w.goal)),12,6);x.fill();
  x.fillStyle='#645E4D';x.font=`600 21px ${FONT}`;x.fillText(fmt(w.raised)+' of '+fmt(w.goal)+' raised',68,806);x.textAlign='right';x.fillText(w.gifters+' gifters',652,806);x.textAlign='left';
  const rg=x.createLinearGradient(0,810,0,H);rg.addColorStop(0,'#E8343F');rg.addColorStop(1,'#A8131F');x.fillStyle=rg;x.beginPath();x.ellipse(W/2,H+92,W*.8,118,0,0,7);x.fill();
  x.fillStyle='#fff';x.font=`700 28px ${FONT}`;x.textAlign='center';x.fillText('Hear their voice. Send a Christmas gift.',W/2,880);x.textAlign='left';
  return c.toDataURL('image/png');
}
function drawThanksCard(w,g,qty){
  const W=720,H=900,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),first=w.name.split(' ')[0];
  const bg=x.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#0F5B3A');bg.addColorStop(1,'#08301F');x.fillStyle=bg;x.fillRect(0,0,W,H);
  for(let i=0;i<46;i++){x.fillStyle='rgba(255,255,255,'+(.15+((i*37)%50)/100)+')';x.beginPath();x.arc((i*131)%W,(i*277)%H,1.5+(i%3),0,7);x.fill()}
  cBauble(x,96,120,48,['#FF9E9E','#E8343F','#A5101E','#560410']);cBauble(x,626,140,40,['#FFF8C8','#F4CB55','#C48C16','#6B4606']);cStar(x,360,70,26);
  x.textAlign='center';x.fillStyle='#FFD65A';x.font=`700 30px ${FONT}`;x.fillText('I SENT A CHRISTMAS GIFT',W/2,290);
  x.fillStyle='#fff';x.font=`800 84px ${FONT}`;wrap(x,(qty>1?qty+' x ':'')+g.name,640).slice(0,2).forEach((l,i)=>x.fillText(l,W/2,400+i*92));
  x.fillStyle='#E6F2EA';x.font=`600 36px ${FONT}`;x.fillText('to '+first+' on Ayo',W/2,560);
  x.fillStyle='#FFD65A';x.font=`400 64px 'Dancing Script','Brush Script MT',cursive`;x.fillText('Merry Christmas',W/2,670);
  x.fillStyle='rgba(255,255,255,.14)';rr(x,110,740,500,74,37);x.fill();x.fillStyle='#fff';x.font=`700 28px ${FONT}`;x.fillText('Send a gift on ayo.sarl',W/2,788);
  return c.toDataURL('image/png');
}
function openThanks(w,g,qty){
  const link=shareLink(w),first=w.name.split(' ')[0],cap='I just sent '+first+' a '+g.name.toLowerCase()+' on Ayo. Help make their Christmas wish come true. '+link,enc=encodeURIComponent(cap);
  openSheet(`<h2>Share your gift</h2><div class="muted">Post this on WhatsApp Status so your friends can gift too.</div>
   <img id="thxImg" class="shareimg" alt="Your gift card"><div class="muted" style="text-align:center;margin:6px 0 14px">Press and hold the card to save it.</div>
   <div class="shgrid"><button class="btn sec" id="thxCp">Copy caption</button><a class="btn dark" target="_blank" rel="noopener" href="https://wa.me/?text=${enc}">WhatsApp</a></div>`);
  sheet.style.zIndex=70;scrim.style.zIndex=69;
  const paint=()=>{const im=$('#thxImg');if(im)im.src=drawThanksCard(w,g,qty)};paint();
  try{document.fonts.load("800 60px 'Bricolage Grotesque'").then(paint)}catch(e){}
  $('#thxCp').onclick=()=>copyText(cap);
}
function openShare(w){
  const link=shareLink(w),cap=shareCaption(w,link),enc=encodeURIComponent(cap);
  openSheet(`<h2>Share ${esc(w.name.split(' ')[0])}'s wish</h2><div class="muted">Post the card on WhatsApp Status, TikTok or X.</div>
   <img id="shareImg" class="shareimg" alt="Wish card to share"><div class="muted" style="text-align:center;margin:6px 0 14px">Press and hold the card to save it.</div>
   <div class="field"><input id="shLink" readonly value="${esc(link)}" aria-label="Wish link"></div>
   <div class="shgrid"><button class="btn sec" id="cpLink">Copy link</button><button class="btn sec" id="cpCap">Copy caption</button></div>
   <div class="shgrid"><a class="btn dark" target="_blank" rel="noopener" href="https://wa.me/?text=${enc}">WhatsApp</a><a class="btn dark" target="_blank" rel="noopener" href="https://twitter.com/intent/tweet?text=${enc}">Post on X</a></div>`);
  const paint=()=>{const im=$('#shareImg');if(im)im.src=drawShareCard(w)};paint();
  try{document.fonts.load("800 60px 'Bricolage Grotesque'").then(paint);document.fonts.load("500 40px 'EB Garamond'").then(paint)}catch(e){}
  $('#cpLink').onclick=()=>copyText(link);$('#cpCap').onclick=()=>copyText(cap);$('#shLink').onclick=e=>e.target.select();
}
$('#bWa').onclick=()=>{const w=wishes[S.i];if(!w)return;window.open('https://wa.me/?text='+encodeURIComponent(shareCaption(w,shareLink(w))),'_blank','noopener')};
document.addEventListener('click',e=>{const b=e.target.closest('[data-share]');if(!b)return;const w=findWish(b.dataset.share);if(w)openShare(w)});
function openFromHash(){const m=/^#wish-([0-9a-f-]{36})$/.exec(location.hash);if(!m||!sb)return;const i=wishes.findIndex(x=>x.id===m[1]);if(i<0){toast('This wish is not open any more');return}
  S.i=i;if(S.tab!=='wishes')go('wishes');$('#actions').style.display='';renderStack();$('#shared').hidden=false}
window.addEventListener('hashchange',openFromHash);
{const _m=renderMe,_a=renderAdmin;renderMe=function(){_m();decorate()};renderAdmin=function(){_a();decorate()}}
$('#s-wishes').insertAdjacentHTML('afterbegin',`<div class="blurb">${baubleAt(40,50,1,'bRed','stripe').replace('<g ','<svg viewBox="-10 -30 100 130" width="100" height="130"><g ').replace(/<\/g>$/,'</g></svg>')}</div>`);
$$('.fxdeco').forEach(e=>e.innerHTML=BRANCH);
decorate();
(async function init(){
  $('#demoBar').hidden=!CFG.TEST_MODE;
  renderTray();drawTabs();renderStack();renderWall();
  if(!sb)return;
  await refreshUser();drawTabs();
  await Promise.all([loadWishes(),loadWall()]);
  renderStack();renderWall();openFromHash();handleReturn();
})();
