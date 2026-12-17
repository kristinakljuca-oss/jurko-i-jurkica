// ===== Jurkove slike: učitavanje i uređivač (boja sove, dodaci) =====
(function(){
const SIDRO={glava:[0,-0.36,0.55],oci:[0,-0.08,0.5],vrat:[0,0.16,0.55],uz:[0.42,0.18,0.42]};
const BOJE_SOVE=[['Ljubičasta',0],['Plava',-55],['Tirkizna',-95],['Zelena',-150],['Narančasta',120],['Ružičasta',55]];
window.JK_REDRAW=(function(){let t=null;return()=>{clearTimeout(t);t=setTimeout(()=>{try{Object.keys(thumbCache).forEach(k=>delete thumbCache[k]);renderGens();}catch(e){}try{sheets.forEach(sh=>drawSheet(sh));}catch(e){}try{if(edS&&document.getElementById('editor').open)edDraw();}catch(e){}},200);};})();
function el(t,c,h){const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e;}
function gallery(){const host=document.getElementById('edEls');if(!host||!JK||document.getElementById('edJk'))return;const d=el('details','',`<summary>🦉 Jurkove slike</summary>`);d.id='edJk';d.open=true;
  const p=el('p','hint','Dodaj sovu na listić. Kad je sova odabrana, dodatak (kapa, šal, naočale…) sjedne ravno na nju.');const g=el('div','jkgal');
  Object.entries(JK).filter(([id,m])=>m.kat!=='clip'&&m.kat!=='pin').forEach(([id,m])=>{const b=el('button','jkb');b.type='button';b.title=m.n;b.innerHTML=`<img alt="" src="${m.src}">`;b.onclick=()=>addJk(id);g.appendChild(b);});d.append(p,g);host.after(d);}
function addJk(id){const m=JK[id];const sel=edSel>=0?edS.objs[edSel]:null;const owl=sel&&typeof sel.ch==='string'&&sel.ch.startsWith('jk:')&&JK[sel.ch.slice(3)]&&JK[sel.ch.slice(3)].kat==='sova'?sel:null;
  if(m.kat==='dodatak'&&owl){const [dx,dy,ds]=SIDRO[m.sidro]||SIDRO.uz;const o={t:'emoji',ch:'jk:'+id,x:owl.x+dx*owl.s,y:owl.y+dy*owl.s,s:owl.s*ds,user:true};edS.objs.push(o);edSel=edS.objs.indexOf(owl);edDraw();return;}
  addObj({t:'emoji',ch:'jk:'+id,s:m.kat==='sova'?420:260});}
const _r=renderObjPanel;renderObjPanel=function(){_r();const s=edSel>=0?edS.objs[edSel]:null;if(!s||typeof s.ch!=='string'||!s.ch.startsWith('jk:'))return;const box=document.getElementById('edObj');const m=JK&&JK[s.ch.slice(3)];
  const w=el('div','',`<label>Boja (${m?m.n:'slika'})</label>`);const r=el('div','row');BOJE_SOVE.forEach(([n,h])=>{const b=el('button','ghost small',n);b.type='button';b.onclick=()=>{targets().forEach(o=>o.hue=h);edDraw();};r.appendChild(b);});w.appendChild(r);
  const r2=el('div','row');[['➖ Manje',0.85],['➕ Veće',1.18]].forEach(([n,k])=>{const b=el('button','ghost small',n);b.type='button';b.onclick=()=>{targets().forEach(o=>o.s*=k);edDraw();};r2.appendChild(b);});const fl=el('button','ghost small','↔ Okreni');fl.type='button';fl.onclick=()=>{targets().forEach(o=>o.flip=!o.flip);edDraw();};r2.appendChild(fl);
  if(m&&m.kat==='sova'){const hint=el('p','hint','Dok je sova odabrana, kliknite dodatak u „Jurkove slike” da ga stavite na nju.');w.appendChild(hint);}w.appendChild(r2);box.prepend(w);};
const st=document.createElement('style');st.textContent='.jkgal{display:grid;grid-template-columns:repeat(auto-fill,minmax(64px,1fr));gap:6px;margin-top:6px}.jkb{background:#fff;border:2px solid #eadff7;border-radius:12px;padding:4px;cursor:pointer;aspect-ratio:1}.jkb img{width:100%;height:100%;object-fit:contain}.jkb:hover{border-color:#9c4dcc}';document.head.appendChild(st);
try{Promise.all(['jurko_slike.json','jurko_slike2.json'].map(u=>fetch(u).then(r=>r.ok?r.json():null).catch(()=>null))).then(([j,j2])=>{if(!j&&!j2)return null;return Object.assign({},j||{},j2||{});}).then(j=>{if(!j)return;JK=j;Object.keys(j).forEach(id=>jkImg(id));gallery();JK_REDRAW();}).catch(()=>{});}catch(e){}
const _oe=openEditor;openEditor=function(sh){_oe(sh);gallery();};
})();
