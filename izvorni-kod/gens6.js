// ===== Jurko: izgovor i čitanje (više vježbi), 1. razred, zvuk riječi =====

// ---------- riječi koje se crtaju na listiću (za gumb „Poslušaj”) ----------
let CUR_WORDS=[];
function noteWord(b){if(b&&b.w&&!CUR_WORDS.some(x=>x.w===b.w))CUR_WORDS.push({w:b.w,syl:b.syl||syllabify(b.w),g:b.g||glasovi(b.w),e:b.e||''});}
function cardPic(ctx,b,x,y,w,h,col,caption=true){noteWord(b);ctx.save();rrect(ctx,x,y,w,h,30);ctx.fillStyle='#fff';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=col+'66';ctx.stroke();ctx.restore();emoji(ctx,b.e,x+w/2,y+h*0.42,Math.min(w,h)*0.5);if(caption)txt(ctx,b.w,x+w/2,y+h*0.84,Math.max(20,Math.min(34,h*0.12)),GREY,'center',700);}
function picCard(ctx,b,x,y,w,h,col,opt){noteWord(b);opt=opt||{};card(ctx,x,y,w,h,col,opt.fill);const cap=opt.caption!==false;const ih=cap?h*0.7:h;
  if(b.e)emoji(ctx,b.e,x+w/2,y+ih*0.52,Math.min(w,ih)*0.62);else{txt(ctx,b.w[0].toUpperCase(),x+w/2,y+ih*0.7,Math.min(w,ih)*0.55,col,'center',700);}
  if(cap)txt(ctx,b.w,x+w/2,y+h-Math.max(14,h*0.08),Math.max(20,Math.min(34,h*0.13)),'#6d6878','center',700);}

// ---------- redoslijed slova u 1. razredu ----------
const LEARN_ORDER=['I','O','A','U','E','M','N','L','S','J','T','P','R','V','K','D','Z','B','G','C','Š','Č','H','Ž','Ć','F','LJ','NJ','DŽ','Đ'];
const P_DOSLOVA={key:'doslova',label:'Naučena slova (1. razred)',opts:[['','Sva slova'],...LEARN_ORDER.slice(4).map((L,i)=>[L,`do ${L}: ${LEARN_ORDER.slice(0,i+5).join(' ')}`])],def:''};
const P_NAUCENA={key:'naucena',label:'Ili upišite naučena slova',type:'text',hint:'npr. I O A U E M N S',def:''};
function learnedSet(o){if(o.naucena&&String(o.naucena).trim()){const s=String(o.naucena).toUpperCase().split(/[\s,;]+/).filter(x=>ALPHA.includes(x));if(s.length)return new Set(s);}
  if(o.doslova){const i=LEARN_ORDER.indexOf(o.doslova);if(i>=0)return new Set(LEARN_ORDER.slice(0,i+1));}return null;}
function learnedOk(o){const s=learnedSet(o);if(!s)return ()=>true;return b=>b.g.every(g=>s.has(g.toUpperCase()));}
function wordsOf(o,r,filter){const lf=learnedOk(o);const fl=b=>(filter?filter(b):true)&&lf(b);const own=customWords(o).filter(filter||(()=>true));let rest=shuffle(r,BANK.filter(fl).filter(b=>!own.some(x=>x.w===b.w)));
  if(own.length+rest.length<4){const s=learnedSet(o);const more=shuffle(r,BANK.filter(b=>(filter?filter(b):true)&&(!s||s.has(b.g[0].toUpperCase()))&&!rest.includes(b)));rest=rest.concat(more);}if(!own.length&&!rest.length)rest=shuffle(r,BANK.filter(filter||(()=>true)));return [...own,...rest];}
const P_BROJ={key:'broj',label:'Broj sličica na listiću',opts:[2,3,4,5,6,7,8,9,10].map(n=>[String(n),String(n)]),def:'8'};
function gridFor(n,area){const cols=n<=3?1:2;const rows=Math.ceil(n/cols);return {cols,rows,cw:area.w/cols,rh:area.h/rows};}
function addParams(id,ps){const g=GENS[id];if(!g)return;ps.forEach(p=>{if(!g.params.some(q=>q.key===p.key))g.params.push(p);});}

// glasGrid s brojem sličica i naučenim slovima
function glasGrid(ctx,o,r,p,title,instr,fill,filter){const f=frame(ctx,'izgovor',title,instr,p);const n=+o.broj||8;const G=gridFor(n,{w:PW-2*M,h:f.bottom-f.top});const words=wordsOf(o,r,filter||(b=>b.e||b.own));
  for(let i=0;i<n;i++){const c=i%G.cols,rw=Math.floor(i/G.cols);const x=M+c*G.cw,y=f.top+rw*G.rh;const b=words[i%words.length];const pw=Math.min(G.cols===1?420:330,G.rh*1.1);picCard(ctx,b,x+12,y+12,pw,G.rh-24,f.col);fill(b,x+pw+40,y,G.cw-pw-50,G.rh,f);}}
['prviglas','zadnjiglas'].forEach(id=>addParams(id,[P_BROJ,P_DOSLOVA]));
function letterOpts(ctx,r,g,x,y,w,h){const opts=shuffle(r,[g,...shuffle(r,ALPHA.filter(a=>a!==g&&a.length===1)).slice(0,2)]);const s=Math.min(110,h*0.42,w/4);opts.forEach((v,k)=>{const cx=x+w*(k+0.5)/3;ctx.save();ctx.beginPath();ctx.arc(cx,y+h/2,Math.min(s*0.75,w/6-8),0,7);ctx.fillStyle=['#fff3d6','#e7f3ff','#ffe8ec'][k];ctx.fill();ctx.restore();txt(ctx,v,cx,y+h/2+s*0.36,s,INK,'center',700);});}
GENS.prviglas.draw=function(ctx,o,r,p){glasGrid(ctx,o,r,p,'Prvi glas','Imenuj sličicu. Koji glas čuješ na početku? Zaokruži ga.',(b,x,y,w,h,f)=>letterOpts(ctx,r,b.g[0].toUpperCase(),x,y,w,h));};
GENS.zadnjiglas.draw=function(ctx,o,r,p){glasGrid(ctx,o,r,p,'Zadnji glas','Imenuj sličicu. Koji glas čuješ na kraju? Zaokruži ga.',(b,x,y,w,h,f)=>letterOpts(ctx,r,b.g[b.g.length-1].toUpperCase(),x,y,w,h));};
GENS.srednjiglas={cat:'izgovor',sub:'Glasovi u riječi',label:'Glas u sredini',desc:'Riječi od tri glasa (sir, nos, lav…): koji glas čuješ u sredini? Kućice pokazuju gdje je glas.',params:[P_BROJ,P_DOSLOVA,P_RIJECI],
 draw(ctx,o,r,p){glasGrid(ctx,o,r,p,'Glas u sredini','Izgovori riječ polako. Koji glas čuješ u sredini? Zaokruži ga.',(b,x,y,w,h,f)=>{const n=b.g.length;const mid=Math.floor(n/2);const s=Math.min(60,w/(n+1));
   for(let k=0;k<n;k++){ctx.save();rrect(ctx,x+k*(s+8),y+h*0.16,s,s,10);ctx.fillStyle=k===mid?'#ffd166':'#fff';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=INK;ctx.stroke();ctx.restore();}
   letterOpts(ctx,r,b.g[mid].toUpperCase(),x,y+h*0.25,w,h*0.75);},b=>(b.e||b.own)&&b.g.length===3);}};

