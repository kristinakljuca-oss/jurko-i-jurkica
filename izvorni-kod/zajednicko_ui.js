(function(){
const E=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e;};
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
var LAST={};const _fr=frame;frame=function(ctx,cat,title,instr,prof){LAST={title,instr};return _fr(ctx,cat,title,instr,prof);};
const _ds=drawSheet;drawSheet=function(sh,cv){LAST={};_ds(sh,cv);const ov=(sh.o&&sh.o._ovr)||{};sh.instr=ov.instr||LAST.instr||'';sh.title=ov.title||LAST.title||'';};
function clearThumbs(){Object.keys(thumbCache).forEach(k=>delete thumbCache[k]);}
FL_REDRAW=(function(){let t=null;return()=>{clearTimeout(t);t=setTimeout(()=>{clearThumbs();renderGens();sheets.forEach(sh=>{try{drawSheet(sh);}catch(e){}});},250);};})();
try{fetch('fluent.json').then(r=>r.ok?r.json():null).then(j=>{if(j){FLUENT=j;FL_REDRAW();if(typeof renderSkola==='function')renderSkola();}}).catch(()=>{});}catch(e){}
window.clearThumbs=clearThumbs;
// ---------- gumb „Pročitaj uputu” na svakom listiću ----------
const mo=new MutationObserver(()=>{document.querySelectorAll('#sheets .sheet').forEach(w=>{if(w.querySelector('.sayb'))return;const c=w.querySelector('canvas');const sh=sheets.find(s=>s.canvas===c);if(!sh)return;const row=w.querySelector('.row');if(!row)return;
  const b=E('button','ghost small sayb','🔊 Uputa');b.type='button';b.title='Pročitaj uputu naglas';b.onclick=()=>say([sh.title||'',sh.instr||'']);row.appendChild(b);});});
mo.observe($('#sheets'),{childList:true,subtree:true});
// ---------- svaka kartica: „Pregled” i „+ Dodaj listić” uvijek vidljivi ----------
function karticaO(gid){const o={};(GENS[gid].params||[]).forEach(pr=>{const el=document.getElementById(`p-${gid}-${pr.key}`);if(el)o[pr.key]=el.value;});return o;}
function dodaj(gid){const g=GENS[gid];plan.push({id:gid,o:karticaO(gid)});save();renderPlan(true);toast(`✓ Listić dodan: ${g.label}`);}
let pgDlg=null;
function pregled(gid){const g=GENS[gid];if(!pgDlg){pgDlg=document.createElement('dialog');pgDlg.className='pgdlg';pgDlg.innerHTML=`<div class="pgin"><div class="pghead"><b id="pgT"></b><button type="button" class="ghost small" id="pgX" aria-label="Zatvori">✕</button></div><div id="pgS" class="pgs"></div><p class="hint" id="pgD"></p><div class="row pgrow"><button type="button" class="ghost" id="pgN">🎲 Druga verzija</button><button type="button" class="primary" id="pgA">+ Dodaj listić</button></div><p class="hint">Uređivanje (boje, sličice, tekst) je u Listićima: dodaj listić, pa klikni „✏️ Uredi”.</p></div>`;document.body.appendChild(pgDlg);
    pgDlg.querySelector('#pgX').onclick=()=>pgDlg.close();pgDlg.addEventListener('click',e=>{if(e.target===pgDlg)pgDlg.close();});}
  const box=pgDlg.querySelector('#pgS');let seed=(Math.random()*1e9)|0;window.PG_REDRAW=()=>{if(pgDlg.open)crtaj(true);};const crtaj=(isti)=>{const o=karticaO(gid);let n=1;try{n=Math.max(1,pagesFor(gid,o,cur()));}catch(e){}if(!isti)seed=(Math.random()*1e9)|0;box.innerHTML='';box.classList.toggle('vise',n>1);
    for(let pg=0;pg<n;pg++){const w=document.createElement('div');w.className='pgpage';const cv=document.createElement('canvas');cv.width=PW;cv.height=PH;w.appendChild(cv);if(n>1){const l=document.createElement('span');l.className='hint';l.textContent=`Stranica ${pg+1} od ${n}`;w.appendChild(l);}box.appendChild(w);try{drawSheet({id:gid,o,page:pg,seed:seed+pg*7919,canvas:cv},cv);}catch(e){}}};
  pgDlg.querySelector('#pgT').textContent=g.label;pgDlg.querySelector('#pgD').textContent=g.desc||'';pgDlg.querySelector('#pgN').onclick=()=>crtaj();pgDlg.querySelector('#pgA').onclick=()=>{dodaj(gid);pgDlg.close();};
  if(!pgDlg.open)pgDlg.showModal();crtaj(true);}
window.pregledListica=pregled;
const _rg=renderGens;renderGens=function(){_rg();const ids=Object.entries(GENS).filter(([,g])=>curCat==='sve'||g.cat===curCat).map(([k])=>k);
  document.querySelectorAll('#gens .gen').forEach((d,i)=>{const gid=ids[i];if(!gid||d.querySelector('.akcije'))return;d.dataset.gid=gid;const old=d.querySelector('.add');if(old)old.remove();const ar=d.querySelector('.addrow');if(ar&&!ar.children.length)ar.remove();
    const row=E('div','akcije');const pv=E('button','ghost small','👁️ Pregled');pv.type='button';pv.onclick=()=>pregled(gid);const ad=E('button','small add','+ Dodaj listić');ad.type='button';ad.onclick=()=>{dodaj(gid);ad.textContent='Dodano ✓';setTimeout(()=>ad.textContent='+ Dodaj listić',1200);};ad.style.background=CAT_COL[GENS[gid].cat]||'#e8553a';ad.style.color='#fff';d.style.setProperty('--c',CAT_COL[GENS[gid].cat]||'#e8553a');row.append(pv,ad);d.appendChild(row);
    const th=d.querySelector('.thumb');if(th){th.style.cursor='zoom-in';th.title='Pregled listića';th.onclick=()=>pregled(gid);
      let tm=null;const osvjezi=()=>{clearTimeout(tm);tm=setTimeout(()=>{try{const big=document.createElement('canvas');big.width=PW;big.height=PH;drawSheet({id:gid,o:karticaO(gid),page:0,seed:7,canvas:big},big);const g2=th.getContext('2d');g2.clearRect(0,0,th.width,th.height);g2.imageSmoothingQuality='high';g2.drawImage(big,0,0,th.width,th.height);th.classList.add('osvj');setTimeout(()=>th.classList.remove('osvj'),400);}catch(e){}},150);};
      d.addEventListener('change',e=>{if(e.target.closest('.params'))osvjezi();});d.addEventListener('input',e=>{if(e.target.matches('input[type=text],input:not([type])'))osvjezi();});}});};
const pst=document.createElement('style');pst.textContent=`.gen .akcije{grid-column:1/-1;display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap}.gen .akcije .add{flex:0 1 auto}.gen .thumb.osvj{box-shadow:0 0 0 3px #ffc43d}
.pgdlg{border:0;border-radius:24px;padding:0;width:min(1100px,96vw);max-height:96vh;background:var(--card);color:var(--ink);box-shadow:0 20px 60px rgba(0,0,0,.35)}.pgdlg::backdrop{background:rgba(30,20,40,.55)}
.pgin{display:grid;gap:10px;padding:16px}.pghead{display:flex;justify-content:space-between;align-items:center;gap:10px}.pghead b{font-family:var(--display);font-size:22px}
.pgs{display:flex;gap:12px;overflow-x:auto;max-height:72vh;justify-content:center}.pgs.vise{justify-content:flex-start}.pgpage{display:grid;gap:4px;justify-items:center;flex:0 0 auto}.pgpage canvas{height:min(68vh,900px);width:auto;max-width:100%;border-radius:12px;box-shadow:0 2px 10px rgba(0,0,0,.15);background:#fff}.pgs.vise .pgpage canvas{max-width:none}.pgrow{justify-content:flex-end}`;document.head.appendChild(pst);
try{renderGens();}catch(e){}

})();
