// ===================== JURKO PRVAŠ: 1. razred =====================
// Razine, usklađivanje s početnicom/udžbenikom, nove kategorije i listići.
CAT_COL.hrvatski='#e8553a';CAT_COL.matematika='#2f7fd1';CAT_COL.pid='#14a37f';CAT_COL.engleski='#e5468a';CAT_COL.izazovi='#e09a00';
const RAZINE=[null,['Podrška','prilagođeni program, teškoće: manje zadataka, veća slova, više oslonca'],['Prilagođeni sadržaj','individualizirani pristup: isti ishod, manji opseg'],['Osnovno','redovni program 1. razreda'],['Prošireno','brži učenici: više koraka, manje pomoći'],['Daroviti','problemski i otvoreni zadaci, izazovi']];
// ---- redoslijed slova po početnicama ----
const POCETNICE={
  pcelica:{n:'Pčelica 1 (Školska knjiga)',ok:true,o:['I','E','A','U','O','M','N','V','J','L','S','Š','K','T','P','R','B','D','Đ','C','Č','Ć','G','Z','Ž','H','LJ','NJ','F','DŽ']},
  svijet:{n:'Svijet riječi 1 (Školska knjiga)'},citam:{n:'Čitam i pišem 1 (Alfa)'},skrinjica:{n:'Škrinjica slova i riječi 1 (Alfa)'},radost:{n:'Radost čitanja i pisanja (Ljevak)'},
  tragovi:{n:'Moji tragovi 1 (Profil Klett)'},nina:{n:'Nina i Tino 1 (Profil Klett)'},alka:{n:'Moj hrvatski jezik 1 (Alka script)'},
  opci:{n:'Ne znam / druga početnica'},vlastiti:{n:'Upisat ću sama koja slova zna'}};
Object.values(POCETNICE).forEach(p=>{if(!p.o)p.o=LEARN_ORDER;});
const SKOLA_START=new Date(2026,8,7); // ponedjeljak 7. 9. 2026.
function skolskiTjedan(d){d=d||new Date();const w=Math.floor((d-SKOLA_START)/(7*864e5))+1;return Math.max(1,Math.min(40,w));}
function autoSlova(){return Math.max(0,Math.min(30,Math.round((skolskiTjedan()-3)*1.5)));}
function prvProf(){try{return (typeof cur==='function'&&cur())||{};}catch(e){return {};}}
var JURKO_MODE=(typeof JURKO_MODE!=='undefined')&&JURKO_MODE;
function razOf(){if(JURKO_MODE)return ({'3-4':1,'4-5':2,'5-6':3,'6-7':4})[prvProf().age]||3;return Math.max(1,Math.min(5,+(prvProf().raz||3)));}
function naucenaSlova(p){if(JURKO_MODE)return [];p=p||prvProf();if(p.poc==='vlastiti'){return String(p.vlSlova||'').toUpperCase().split(/[\s,;]+/).filter(x=>ALPHA.includes(x));}
  const ord=(POCETNICE[p.poc||'pcelica']||POCETNICE.pcelica).o;const n=(p.slova==null||p.slova==='auto')?autoSlova():+p.slova;return ord.slice(0,n);}
// ---- godišnji plan (MZOM primjer GIK-a; Super matematika = redoslijed iz priručnika Profil Klett) ----
const MAT_PLAN={gik:{n:'Primjer GIK-a (MZOM) – za sve udžbenike',m:{9:['usporedi','tijela','oblici','nizovi'],10:['brojanje','kolicina','brojke'],11:['usporedibr','zbrajanje','brojevna'],12:['racunam','oduzimanje','piktogram'],1:['racunam','novac','zadaci'],2:['desetice','susjedi','racunam'],3:['redni','racunam','zadaci'],4:['racunam','zadaci','piktogram'],5:['novac','racunam','zadaci'],6:['racunam','piktogram','usporedibr']},
   do:{9:5,10:5,11:5,12:10,1:10,2:20,3:20,4:20,5:20,6:20}},
  super:{n:'Super matematika za prave tragače 1 (Profil Klett)',m:{9:['usporedi','tijela','oblici'],10:['oblici','nizovi','tijela'],11:['brojanje','kolicina','usporedibr'],12:['zbrajanje','oduzimanje','brojevna'],1:['brojke','brojanje','susjedi'],2:['racunam','zadaci','usporedibr'],3:['desetice','susjedi','redni'],4:['racunam','zadaci','novac'],5:['racunam','novac','zadaci'],6:['racunam','piktogram','zadaci']},
   do:{9:5,10:5,11:5,12:5,1:10,2:10,3:20,4:20,5:20,6:20}}};
const PID_PLAN={gik:{n:'Primjer GIK-a (MZOM) – za sve udžbenike',m:{9:['ponasanje','dom'],10:['zivo','osjetila'],11:['dobagodine','zivo'],12:['obitelj','dobagodine'],1:['dom','dobagodine'],2:['dani','dijelovidana'],3:['promet','dobagodine'],4:['otpad','zivo'],5:['zdravo','osjetila'],6:['dobagodine','promet']},
  t:{9:'Škola, prijatelji i ja',10:'Istražujem svijet oko sebe',11:'Jesen u mom zavičaju',12:'Obitelj i blagdani',1:'Zima i dom',2:'Dan po dan',3:'Putujem u proljeće',4:'Mislim na okoliš',5:'Moje zdravlje',6:'Ljetne radosti'}},
  nina:{n:'Nina i Tino 1 (Profil Klett)',m:{9:['ponasanje','dom'],10:['dobagodine','zivo'],11:['promet','ponasanje'],12:['promet','dobagodine'],1:['dobagodine','obitelj'],2:['dani','dijelovidana'],3:['dani','ponasanje'],4:['dobagodine','otpad'],5:['zivo','zdravo'],6:['dobagodine','osjetila']},
  t:{9:'Dom i škola',10:'Dom i škola, jesen',11:'Promet i pješak',12:'Promet; zima i blagdani',1:'Zima i blagdani',2:'Dani, noći i vrijeme',3:'Prava i dužnosti',4:'Proljeće i briga za prirodu',5:'Priroda nam daje sve',6:'Kraj godine'}}};
function mjesec(){const m=new Date().getMonth()+1;return (m===7||m===8)?6:m;}
// ---- razina mijenja zadane opcije postojećih listića ----
const RAZ_MAP={broj:[0,'4','5','6','8','10'],velicina:[0,'veliki','veliki','srednji','mali','mali'],slozenost:[0,'lako','lako','srednje','tesko','tesko'],tezina:[0,'laki','laki','srednji','teski','teski'],pisiRedova:[0,'2','3','4','5','6']};
const RAZ_DO={racunam:[0,'5','10',null,'20','20'],brojanje:[0,'5','10','10','10','10'],kolicina:[0,'5','10','10','10','10'],brojevna:[0,'10','10',null,'20','20'],zbrajanje:[0,'5','5','10','10','10'],oduzimanje:[0,'5','5','10','10','10'],desetice:[0,'20','20','20','50','100'],novac:[0,'10','10',null,'20','20']};
function planDo(){const p=prvProf();const pl=MAT_PLAN[p.matU||'gik']||MAT_PLAN.gik;return pl.do[mjesec()]||10;}
var PRV_UPPER=false;
function applyRaz(id,o){const g=GENS[id];o=Object.assign({},o);const R=razOf();const p=prvProf();o._raz=R;if(!JURKO_MODE)o.age=R<=1?'5-6':'6-7';
  const unset=pr=>o[pr.key]===undefined||o[pr.key]===''||o[pr.key]===pr.def;
  g.params.forEach(pr=>{if(o[pr.key]===undefined&&pr.def!==undefined)o[pr.key]=pr.def;});
  g.params.forEach(pr=>{if(!unset(pr))return;const has=v=>!pr.opts||pr.opts.some(x=>String(x[0])===String(v));
    if(RAZ_MAP[pr.key]&&has(RAZ_MAP[pr.key][R]))o[pr.key]=RAZ_MAP[pr.key][R];
    if(pr.key==='do'&&RAZ_DO[id]){let v=RAZ_DO[id][R];if(v==null){const d=planDo();v=String(pr.opts.map(x=>+x[0]).filter(x=>x>=d).sort((a,b)=>a-b)[0]||pr.opts[pr.opts.length-1][0]);}if(has(v))o[pr.key]=v;}});
  const hasL=g.params.some(pr=>pr.key==='doslova'||pr.key==='naucena');
  if((hasL||g.uciSlova)&&!o.doslova&&!(o.naucena&&String(o.naucena).trim())&&p.uskladi!==false&&R<5){const s=naucenaSlova(p);if(s.length>=3)o.naucena=s.join(' ');}
  return o;}
(function(){const _t=txt;txt=function(ctx,s,...a){return _t(ctx,PRV_UPPER&&typeof s==='string'?s.toUpperCase():s,...a);};
  const _w=wrapText;wrapText=function(ctx,s,...a){return _w(ctx,PRV_UPPER&&typeof s==='string'?s.toUpperCase():s,...a);};
  const _c=capText;capText=function(ctx,s,...a){return _c(ctx,PRV_UPPER&&typeof s==='string'?s.toUpperCase():s,...a);};})();
function wrapAllGens(){Object.entries(GENS).forEach(([id,g])=>{if(g._wrapped)return;const d=g.draw;g._wrapped=true;
  g.draw=function(ctx,o,r,p){const pr=prvProf();const oo=applyRaz(id,o);PRV_UPPER=!!pr.velika&&!['slova','slovaspoji','ime'].includes(id)&&oo.vel!=='mala';
    try{d.call(this,ctx,oo,r,p);}finally{PRV_UPPER=false;}
    if(pr.pastel){ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalCompositeOperation='multiply';ctx.fillStyle='#fff3d1';ctx.fillRect(0,0,PW,PH);ctx.restore();}};});}