// ---------- Pljesni slogove: broj slogova i broj sličica ----------
addParams('slogovi',[{key:'slogova',label:'Riječi',opts:[['mix','Mješavina'],['1','Jednosložne'],['2','Dvosložne'],['3','Trosložne'],['4','Višesložne (4 i više)']],def:'mix'},P_BROJ,P_DOSLOVA]);
(function(){const old=GENS.slogovi.draw;GENS.slogovi.draw=function(ctx,o,r,p){const L=AGE_LEVEL[o.age];const want=o.slogova||'mix';const n=+o.broj||8;const lay=layoutOf(o,r,['kartice','vlakic','kucice']);
  const fl=b=>(b.e||b.own)&&(want==='mix'?b.syl.length<=maxSylFor(L):want==='4'?b.syl.length>=4:b.syl.length===+want);
  const words=wordsOf(o,r,fl);const ttl={mix:'Pljesni slogove','1':'Jednosložne riječi','2':'Dvosložne riječi','3':'Trosložne riječi','4':'Višesložne riječi'}[want];
  const f=frame(ctx,'izgovor',ttl,lay==='kucice'?'Izgovori riječ i pljesni. Spoji sličicu s kućicom koja ima toliko pljesaka.':lay==='vlakic'?'Izgovori riječ i pljesni. Za svaki pljesak oboji jedan vagon.':'Izgovori riječ i pljesni za svaki slog. Za svaki pljesak oboji jedan dlan.',p);
  const ex=(want==='1'?BANK.find(b=>b.w==='sir'):want==='2'?BANK.find(b=>b.w==='lopta'):want==='4'?BANK.find(b=>b.w==='bubamara'):BANK.find(b=>b.w==='banana'))||words[0];noteWord(ex);let y=f.top;card(ctx,M,y,PW-2*M,250,f.col,f.col+'10');chip(ctx,'PRIMJER',M+30,y+55,f.col,26);
  emoji(ctx,ex.e,M+150,y+150,140);const sx=M+300,sw=PW-M-60-sx;ex.syl.forEach((s,k)=>{const cx=sx+sw*(k+0.5)/ex.syl.length;txt(ctx,s.toUpperCase(),cx,y+110,62,INK,'center',700);emoji(ctx,'👏',cx,y+180,80);if(k<ex.syl.length-1)txt(ctx,'–',sx+sw*(k+1)/ex.syl.length,y+105,60,GREY,'center',700);});
  txt(ctx,`${ex.syl.length} ${ex.syl.length===1?'pljesak':ex.syl.length<5?'pljeska':'pljesaka'}`,PW-M-40,y+235,26,'#6d6878','right',700);y+=290;const H=f.bottom-y;const mx=Math.max(...words.slice(0,n).map(b=>b.syl.length),want==='mix'?maxSylFor(L):Math.max(3,+want||4));
  if(lay==='kartice'){const G=gridFor(n,{w:PW-2*M,h:H});for(let i=0;i<n;i++){const b=words[i%words.length];const x=M+(i%G.cols)*G.cw,yy=y+Math.floor(i/G.cols)*G.rh;const pw=Math.min(300,G.rh*1.05);picCard(ctx,b,x+10,yy+10,pw,G.rh-20,f.col);
      const step=Math.min(130,(G.cw-pw-50)/mx);for(let k=0;k<mx;k++)clap(ctx,x+pw+40+step*(k+0.5),yy+G.rh/2,step*0.85,false,f.col);}}
  else if(lay==='vlakic'){const nn=Math.min(n,Math.floor(H/220));const rh=H/nn;for(let i=0;i<nn;i++){const b=words[i%words.length];const yy=y+i*rh;picCard(ctx,b,M,yy+10,Math.min(260,rh*1.1),rh-20,f.col);
      emoji(ctx,'🚂',M+360,yy+rh/2,Math.min(120,rh*0.6));const ww=Math.min(170,(PW-M-460)/mx);for(let k=0;k<mx;k++){const cx=M+460+ww*(k+0.5);ctx.save();rrect(ctx,cx-ww*0.42,yy+rh*0.3,ww*0.84,rh*0.36,14);ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.stroke();ctx.restore();
        [-0.22,0.22].forEach(d=>{ctx.beginPath();ctx.arc(cx+d*ww,yy+rh*0.7,rh*0.05,0,7);ctx.fillStyle=INK;ctx.fill();});if(k>0){ctx.beginPath();ctx.moveTo(cx-ww*0.58,yy+rh*0.48);ctx.lineTo(cx-ww*0.42,yy+rh*0.48);ctx.lineWidth=5;ctx.stroke();}}}}
  else{const hn=Math.min(Math.max(mx,2),4);const pics=words.filter(b=>b.syl.length<=hn).slice(0,Math.min(n,8));const cols=4,pw=(PW-2*M)/cols,ph=Math.min(420,(H-470)/Math.ceil(pics.length/cols)-20);
    pics.forEach((b,i)=>{const x=M+(i%cols)*pw,yy=y+Math.floor(i/cols)*(ph+20);picCard(ctx,b,x+10,yy,pw-20,ph,f.col);endDot(ctx,x+pw/2,yy+ph+8,f.col);});
    const hy=f.bottom-380,hw=(PW-2*M)/hn;for(let k=0;k<hn;k++){const cx=M+hw*(k+0.5);const w=Math.min(300,hw-30);ctx.save();ctx.beginPath();ctx.moveTo(cx-w/2-20,hy+120);ctx.lineTo(cx,hy);ctx.lineTo(cx+w/2+20,hy+120);ctx.closePath();ctx.fillStyle=['#ffb3c1','#a7d8ff','#ffe08a','#b8ecc7'][k];ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.stroke();
      ctx.beginPath();ctx.rect(cx-w/2,hy+120,w,240);ctx.fillStyle='#fff';ctx.fill();ctx.stroke();ctx.restore();endDot(ctx,cx,hy-20,f.col);for(let q=0;q<k+1;q++)emoji(ctx,'👏',cx-(k)*36+q*72,hy+200,62);txt(ctx,`${k+1}`,cx,hy+320,70,f.col,'center',700);}}};})();

