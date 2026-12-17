// ===== Jurko i Jurkica: klikabilni natpisi u zaglavlju i Canva ikone kartica =====
(function(){
const GO={'Hrvatski':['cat','hrvatski'],'Matematika':['cat','matematika'],'Priroda i društvo':['cat','pid'],'Za darovite':['cat','izazovi'],'Bojanke':['cat','bojanje'],'Pisanje':['cat','pisanje'],'Računanje':['cat','racunanje'],'Izgovor':['cat','izgovor'],'5 razina':['el','#skolaD'],'Plan sata':['el','.plansata'],'PDF za ispis':['el','#h-listici'],'Godišnja doba i teme':['cat','sve'],'Igraonica':['fn','ig'],'Svijet oko nas':['cat','svijet'],'Mozgalice':['cat','izazovi']};
const TABJK={svijet:'jk_ikone_3',hrvatski:'jk_ikone_0',matematika:'jk_ikone_2',pid:'jk_ikone_3',izgovor:'jk_ikone_1',izazovi:'jk_ikone_6',bojanje:'jk_ikone_8',pisanje:'jk_skola_1',racunanje:'jk_ikone_2',sve:'jk_poze_1'};
function goCat(c){try{curCat=c;renderTabs();renderGens();if(typeof renderGuide==='function')renderGuide();}catch(e){}const h=document.getElementById('h-odaberi');if(h)h.scrollIntoView({behavior:'smooth',block:'start'});try{if(typeof setMView==='function'&&window.matchMedia('(max-width:760px)').matches)setMView('odaberi');}catch(e){}}
const pills=document.querySelector('.hero .pills');
if(pills&&![...pills.querySelectorAll('.pill')].some(x=>/Igraonica/.test(x.textContent))){const b=document.createElement('button');b.type='button';b.className='pill';b.textContent='🎮 Igraonica';pills.appendChild(b);}
document.querySelectorAll('.hero .pill').forEach(p=>{const t=p.textContent.replace(/^[^A-Za-zČĆŠŽĐčćšžđ0-9]+/,'').trim();const g=GO[t];if(!g||p.id==='otokHero')return;p.dataset.go=t;p.setAttribute('role','button');p.tabIndex=0;
  const act=()=>{if(g[0]==='cat')goCat(g[1]);else if(g[0]==='fn'){if(window.igraonica)window.igraonica();}else{const el=document.querySelector(g[1]);if(el){if(el.tagName==='DETAILS')el.open=true;el.scrollIntoView({behavior:'smooth',block:'start'});}}};p.onclick=act;p.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();act();}};});
function tabIcons(){if(typeof JK==='undefined'||!JK)return;document.querySelectorAll('#tabs .tab').forEach(t=>{const id=TABJK[t.dataset.cat];const ti=t.querySelector('.ti');if(id&&JK[id]&&ti&&!ti.querySelector('img'))ti.innerHTML=`<img alt="" src="${JK[id].src}">`;});}
const _rt=renderTabs;renderTabs=function(){_rt();tabIcons();};
// paket i listići su jedno: dodani listić se odmah napravi
(function(){const _rp=renderPlan;let t=null;renderPlan=function(flash){_rp(flash);clearTimeout(t);t=setTimeout(()=>{renderAll();},120);};
  const h=document.getElementById('h-listici');if(h){const n5=h.querySelector('.num');if(n5)n5.textContent='4';const row=h.parentElement.querySelector('.row');const cl=document.getElementById('clearPlan');if(row&&cl){cl.textContent='🗑️ Isprazni sve';row.prepend(cl);cl.onclick=()=>{plan.length=0;save();renderPlan();};}}
  const fp=document.getElementById('floatPak');if(fp)fp.onclick=()=>{const el=document.getElementById('h-listici');if(el)el.scrollIntoView({behavior:'smooth',block:'start'});try{if(typeof setMView==='function'&&window.matchMedia('(max-width:760px)').matches)setMView('paket');}catch(e){}};
  try{new IntersectionObserver(es=>{paketVisible=es[0].isIntersecting;updCounts();}).observe(document.querySelector('#h-listici').closest('section'));}catch(e){}
  try{renderAll();}catch(e){}})();
// raspored: 1 Dijete, 2 Što vježbati, 3 Odaberite listiće, 4 Listići, 5 Moje fotografije (na dnu)
(function(){const main=document.querySelector('main');if(!main)return;const sec=id=>{const h=document.getElementById(id);return h&&h.closest('section');};
  const zelja=sec('h-zelja'),odab=sec('h-odaberi'),list=sec('h-listici'),foto=sec('h-foto'),wr=document.querySelector('.workrow');
  [zelja,odab,list,foto].forEach(x=>{if(x)main.appendChild(x);});if(wr&&!wr.querySelector('section:not(#paketPanel)'))wr.style.display='none';const pk=document.getElementById('paketPanel');if(pk&&wr)wr.appendChild(pk);
  const num=(id,n)=>{const h=document.getElementById(id);const e=h&&h.querySelector('.num');if(e)e.textContent=n;};num('h-zelja','2');num('h-odaberi','3');num('h-listici','4');num('h-foto','5');const oh=odab&&odab.querySelector('.previewhead .hint');if(oh)oh.textContent='Podesite opcije i kliknite „+ Dodaj listić”. Listić se odmah pojavi dolje u Listićima.';
  const st=document.createElement('style');st.textContent='main>section.panel{margin-bottom:20px}#h-foto .num{background:var(--pink)}';document.head.appendChild(st);})();
let n=0;const iv=setInterval(()=>{if((typeof JK!=='undefined'&&JK)||++n>40){clearInterval(iv);tabIcons();}},250);
})();