// učena slova: prednost imaju riječi od naučenih slova, a ako ih je premalo, one s najmanje nepoznatih slova
function wordsLearned(o,r,n,filter){const s=learnedSet(o);let pool=BANK.filter(b=>b.e&&b.g.length<=8&&(!filter||filter(b)));const unk=b=>s?b.g.filter(g=>!s.has(g.toUpperCase())).length:0;
  pool=shuffle(r,pool).sort((a,b)=>unk(a)-unk(b));if(o._raz<=2)pool=pool.filter(b=>b.g.length<=5).concat(pool.filter(b=>b.g.length>5));return pool.slice(0,n);}
// dodatne jednostavne riječi za početno čitanje
[['mama','👩','ma-ma'],['tata','👨','ta-ta'],['beba','👶','be-ba'],['jaje','🥚','ja-je'],['vuna','🧶','vu-na'],['ovan','🐏','o-van'],['uho','👂','u-ho'],['oko','👁️','o-ko'],['nos','👃','nos'],['noga','🦵','no-ga'],['ruka','✋','ru-ka'],['vuk','🐺','vuk'],['sova','🦉','so-va'],['lav','🦁','lav'],['mak','🌺','mak'],['sat','⌚','sat'],['kapa','🧢','ka-pa'],['pas','🐕','pas'],['ovca','🐑','ov-ca'],['krava','🐄','kra-va'],['kiša','🌧️','ki-ša'],['list','🍃','list'],['luna','🌙','lu-na'],['voda','💧','vo-da'],['lopta','⚽','lop-ta'],['kolač','🍰','ko-lač'],['tava','🍳','ta-va'],['sapun','🧼','sa-pun'],['vlak','🚂','vlak'],['oblak','☁️','ob-lak'],['mlijeko','🥛','mli-je-ko'],['patka','🦆','pat-ka'],['puž','🐌','puž'],['jež','🦔','jež'],['torta','🎂','tor-ta'],['tuba','🎺','tu-ba'],['lula','🪈','lu-la']].forEach(([w,e,s])=>{if(!BANK.some(b=>b.w===w))BANK.push({w,e,syl:s.split('-'),g:glasovi(w)});});

const PLURALIA=['novine','čizme','naočale','hlače','škare','vrata','kola','leđa','usta','grablje','gaće','sanjke','jaslice','čarape','rukavice','cipele','klješta','vile'];
// ---------- pomoćne funkcije za nove listiće ----------
function dotC(ctx,x,y,col){ctx.save();ctx.beginPath();ctx.arc(x,y,15,0,7);ctx.fillStyle=col||INK;ctx.fill();ctx.restore();}
function ring(ctx,x,y,R,col,dash){ctx.save();ctx.beginPath();ctx.arc(x,y,R,0,7);ctx.lineWidth=4;ctx.strokeStyle=col||INK;if(dash!==false)ctx.setLineDash([10,9]);ctx.stroke();ctx.restore();}
function nOf(o,arr){return arr[(o._raz||3)]||arr[3];}
function wline(ctx,x1,x2,y,col){ctx.save();ctx.strokeStyle=col||'#b9b4c3';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x1,y);ctx.lineTo(x2,y);ctx.stroke();ctx.restore();}
function fitTxt(ctx,s,x,y,size,maxW,col,align,w){ctx.save();ctx.font=`${w||700} ${size}px ${FONT}`;const tw=ctx.measureText(PRV_UPPER?String(s).toUpperCase():s).width;ctx.restore();if(tw>maxW)size*=maxW/tw;txt(ctx,s,x,y,size,col||INK,align||'left',w||700);return size;}
// spajanje lijevo–desno
function matchSheet(ctx,f,L,Rr,drawL,drawR){const n=L.length,rh=(f.bottom-f.top)/n,cw=Math.min(560,(PW-2*M)/2-220);
  for(let i=0;i<n;i++){const y=f.top+i*rh+12,h=rh-24;card(ctx,M,y,cw,h,f.col,'#fff');drawL(L[i],M,y,cw,h);dotC(ctx,M+cw+40,y+h/2,f.col);
    card(ctx,PW-M-cw,y,cw,h,f.col,'#fff');drawR(Rr[i],PW-M-cw,y,cw,h);dotC(ctx,PW-M-cw-40,y+h/2,f.col);}}
// tablica razvrstavanja: redovi = stvari, stupci = skupine (dijete stavlja kvačicu)
function sortTable(ctx,f,items,groups,showWord,drawHead){const hh=190;const n=items.length;const iw=Math.min(560,PW-2*M-groups.length*200);const gw=(PW-2*M-iw)/groups.length;const rh=Math.min(n<=5?300:230,(f.bottom-f.top-hh-20)/n);
  groups.forEach((g,k)=>{const x=M+iw+k*gw;card(ctx,x+6,f.top,gw-12,hh-14,f.col,f.col+'14');if(drawHead)drawHead(g,x+gw/2,f.top+70,gw);else emoji(ctx,g.e,x+gw/2,f.top+68,80);fitTxt(ctx,g.w,x+gw/2,f.top+hh-40,30,gw-24,INK,'center');});
  items.forEach((it,i)=>{const y=f.top+hh+i*rh;ctx.save();ctx.fillStyle=i%2?'#fff':f.col+'0c';ctx.fillRect(M,y,PW-2*M,rh);ctx.restore();emoji(ctx,it.e,M+90,y+rh/2,Math.min(140,rh*0.7));if(showWord)fitTxt(ctx,it.w,M+180,y+rh/2+14,40,iw-200,INK,'left');
    groups.forEach((g,k)=>{ring(ctx,M+iw+k*gw+gw/2,y+rh/2,Math.min(56,rh*0.3),f.col);});});
  ctx.save();ctx.strokeStyle=f.col+'55';ctx.lineWidth=3;ctx.strokeRect(M,f.top+hh,PW-2*M,n*rh);ctx.restore();return f.top+hh+n*rh;}
// točno / netočno
function ynSheet(ctx,f,rows,labA,labB){const n=rows.length,rh=(f.bottom-f.top-80)/n;txt(ctx,labA,PW-M-250,f.top+50,30,'#2e9b57','center',700);txt(ctx,labB,PW-M-90,f.top+50,30,'#d33','center',700);
  rows.forEach((r_,i)=>{const y=f.top+80+i*rh;card(ctx,M,y+8,PW-2*M,rh-16,f.col,i%2?'#fff':f.col+'08');emoji(ctx,r_[0],M+75,y+rh/2,Math.min(90,rh*0.55));
    ctx.save();ctx.font=`700 ${Math.min(40,rh*0.24)}px ${FONT}`;const maxW=PW-2*M-500;const words=(PRV_UPPER?r_[1].toUpperCase():r_[1]).split(' ');let line='',lines=[];words.forEach(w=>{const t=line?line+' '+w:w;if(ctx.measureText(t).width>maxW&&line){lines.push(line);line=w;}else line=t;});lines.push(line);ctx.restore();
    const sz=Math.min(40,rh*0.24);lines.forEach((l,k)=>txt(ctx,l,M+150,y+rh/2+sz*0.35+(k-(lines.length-1)/2)*sz*1.25,sz,INK,'left',700));
    ring(ctx,PW-M-250,y+rh/2,Math.min(48,rh*0.3),'#2e9b57');ring(ctx,PW-M-90,y+rh/2,Math.min(48,rh*0.3),'#d33');});}
function ostaviPrimjer(ctx,f,y,t){card(ctx,M,y,PW-2*M,f.bottom-y,f.col,'#fff');txt(ctx,t,M+30,y+56,34,f.col,'left',700);}

// ===================== HRVATSKI JEZIK =====================
GENS.citajspoji={cat:'hrvatski',sub:'Čitanje',label:'Pročitaj i spoji',uciSlova:true,desc:'Riječi od naučenih slova: pročitaj riječ i spoji je sa sličicom.',params:[{key:'vel',label:'Slova',opts:[['velika','VELIKA tiskana'],['mala','mala tiskana'],['mix','izmiješano']],def:'velika'}],
 draw(ctx,o,r,p){const n=nOf(o,[0,3,4,5,6,7]);const ws=wordsLearned(o,r,n);const f=frame(ctx,'hrvatski','Pročitaj i spoji','Pročitaj riječ. Povuci crtu do prave sličice.',p);const rs=shuffle(r,ws);const cwS=Math.min(560,(PW-2*M)/2-220),hS=(f.bottom-f.top)/ws.length-24;let SZ=Math.min(90,hS*0.42);ctx.save();ctx.font=`700 100px ${FONT}`;ws.forEach(b=>{const t=ctx.measureText(b.w.toUpperCase()).width/100;SZ=Math.min(SZ,(cwS-40)/t);});ctx.restore();
  matchSheet(ctx,f,ws,rs,(b,x,y,w,h)=>{noteWord(b);const s=o.vel==='mala'||(o.vel==='mix'&&r()<0.5)?b.w:b.w.toUpperCase();txt(ctx,s,x+w/2,y+h/2+SZ*0.35,SZ,INK,'center',700);},(b,x,y,w,h)=>emoji(ctx,b.e,x+w/2,y+h/2,Math.min(w,h)*0.66));}};