// ---------- broj sličica i naučena slova i za ostale ----------
addParams('sinteza',[P_BROJ,P_DOSLOVA,P_NAUCENA]);addParams('brojglasova',[P_BROJ,P_DOSLOVA,P_NAUCENA]);
(function(){const old=GENS.sinteza.draw;GENS.sinteza.draw=function(ctx,o,r,p){const L=AGE_LEVEL[o.age];const g=o.nacin==='glasovi'||(o.nacin!=='slogovi'&&L>=2);const n=Math.min(8,+o.broj||6);
  const f=frame(ctx,'izgovor','Što sam rekao?',g?'Roditelj (ili 🔊 u aplikaciji) polako kaže glasove, dijete ih spoji u riječ i zaokruži sličicu.':'Roditelj (ili 🔊 u aplikaciji) kaže riječ po slogovima, dijete je spoji i zaokruži sličicu.',p);
  const pool=wordsOf(o,r,b=>b.e&&(g?b.g.length<=[3,4,5,6][L]:b.syl.length>=2&&b.syl.length<=maxSylFor(L)));const rh=(f.bottom-f.top)/n;
  for(let i=0;i<n;i++){const b=pool[i%pool.length];const y=f.top+i*rh;const others=shuffle(r,BANK.filter(x=>x.w!==b.w&&x.e)).slice(0,2);const opts=shuffle(r,[b,...others]);noteWord(b);
    ctx.save();rrect(ctx,M,y+14,520,rh-28,30);ctx.fillStyle='#fff7df';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle='#e9c46a';ctx.stroke();ctx.restore();emoji(ctx,'🗣️',M+60,y+rh/2,Math.min(70,rh*0.4));const said=(g?b.g:b.syl).map(s=>s.toUpperCase()).join(' – ');
    txt(ctx,'Roditelj kaže:',M+110,y+rh*0.38,24,'#8a7340','left',700);txt(ctx,said,M+110,y+rh*0.68,said.length>16?34:44,INK,'left',700);
    const cw=(PW-2*M-560)/3;opts.forEach((ob,k)=>{const sv=CUR_WORDS.length;picCard(ctx,ob,M+560+k*cw+8,y+10,cw-16,rh-20,f.col,{caption:false});if(ob!==b)CUR_WORDS.length=sv;});}};})();
(function(){GENS.brojglasova.draw=function(ctx,o,r,p){const L=AGE_LEVEL[o.age];const lay=layoutOf(o,r,['kucice','brojka']);const mx=[3,4,5,6][L];const n=+o.broj||8;const ws=wordsOf(o,r,b=>b.g.length<=mx&&(b.own||b.e));
  const f=frame(ctx,'izgovor','Koliko glasova?',lay==='kucice'?'Izgovori riječ polako, glas po glas. Za svaki glas oboji jednu kućicu (ili stavi žeton).':'Izgovori riječ glas po glas, broji na prste i upiši broj.',p);
  const ex=BANK.find(b=>b.w==='sir')||ws[0];card(ctx,M,f.top,PW-2*M,200,f.col,f.col+'10');chip(ctx,'PRIMJER',M+30,f.top+50,f.col,26);emoji(ctx,ex.e,M+140,f.top+120,110);
  ex.g.forEach((g,k)=>{ctx.save();rrect(ctx,M+260+k*130,f.top+60,110,110,16);ctx.fillStyle=['#ffb3c1','#a7d8ff','#ffe08a','#b8ecc7'][k%4];ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.stroke();ctx.restore();txt(ctx,g.toUpperCase(),M+315+k*130,f.top+140,56,INK,'center',700);});
  txt(ctx,`= ${ex.g.length} glasa`,M+300+ex.g.length*130,f.top+140,46,INK,'left',700);
  const top=f.top+240;const G=gridFor(n,{w:PW-2*M,h:f.bottom-top});
  for(let i=0;i<n;i++){const b=ws[i%ws.length];const x=M+(i%G.cols)*G.cw,y=top+Math.floor(i/G.cols)*G.rh;const pw=Math.min(280,G.rh*1.05);picCard(ctx,b,x+10,y+10,pw,G.rh-20,f.col);
    if(lay==='kucice'){const k=b.g.length;const s=Math.min(100,(G.cw-pw-60)/k-10);for(let q=0;q<k;q++){ctx.save();rrect(ctx,x+pw+40+q*(s+12),y+G.rh/2-s/2,s,s,12);ctx.lineWidth=5;ctx.strokeStyle=f.col;ctx.stroke();ctx.restore();}}
    else{emoji(ctx,'✋',x+pw+90,y+G.rh/2,Math.min(90,G.rh*0.5));txt(ctx,'=',x+pw+180,y+G.rh/2+25,70,INK,'center',700);answerBox(ctx,x+pw+230,y+G.rh/2-65,130,f.col);}}};})();
addParams('gdjeglas',[P_BROJ]);
GENS.gdjeglas.draw=function(ctx,o,r,p){const gl=o.glas||'R';const f=frame(ctx,'izgovor',`Gdje čuješ ${gl}?`,`Imenuj sličicu. Čuješ li ${gl} na početku, u sredini ili na kraju? Oboji kućicu.`,p);const n=+o.broj||8;
  let ws=shuffle(r,wordsWith(gl));while(ws.length&&ws.length<n)ws=ws.concat(ws);const G=gridFor(n,{w:PW-2*M,h:f.bottom-f.top});
  for(let i=0;i<Math.min(n,ws.length);i++){const x=M+(i%G.cols)*G.cw,y=f.top+Math.floor(i/G.cols)*G.rh;const pw=Math.min(G.cols===1?400:330,G.rh*1.1);cardPic(ctx,ws[i],x+12,y+12,pw,G.rh-24,f.col);const bw=Math.min(110,(G.cw-pw-60)/3-12);
    ['početak','sredina','kraj'].forEach((l,k)=>{const bx=x+pw+40+k*(bw+14);ctx.save();rrect(ctx,bx,y+G.rh/2-bw/2,bw,bw,14);ctx.fillStyle=['#e8f7ee','#fff3d6','#e7f3ff'][k];ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=f.col;ctx.stroke();ctx.restore();txt(ctx,l,bx+bw/2,y+G.rh/2+bw/2+30,22,GREY,'center',700);});}
  if(!ws.length)txt(ctx,'Za ovaj glas još nema sličica u bazi.',PW/2,PH/2,50,GREY,'center');};

