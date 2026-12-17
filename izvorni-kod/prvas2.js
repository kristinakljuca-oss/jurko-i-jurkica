// ===================== JURKO PRVAŠ: sučelje =====================
(function(){
const E=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e;};
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// stari profili dobivaju polja za 1. razred
profiles.forEach(p=>{if(!p.raz){p.raz='3';p.age='6-7';}if(!p.poc)p.poc='pcelica';if(p.slova==null)p.slova='auto';if(p.uskladi==null)p.uskladi=true;});save();
// uputa svakog listića (za čitanje naglas)
const clearThumbs=window.clearThumbs||function(){Object.keys(thumbCache).forEach(k=>delete thumbCache[k]);};

// ---------- panel: razina, početnica, prilagodbe ----------
const sel=(id,opts,v)=>`<select id="${id}">${opts.map(([k,l])=>`<option value="${esc(k)}"${String(k)===String(v)?' selected':''}>${esc(l)}</option>`).join('')}</select>`;
function slovaOpts(p){const ord=(POCETNICE[p.poc]||POCETNICE.pcelica).o;const a=autoSlova();return [['auto',`Automatski prema tjednu (${a ? 'do '+ord[a-1] : 'još predvježbe'})`],['0','Još nijedno (predvježbe)'],...ord.map((L,i)=>[String(i+1),`do ${L}: ${ord.slice(0,i+1).join(' ')}`])];}
function renderSkola(){const p=cur();const box=$('#skolaBody');if(!box)return;const R=+p.raz||3;const pc=POCETNICE[p.poc]||POCETNICE.pcelica;const m=mjesec();const sl=naucenaSlova(p);
  const mp=MAT_PLAN[p.matU||'gik']||MAT_PLAN.gik,pp=PID_PLAN[p.pidU||'gik']||PID_PLAN.gik;const mats=(mp.m[m]||[]).map(k=>GENS[k]?GENS[k].label:k).join(', ');const pids=(pp.m[m]||[]).map(k=>GENS[k]?GENS[k].label:k).join(', ');
  box.innerHTML=`<div class="sk-grid">
   <div class="fld"><label for="skRaz">Razina listića</label>${sel('skRaz',[1,2,3,4,5].map(i=>[i,i+' · '+RAZINE[i][0]]),R)}<p class="hint">${esc(RAZINE[R][1])}. Razina se ne ispisuje na listiću.</p></div>
   <div class="fld"><label for="skPoc">Početnica (Hrvatski)</label>${sel('skPoc',Object.entries(POCETNICE).map(([k,v])=>[k,v.n]),p.poc)}<p class="hint">${pc.ok?'Redoslijed slova provjeren iz sadržaja početnice.':p.poc==='vlastiti'?'Upišite slova koja dijete zna.':'Redoslijed za ovu početnicu nije javno objavljen: koristi se opći redoslijed, a slova možete odabrati ili upisati sami.'}</p></div>
   <div class="fld">${p.poc==='vlastiti'?`<label for="skVl">Slova koja zna</label><input id="skVl" type="text" placeholder="npr. I E A U O M N" value="${esc(p.vlSlova||'')}">`:`<label for="skSl">Naučena slova</label>${sel('skSl',slovaOpts(p),p.slova)}`}<p class="hint">Riječi na listićima slažu se od ovih slova.</p></div>
   <div class="fld"><label for="skMat">Matematika: tempo</label>${sel('skMat',Object.entries(MAT_PLAN).map(([k,v])=>[k,v.n]),p.matU||'gik')}</div>
   <div class="fld"><label for="skPid">Priroda i društvo: tempo</label>${sel('skPid',Object.entries(PID_PLAN).map(([k,v])=>[k,v.n]),p.pidU||'gik')}</div>
   <div class="fld"><label for="skGlas">Glas koji vježbamo (izgovor)</label>${sel('skGlas',[['','—'],...Object.keys(GUIDE).map(g=>[g,g])],p.glas||'')}</div>
  </div>
  <div class="row sk-checks"><label class="check"><input type="checkbox" id="skUsk"${p.uskladi!==false?' checked':''}> Riječi samo od naučenih slova</label>
   <label class="check"><input type="checkbox" id="skVel"${p.velika?' checked':''}> Sve VELIKIM TISKANIM slovima</label>
   <label class="check"><input type="checkbox" id="skPas"${p.pastel?' checked':''}> Pastelna podloga (lakše čitanje)</label></div>
  <div class="sk-grid"><div class="fld"><label for="skCit">Čita li dijete samo?</label>${sel('skCit',[['auto','Automatski (1. polugodište: još ne čita)'],['ne','Još ne čita: upute sličicama'],['da','Čita samo: upute riječima']],p.citac||'auto')}<p class="hint">${neCita()?'Upute su sada sličice (SPOJI, ZAOKRUŽI…), prvi red je riješen primjer.':'Upute su napisane rečenicom.'}</p></div>
   <div class="fld"><label for="skStil">Sličice</label>${sel('skStil',[['3d','3D sličice (Fluent)'],['emoji','Obični emoji s uređaja']],p.stil||'3d')}<p class="hint">${FLUENT?'3D sličice su učitane.':'3D sličice rade kad se Jurko otvori s web adrese.'}</p></div></div>
  <div class="plansata"><h3>🗓️ Tjedni plan sati</h3><div class="row"><label for="tpTj" class="hint">Tjedan</label>${sel('tpTj',[[skolskiTjedan(),'Ovaj tjedan ('+skolskiTjedan()+'.)'],[skolskiTjedan()+1,'Sljedeći tjedan ('+(skolskiTjedan()+1)+'.)']],(p.tjedni&&p.tjedni.tj)||skolskiTjedan())}<button class="primary" id="tpGen" type="button">🗓️ Generiraj tjedni plan</button>${p.tjedni?'<button id="tpSve" type="button">📚 Dodaj sve listiće za tjedan</button><button class="ghost" id="tpList" type="button">🖨️ Plan kao listić</button>':''}</div><div id="tpTab"></div></div>
  <div class="plansata"><h3>📚 Plan sata</h3><div class="sk-grid">
   <div class="fld"><label for="psPred">Predmet</label>${sel('psPred',[['hrvatski','Hrvatski jezik'],['matematika','Matematika'],['pid','Priroda i društvo']],PS.pred)}</div>
   <div class="fld"><label for="psVrsta">Vrsta sata</label>${sel('psVrsta',VRSTE_SATI[PS.pred],PS.vrsta)}</div>
   <div class="fld"><label for="psVez">Listići</label>${sel('psVez',[['udz','Vezani uz udžbenik (redoslijed lekcija)'],['opce','Nevezani uz udžbenik (po temi)']],PS.vez)}</div>
   <div class="fld"><label for="psTema">${PS.pred==='hrvatski'?'Slovo':'Tema / lekcija'}</label>${sel('psTema',temeZa(p),PS.tema)}</div></div>
   <div class="row"><button class="primary" id="psGo" type="button">📚 Složi listiće za sat</button><span class="hint">${esc(udzNaziv(p))}</span></div></div>
  <div class="tjedan"><div><b>📅 ${skolskiTjedan()}. školski tjedan</b> · ${esc(pp.t?pp.t[m]||'':'')}</div>
   <div>🔤 Slova: <b>${sl.length?esc(sl.join(' ')):'predvježbe čitanja i pisanja'}</b></div><div>🔢 Matematika: ${esc(mats)} · do ${planDo()}</div><div>🌍 Priroda i društvo: ${esc(pids)}</div>
   <div class="row"><button class="primary" id="skPak" type="button">🎒 Složi tjedni paket</button><button id="skOtok" type="button">🏝️ Jurkov otok glasova</button></div></div>`;
  const upd=(k,v,full)=>{cur()[k]=v;save();clearThumbs();renderSkola();renderGens();if(full!==false&&sheets.length)renderAll();};
  $('#skRaz').onchange=e=>upd('raz',e.target.value);$('#skPoc').onchange=e=>upd('poc',e.target.value);if($('#skSl'))$('#skSl').onchange=e=>upd('slova',e.target.value);
  if($('#skVl'))$('#skVl').onchange=e=>upd('vlSlova',e.target.value);$('#skMat').onchange=e=>upd('matU',e.target.value,false);$('#skPid').onchange=e=>upd('pidU',e.target.value,false);$('#skGlas').onchange=e=>upd('glas',e.target.value,false);
  $('#skUsk').onchange=e=>upd('uskladi',e.target.checked);$('#skVel').onchange=e=>upd('velika',e.target.checked);$('#skPas').onchange=e=>upd('pastel',e.target.checked);
  $('#skPak').onclick=tjedniPaket;$('#skCit').onchange=e=>upd('citac',e.target.value);$('#skStil').onchange=e=>upd('stil',e.target.value);
  $('#psPred').onchange=e=>{PS.pred=e.target.value;PS.vrsta=VRSTE_SATI[PS.pred][0][0];PS.tema=null;renderSkola();};$('#psVrsta').onchange=e=>{PS.vrsta=e.target.value;};$('#psVez').onchange=e=>{PS.vez=e.target.value;PS.tema=null;renderSkola();};$('#psTema').onchange=e=>{PS.tema=e.target.value;};
  $('#tpGen').onclick=()=>{cur().tjedni=generirajTjedan(cur(),+$('#tpTj').value);save();renderSkola();toast('Tjedni plan je spreman – sve se može urediti');};
  if($('#tpSve'))$('#tpSve').onclick=()=>{let n=0;cur().tjedni.dani.flat().forEach(c=>tpPaket(c).forEach(x=>{plan.push(x);n++;}));save();renderPlan(true);toast(`Dodano ${n} listića za cijeli tjedan`);};
  if($('#tpList'))$('#tpList').onclick=()=>{plan.unshift({id:'tjedniplan',o:{}});save();renderPlan(true);toast('Tjedni plan je dodan u Listiće');};
  renderTP();
  $('#psGo').onclick=()=>{const it=satPaket(PS.pred,PS.vrsta,$('#psTema').value);it.forEach(x=>plan.push(x));save();renderPlan(true);toast(`Dodano ${it.length} listića za sat`);};$('#skOtok').onclick=()=>lgOpen();
  const tag=$('#razTag');if(tag)tag.textContent=RAZINE[R][0];}
function tjedniPaket(){const p=cur();const R=+p.raz||3;const m=mjesec();const sl=naucenaSlova(p);
  const hj=sl.length<3?['crte','slogovi','prviglas']:R<=2?['rijecslika','citajspoji','sinteza']:['rijeci','citajspoji','dopunislovo','recenica'];
  const mt=((MAT_PLAN[p.matU||'gik']||MAT_PLAN.gik).m[m]||[]).slice(0,R<=2?2:3);const pd=((PID_PLAN[p.pidU||'gik']||PID_PLAN.gik).m[m]||[]).slice(0,2);
  const out=[...hj.slice(0,R<=2?2:3),...mt,...pd].map(id=>({id,o:{}}));if(p.glas)out.push({id:'glasigra',o:{glas:SOUND_PAL[p.glas]?p.glas:'R'}});if(R>=4)out.push({id:R>=5?'sudoku':'uljez',o:{}},{id:'piramida',o:{}});
  let n=0;out.forEach(it=>{if(GENS[it.id]&&!plan.some(x=>x.id===it.id&&JSON.stringify(x.o)===JSON.stringify(it.o))){plan.push(it);n++;}});save();renderPlan(true);toast(n?`Dodano ${n} listića za ovaj tjedan`:'Ti listići su već u paketu');}
window.renderSkola=renderSkola;
function renderTP(){const box=$('#tpTab');const p=cur();if(!box||!p.tjedni)return;const T=p.tjedni;const PO=Object.entries(PRED_N).map(([k,v])=>[k,k?v[1]:'— slobodno']);
  let h='<div class="tpgrid">'+DANI_IME.map((d,i)=>`<div class="tpdan"><b>${d}</b>${T.dani[i].map((c,s)=>`<div class="tpsat" style="--pc:${(PRED_N[c.p]||PRED_N[''])[2]}"><span class="tpn">${s+1}.</span>${sel(`tp-p-${i}-${s}`,PO,c.p)}${(VRSTE_SATI[c.p])?sel(`tp-v-${i}-${s}`,VRSTE_SATI[c.p],c.v):''}<input id="tp-t-${i}-${s}" type="text" value="${esc(c.t||'')}" placeholder="tema"><div class="row">${tpPaket(c).length?`<button type="button" class="ghost small" data-tp="${i}-${s}">+ listići</button>`:''}<button type="button" class="ghost small" data-del="${i}-${s}" aria-label="Ukloni sat">✕</button></div></div>`).join('')}<button type="button" class="ghost small" data-add="${i}">+ sat</button></div>`).join('')+'</div>';box.innerHTML=h;
  const upd=()=>{save();};box.querySelectorAll('select,input').forEach(el=>{el.onchange=e=>{const [_,w,i,s]=el.id.split('-');const c=T.dani[+i][+s];if(w==='p'){c.p=el.value;c.v=(VRSTE_SATI[c.p]||[[''] ])[0][0];c.t='';c.k=c.p==='matematika'?(TP_MAT[mjesec()]||'do10'):c.p==='pid'?(TP_PID[mjesec()]||'skola'):c.p==='hrvatski'?(naucenaSlova().slice(-1)[0]||'A'):'';c.t=c.p==='hrvatski'?'Slovo '+c.k:c.p==='matematika'?(MAT_TEME.find(x=>x[0]===c.k)||['',''])[1]:c.p==='pid'?(PID_TEME.find(x=>x[0]===c.k)||['',''])[1]:'';upd();renderTP();}else if(w==='v'){c.v=el.value;upd();renderTP();}else{c.t=el.value;if(c.p==='hrvatski'){const m=el.value.toUpperCase().match(/SLOVO\s+([A-ZČĆŽŠĐ]{1,2})/);if(m)c.k=m[1];}upd();}};});
  box.querySelectorAll('[data-tp]').forEach(b=>b.onclick=()=>{const [i,s]=b.dataset.tp.split('-');const it=tpPaket(T.dani[+i][+s]);it.forEach(x=>plan.push(x));save();renderPlan(true);toast(`Dodano ${it.length} listića`);});
  box.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{const [i,s]=b.dataset.del.split('-');T.dani[+i].splice(+s,1);upd();renderTP();});
  box.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{T.dani[+b.dataset.add].push({p:'',v:'',k:'',t:''});upd();renderTP();});}