GENS.dopunislovo={cat:'hrvatski',sub:'Čitanje',label:'Dopuni slovo',uciSlova:true,desc:'Sličica i riječ kojoj nedostaje slovo. Dijete zaokruži ili upiše slovo koje nedostaje.',params:[],
 draw(ctx,o,r,p){const R=o._raz;const n=nOf(o,[0,4,5,6,7,8]);const ws=wordsLearned(o,r,n,b=>b.g.length>=2);const f=frame(ctx,'hrvatski','Koje slovo nedostaje?',R<=2?'Pogledaj sličicu i reci riječ. Zaokruži slovo koje nedostaje.':'Upiši slovo koje nedostaje. Pazi: nekad nedostaju dva slova.',p);
  const s=learnedSet(o);const pool=s?[...s]:ALPHA;const rh=(f.bottom-f.top)/n;const maxG=Math.max(...ws.map(b=>b.g.length));const BS=Math.min(110,rh*0.6,(PW-2*M-760)/maxG-12);
  ws.forEach((b,i)=>{noteWord(b);const y=f.top+i*rh;card(ctx,M,y+8,PW-2*M,rh-16,f.col,i%2?'#fff':f.col+'08');emoji(ctx,b.e,M+90,y+rh/2,Math.min(120,rh*0.6));
    const G=b.g.map(g=>g.toUpperCase());const miss=new Set([ri(r,0,G.length-1)]);if(R>=4&&G.length>3)miss.add(ri(r,0,G.length-1));const bs=BS;let x=M+200;
    G.forEach((g,k)=>{if(miss.has(k))answerBox(ctx,x,y+rh/2-bs/2,bs,f.col);else txt(ctx,g,x+bs/2,y+rh/2+bs*0.3,bs*0.8,INK,'center',700);x+=bs+12;});
    if(R<=3){const ch=shuffle(r,[G[[...miss][0]],...shuffle(r,pool.filter(x=>!G.includes(x))).slice(0,R<=1?1:2)]);ch.forEach((c,k)=>{const cx=PW-M-80-k*120;ring(ctx,cx,y+rh/2,48,f.col,false);txt(ctx,c,cx,y+rh/2+20,56,INK,'center',700);});}});}};
GENS.rijecslika={cat:'hrvatski',sub:'Pisanje',label:'Napiši riječ uz sliku',uciSlova:true,desc:'Crtovlje uz svaku sličicu. Podrška: riječ se prati; prilagođeno: prvo slovo je napisano; osnovno: piše samo; daroviti: riječ i rečenica.',params:[],
 draw(ctx,o,r,p){const R=o._raz;const n=nOf(o,[0,4,6,6,8,6]);const ws=wordsLearned(o,r,n,b=>b.g.length<=7);const f=frame(ctx,'hrvatski','Napiši riječ',R<=1?'Reci što je na slici. Prati riječ na crtovlju.':R===2?'Prvo slovo je napisano. Dopiši riječ na crtovlje.':R>=5?'Napiši riječ, a ispod napiši rečenicu s tom riječi.':'Napiši riječ na crtovlje.',p);
  const cols=2,rows=Math.ceil(n/cols),cw=(PW-2*M)/cols,rh=(f.bottom-f.top)/rows;
  // jedna visina slova za cijeli list
  const lw=cw-80;let H=Math.min(R>=5?rh*0.16:rh*0.24,110);ctx.save();ctx.font=`700 100px ${FONT}`;ws.forEach(b=>{const t=ctx.measureText(b.w.toUpperCase()).width/100;H=Math.min(H,(lw-30)/t*capRatio());});ctx.restore();const S=H/capRatio();
  ws.forEach((b,i)=>{noteWord(b);const x=M+(i%cols)*cw,y=f.top+Math.floor(i/cols)*rh;card(ctx,x+8,y+8,cw-16,rh-16,f.col,'#fff');const pic=R>=5?rh*0.26:rh*0.36;emoji(ctx,b.e,x+cw/2,y+16+pic*0.6,pic);
    const W=b.w.toUpperCase();const lines=R>=5?[y+rh*0.62]:[y+rh*0.8];if(R>=5)lines.push(y+rh*0.93);
    lines.forEach((yb,k)=>{const yt=yb-H;guideLines(ctx,x+40,x+cw-40,yt,yb);ctx.save();ctx.beginPath();ctx.arc(x+52,k===0?yt:yt,7,0,7);ctx.fillStyle='#2a9d3a';ctx.fill();ctx.restore();
      if(k===0&&R<=1){ctx.save();ctx.font=`700 ${S}px ${FONT}`;traceGlyph(ctx,S,W,x+60,yb);ctx.restore();}
      if(k===0&&R===2){txt(ctx,b.g[0].toUpperCase(),x+60,yb,S,INK,'left',700);}});});}};
GENS.recenica={cat:'hrvatski',sub:'Čitanje',label:'Pročitaj i zaokruži',uciSlova:true,desc:'Kratka rečenica i tri sličice: dijete pročita i zaokruži pravu sličicu.',params:[],
 draw(ctx,o,r,p){const R=o._raz;const n=nOf(o,[0,4,5,6,6,7]);const T=R<=2?['{w}.','To je {w}.','Ovo je {w}.']:R<=3?['Ovo je {w}.','Gdje je {w}?','Tu je {w}.','Na slici je {w}.']:['Na stolu je {w}.','U kutiji je {w}.','Gdje je sada {w}?','Ovdje je moj {w}.'.replace(' moj',''),'Pogledaj, ovo je {w}!'];
  const ws=wordsLearned(o,r,n*3,b=>!PLURALIA.includes(b.w));const f=frame(ctx,'hrvatski','Pročitaj i zaokruži','Pročitaj rečenicu. Zaokruži sličicu o kojoj se govori.',p);const rh=(f.bottom-f.top)/n;
  const SEN=[...Array(n)].map((_,i)=>{let s=pick(r,T).replace('{w}',ws[i%ws.length].w);s=s[0].toUpperCase()+s.slice(1);return o.vel==='mala'?s:s.toUpperCase();});let SZ=Math.min(64,rh*0.32);ctx.save();ctx.font=`700 100px ${FONT}`;SEN.forEach(s=>{SZ=Math.min(SZ,(PW-2*M-760)/(ctx.measureText(PRV_UPPER?s.toUpperCase():s).width/100));});ctx.restore();
  for(let i=0;i<n;i++){const b=ws[i%ws.length];noteWord(b);const y=f.top+i*rh;card(ctx,M,y+8,PW-2*M,rh-16,f.col,i%2?'#fff':f.col+'08');
    txt(ctx,SEN[i],M+40,y+rh/2+SZ*0.35,SZ,INK,'left',700);
    const opts=shuffle(r,[b,ws[(i+n)%ws.length],ws[(i+2*n)%ws.length]]);opts.forEach((c,k)=>emoji(ctx,c.e,PW-M-100-k*230,y+rh/2,Math.min(130,rh*0.6)));}}};

// ===================== MATEMATIKA (dodatno) =====================
function rangeOf(o){const R=o._raz;if(R<=1)return 5;if(R===2)return 10;if(R>=4)return 20;return planDo();}
function dotsN(ctx,n,cx,cy,s,col){const per=5;for(let k=0;k<n;k++){const x=cx+((k%per)-(Math.min(n,per)-1)/2)*s*1.15,y=cy+(Math.floor(k/per)-(Math.ceil(n/per)-1)/2)*s*1.15;ctx.save();ctx.beginPath();ctx.arc(x,y,s/2,0,7);ctx.fillStyle=col;ctx.fill();ctx.restore();}}
GENS.usporedibr={cat:'matematika',sub:'Brojevi',label:'Veće, manje, jednako (<, >, =)',desc:'Usporedi brojeve i upiši znak. Podrška: s točkicama; daroviti: s računima.',params:[{key:'do',label:'Brojevi do',opts:[['','prema razini i mjesecu'],['5','5'],['10','10'],['20','20']],def:''}],
 draw(ctx,o,r,p){const R=o._raz;const max=+o.do||rangeOf(o);const n=nOf(o,[0,5,6,8,10,10]);const f=frame(ctx,'matematika','Veće, manje ili jednako?','Usporedi brojeve. U kućicu upiši znak <, > ili =. Kljun krokodila uvijek je otvoren prema većem broju.',p);
  emoji(ctx,'🐊',PW-M-90,f.top+40,80);txt(ctx,'3 < 5    5 > 3    4 = 4',PW-M-180,f.top+55,40,'#8a8496','right',700);const top=f.top+110;const cols=R>=4?2:1,rows=Math.ceil(n/cols),cw=(PW-2*M)/cols,rh=(f.bottom-top)/rows;
  for(let i=0;i<n;i++){const x=M+(i%cols)*cw,y=top+Math.floor(i/cols)*rh;let a=ri(r,0,max),b=r()<0.18?a:ri(r,0,max);if(b===a&&r()<0.7)b=ri(r,0,max);card(ctx,x+8,y+8,cw-16,rh-16,f.col,i%2?'#fff':f.col+'08');
    const sz=Math.min(90,rh*0.45);let A=String(a),B=String(b);if(R>=5&&r()<0.6){const k=ri(r,0,a);A=`${a-k} + ${k}`;}
    const ax=x+cw*0.25,bx=x+cw*0.75;txt(ctx,A,ax,y+rh/2+sz*0.35-(R<=1?20:0),sz,INK,'center',700);txt(ctx,B,bx,y+rh/2+sz*0.35-(R<=1?20:0),sz,INK,'center',700);answerBox(ctx,x+cw/2-sz*0.55,y+rh/2-sz*0.55-(R<=1?20:0),sz*1.1,f.col);
    if(R<=1){dotsN(ctx,a,ax,y+rh-48,22,'#7bb3ef');dotsN(ctx,b,bx,y+rh-48,22,'#f2a35e');}}}};