// ---------- Vježbe za usta i jezik: velika zbirka ----------
const ORAL2=[
 ['jezik','🐱','Maca pije mlijeko','Isplazi jezik i brzo ga vrati, kao maca kad pije.'],['jezik','🕰️','Sat tik-tak','Vrh jezika ide lijevo-desno u kutove usana.'],['jezik','🐴','Konjić','Klikni jezikom o nepce: klop-klop.'],['jezik','🍯','Medo liže med','Jezikom obliži gornju usnu u krug.'],['jezik','🦷','Četkica','Jezikom „operi” zube iznutra, gore i dolje.'],['jezik','🦒','Žirafa','Vrh jezika gore prema nosu, pa dolje prema bradi.'],['jezik','🥁','Bubanj','Vrh jezika brzo tapka iza gornjih zubi: d-d-d-d.'],['jezik','🍭','Lizalica','Jezikom liži zamišljenu lizalicu gore i dolje.'],['jezik','🐍','Zmija','Jezik van uzak i šiljat, pa natrag. Brzo i polako.'],['jezik','🥄','Žličica','Jezik široko na donjoj usni, kao žličica. Broji do 5.'],['jezik','🎨','Slikar boji strop','Vrhom jezika „boji” nepce od zuba prema grlu.'],['jezik','🪂','Ljuljačka','Vrh jezika gore iza gornjih zubi, pa dolje iza donjih.'],['jezik','🍬','Bombon u obrazu','Vrhom jezika gurni obraz iznutra, lijevo i desno.'],['jezik','🐸','Žaba hvata mušicu','Brzo isplazi jezik i vrati ga, kao žaba.'],['jezik','🪥','Brojim zube','Vrhom jezika dodirni svaki gornji zub redom.'],
 ['usne','🐟','Ribica','Usne u O, pa široki osmijeh. Ponovi 5 puta.'],['usne','😘','Pusa','Ispruži usne kao za pusu, pa ih razvuci u osmijeh.'],['usne','🐰','Zeko','Gornjom usnom pokrij zube, pa pokaži zubiće kao zeko.'],['usne','🐴','Konj frkće','Puhni kroz opuštene usne: brrr.'],['usne','🤫','Psst','Usne uske naprijed: šššš, kao da stišavamo bebu.'],['usne','🎺','Truba','Usne čvrsto zajedno, pa puhni: pfff.'],['usne','🙂','Smiješak','Široki osmijeh bez zubi, pa sa zubima.'],['usne','😗','Zviždač','Pokušaj zazviždati ili samo napravi uske usne.'],
 ['obrazi','🎈','Balon','Napuhni obraze i zadrži zrak, pa pusti: pfff.'],['obrazi','🐹','Hrčak','Napuhni jedan pa drugi obraz, kao hrčak s hranom.'],['obrazi','🐡','Napuhana riba','Napuhni obraze i rukama polako istisni zrak.'],['obrazi','😋','Usisavač','Uvuci obraze unutra, kao riba, pa ih opusti.'],
 ['disanje','🕯️','Puhni svjećicu','Puši polako i dugo, pa kratko i jako.'],['disanje','🫧','Mjehurići','Puhni mjehuriće od sapunice ili kroz slamku u vodu.'],['disanje','🪶','Pero leti','Puši pero ili papirić po stolu do cilja.'],['disanje','🌬️','Vjetar','Udahni na nos, izdahni na usta: fuuu.'],['disanje','🌸','Miriši cvijet','Polako udahni na nos, kao da mirišeš cvijet.'],['disanje','⛵','Brodić','Puši papirnati brodić po vodi u zdjeli.'],['disanje','🥤','Slamka','Slamkom podigni papirić i prenesi ga u čašu.'],
 ['glas','🐍','Zmija sikće','Dugo i tiho: sssss. Zubi zajedno, osmijeh.'],['glas','🐝','Pčela zuji','Dugo: zzzzz. Osjeti kako zuji na zubima.'],['glas','🏍️','Motor','Vrh jezika gore iza zubi, puhni: drrr, trrr.'],['glas','🚂','Vlak','Ššš-ššš-ššš, usne naprijed kao trubica.'],['glas','🌊','More','Šššššš, dugo kao valovi.'],['glas','🎵','Pjevamo la-la','Vrh jezika gore: la-le-li-lo-lu.'],['glas','🐄','Krava','Usne zatvorene: mmmuuu.'],['glas','👻','Duh','Hhhhh, toplim zrakom zagrij ruke.']];
const ORAL_GROUPS=[['sve','Sve vježbe'],['jezik','Jezik'],['usne','Usne'],['obrazi','Obrazi'],['disanje','Disanje i puhanje'],['glas','Glasovi životinja i stvari']];
GENS.usta.params=[{key:'skupina',label:'Vrsta vježbi',opts:ORAL_GROUPS,def:'sve'},{key:'broj',label:'Broj vježbi',opts:[['4','4'],['6','6'],['8','8'],['10','10']],def:'8'}];
GENS.usta.desc='Preko 40 igara za jezik, usne, obraze, disanje i glasove, s tablicom za tjedan. Svaki put drugi izbor.';
GENS.usta.draw=function(ctx,o,r,p){const pool=ORAL2.filter(x=>!o.skupina||o.skupina==='sve'||x[0]===o.skupina);const n=Math.min(pool.length,+o.broj||8);const grp=(ORAL_GROUPS.find(g=>g[0]===o.skupina)||['','Sve'])[1];
  const f=frame(ctx,'izgovor','Gimnastika za usta'+(o.skupina&&o.skupina!=='sve'?': '+grp.toLowerCase():''),'Radite pred ogledalom, kao igru. Svaku vježbu ponovite 5 puta. Kad je dijete napravi, oboji zvjezdicu za taj dan.',p);
  const ex=shuffle(r,pool).slice(0,n);const cols=n<=4?1:2,rows=Math.ceil(n/cols),cw=(PW-2*M)/cols,rh=(f.bottom-f.top-50)/rows;
  ex.forEach(([g,e,nm,d],i)=>{const x=M+(i%cols)*cw,y=f.top+Math.floor(i/cols)*rh;card(ctx,x+10,y+10,cw-20,rh-20,f.col,i%2?'#fff':f.col+'08');const es=Math.min(130,rh*0.45);emoji(ctx,e,x+30+es*0.6,y+rh*0.4,es);
    const tx=x+60+es;txt(ctx,nm,tx,y+64,Math.min(38,rh*0.16),INK,'left',700);wrapText(ctx,d,tx,y+108,cw-(tx-x)-30,26,32,'#4a4458');
    ['P','U','S','Č','P','S','N'].forEach((dd,k)=>{const sx=tx+20+k*Math.min(70,(cw-(tx-x)-60)/7);star5(ctx,sx,y+rh-66,24,null,'#c9c4d3');txt(ctx,dd,sx,y+rh-24,20,'#8a8496','center',700);});});
  txt(ctx,'Vježbe za usta su igra i zagrijavanje. Glas se najbolje uči vježbanjem samog glasa (slog, riječ, rečenica).',PW/2,f.bottom-6,24,'#8a8496','center',700);};