const PS={pred:'hrvatski',vrsta:'obrada',vez:'udz',tema:null};
const MJ_MAT={9:'geom',10:'do5',11:'zo5',12:'do10',1:'zo10',2:'do20',3:'zo20',4:'zo20',5:'novac',6:'podatci'};const MJ_PID={9:'skola',10:'svijet',11:'jesen',12:'obitelj',1:'zima',2:'dan',3:'promet',4:'okolis',5:'zdravlje',6:'ljeto'};
const NINA_PID=[['skola','Dom i škola'],['jesen','Dom i škola: jesen'],['promet','Promet i pješak'],['zima','Zima i blagdani'],['dan','Dani, noći i vrijeme'],['skola','Prava i dužnosti'],['okolis','Proljeće i briga za prirodu'],['svijet','Priroda nam daje sve'],['ljeto','Kraj godine']];
function udzNaziv(p){if(PS.vez==='opce')return 'Listići po temi, bez veze s udžbenikom.';if(PS.pred==='hrvatski')return 'Redoslijed slova: '+(POCETNICE[p.poc]||POCETNICE.pcelica).n;if(PS.pred==='matematika')return 'Tempo: '+(MAT_PLAN[p.matU||'gik']||MAT_PLAN.gik).n;return 'Tempo: '+(PID_PLAN[p.pidU||'gik']||PID_PLAN.gik).n;}
function temeZa(p){const m=mjesec();let out;
  if(PS.pred==='hrvatski'){const ord=(POCETNICE[p.poc]||POCETNICE.pcelica).o;out=ord.filter(L=>LMP[L]).map((L,i)=>[L,PS.vez==='udz'?`${ord.indexOf(L)+1}. slovo u početnici: ${L}`:`Slovo ${L}`]);const s=naucenaSlova(p);if(!PS.tema)PS.tema=s.length?s[s.length-1]:ord[0];}
  else if(PS.pred==='matematika'){out=PS.vez==='udz'&&p.matU==='super'?SUPER_LEKCIJE.map(x=>[x[0],x[1]]):MAT_TEME.map(x=>[x[0],x[1]]);if(!PS.tema)PS.tema=MJ_MAT[m]||'do10';}
  else{out=PS.vez==='udz'&&p.pidU==='nina'?NINA_PID.map((x,i)=>[x[0],`${i+1}. ${x[1]}`]):PID_TEME.map(x=>[x[0],x[1]]);if(!PS.tema)PS.tema=MJ_PID[m]||'skola';}
  return out;}
// 3D sličice: učitaj fluent.json ako postoji (web adresa)
const _rp=renderProfiles;renderProfiles=function(){_rp();renderSkola();clearThumbs();};

// pokretanje
clearThumbs();renderSkola();renderTabs();renderGens();renderPlan();
})();