GENS.susjedi={cat:'matematika',sub:'Brojevi',label:'Prethodnik i sljedbenik',desc:'Koji broj je ispred, a koji iza? Daroviti: nizovi brojeva u koracima.',params:[{key:'do',label:'Brojevi do',opts:[['','prema razini i mjesecu'],['10','10'],['20','20']],def:''}],
 draw(ctx,o,r,p){const R=o._raz;const max=+o.do||Math.max(10,rangeOf(o));const n=nOf(o,[0,5,6,8,8,8]);const f=frame(ctx,'matematika','Susjedi brojeva','Upiši broj koji je ispred (prethodnik) i broj koji je iza (sljedbenik).',p);let top=f.top;
  if(R<=3){const W=PW-2*M,st=W/(max+1);for(let k=0;k<=max;k++){const x=M+st*k+st/2;ctx.save();ctx.beginPath();ctx.moveTo(x,top+30);ctx.lineTo(x,top+60);ctx.lineWidth=4;ctx.strokeStyle=INK;ctx.stroke();ctx.restore();txt(ctx,String(k),x,top+100,Math.min(36,st*0.7),INK,'center',700);}wline(ctx,M,PW-M,top+45,INK);top+=140;}
  const rh=(f.bottom-top)/n;for(let i=0;i<n;i++){const y=top+i*rh;card(ctx,M,y+8,PW-2*M,rh-16,f.col,i%2?'#fff':f.col+'08');const bs=Math.min(130,rh*0.6);
    if(R>=5&&i>=n/2){const st=pick(r,[2,3,5]),s0=ri(r,0,4);const seq=[0,1,2,3,4,5].map(k=>s0+k*st);const hide=new Set([ri(r,1,2),ri(r,3,5)]);seq.forEach((v,k)=>{const x=M+60+k*((PW-2*M-120)/6);if(hide.has(k))answerBox(ctx,x,y+rh/2-bs/2,bs,f.col);else txt(ctx,String(v),x+bs/2,y+rh/2+bs*0.3,bs*0.7,INK,'center',700);});continue;}
    const v=ri(r,1,max-1);const cx=PW/2;answerBox(ctx,cx-bs*2.2,y+rh/2-bs/2,bs,f.col);txt(ctx,String(v),cx,y+rh/2+bs*0.3,bs*0.8,INK,'center',700);answerBox(ctx,cx+bs*1.2,y+rh/2-bs/2,bs,f.col);}}};
function solid(ctx,t,cx,cy,s,col){ctx.save();ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.fillStyle=col;ctx.lineJoin='round';const h=s/2;
  if(t==='kugla'){ctx.beginPath();ctx.arc(cx,cy,h,0,7);ctx.fill();ctx.stroke();ctx.beginPath();ctx.ellipse(cx,cy,h,h*0.3,0,0,Math.PI);ctx.stroke();ctx.setLineDash([8,8]);ctx.beginPath();ctx.ellipse(cx,cy,h,h*0.3,0,Math.PI,2*Math.PI);ctx.stroke();}
  else if(t==='valjak'){const w=h*0.8,e=h*0.25;ctx.beginPath();ctx.moveTo(cx-w,cy-h+e);ctx.lineTo(cx-w,cy+h-e);ctx.ellipse(cx,cy+h-e,w,e,0,Math.PI,0,true);ctx.lineTo(cx+w,cy-h+e);ctx.ellipse(cx,cy-h+e,w,e,0,0,Math.PI,true);ctx.fill();ctx.stroke();ctx.beginPath();ctx.ellipse(cx,cy-h+e,w,e,0,0,7);ctx.stroke();}
  else if(t==='stozac'){const w=h*0.8,e=h*0.25;ctx.beginPath();ctx.moveTo(cx,cy-h);ctx.lineTo(cx-w,cy+h-e);ctx.ellipse(cx,cy+h-e,w,e,0,Math.PI,0,true);ctx.closePath();ctx.fill();ctx.stroke();}
  else{const kv=t==='kvadar';const w=kv?h*1.25:h*0.8,hh=kv?h*0.6:h*0.8,d=h*0.35;const x0=cx-w-d/2+d,y0=cy-hh+d/2;
    if(t==='piramida'){ctx.beginPath();ctx.moveTo(cx-h,cy+h*0.6);ctx.lineTo(cx+h*0.5,cy+h*0.75);ctx.lineTo(cx+h,cy+h*0.35);ctx.lineTo(cx,cy-h);ctx.closePath();ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(cx,cy-h);ctx.lineTo(cx+h*0.5,cy+h*0.75);ctx.stroke();ctx.restore();return;}
    ctx.beginPath();ctx.rect(cx-w-d/2,cy-hh+d/2,2*w,2*hh);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(cx-w-d/2,cy-hh+d/2);ctx.lineTo(cx-w+d/2,cy-hh-d/2);ctx.lineTo(cx+w+d/2,cy-hh-d/2);ctx.lineTo(cx+w-d/2,cy-hh+d/2);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.moveTo(cx+w+d/2,cy-hh-d/2);ctx.lineTo(cx+w+d/2,cy+hh-d/2);ctx.lineTo(cx+w-d/2,cy+hh+d/2);ctx.lineTo(cx+w-d/2,cy-hh+d/2);ctx.closePath();ctx.fill();ctx.stroke();}
  ctx.restore();}
const TIJELA=[['kugla','⚽','#ffd166'],['valjak','🥫','#7bb3ef'],['kocka','🎲','#f28b82'],['kvadar','📦','#a5d6a7'],['stozac','🍦','#ce93d8'],['piramida','⛺','#ffab91']];
GENS.tijela={cat:'matematika',sub:'Geometrija',label:'Geometrijska tijela',desc:'Spoji tijelo s predmetom iz svakodnevice. Prošireno i daroviti: napiši ime tijela.',params:[],
 draw(ctx,o,r,p){const R=o._raz;const T=shuffle(r,TIJELA).slice(0,R<=2?4:6);const f=frame(ctx,'matematika','Geometrijska tijela',R>=4?'Spoji tijelo i predmet istog oblika. Ispod tijela napiši kako se zove.':'Spoji tijelo i predmet istog oblika.',p);
  matchSheet(ctx,f,T,shuffle(r,T),(t,x,y,w,h)=>{const ss=Math.min(h*0.7,w*0.36,200);solid(ctx,t[0],x+w*0.3,y+h/2,ss,t[2]);if(R>=4)wline(ctx,x+w*0.6,x+w-30,y+h*0.7);else fitTxt(ctx,t[0]==='stozac'?'stožac':t[0],x+w*0.76,y+h*0.6,34,w*0.4,'#6d6878','center');},(t,x,y,w,h)=>emoji(ctx,t[1],x+w/2,y+h/2,Math.min(w,h)*0.62));}};
function plural(n,f){const a=n%10,b=n%100;return (a===1&&b!==11)?f[0]:(a>=2&&a<=4&&(b<12||b>14))?f[1]:f[2];}
const ZAD_STV=[['🍎',['jabuku','jabuke','jabuka']],['🍬',['bombon','bombona','bombona']],['🎈',['balon','balona','balona']],['🖍️',['bojicu','bojice','bojica']],['⭐',['naljepnicu','naljepnice','naljepnica']],['🐟',['ribicu','ribice','ribica']]];
GENS.zadaci={cat:'matematika',sub:'Zbrajanje i oduzimanje',label:'Zadaci riječima',desc:'Kratke priče s djetetovim imenom: nacrtaj, izračunaj i napiši odgovor. Podrška: sa sličicama.',params:[],
 draw(ctx,o,r,p){const R=o._raz;const max=rangeOf(o);const n=nOf(o,[0,3,4,4,5,5]);const name=(p&&p.name)||'Lara';let others=[];try{others=profiles.map(x=>x.name).filter(x=>x&&x!==name);}catch(e){}const fr=others[0]||'Sara';
  const f=frame(ctx,'matematika','Zadaci riječima',R<=2?'Roditelj pročita zadatak. Prebroji sličice, napiši račun i odgovor.':'Pročitaj zadatak. Napiši račun i odgovor.',p);const rh=(f.bottom-f.top)/n;
  for(let i=0;i<n;i++){const y=f.top+i*rh;card(ctx,M,y+8,PW-2*M,rh-16,f.col,i%2?'#fff':f.col+'08');const [e,fo]=pick(r,ZAD_STV);const plus=r()<0.55;let a=ri(r,plus?1:2,plus?max-1:max),b=plus?ri(r,1,max-a):ri(r,1,a-1);if(R>=5&&r()<0.5&&a+b<=max)b=b;
    let s;if(plus)s=pick(r,[`${name} ima ${a} ${plural(a,fo)}. ${fr} da još ${b}. Koliko sada ima ${name}?`,`Na stolu je ${a} ${plural(a,fo)}. Mama donese još ${b}. Koliko ih je sada?`]);else s=pick(r,[`${name} ima ${a} ${plural(a,fo)}. Pokloni ${b}. Koliko ${name} ima sada?`,`U košari je ${a} ${plural(a,fo)}. ${fr} uzme ${b}. Koliko ih je ostalo u košari?`]);
    if(R>=5&&plus&&r()<0.6){const c=ri(r,1,Math.max(1,max-a-b));if(a+b+c<=max){const q=s.lastIndexOf('. ');s=s.slice(0,q+1)+` Onda dobije još ${c}.`+s.slice(q+1);}}
    wrapText(ctx,s,M+30,y+56,PW-2*M-60,Math.min(40,rh*0.13),Math.min(50,rh*0.16),INK);
    if(R<=2){let x=M+40;for(let k=0;k<a;k++){emoji(ctx,e,x,y+rh*0.52,Math.min(60,rh*0.18));x+=Math.min(64,(PW-2*M)/(a+b+3));}x+=40;txt(ctx,plus?'+':'−',x,y+rh*0.56,60,f.col,'center',700);x+=50;for(let k=0;k<b;k++){emoji(ctx,e,x,y+rh*0.52,Math.min(60,rh*0.18));x+=Math.min(64,(PW-2*M)/(a+b+3));}}
    const bs=Math.min(90,rh*0.22);const by=y+rh*(R<=2?0.68:0.5);let x=M+40;['□','op','□','=','□'].forEach(k=>{if(k==='□'){answerBox(ctx,x,by,bs,f.col);x+=bs+20;}else{txt(ctx,k==='op'?'   ':k,x+20,by+bs*0.75,bs*0.8,INK,'center',700);if(k==='op'){ring(ctx,x+25,by+bs/2,bs*0.4,f.col);}x+=60;}});
    txt(ctx,'Odgovor:',x+40,by+bs*0.7,34,'#6d6878','left',700);wline(ctx,x+200,PW-M-40,by+bs*0.8);}}};