// ---------- Vježbam glas: od glasa do rečenice ----------
const SOUND_PAL={S:['🐍','Zmija sikće: sssss'],Z:['🐝','Pčela zuji: zzzzz'],C:['🐭','Miš cijuče: ci-ci-ci'],Š:['🌊','More šumi: šššš'],Ž:['🪲','Buba zuji: žžžž'],Č:['🐦','Ptica: čiv-čiv'],Ć:['🐣','Pile: ćiju-ćiju'],L:['🎵','Pjevamo: la-la-la'],LJ:['🛝','Ljuljamo se: lja-lja'],NJ:['🐷','Prase: njam-njam'],R:['🏍️','Motor: rrrrr'],K:['🚪','Kucamo: kuc-kuc'],G:['🦢','Guska: ga-ga-ga'],H:['🥶','Grijemo ruke: hhhh'],F:['🌬️','Vjetar: ffff'],V:['✈️','Avion: vvvvv'],DŽ:['🚙','Džip: dž-dž'],Đ:['🦌','Jelen: đa-đa']};
GENS.glasigra={cat:'izgovor',sub:'Vježbe izgovora',label:'Od glasa do rečenice',desc:'Korak po korak: glas sam, slogovi, riječi i kratke rečenice s odabranim glasom. Za svaki dobar izgovor oboji zvjezdicu.',
 params:[{key:'glas',label:'Glas',opts:Object.keys(SOUND_PAL).map(s=>[s,s]),def:'R'},{key:'korak',label:'Korak',opts:[['sve','Svi koraci'],['slog','Slogovi'],['rijec','Riječi'],['recenica','Rečenice']],def:'sve'}],
 draw(ctx,o,r,p){const gl=o.glas||'R';const pal=SOUND_PAL[gl]||['⭐',gl];const l=gl.toLowerCase();const f=frame(ctx,'izgovor',`Od glasa do rečenice: ${gl}`,'Idemo redom, polako. Za svaki dobar izgovor oboji zvjezdicu. Ako je teško, vrati se korak unatrag.',p);
  let y=f.top;const step=o.korak||'sve';const V=['a','e','i','o','u'];
  if(step==='sve'){card(ctx,M,y,PW-2*M,220,f.col,'#fff7df');emoji(ctx,pal[0],M+120,y+110,150);txt(ctx,'1. Glas sam',M+240,y+70,34,f.col,'left',700);txt(ctx,pal[1],M+240,y+135,52,INK,'left',700);for(let k=0;k<5;k++)star5(ctx,PW-M-330+k*64,y+170,26,null,'#c9c4d3');y+=250;}
  if(step==='sve'||step==='slog'){const rowsS=[V.map(v=>l+v),V.map(v=>v+l),V.map(v=>v+l+v)];const hh=step==='slog'?560:420;txt(ctx,(step==='sve'?'2. ':'')+'Slogovi',M,y+40,34,f.col,'left',700);const rh=(hh-60)/rowsS.length;
    rowsS.forEach((row,i)=>row.forEach((s,k)=>{const cw=(PW-2*M)/5;const x=M+k*cw,yy=y+60+i*rh;ctx.save();rrect(ctx,x+8,yy+6,cw-16,rh-12,20);ctx.fillStyle=['#fff3d6','#e7f3ff','#ffe8ec','#e8f7ee','#f1e8ff'][k];ctx.fill();ctx.restore();txt(ctx,s.toUpperCase(),x+cw/2,yy+rh*0.62,Math.min(64,rh*0.5),INK,'center',700);star5(ctx,x+cw-40,yy+30,16,null,'#c9c4d3');}));y+=hh+10;}
  if(step==='sve'||step==='rijec'){const ws=['pocetak','sredina','kraj'].map(pos=>shuffle(r,wordsWith(gl,pos)).slice(0,step==='rijec'?4:3));const hh=step==='rijec'?900:470;txt(ctx,(step==='sve'?'3. ':'')+'Riječi',M,y+40,34,f.col,'left',700);
    const all=ws.flat();const cols=step==='rijec'?4:Math.max(1,all.length>6?5:all.length);const rows=Math.ceil(all.length/cols)||1;const cw=(PW-2*M)/cols,rh=(hh-60)/rows;all.forEach((b,i)=>{const x=M+(i%cols)*cw,yy=y+60+Math.floor(i/cols)*rh;picCard(ctx,b,x+8,yy+6,cw-16,rh-12,f.col);});y+=hh+10;}
  if(step==='sve'||step==='recenica'){const ws=shuffle(r,wordsWith(gl).filter(b=>b.e));const T=['Vidim {a} i {b}.','Mama ima {a}.','Tu je {a}, a tamo {b}.','Gdje je {a}?','Volim {a} i {b}.','Na stolu je {a}.'];const n=step==='recenica'?8:3;
    txt(ctx,(step==='sve'?'4. ':'')+'Rečenice',M,y+40,34,f.col,'left',700);const rh=Math.min(170,(f.bottom-y-70)/n);for(let i=0;i<n&&ws.length;i++){const a=ws[(2*i)%ws.length],b=ws[(2*i+1)%ws.length];const t=pick(r,T).replace('{a}',a.w).replace('{b}',b.w);noteWord(a);noteWord(b);
      const yy=y+60+i*rh;card(ctx,M,yy+6,PW-2*M,rh-12,f.col,i%2?'#fff':f.col+'08');emoji(ctx,a.e,M+70,yy+rh/2,Math.min(80,rh*0.6));if(t.includes(b.w))emoji(ctx,b.e,M+160,yy+rh/2,Math.min(80,rh*0.6));txt(ctx,t,M+230,yy+rh/2+16,Math.min(48,rh*0.32),INK,'left',700);for(let k=0;k<3;k++)star5(ctx,PW-M-190+k*60,yy+rh/2,22,null,'#c9c4d3');}}}};

// ---------- Predvježbe čitanja: riječi u rečenici i slogovne slagalice ----------
GENS.recenice={cat:'izgovor',sub:'Predvježbe čitanja',label:'Koliko riječi u rečenici?',desc:'Roditelj kaže rečenicu, dijete za svaku riječ oboji jedan kamenčić (svjesnost o riječima).',params:[P_BROJ],
 draw(ctx,o,r,p){const f=frame(ctx,'izgovor','Koliko riječi?','Roditelj polako kaže rečenicu. Za svaku riječ dijete oboji jedan kamenčić.',p);const n=Math.min(8,+o.broj||6);const ws=shuffle(r,BANK.filter(b=>b.e&&b.syl.length<=3));
  const T=[a=>`${cap(a)} spava.`,a=>`Vidim ${a}.`,a=>`Gdje je ${a}?`,a=>`Mama nosi ${a}.`,a=>`Ovo je moj ${a}.`,(a,b)=>`${cap(a)} i ${b}.`,(a,b)=>`Tu su ${a} i ${b}.`,(a,b)=>`Lara voli ${a} i ${b}.`];function cap(s){return s[0].toUpperCase()+s.slice(1);}
  const rh=(f.bottom-f.top)/n;for(let i=0;i<n;i++){const a=ws[2*i%ws.length],b=ws[(2*i+1)%ws.length];const t=pick(r,T)(a.w,b.w);noteWord(a);const y=f.top+i*rh;card(ctx,M,y+8,PW-2*M,rh-16,f.col,i%2?'#fff':f.col+'08');
    emoji(ctx,a.e,M+70,y+rh/2,Math.min(90,rh*0.5));txt(ctx,'Roditelj kaže: '+t,M+140,y+rh*0.38,28,'#6d6878','left',700);const k=6;for(let q=0;q<k;q++){ctx.save();ctx.beginPath();ctx.ellipse(M+180+q*130,y+rh*0.7,52,Math.min(34,rh*0.18),0,0,7);ctx.lineWidth=5;ctx.strokeStyle=f.col;ctx.stroke();ctx.restore();}}}};
GENS.slagalica={cat:'izgovor',sub:'Predvježbe čitanja',label:'Složi riječ od slogova',desc:'Riječ je rastavljena na slogove (kao slagalica). Dijete spoji sličicu i slogove ili izreže i složi riječ.',params:[P_BROJ,P_DOSLOVA,P_RIJECI],
 draw(ctx,o,r,p){const f=frame(ctx,'izgovor','Slagalica od slogova','Pročitaj (ili poslušaj) slogove. Spoji ih u riječ i spoji sa sličicom. Može se i izrezati pa slagati.',p);const n=Math.min(8,+o.broj||6);const ws=wordsOf(o,r,b=>b.e&&b.syl.length>=2&&b.syl.length<=3).slice(0,n);
  const rh=(f.bottom-f.top)/n;const pics=shuffle(r,ws);const cols=['#ffb3c1','#a7d8ff','#ffe08a','#b8ecc7','#d9c2ff','#ffcf9e'];
  ws.forEach((b,i)=>{const y=f.top+i*rh;const pw=Math.min(560,b.syl.length*190);b.syl.forEach((s,k)=>{const x=M+k*(pw/b.syl.length);ctx.save();ctx.beginPath();const w=pw/b.syl.length-10,h=rh*0.66,yy=y+rh*0.17;ctx.moveTo(x,yy);ctx.lineTo(x+w,yy);if(k<b.syl.length-1){ctx.lineTo(x+w,yy+h*0.35);ctx.arc(x+w,yy+h/2,h*0.15,-Math.PI/2,Math.PI/2);}ctx.lineTo(x+w,yy+h);ctx.lineTo(x,yy+h);if(k>0){ctx.lineTo(x,yy+h*0.65);ctx.arc(x,yy+h/2,h*0.15,Math.PI/2,-Math.PI/2,true);}ctx.closePath();ctx.fillStyle=cols[i%6];ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.setLineDash([]);ctx.stroke();ctx.restore();
    txt(ctx,s.toUpperCase(),x+(pw/b.syl.length-10)/2,y+rh*0.62,Math.min(64,rh*0.32),INK,'center',700);});endDot(ctx,M+620,y+rh/2,f.col);
    const pb=pics[i];endDot(ctx,PW-M-Math.min(300,rh*1.1)-40,y+rh/2,f.col);picCard(ctx,pb,PW-M-Math.min(300,rh*1.1),y+8,Math.min(300,rh*1.1),rh-16,f.col,{caption:false});noteWord(b);});}};

// ---------- PISANJE 1. razred: pišem riječi ----------
GENS.rijeci={cat:'pisanje',sub:'Slova',label:'Pišem riječi (1. razred)',desc:'Riječi samo od slova koja je dijete već naučilo (redoslijed iz početnice ili upisana slova). Prati i piši.',
 params:[P_DOSLOVA,P_NAUCENA,{key:'vel',label:'Slova',opts:[['velika','VELIKA tiskana'],['mala','mala tiskana']],def:'velika'},P_VEL,P_REDOVI],
 draw(ctx,o,r,p){const rows=rowsOf(o,8);const lf=learnedOk(o);let ws=shuffle(r,BANK.filter(b=>b.e&&lf(b)&&b.g.length<=7));const ls=learnedSet(o);let slog=false;
  if(!ws.length&&ls){const V=[...ls].filter(x=>'AEIOU'.includes(x)),C=[...ls].filter(x=>!'AEIOU'.includes(x));const items=[];
    if(C.length)C.forEach(c=>V.forEach(v=>items.push(c+v)));else V.forEach(a=>V.forEach(b=>{if(a!==b)items.push(a+b);}));
    ws=shuffle(r,items).map(t=>({w:t.toLowerCase(),e:'',syl:[t.toLowerCase()],g:glasovi(t.toLowerCase())}));slog=true;}
  if(!ws.length)ws=shuffle(r,BANK.filter(b=>b.e&&b.g.length<=4));
  const s=learnedSet(o);const f=frame(ctx,'pisanje',slog?'Pišem slogove':'Pišem riječi',slog?`Za naučena slova (${[...s].join(' ')}) još nema riječi sa sličicom, pa pišemo slogove. Prati, pa piši sam/sama.`:s?`Riječi od naučenih slova: ${[...s].join(' ')}. Prati, pa piši sam/sama.`:'Pročitaj riječ, prati sivu riječ, pa je napiši sam/sama.',p);const rh=(f.bottom-f.top)/rows;
  // jednaki redovi: sva slova na listiću iste visine, od pune crte do pune crte
  const avail=(PW-2*M-200)/2-30,H0=rh*0.6,S0=H0/capRatio();const wOf=b=>{const w=o.vel==='mala'?b.w:b.w.toUpperCase();ctx.save();ctx.font=`700 ${S0}px ${FONT}`;const t=ctx.measureText(w).width;ctx.restore();return t;};
  if(!slog){const fit=ws.filter(b=>wOf(b)<=avail);if(fit.length>=Math.ceil(rows/2))ws=fit;}
  const need=Math.ceil(rows/2);let worst=0;for(let k=0;k<need;k++)worst=Math.max(worst,wOf(ws[k%ws.length]));const K=worst>avail?avail/worst:1;const HH=H0*K,SS=S0*K;
  for(let i=0;i<rows;i++){const b=ws[Math.floor(i/2)%ws.length];noteWord(b);const yb=f.top+(i+1)*rh-rh*0.12-(H0-HH)/2,yt=yb-HH;const h=HH;const w=o.vel==='mala'?b.w:b.w.toUpperCase();
    emoji(ctx,b.e,M+55,(yt+yb)/2,Math.min(90,h*1.1));guideLines(ctx,M+130,PW-M,yt,yb);let size=SS;ctx.save();ctx.font=`700 ${size}px ${FONT}`;let tw=ctx.measureText(w).width;ctx.restore();
    if(i%2===0){txt(ctx,w,M+160,yb,size,f.col,'left',700);ctx.save();ctx.font=`700 ${size}px ${FONT}`;traceGlyph(ctx,size,w,M+200+tw+60,yb);ctx.restore();}
    else {ctx.save();ctx.beginPath();ctx.arc(M+164,o.vel==='mala'?(yt+yb)/2:yt,8,0,7);ctx.fillStyle='#2a9d3a';ctx.fill();ctx.restore();}}}};
addParams('slova',[]);