GENS.piktogram={cat:'matematika',sub:'Podatci',label:'Prebroji i upiši u tablicu',desc:'Prikupljanje podataka: prebroji sličice, upiši u tablicu i odgovori. Daroviti: usporedbe „za koliko više”.',params:[{key:'motiv',label:'Motiv',opts:MOTIF_OPTS,def:'auto'}],
 draw(ctx,o,r,p){const R=o._raz;const k=R<=1?3:4;const max=R<=1?5:R<=3?8:10;const ic=shuffle(r,(MOTIFS[o.motiv]&&MOTIFS[o.motiv].ikone)||COUNT_ICONS).slice(0,k);const cnt=ic.map(()=>ri(r,1,max));
  const f=frame(ctx,'matematika','Prebroji i upiši','Prebroji sličice iste vrste. Upiši broj u tablicu. Zatim oboji stupce: koliko sličica, toliko kvadratića.',p);const areaH=640;card(ctx,M,f.top,PW-2*M,areaH,f.col,'#fff');
  const pts=[];ic.forEach((e,i)=>{for(let j=0;j<cnt[i];j++){let x,y,t=0;do{x=ri(r,M+70,PW-M-70);y=ri(r,f.top+70,f.top+areaH-70);t++;}while(t<200&&pts.some(q=>Math.hypot(q[0]-x,q[1]-y)<120));pts.push([x,y]);emoji(ctx,e,x,y,90);}});
  const ty=f.top+areaH+40,cw=(PW-2*M)/k;ic.forEach((e,i)=>{const x=M+i*cw;emoji(ctx,e,x+cw/2,ty+60,90);answerBox(ctx,x+cw/2-55,ty+120,110,f.col);
    for(let j=0;j<max;j++){ctx.save();ctx.strokeStyle='#b9b4c3';ctx.lineWidth=3;ctx.strokeRect(x+cw/2-40,ty+300+(max-1-j)*(Math.min(64,(f.bottom-ty-420)/max)),80,Math.min(64,(f.bottom-ty-420)/max));ctx.restore();}});
  const qy=f.bottom-90;txt(ctx,R>=4?`Za koliko je više ${ic[0]} nego ${ic[1]}?`:'Čega ima najviše? Zaokruži u tablici.',M,qy+30,40,INK,'left',700);if(R>=4)answerBox(ctx,PW-M-120,qy-40,100,f.col);}};
const REDNI=['prvu','drugu','treću','četvrtu','petu','šestu','sedmu','osmu','devetu','desetu'];
GENS.redni={cat:'matematika',sub:'Brojevi',label:'Redni brojevi',desc:'Životinje u redu: zaokruži treću, oboji prvu i petu… Roditelj može čitati upute.',params:[],
 draw(ctx,o,r,p){const R=o._raz;const len=R<=1?5:R<=3?7:10;const n=nOf(o,[0,4,5,6,6,6]);const an=['🐶','🐱','🐰','🐻','🐸','🐷','🐵','🐔','🦊','🐮','🐯','🐨'];const f=frame(ctx,'matematika','Redni brojevi','Životinje stoje u redu i gledaju prema zastavici. Prva je ona najbliža zastavici. Pročitaj i učini.',p);const rh=(f.bottom-f.top)/n;
  for(let i=0;i<n;i++){const y=f.top+i*rh;card(ctx,M,y+8,PW-2*M,rh-16,f.col,i%2?'#fff':f.col+'08');const a=ri(r,0,len-1),b=ri(r,0,len-1);const t=R>=4&&a!==b?`Zaokruži ${REDNI[a]} i ${REDNI[b]} životinju.`:pick(r,[`Zaokruži ${REDNI[a]} životinju.`,`Oboji ${REDNI[a]} životinju.`]);
    txt(ctx,t,M+30,y+50,Math.min(38,rh*0.14),INK,'left',700);emoji(ctx,'🚩',M+60,y+rh*0.62,Math.min(70,rh*0.3));const st=(PW-2*M-160)/len;const row=shuffle(r,an);for(let k=0;k<len;k++)emoji(ctx,row[k],M+150+k*st+st/2,y+rh*0.62,Math.min(80,st*0.8,rh*0.32));}}};

// ===================== PRIRODA I DRUŠTVO =====================
const PID_D={
 zivo:{t:'Živo ili neživo?',u:'Za svaku sličicu označi je li živo ili neživo.',g:[{e:'🌱',w:'živo'},{e:'🪨',w:'neživo'}],it:[[0,'🐕','pas'],[0,'🌳','drvo'],[0,'🐟','riba'],[0,'🌷','cvijet'],[0,'🐦','ptica'],[0,'🧒','dijete'],[0,'🐞','bubamara'],[0,'🍄','gljiva'],[1,'🪨','kamen'],[1,'🚗','auto'],[1,'🪑','stolica'],[1,'⚽','lopta'],[1,'📕','knjiga'],[1,'☂️','kišobran'],[1,'🧸','medo'],[1,'🏠','kuća']]},
 osjetila:{t:'Pet osjetila',u:'Kojim osjetilom to doživljavaš? Označi.',g:[{e:'👁️',w:'vid'},{e:'👂',w:'sluh'},{e:'👃',w:'njuh'},{e:'👅',w:'okus'},{e:'✋',w:'dodir'}],it:[[0,'🌈','duga'],[0,'📺','crtić'],[1,'🔔','zvono'],[1,'🎵','pjesma'],[2,'🌹','ruža'],[2,'🧄','češnjak'],[3,'🍋','limun'],[3,'🍦','sladoled'],[4,'🦔','jež'],[4,'🧸','meki medo'],[4,'🧊','led']]},
 dobagodine:{t:'Godišnja doba',u:'Kada je to? Označi godišnje doba.',g:[{e:'🍂',w:'jesen'},{e:'⛄',w:'zima'},{e:'🌷',w:'proljeće'},{e:'☀️',w:'ljeto'}],it:[[0,'🍁','lišće pada'],[0,'🌰','kesten'],[0,'🎃','bundeva'],[0,'🍇','grožđe'],[1,'⛄','snjegović'],[1,'🧤','rukavice'],[1,'🛷','sanjke'],[1,'🧣','šal'],[2,'🐣','pile'],[2,'🦋','leptir'],[2,'🌸','cvjeta'],[2,'🐝','pčela'],[3,'🏖️','plaža'],[3,'🍉','lubenica'],[3,'🍦','sladoled'],[3,'🩴','japanke']]},
 dom:{t:'Moj dom',u:'U kojoj prostoriji to obično nalazimo? Označi.',g:[{e:'🍳',w:'kuhinja'},{e:'🛁',w:'kupaonica'},{e:'🛏️',w:'spavaća soba'},{e:'🛋️',w:'dnevni boravak'}],it:[[0,'🥄','žlica'],[0,'🫖','čajnik'],[0,'🍽️','tanjur'],[1,'🪥','četkica'],[1,'🧼','sapun'],[1,'🚿','tuš'],[2,'🛏️','krevet'],[2,'🧸','medo'],[2,'⏰','budilica'],[3,'🛋️','kauč'],[3,'📺','televizor'],[3,'🪴','biljka']]},
 dijelovidana:{t:'Dijelovi dana',u:'Kada se to događa? Označi dio dana.',g:[{e:'🌅',w:'jutro'},{e:'☀️',w:'podne'},{e:'🌇',w:'večer'},{e:'🌙',w:'noć'}],it:[[0,'🥣','doručak'],[0,'⏰','buđenje'],[0,'🏫','polazak u školu'],[1,'🍝','ručak'],[1,'🌞','sunce visoko'],[2,'🍽️','večera'],[2,'🛁','kupanje'],[2,'📖','priča za laku noć'],[3,'😴','spavanje'],[3,'🦉','sova je budna'],[3,'⭐','zvijezde']]},
 otpad:{t:'Razvrstaj otpad',u:'U koju kantu ide? Označi. Plava: papir. Žuta: plastika i metal. Zelena: staklo. Smeđa: biootpad.',g:[{c:'#2f7fd1',w:'papir'},{c:'#f2c200',w:'plastika i metal'},{c:'#2e9b57',w:'staklo'},{c:'#8d5a2b',w:'biootpad'}],it:[[0,'📰','novine'],[0,'📦','kutija'],[0,'📄','papir'],[1,'🧴','plastična boca'],[1,'🥫','limenka'],[1,'🥤','čaša od jogurta'],[2,'🍾','staklena boca'],[2,'🫙','staklenka'],[3,'🍌','kora banane'],[3,'🍎','ogrizak'],[3,'🥚','ljuska jajeta'],[3,'🍂','lišće']]},
 zdravo:{t:'Zdrava hrana',u:'Što je dobro jesti često, a što samo ponekad? Označi.',g:[{e:'😊',w:'jedem često'},{e:'🤏',w:'samo ponekad'}],it:[[0,'🍎','jabuka'],[0,'🥕','mrkva'],[0,'🥦','brokula'],[0,'🥛','mlijeko'],[0,'🍌','banana'],[0,'🐟','riba'],[0,'💧','voda'],[1,'🍬','bombon'],[1,'🍭','lizalica'],[1,'🍟','pomfrit'],[1,'🍩','krafna'],[1,'🥤','sok iz boce'],[1,'🍫','čokolada']]}};