// ---------- RAČUNANJE 1. razred ----------
GENS.racunam={cat:'racunanje',sub:'1. razred',label:'Računam do 10 i do 20',desc:'Zadaci brojkama: zbrajanje, oduzimanje ili oboje, s kućicama za rezultat. Svaki put novi zadaci.',
 params:[{key:'do',label:'Brojevi do',opts:[['5','5'],['10','10'],['20','20']],def:'10'},{key:'op',label:'Računske radnje',opts:[['oboje','+ i −'],['plus','Zbrajanje'],['minus','Oduzimanje']],def:'oboje'},{key:'vrsta',label:'Vrsta',opts:[['nasumicno','Svaki put drugi'],['stupci','Stupci zadataka'],['kucice','Brojevne kućice (rastav broja)'],['nepoznato','Koji broj nedostaje?']],def:'nasumicno'},P_MOTIV],
 draw(ctx,o,r,p){const max=+o.do||10;const lay=layoutOf({raspored:o.vrsta},r,['stupci','kucice','nepoznato']);const ops=o.op==='plus'?['+']:o.op==='minus'?['−']:['+','−'];const ics=shuffle(r,iconsOf(o));
  const task=()=>{const op=pick(r,ops);if(op==='+'){const a=ri(r,0,max),b=ri(r,0,max-a);return [a,op,b,a+b];}const a=ri(r,0,max),b=ri(r,0,a);return [a,op,b,a-b];};
  if(lay==='kucice'){const f=frame(ctx,'racunanje','Brojevne kućice','Broj na krovu rastavi na dva broja. Upiši broj koji nedostaje u svakom katu.',p);const cols=3,rows=2,cw=(PW-2*M)/cols,rh=(f.bottom-f.top)/rows;const col=['#ffb3c1','#a7d8ff','#ffe08a','#b8ecc7','#d9c2ff','#ffcf9e'];
    for(let i=0;i<6;i++){const cx=M+cw*((i%cols)+0.5),y=f.top+Math.floor(i/cols)*rh+20;const N=ri(r,Math.min(4,max),max);const w=cw-70;ctx.save();ctx.beginPath();ctx.moveTo(cx-w/2-20,y+170);ctx.lineTo(cx,y+20);ctx.lineTo(cx+w/2+20,y+170);ctx.closePath();ctx.fillStyle=col[i];ctx.fill();ctx.lineWidth=6;ctx.strokeStyle=INK;ctx.stroke();ctx.restore();txt(ctx,String(N),cx,y+150,90,INK,'center',700);
      const fl=Math.min(5,Math.floor((rh-230)/110));for(let k=0;k<fl;k++){const yy=y+170+k*110;ctx.save();ctx.strokeStyle=INK;ctx.lineWidth=5;ctx.strokeRect(cx-w/2,yy,w,110);ctx.beginPath();ctx.moveTo(cx,yy);ctx.lineTo(cx,yy+110);ctx.stroke();ctx.restore();const a=ri(r,0,N);const left=r()<0.5;
        if(left){txt(ctx,String(a),cx-w/4,yy+78,64,INK,'center',700);answerBox(ctx,cx+w/4-40,yy+15,80,f.col);}else{answerBox(ctx,cx-w/4-40,yy+15,80,f.col);txt(ctx,String(N-a),cx+w/4,yy+78,64,INK,'center',700);}}}return;}
  if(lay==='nepoznato'){const f=frame(ctx,'racunanje','Koji broj nedostaje?','Upiši broj koji nedostaje da zadatak bude točan.',p);const n=12,cols=2,rows=6,cw=(PW-2*M)/cols,rh=(f.bottom-f.top)/rows;
    for(let i=0;i<n;i++){const [a,op,b,c]=task();const x=M+(i%cols)*cw,y=f.top+Math.floor(i/cols)*rh;card(ctx,x+10,y+10,cw-20,rh-20,f.col,(Math.floor(i/2)%2)?'#fff':f.col+'08');emoji(ctx,ics[i%ics.length],x+60,y+rh/2,60);const hide=ri(r,0,2);const parts=[a,op,b,'=',c];
      parts.forEach((v,k)=>{const px=x+130+k*((cw-170)/5)+30;if((k===0&&hide===0)||(k===2&&hide===1)||(k===4&&hide===2))answerBox(ctx,px-40,y+rh/2-45,90,f.col);else txt(ctx,String(v),px,y+rh/2+28,74,INK,'center',700);});}return;}
  const f=frame(ctx,'racunanje',`Računam do ${max}`,'Izračunaj i upiši rezultat. Kad završiš, oboji sličicu pokraj točnog zadatka.',p);const n=max>10?20:16,cols=2,rows=n/2,cw=(PW-2*M)/cols,rh=(f.bottom-f.top)/rows;
  for(let i=0;i<n;i++){const [a,op,b]=task();const x=M+(i%cols)*cw,y=f.top+Math.floor(i/cols)*rh;ctx.save();rrect(ctx,x+10,y+8,cw-20,rh-16,20);ctx.fillStyle=(Math.floor(i/2)%2)?'#fff':f.col+'0d';ctx.fill();ctx.restore();
    emoji(ctx,ics[i%ics.length],x+56,y+rh/2,Math.min(60,rh*0.6));txt(ctx,`${a} ${op} ${b} =`,x+110,y+rh/2+Math.min(26,rh*0.22),Math.min(72,rh*0.6),INK,'left',700);answerBox(ctx,x+cw-150,y+rh/2-Math.min(48,rh*0.4),Math.min(110,rh*0.8),f.col);}}};
function clockFace(ctx,cx,cy,R,h,m,showHands,col){ctx.save();ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.fillStyle='#fff';ctx.fill();ctx.lineWidth=8;ctx.strokeStyle=INK;ctx.stroke();for(let k=1;k<=12;k++){const a=k*Math.PI/6-Math.PI/2;txt(ctx,String(k),cx+Math.cos(a)*R*0.78,cy+Math.sin(a)*R*0.78+R*0.08,R*0.2,INK,'center',700);}
  for(let k=0;k<60;k++){const a=k*Math.PI/30;ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*R*0.95,cy+Math.sin(a)*R*0.95);ctx.lineTo(cx+Math.cos(a)*R*(k%5?0.91:0.88),cy+Math.sin(a)*R*(k%5?0.91:0.88));ctx.lineWidth=k%5?2:4;ctx.stroke();}
  if(showHands){const ha=((h%12)+m/60)*Math.PI/6-Math.PI/2,ma=m*Math.PI/30-Math.PI/2;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.cos(ha)*R*0.5,cy+Math.sin(ha)*R*0.5);ctx.lineWidth=14;ctx.strokeStyle='#e8553a';ctx.stroke();ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.cos(ma)*R*0.75,cy+Math.sin(ma)*R*0.75);ctx.lineWidth=9;ctx.strokeStyle='#2f7fd1';ctx.stroke();}
  ctx.beginPath();ctx.arc(cx,cy,10,0,7);ctx.fillStyle=INK;ctx.fill();ctx.restore();}
GENS.sat={cat:'racunanje',sub:'1. razred',label:'Koliko je sati?',desc:'Puni sati i polovice: pročitaj sat ili nacrtaj kazaljke.',params:[{key:'vrsta',label:'Vrsta',opts:[['nasumicno','Svaki put drugi'],['citaj','Pročitaj sat'],['nacrtaj','Nacrtaj kazaljke']],def:'nasumicno'},{key:'pola',label:'Vrijeme',opts:[['puni','Puni sati'],['pola','Puni sati i polovice']],def:'puni'}],
 draw(ctx,o,r,p){const lay=layoutOf({raspored:o.vrsta},r,['citaj','nacrtaj']);const f=frame(ctx,'racunanje','Koliko je sati?',lay==='citaj'?'Kratka crvena kazaljka pokazuje sate, duga plava minute. Upiši koliko je sati.':'Nacrtaj kazaljke: kratku za sate, dugu za minute.',p);
  const cols=2,rows=3,cw=(PW-2*M)/cols,rh=(f.bottom-f.top)/rows;const acts=['🛏️ budim se','🥣 doručak','🎒 vrtić','🍝 ručak','🛝 igra','🛁 kupanje','📖 priča','🌙 spavanje'];
  for(let i=0;i<6;i++){const x=M+(i%cols)*cw,y=f.top+Math.floor(i/cols)*rh;const h=ri(r,1,12),m=o.pola==='pola'&&r()<0.5?30:0;card(ctx,x+10,y+10,cw-20,rh-20,f.col,'#fff');const R=Math.min(cw,rh)*0.32;clockFace(ctx,x+cw/2,y+R+50,R,h,m,lay==='citaj',f.col);
    if(lay==='citaj'){answerBox(ctx,x+cw/2-130,y+rh-130,110,f.col);txt(ctx,':',x+cw/2,y+rh-55,70,INK,'center',700);answerBox(ctx,x+cw/2+20,y+rh-130,110,f.col);}else txt(ctx,`${h}:${m?'30':'00'}`,x+cw/2,y+rh-50,70,f.col,'center',700);
    txt(ctx,acts[i%acts.length],x+30,y+50,26,'#8a8496','left',700);}}};