Object.entries(PID_D).forEach(([id,d])=>{GENS[id]={cat:'pid',sub:'Razvrstavanje',label:d.t,desc:d.u,params:[],
 draw(ctx,o,r,p){const R=o._raz;const n=Math.min(d.it.length,nOf(o,[0,4,5,6,8,9]));const g=R<=1?d.g.slice(0,Math.min(d.g.length,d.g.length>2?3:2)):d.g;const pool=d.it.filter(x=>x[0]<g.length);
  const items=shuffle(r,pool).slice(0,n).map(x=>({e:x[1],w:x[2]}));const f=frame(ctx,'pid',d.t,d.u+(R<=2?' Roditelj može pročitati riječi.':''),p);
  const end=sortTable(ctx,f,items,g,R>=2,(gg,cx,cy,gw)=>{if(gg.c){ctx.save();ctx.fillStyle=gg.c;rrect(ctx,cx-45,cy-50,90,105,14);ctx.fill();ctx.fillRect(cx-55,cy-62,110,16);ctx.restore();}else emoji(ctx,gg.e,cx,cy,80);});
  if(R>=4&&f.bottom-end>230)ostaviPrimjer(ctx,f,end+30,R>=5?'Nacrtaj ili napiši još dva svoja primjera i reci zašto pripadaju tamo.':'Nacrtaj još jedan svoj primjer.');}};});
const YN_D={ponasanje:{t:'Lijepo ponašanje u školi',u:'Je li to dobro ponašanje? Oboji zeleni krug ako jest, a crveni ako nije.',rows:[['👋','Pozdravim učiteljicu kad uđem u razred.',1],['👂','Kad netko govori, slušam.',1],['✋','Dignem ruku kad želim nešto reći.',1],['🤝','Pomognem prijatelju kad mu je teško.',1],['🙏','Kažem molim i hvala.',1],['😠','Uzmem tuđu stvar bez pitanja.',0],['🏃','U razredu trčim i vičem.',0],['🗑️','Bacim papirić na pod.',0],['🧹','Pospremim svoj stol.',1]]},
 promet:{t:'Sigurno u prometu',u:'Je li to sigurno? Oboji zeleni krug ako jest, a crveni ako nije.',rows:[['🚸','Ulicu prelazim na pješačkom prijelazu.',1],['🚦','Kad je za pješake crveno, stojim i čekam.',1],['👀','Prije prelaska pogledam lijevo, desno i opet lijevo.',1],['🚗','U autu sjedim u autosjedalici i vežem pojas.',1],['🚲','Kad vozim bicikl, nosim kacigu.',1],['⚽','Igram se loptom na cesti.',0],['🏃','Pretrčim cestu bez gledanja.',0],['📱','Dok prelazim cestu, gledam u mobitel.',0],['🧥','Navečer nosim nešto svijetlo da me vozači vide.',1]]}};
Object.entries(YN_D).forEach(([id,d])=>{GENS[id]={cat:'pid',sub:'Pravila i sigurnost',label:d.t,desc:d.u,params:[],
 draw(ctx,o,r,p){const n=nOf(o,[0,4,5,7,8,9]);const f=frame(ctx,'pid',d.t,d.u+(o._raz<=2?' Roditelj čita rečenice.':''),p);let top=f.top;
  if(id==='promet'){const cx=PW-M-120;ctx.save();rrect(ctx,cx-70,top,140,260,30);ctx.fillStyle='#3a3a44';ctx.fill();ctx.restore();ring(ctx,cx,top+70,48,'#fff',false);ring(ctx,cx,top+190,48,'#fff',false);txt(ctx,'Oboji: crveno = stoj, zeleno = idi.',M,top+140,38,INK,'left',700);top+=290;}
  ynSheet(ctx,Object.assign({},f,{top}),shuffle(r,d.rows).slice(0,n),'da','ne');}};});
GENS.dani={cat:'pid',sub:'Vrijeme',label:'Dani u tjednu',desc:'Koji je dan prije, a koji poslije? Podrška: dani su napisani gore kao pomoć.',params:[],
 draw(ctx,o,r,p){const R=o._raz;const D=['ponedjeljak','utorak','srijeda','četvrtak','petak','subota','nedjelja'];const n=nOf(o,[0,4,5,6,7,7]);const f=frame(ctx,'pid','Dani u tjednu','Napiši koji dan dolazi prije, a koji poslije.',p);let top=f.top;
  if(R<=3){const cw=(PW-2*M)/7;const C=['#f28b82','#fbbc04','#fff475','#ccff90','#a7ffeb','#aecbfa','#d7aefb'];D.forEach((d,i)=>{ctx.save();rrect(ctx,M+i*cw+4,top,cw-8,110,20);ctx.fillStyle=C[i];ctx.fill();ctx.restore();fitTxt(ctx,d,M+i*cw+cw/2,top+68,30,cw-20,INK,'center');});top+=150;}
  const rh=(f.bottom-top)/n;for(let i=0;i<n;i++){const y=top+i*rh;card(ctx,M,y+8,PW-2*M,rh-16,f.col,i%2?'#fff':f.col+'08');const k=ri(r,1,5);const sz=Math.min(44,rh*0.25);
    wline(ctx,M+40,M+440,y+rh*0.62);fitTxt(ctx,D[k],PW/2,y+rh*0.6,sz,420,INK,'center');wline(ctx,PW-M-440,PW-M-40,y+rh*0.62);txt(ctx,'prije',M+240,y+rh*0.85,26,'#8a8496','center',700);txt(ctx,'poslije',PW-M-240,y+rh*0.85,26,'#8a8496','center',700);}
  if(R>=5)txt(ctx,'Izazov: koji je dan bio prekjučer, ako je danas petak? ______________',M,f.bottom+40,30,f.col,'left',700);}};
GENS.obitelj={cat:'pid',sub:'Ja i drugi',label:'Moja obitelj',desc:'Okviri za crtanje članova obitelji i pisanje imena. Daroviti: rečenica o obitelji.',params:[],
 draw(ctx,o,r,p){const R=o._raz;const f=frame(ctx,'pid','Moja obitelj','Nacrtaj članove svoje obitelji i napiši njihova imena.',p);const L=['mama','tata','ja','brat ili sestra','baka','djed'];const cols=3,rows=2;const cw=(PW-2*M)/cols,rh=(f.bottom-f.top-(R>=4?300:0))/rows;
  L.forEach((l,i)=>{const x=M+(i%cols)*cw,y=f.top+Math.floor(i/cols)*rh;card(ctx,x+10,y+10,cw-20,rh-20,f.col,'#fff');txt(ctx,l,x+cw/2,y+rh-90,30,'#8a8496','center',700);wline(ctx,x+40,x+cw-40,y+rh-40);});
  if(R>=4){const y=f.bottom-280;txt(ctx,'Napiši rečenicu o svojoj obitelji:',M,y+40,36,f.col,'left',700);[110,190,260].forEach(d=>wline(ctx,M,PW-M,y+d));}}};

// ===================== ENGLESKI =====================
const ENG={colours:{n:'Boje (colours)',it:[['red','#e53935'],['blue','#1e88e5'],['yellow','#fdd835'],['green','#43a047'],['orange','#fb8c00'],['pink','#f48fb1'],['purple','#8e24aa'],['brown','#795548'],['black','#212121'],['white','#ffffff']]},
 numbers:{n:'Brojevi (numbers)',it:[['one','1'],['two','2'],['three','3'],['four','4'],['five','5'],['six','6'],['seven','7'],['eight','8'],['nine','9'],['ten','10']]},
 animals:{n:'Životinje (animals)',it:[['cat','🐱'],['dog','🐶'],['fish','🐟'],['bird','🐦'],['cow','🐮'],['pig','🐷'],['duck','🦆'],['horse','🐴'],['frog','🐸'],['mouse','🐭'],['lion','🦁'],['monkey','🐵']]},
 family:{n:'Obitelj (family)',it:[['mum','👩'],['dad','👨'],['baby','👶'],['grandma','👵'],['grandpa','👴'],['sister','👧'],['brother','👦']]},
 toys:{n:'Igračke (toys)',it:[['ball','⚽'],['doll','🪆'],['teddy','🧸'],['car','🚗'],['kite','🪁'],['train','🚂'],['robot','🤖'],['balloon','🎈']]},
 food:{n:'Hrana (food)',it:[['apple','🍎'],['banana','🍌'],['milk','🥛'],['bread','🍞'],['cake','🍰'],['egg','🥚'],['orange','🍊'],['ice cream','🍦'],['pizza','🍕']]},
 school:{n:'Škola (school)',it:[['pencil','✏️'],['book','📕'],['bag','🎒'],['crayon','🖍️'],['scissors','✂️'],['ruler','📏'],['glue','🧴'],['teacher','👩‍🏫']]},
 body:{n:'Tijelo (body)',it:[['eye','👁️'],['ear','👂'],['nose','👃'],['mouth','👄'],['hand','✋'],['foot','🦶'],['leg','🦵'],['hair','💇']]}};
const P_ENG={key:'tema',label:'Tema',opts:[['mix','Svaki put druga'],...Object.entries(ENG).map(([k,v])=>[k,v.n])],def:'mix'};
function engPic(ctx,it,cx,cy,s,t){if(t==='colours'){ctx.save();ctx.beginPath();ctx.arc(cx,cy,s*0.42,0,7);ctx.fillStyle=it[1];ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.stroke();ctx.restore();}else if(t==='numbers'){txt(ctx,it[1],cx,cy+s*0.32,s*0.9,INK,'center',700);}else emoji(ctx,it[1],cx,cy,s*0.85);}
function engTema(o,r){return o.tema&&o.tema!=='mix'?o.tema:pick(r,Object.keys(ENG));}
GENS.engspoji={cat:'engleski',sub:'Riječi',label:'Match: word and picture',desc:'Spoji englesku riječ i sličicu. Teme: boje, brojevi, životinje, obitelj, igračke, hrana, škola, tijelo.',params:[P_ENG],
 draw(ctx,o,r,p){const t=engTema(o,r);const n=Math.min(ENG[t].it.length,nOf(o,[0,3,4,5,6,7]));const it=shuffle(r,ENG[t].it).slice(0,n);const f=frame(ctx,'engleski','Match! – '+ENG[t].n,'Read and match. Pročitaj (ili poslušaj) riječ i spoji je sa sličicom.',p);
  matchSheet(ctx,f,it,shuffle(r,it),(x_,x,y,w,h)=>fitTxt(ctx,x_[0],x+w/2,y+h/2+h*0.12,Math.min(80,h*0.4),w-40,INK,'center'),(x_,x,y,w,h)=>engPic(ctx,x_,x+w/2,y+h/2,Math.min(w,h)*0.75,t));}};
GENS.engslusaj={cat:'engleski',sub:'Slušanje',label:'Listen and circle',desc:'Roditelj kaže riječ na engleskom (piše sitno ispod), dijete zaokruži sličicu.',params:[P_ENG],
 draw(ctx,o,r,p){const t=engTema(o,r);const n=nOf(o,[0,4,5,6,7,8]);const f=frame(ctx,'engleski','Listen and circle – '+ENG[t].n,'Listen and circle. Roditelj kaže riječ (piše sitno lijevo), a dijete zaokruži pravu sličicu.',p);const rh=(f.bottom-f.top)/n;
  for(let i=0;i<n;i++){const y=f.top+i*rh;card(ctx,M,y+8,PW-2*M,rh-16,f.col,i%2?'#fff':f.col+'08');const three=shuffle(r,ENG[t].it).slice(0,3);const ans=pick(r,three);txt(ctx,`${i+1}. (${ans[0]})`,M+30,y+rh/2+10,26,'#a59fb0','left',700);
    three.forEach((x_,k)=>engPic(ctx,x_,M+520+k*330,y+rh/2,Math.min(150,rh*0.7),t));}}};

// ===================== IZAZOVI ZA DAROVITE =====================
function sudCount(g,lim){const a=g.slice();const ok=(i,v)=>{const rr=i>>2,cc=i&3;for(let k=0;k<4;k++){if(a[rr*4+k]===v||a[k*4+cc]===v)return false;}const br=rr&2,bc=cc&2;for(let x=0;x<2;x++)for(let y=0;y<2;y++)if(a[(br+x)*4+bc+y]===v)return false;return true;};let n=0;
  (function go(i){if(n>=lim)return;while(i<16&&a[i]!=null)i++;if(i===16){n++;return;}for(let v=0;v<4;v++)if(ok(i,v)){a[i]=v;go(i+1);a[i]=null;}})(0);return n;}
function latin4(r){let g=[[0,1,2,3],[2,3,0,1],[1,0,3,2],[3,2,1,0]];if(r()<0.5)g=[g[1],g[0],g[2],g[3]];if(r()<0.5)g=[g[0],g[1],g[3],g[2]];if(r()<0.5)g=[g[2],g[3],g[0],g[1]];if(r()<0.5)g=g.map(row=>[row[1],row[0],row[2],row[3]]);if(r()<0.5)g=g.map(row=>[row[2],row[3],row[0],row[1]]);const pm=shuffle(r,[0,1,2,3]);return g.map(row=>row.map(v=>pm[v]));}
GENS.sudoku={cat:'izazovi',sub:'Logika',label:'Sudoku sa sličicama 4×4',desc:'U svakom redu, stupcu i kvadratu svaka sličica jednom. Što viša razina, više praznih polja.',params:[{key:'motiv',label:'Motiv',opts:MOTIF_OPTS,def:'auto'}],
 draw(ctx,o,r,p){const R=o._raz;const f=frame(ctx,'izazovi','Sudoku','U svakom redu, svakom stupcu i svakom debelom kvadratu mora biti svaka sličica točno jednom. Nacrtaj ili upiši što nedostaje.',p);const ic=shuffle(r,(MOTIFS[o.motiv]&&MOTIFS[o.motiv].ikone)||COUNT_ICONS).slice(0,4);
  const holes=[0,4,5,6,8,10][R]||6;const GS=Math.min((f.bottom-f.top-100)/2,900);[0,1].forEach(k=>{const g=latin4(r);const flat=g.flat();const cells=flat.slice();const hide=new Set();for(const i of shuffle(r,[...Array(16).keys()])){if(hide.size>=holes+k*2)break;cells[i]=null;if(sudCount(cells,2)===1)hide.add(i);else cells[i]=flat[i];}const x0=PW/2-GS/2,y0=f.top+30+k*(GS+60),cs=GS/4;
    for(let i=0;i<16;i++){const rr=Math.floor(i/4),cc=i%4;const x=x0+cc*cs,y=y0+rr*cs;ctx.save();ctx.strokeStyle='#b9b4c3';ctx.lineWidth=3;ctx.strokeRect(x,y,cs,cs);ctx.restore();if(!hide.has(i))emoji(ctx,ic[g[rr][cc]],x+cs/2,y+cs/2,cs*0.66);}
    ctx.save();ctx.strokeStyle=f.col;ctx.lineWidth=10;ctx.strokeRect(x0,y0,4*cs,4*cs);ctx.beginPath();ctx.moveTo(x0+2*cs,y0);ctx.lineTo(x0+2*cs,y0+4*cs);ctx.moveTo(x0,y0+2*cs);ctx.lineTo(x0+4*cs,y0+2*cs);ctx.stroke();ctx.restore();});}};
GENS.piramida={cat:'izazovi',sub:'Računanje',label:'Zbrojne piramide',desc:'Svaka cigla je zbroj dviju ispod nje. Daroviti: nedostaju i donje cigle.',params:[],
 draw(ctx,o,r,p){const R=o._raz;const max=R<=2?10:20;const f=frame(ctx,'izazovi','Zbrojne piramide','Broj u cigli je zbroj dvaju brojeva ispod nje. Upiši brojeve koji nedostaju.',p);const cw=(PW-2*M)/2,rh=(f.bottom-f.top)/2;
  for(let q=0;q<4;q++){const ox=M+(q%2)*cw,oy=f.top+Math.floor(q/2)*rh;let a,b,c;do{a=ri(r,0,max/2);b=ri(r,0,max/2);c=ri(r,0,max/2);}while(a+2*b+c>max);const L=[[a,b,c],[a+b,b+c],[a+2*b+c]];
    const hide=new Set(R>=5?['0,'+ri(r,0,2),'1,'+ri(r,0,1)]:['2,0',...(R>=4?['1,'+ri(r,0,1)]:[])]);const bw=Math.min(260,cw/3.2),bh=bw*0.62;
    L.forEach((row,lv)=>row.forEach((v,k)=>{const x=ox+cw/2-row.length*bw/2+k*bw,y=oy+rh/2+bh*1.5-(lv+1)*bh;ctx.save();ctx.fillStyle=hide.has(lv+','+k)?'#fff':'#ffe0b2';ctx.strokeStyle=INK;ctx.lineWidth=4;ctx.fillRect(x,y,bw,bh);ctx.strokeRect(x,y,bw,bh);ctx.restore();if(!hide.has(lv+','+k))txt(ctx,String(v),x+bw/2,y+bh*0.7,bh*0.55,INK,'center',700);}));}}};