function coin(ctx,v,cx,cy,R){const cent=v<1;ctx.save();ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.fillStyle=cent?(v>=0.1?'#f4d27a':'#e3a36b'):'#e8e8ee';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.stroke();if(v>=1){ctx.beginPath();ctx.arc(cx,cy,R*0.62,0,7);ctx.fillStyle=v===2?'#f4d27a':'#f6efe0';ctx.fill();ctx.stroke();}
  ctx.restore();txt(ctx,cent?String(Math.round(v*100)):String(v),cx,cy+R*0.22,R*0.62,INK,'center',700);txt(ctx,cent?'c':'€',cx,cy+R*0.62,R*0.28,INK,'center',700);}
function note(ctx,v,cx,cy,w){const h=w*0.52;ctx.save();rrect(ctx,cx-w/2,cy-h/2,w,h,10);ctx.fillStyle=v===5?'#d9dde3':v===10?'#f2c4c4':'#c4d8f2';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.stroke();ctx.restore();txt(ctx,v+' €',cx,cy+h*0.18,h*0.5,INK,'center',700);}
GENS.novac={cat:'racunanje',sub:'1. razred',label:'Novac (euri)',desc:'Prebroji kovanice i novčanice i upiši koliko ima eura (do 10 ili do 20).',params:[{key:'do',label:'Iznos do',opts:[['10','10 €'],['20','20 €']],def:'10'}],
 draw(ctx,o,r,p){const max=+o.do||10;const f=frame(ctx,'racunanje','Koliko je eura?','Prebroji novac u novčaniku i upiši koliko eura ima. Zatim zaokruži što možeš kupiti.',p);const n=6,rh=(f.bottom-f.top)/n;const shop=[['🍦',2],['🎈',1],['🧸',8],['📕',5],['🍎',1],['🚗',10],['🖍️',3],['⚽',12],['🧃',2],['🎁',15]];
  for(let i=0;i<n;i++){const y=f.top+i*rh;card(ctx,M,y+8,PW-2*M,rh-16,f.col,i%2?'#fff':f.col+'08');let total=ri(r,2,max);const parts=[];let rest=total;[10,5,2,1].forEach(v=>{if(v>max)return;while(rest>=v&&(v<5||r()<0.7)){parts.push(v);rest-=v;}});while(rest>0){parts.push(1);rest--;}
    let x=M+40;shuffle(r,parts).forEach(v=>{if(v>=5){note(ctx,v,x+110,y+rh/2,210);x+=235;}else{coin(ctx,v,x+64,y+rh/2,Math.min(66,rh*0.36));x+=145;}});txt(ctx,'=',PW-M-470,y+rh/2+28,80,INK,'center',700);answerBox(ctx,PW-M-420,y+rh/2-55,110,f.col);txt(ctx,'€',PW-M-290,y+rh/2+24,60,INK,'center',700);
    const it=pick(r,shop);emoji(ctx,it[0],PW-M-160,y+rh/2-10,Math.min(80,rh*0.5));txt(ctx,it[1]+' €',PW-M-80,y+rh/2+20,34,INK,'center',700);}}};
GENS.desetice={cat:'racunanje',sub:'1. razred',label:'Desetice i jedinice',desc:'Štapići po deset i kockice: koliko je ukupno? Za brojeve do 20 ili do 100.',params:[{key:'do',label:'Brojevi do',opts:[['20','20'],['50','50'],['100','100']],def:'20'}],
 draw(ctx,o,r,p){const max=+o.do||20;const f=frame(ctx,'racunanje','Desetice i jedinice','Prebroji štapiće (svaki ima 10) i kockice. Upiši desetice, jedinice i broj.',p);const n=5,rh=(f.bottom-f.top)/n;const cell=Math.min(42,(rh-60)/10.5);
  for(let i=0;i<n;i++){const y=f.top+i*rh;const N=ri(r,11,max);const D=Math.floor(N/10),J=N%10;card(ctx,M,y+8,PW-2*M,rh-16,f.col,i%2?'#fff':f.col+'08');
    for(let d=0;d<D;d++){for(let k=0;k<10;k++){ctx.save();ctx.fillStyle='#a7d8ff';ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.fillRect(M+40+d*(cell+14),y+30+k*cell,cell,cell);ctx.strokeRect(M+40+d*(cell+14),y+30+k*cell,cell,cell);ctx.restore();}}
    for(let k=0;k<J;k++){ctx.save();ctx.fillStyle='#ffd166';ctx.strokeStyle=INK;ctx.lineWidth=3;const jx=M+60+D*(cell+14)+30+(k%5)*(cell+8),jy=y+30+6*cell+Math.floor(k/5)*(cell+8);ctx.fillRect(jx,jy,cell,cell);ctx.strokeRect(jx,jy,cell,cell);ctx.restore();}
    const bx=PW-M-640;[['D',f.col],['J',f.col],['=',null]].forEach(([l,c],k)=>{const x=bx+k*210;if(l==='='){txt(ctx,'=',x+10,y+rh/2+28,80,INK,'center',700);answerBox(ctx,x+60,y+rh/2-65,150,f.col);}else{txt(ctx,l,x+40,y+rh/2-80,40,'#8a8496','center',700);answerBox(ctx,x-10,y+rh/2-55,110,f.col);}});}}};

// redoslijed u izborniku
(function(){const order=['crte','put','labirint','slova','slovaspoji','rijeci','ime','brojke','brojanje','kolicina','brojevna','usporedi','zbrajanje','oduzimanje','nizovi','oblici','racunam','desetice','sat','novac','rime','slogovi','recenice','slagalica','prviglas','srednjiglas','zadnjiglas','sinteza','brojglasova','razlikovanje','usta','glasigra','gdjeglas','logoped','vodic'];
  const all=Object.assign({},GENS);Object.keys(GENS).forEach(k=>delete GENS[k]);order.forEach(k=>{if(all[k])GENS[k]=all[k];});Object.keys(all).forEach(k=>{if(!GENS[k])GENS[k]=all[k];});
  GENS.rime.sub='Rima i slogovi';GENS.slogovi.sub='Rima i slogovi';GENS.srednjiglas.sub='Glasovi u riječi';GENS.rijeci.sub='Slova';})();