GENS.zagonetke={cat:'izazovi',sub:'Računanje',label:'Brojevne zagonetke sa sličicama',desc:'Svaka sličica ima svoju vrijednost: otkrij koliko vrijedi.',params:[],
 draw(ctx,o,r,p){const R=o._raz;const f=frame(ctx,'izazovi','Koliko vrijedi sličica?','Ista sličica uvijek ima isti broj. Otkrij koliko vrijedi svaka sličica.',p);const n=4,rh=(f.bottom-f.top)/n;
  for(let i=0;i<n;i++){const y=f.top+i*rh;card(ctx,M,y+10,PW-2*M,rh-20,f.col,i%2?'#fff':f.col+'08');const [e1,e2]=shuffle(r,COUNT_ICONS);const a=ri(r,1,R>=5?9:5),b=ri(r,1,R>=5?9:5);
    const L=[[`${e1} + ${e1} = ${2*a}`],[`${e1} + ${e2} = ${a+b}`]];if(R>=5)L.push([`${e2} − ${e1} = ${b-a}`]);const sz=Math.min(84,rh*0.2);L.forEach((l,k)=>txt(ctx,l[0],M+60,y+70+k*sz*1.5,sz,INK,'left',700));
    [e1,e2].forEach((e,k)=>{const x=PW-M-520+k*260;emoji(ctx,e,x,y+rh/2,80);txt(ctx,'=',x+70,y+rh/2+22,60,INK,'center',700);answerBox(ctx,x+100,y+rh/2-50,100,f.col);});}}};
GENS.simetrija={cat:'izazovi',sub:'Prostor',label:'Simetrija: dovrši sliku',desc:'Lijeva polovica je obojena: oboji desnu kao u ogledalu.',params:[],
 draw(ctx,o,r,p){const R=o._raz;const N=R<=2?6:R<=3?8:10;const f=frame(ctx,'izazovi','Kao u ogledalu','Crvena crta je ogledalo. Oboji kvadratiće na desnoj strani tako da slika bude ista kao lijeva.',p);const S=Math.min(PW-2*M-200,(f.bottom-f.top-80)/2);const cs=S/N;const cols=['#f28b82','#7bb3ef','#ffd166','#a5d6a7'];
  [0,1].forEach(k=>{const x0=PW/2-S/2,y0=f.top+20+k*(S+60);const col=cols[ri(r,0,3)];for(let rr=0;rr<N;rr++)for(let cc=0;cc<N;cc++){const x=x0+cc*cs,y=y0+rr*cs;if(cc<N/2&&r()<0.45){ctx.save();ctx.fillStyle=col;ctx.fillRect(x,y,cs,cs);ctx.restore();}ctx.save();ctx.strokeStyle='#c9c4d3';ctx.lineWidth=2;ctx.strokeRect(x,y,cs,cs);ctx.restore();}
    ctx.save();ctx.strokeStyle='#d33';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(x0+S/2,y0-15);ctx.lineTo(x0+S/2,y0+S+15);ctx.stroke();ctx.restore();});}};
const ULJEZ=[['🍎','🍌','🍐','🍇','🥕'],['🐶','🐱','🐰','🐹','🚗'],['🚗','🚌','🚲','🚂','🌳'],['🌷','🌻','🌹','🌼','🐟'],['⚽','🏀','🎾','🏐','🍪'],['🐟','🐬','🐙','🦀','🐄'],['✏️','📕','🎒','🖍️','🍕'],['☀️','🌙','⭐','☁️','👟'],['🧤','🧣','🧢','👢','🐸'],['🥛','💧','🧃','☕','🧸']];
GENS.uljez={cat:'izazovi',sub:'Logika',label:'Što ne pripada?',desc:'Četiri stvari pripadaju zajedno, jedna ne. Daroviti: objasni zašto.',params:[],
 draw(ctx,o,r,p){const R=o._raz;const n=nOf(o,[0,4,5,6,6,6]);const f=frame(ctx,'izazovi','Što ne pripada?',R>=5?'Prekriži ono što ne pripada. Napiši zašto.':'Prekriži ono što ne pripada ostalima.',p);const rh=(f.bottom-f.top)/n;const sets=shuffle(r,ULJEZ);
  for(let i=0;i<n;i++){const y=f.top+i*rh;card(ctx,M,y+8,PW-2*M,rh-16,f.col,i%2?'#fff':f.col+'08');const s=sets[i%sets.length];const four=shuffle(r,s.slice(0,4)).slice(0,R<=1?3:4);const row=shuffle(r,[...four,s[4]]);const st=(PW-2*M)/row.length;
    row.forEach((e,k)=>emoji(ctx,e,M+st*k+st/2,y+(R>=5?rh*0.4:rh/2),Math.min(110,rh*(R>=5?0.45:0.6))));if(R>=5){txt(ctx,'Zašto?',M+30,y+rh*0.85,28,'#8a8496','left',700);wline(ctx,M+140,PW-M-30,y+rh*0.86);}}}};

// ---------- kategorije Jurka Prvaša ----------
(function(){if(JURKO_MODE){JURKO_KATEGORIJE();return;}const H=['crte','put','labirint','slova','slovaspoji','rijeci','ime','citajspoji','dopunislovo','rijecslika','recenica','rime','slogovi','recenice','slagalica','prviglas','srednjiglas','zadnjiglas','sinteza','brojglasova','fotokartice'];
  const Mt=['brojke','brojanje','kolicina','brojevna','usporedi','usporedibr','susjedi','redni','zbrajanje','oduzimanje','racunam','zadaci','desetice','novac','sat','nizovi','oblici','tijela','piktogram'];
  const subs={crte:'Predvježbe pisanja',put:'Predvježbe pisanja',labirint:'Predvježbe pisanja',slova:'Slova',slovaspoji:'Slova',rijeci:'Pisanje',ime:'Pisanje',rime:'Glasovi i slogovi',slogovi:'Glasovi i slogovi',recenice:'Glasovi i slogovi',slagalica:'Čitanje',prviglas:'Glasovi i slogovi',srednjiglas:'Glasovi i slogovi',zadnjiglas:'Glasovi i slogovi',sinteza:'Glasovi i slogovi',brojglasova:'Glasovi i slogovi',fotokartice:'Čitanje',
    brojke:'Brojevi',brojanje:'Brojevi',kolicina:'Brojevi',brojevna:'Brojevi',usporedi:'Brojevi',zbrajanje:'Zbrajanje i oduzimanje',oduzimanje:'Zbrajanje i oduzimanje',racunam:'Zbrajanje i oduzimanje',desetice:'Brojevi',novac:'Mjerenje i novac',sat:'Mjerenje i novac',nizovi:'Geometrija',oblici:'Geometrija'};
  H.forEach(k=>{if(GENS[k]){GENS[k].cat='hrvatski';if(subs[k])GENS[k].sub=subs[k];}});Mt.forEach(k=>{if(GENS[k]){GENS[k].cat='matematika';if(subs[k])GENS[k].sub=subs[k];}});
  if(GENS.sat)GENS.sat.label='Koliko je sati? (izazov)';
  const P=['ponasanje','obitelj','dom','zivo','osjetila','dobagodine','dani','dijelovidana','promet','otpad','zdravo'];const E=['engspoji','engslusaj'];const Z=['sudoku','piramida','zagonetke','simetrija','uljez'];
  const IZ=Object.keys(GENS).filter(k=>GENS[k].cat==='izgovor');const B=Object.keys(GENS).filter(k=>GENS[k].cat==='bojanje');
  const order=[...H.filter(k=>GENS[k]),...Mt.filter(k=>GENS[k]),...P,...E,...IZ,...Z,...B];const all=Object.assign({},GENS);Object.keys(GENS).forEach(k=>delete GENS[k]);order.forEach(k=>{if(all[k])GENS[k]=all[k];});Object.keys(all).forEach(k=>{if(!GENS[k])GENS[k]=all[k];});
  CATS.length=0;CATS.push(['hrvatski','Hrvatski jezik','Slova, čitanje, pisanje, glasovi i slogovi'],['matematika','Matematika','Brojevi do 20, računanje, geometrija, podatci i novac'],['pid','Priroda i društvo','Razvrstavanje, vrijeme, obitelj, promet, zdravlje'],['engleski','Engleski','Riječi i slušanje po temama'],['izgovor','Izgovor','Vježbe glasova i Jurkov otok glasova'],['izazovi','Izazovi za darovite','Logika, sudoku, piramide, simetrija'],['bojanje','Bojanke','Bojanka od bilo koje riječi ili fotografije']);
  wrapAllGens();})();

function JURKO_KATEGORIJE(){CAT_COL.svijet='#14a37f';CAT_COL.izazovi='#e09a00';
  ['citajspoji','recenica','dopunislovo','engspoji','engslusaj','zadaci'].forEach(k=>delete GENS[k]);
  if(GENS.rijecslika){GENS.rijecslika.cat='pisanje';GENS.rijecslika.sub='Slova';}
  ['usporedibr','susjedi','tijela','piktogram','redni'].forEach(k=>{if(GENS[k]){GENS[k].cat='racunanje';GENS[k].sub=GENS[k].sub==='Geometrija'?'Nizovi i oblici':'Brojevi i podatci';}});
  Object.keys(GENS).forEach(k=>{if(GENS[k].cat==='pid'){GENS[k].cat='svijet';}});
  const order=Object.keys(GENS);const cats=['bojanje','pisanje','racunanje','svijet','izgovor','izazovi'];const all=Object.assign({},GENS);Object.keys(GENS).forEach(k=>delete GENS[k]);cats.forEach(c=>order.filter(k=>all[k].cat===c).forEach(k=>GENS[k]=all[k]));order.forEach(k=>{if(!GENS[k])GENS[k]=all[k];});
  const keep=CATS.filter(c=>['bojanje','pisanje','racunanje','izgovor'].includes(c[0]));CATS.length=0;CATS.push(...keep.filter(c=>c[0]!=='izgovor'),['svijet','Svijet oko nas','Životinje, godišnja doba, dom, promet, zdravlje'],...keep.filter(c=>c[0]==='izgovor'),['izazovi','Mozgalice','Logika, sudoku, simetrija, uljez']);
  wrapAllGens();}
