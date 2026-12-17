// ===== Jurko: IZGOVOR – metode iz logopedske prakse i literature o fonološkoj svjesnosti =====
// Redoslijed (od lakšeg prema težem): rima → slogovi (rastavljanje i spajanje) → prvi/zadnji glas → glasovna analiza i sinteza.
// Za izgovor glasa: slušno razlikovanje (minimalni parovi) → glas sam → slog → riječ → rečenica. Vježbe za usta služe kao igra i zagrijavanje.

const P_RIJECI={key:'rijeci',label:'Vlastite riječi (nije obavezno)',type:'text',hint:'npr. Lara, mama, traktor',def:''};
function syllabify(w){let u=glasovi(w.toLowerCase()).map(x=>x.toLowerCase());const V=new Set(['a','e','i','o','u']);const SON=new Set(['l','r','n','m','j','lj','nj']);
  // dugi „ije” je jedan slog (svi-je-ća → svije-ća)
  const t=[];for(let i=0;i<u.length;i++){if(u[i]==='i'&&u[i+1]==='j'&&u[i+2]==='e'&&i>0&&!V.has(u[i-1])){t.push('ije');i+=2;}else t.push(u[i]);}u=t;const isV=g=>V.has(g)||g==='ije';
  const ONS=new Set(['tr','kr','pr','br','dr','gr','vr','pl','bl','kl','gl','fl','zv','sv','st','sp','sk','sl','sm','sn','zd','zr','zl','šk','št','šp','šl','šm','šn','čv','dv','tv','kv','gn','hr','hl','cv','ml','mr','mn','pt','žn','žl','dj','lj','nj']);
  const nuc=[];u.forEach((g,i)=>{if(isV(g))nuc.push(i);else if(g==='r'&&i>0&&!isV(u[i-1])&&(i===u.length-1||!isV(u[i+1])))nuc.push(i);});
  if(nuc.length<=1)return [w.toLowerCase()];const cuts=[];
  for(let k=0;k<nuc.length-1;k++){const a=nuc[k],b=nuc[k+1];const c=b-a-1;if(c<=1)cuts.push(a+1);else{const two=u[b-2]+u[b-1];cuts.push(ONS.has(two)&&!SON.has(u[a+1])?b-2:(SON.has(u[a+1])?a+2:(ONS.has(two)?b-2:a+2)));}}
  const out=[];let s=0;cuts.forEach(c=>{out.push(u.slice(s,c).join(''));s=c;});out.push(u.slice(s).join(''));return out;}
function customWords(o){return String(o.rijeci||'').split(/[,;\n]+/).map(s=>s.trim()).filter(Boolean).map(w=>{const b=BANK.find(x=>x.w===w.toLowerCase());if(b)return b;return {w:w,e:wordToEmoji(w)||'',syl:syllabify(w),g:glasovi(w),own:true};});}
function wordsOf(o,r,filter){const own=customWords(o).filter(filter||(()=>true));return [...own,...shuffle(r,BANK.filter(filter||(()=>true)).filter(b=>!own.some(x=>x.w===b.w)))];}
function picCard(ctx,b,x,y,w,h,col,opt){opt=opt||{};card(ctx,x,y,w,h,col,opt.fill);const cap=opt.caption!==false;const ih=cap?h*0.7:h;
  if(b.e)emoji(ctx,b.e,x+w/2,y+ih*0.52,Math.min(w,ih)*0.62);else{txt(ctx,b.w[0].toUpperCase(),x+w/2,y+ih*0.7,Math.min(w,ih)*0.55,col,'center',700);}
  if(cap)txt(ctx,b.w,x+w/2,y+h-Math.max(14,h*0.08),Math.max(20,Math.min(34,h*0.13)),'#6d6878','center',700);}
function maxSylFor(L){return [2,3,4,5][L];}
// glasGrid s vlastitim riječima (za Prvi glas i Zadnji glas)
function glasGrid(ctx,o,r,p,title,instr,fill){const f=frame(ctx,'izgovor',title,instr,p);const cols=2,rows=5;const cw=(PW-2*M)/cols,rh=(f.bottom-f.top)/rows;const words=wordsOf(o,r);
  for(let i=0;i<cols*rows;i++){const c=i%cols,rw=Math.floor(i/cols);const x=M+c*cw,y=f.top+rw*rh;const b=words[i%words.length];picCard(ctx,b,x+15,y+15,330,rh-30,f.col);fill(b,x+370,y,cw-390,rh,f);}}
['prviglas','zadnjiglas'].forEach(id=>{if(GENS[id]&&!GENS[id].params.some(q=>q.key==='rijeci'))GENS[id].params.push(P_RIJECI);});
function clap(ctx,x,y,s,filled,col){if(filled)emoji(ctx,'👏',x,y,s);else{ctx.save();ctx.beginPath();ctx.arc(x,y,s*0.48,0,7);ctx.setLineDash([10,8]);ctx.lineWidth=5;ctx.strokeStyle=col;ctx.stroke();ctx.restore();}}

// ---------- 1. Pljesni slogove ----------
GENS.slogovi={cat:'izgovor',sub:'Slogovi i glasovi',label:'Pljesni slogove',desc:'Primjer s pljeskanjem, pa kartice, vlakić ili kućice po broju slogova. Može i s vašim riječima.',
 params:[{key:'raspored',label:'Raspored',opts:[['nasumicno','Svaki put drugi'],['kartice','Kartice s pljeskanjem'],['vlakic','Vlakić od slogova'],['kucice','Razvrstaj u kućice']],def:'nasumicno'},P_RIJECI],
 draw(ctx,o,r,p){const L=AGE_LEVEL[o.age];const mx=maxSylFor(L);const lay=layoutOf(o,r,['kartice','vlakic','kucice']);
  const words=wordsOf(o,r,b=>b.syl.length<=mx&&(b.own||b.e));
  const f=frame(ctx,'izgovor','Pljesni slogove',lay==='kucice'?'Izgovori riječ i pljesni. Spoji sličicu s kućicom koja ima toliko pljesaka.':lay==='vlakic'?'Izgovori riječ i pljesni. Za svaki pljesak oboji jedan vagon.':'Izgovori riječ i pljesni za svaki slog. Za svaki pljesak oboji jedan dlan.',p);
  // primjer
  const ex=BANK.find(b=>b.w==='banana')||words[0];let y=f.top;card(ctx,M,y,PW-2*M,250,f.col,f.col+'10');chip(ctx,'PRIMJER',M+30,y+55,f.col,26);
  emoji(ctx,ex.e,M+150,y+150,140);const sx=M+300,sw=PW-M-60-sx;ex.syl.forEach((s,k)=>{const cx=sx+sw*(k+0.5)/ex.syl.length;txt(ctx,s.toUpperCase(),cx,y+110,62,INK,'center',700);emoji(ctx,'👏',cx,y+180,80);if(k<ex.syl.length-1)txt(ctx,'–',sx+sw*(k+1)/ex.syl.length,y+105,60,GREY,'center',700);});
  txt(ctx,`${ex.syl.length} pljeska`,PW-M-40,y+235,26,'#6d6878','right',700);
  y+=290;const H=f.bottom-y;
  if(lay==='kartice'){const cols=2,rows=4,cw=(PW-2*M)/cols,rh=H/rows;for(let i=0;i<8;i++){const b=words[i%words.length];const x=M+(i%cols)*cw,yy=y+Math.floor(i/cols)*rh;picCard(ctx,b,x+10,yy+10,280,rh-20,f.col);
      const n=Math.max(mx,b.syl.length);const step=Math.min(120,(cw-320)/n);for(let k=0;k<n;k++)clap(ctx,x+340+step*(k+0.5),yy+rh/2,step*0.85,false,f.col);}}
  else if(lay==='vlakic'){const n=Math.min(6,Math.floor(H/260));const rh=H/n;for(let i=0;i<n;i++){const b=words[i%words.length];const yy=y+i*rh;picCard(ctx,b,M,yy+10,260,rh-20,f.col);
      emoji(ctx,'🚂',M+360,yy+rh/2,120);const wn=Math.max(mx,b.syl.length);const ww=Math.min(170,(PW-M-460)/wn);for(let k=0;k<wn;k++){const cx=M+460+ww*(k+0.5);ctx.save();rrect(ctx,cx-ww*0.42,yy+rh*0.3,ww*0.84,rh*0.36,14);ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.stroke();ctx.restore();
        [-0.22,0.22].forEach(d=>{ctx.beginPath();ctx.arc(cx+d*ww,yy+rh*0.7,rh*0.05,0,7);ctx.fillStyle=INK;ctx.fill();});if(k>0){ctx.beginPath();ctx.moveTo(cx-ww*0.58,yy+rh*0.48);ctx.lineTo(cx-ww*0.42,yy+rh*0.48);ctx.lineWidth=5;ctx.stroke();}}}}
  else{const hn=Math.min(mx,4);const pics=words.filter(b=>b.syl.length<=hn).slice(0,8);const cols=4,pw=(PW-2*M)/cols,ph=Math.min(420,(H-470)/2-20);
    pics.forEach((b,i)=>{const x=M+(i%cols)*pw,yy=y+Math.floor(i/cols)*(ph+20);picCard(ctx,b,x+10,yy,pw-20,ph,f.col);endDot(ctx,x+pw/2,yy+ph+8,f.col);});
    const hy=f.bottom-380,hw=(PW-2*M)/hn;for(let k=0;k<hn;k++){const cx=M+hw*(k+0.5);const w=Math.min(300,hw-30);ctx.save();ctx.beginPath();ctx.moveTo(cx-w/2-20,hy+120);ctx.lineTo(cx,hy);ctx.lineTo(cx+w/2+20,hy+120);ctx.closePath();ctx.fillStyle=['#ffb3c1','#a7d8ff','#ffe08a','#b8ecc7'][k];ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.stroke();
      ctx.beginPath();ctx.rect(cx-w/2,hy+120,w,240);ctx.fillStyle='#fff';ctx.fill();ctx.stroke();ctx.restore();endDot(ctx,cx,hy-20,f.col);
      for(let q=0;q<k+1;q++)emoji(ctx,'👏',cx-(k)*36+q*72,hy+200,62);txt(ctx,`${k+1}`,cx,hy+320,70,f.col,'center',700);}}
 }};

// ---------- 2. Rima ----------
const RHYMES=[['ava',[['krava','🐄'],['trava','🌿'],['tava','🍳']]],['ica',[['ptica','🐦'],['lisica','🦊'],['žlica','🥄'],['loptica','⚽'],['kokica','🍿']]],['on',[['balon','🎈'],['slon','🐘'],['telefon','📞'],['kamion','🚚']]],['ak',[['rak','🦀'],['vlak','🚂'],['oblak','☁️']]],['uk',[['luk','🧅'],['vuk','🐺'],['pauk','🕷️']]],['ir',[['sir','🧀'],['leptir','🦋']]],['apa',[['kapa','🧢'],['šapa','🐾']]],['ama',[['mama','👩'],['lama','🦙']]],['edo',[['medo','🐻'],['djedo','👴']]],['aba',[['žaba','🐸'],['baba','👵']]],['as',[['pas','🐶'],['ananas','🍍']]],['ijet',[['cvijet','🌸'],['svijet','🌍']]],['una',[['kruna','👑'],['luna','🌙']]],['rkva',[['mrkva','🥕'],['crkva','⛪']]],['ile',[['pile','🐥'],['vile','🧚']]],['ina',[['mandarina','🍊'],['balerina','🩰'],['violina','🎻']]],['ela',[['pčela','🐝'],['cipela','👟']]]];
GENS.rime={cat:'izgovor',sub:'Rima i slogovi',label:'Što se rimuje?',desc:'Rima je prvi korak fonološke svjesnosti: spoji riječi koje zvuče slično ili pronađi uljeza.',
 params:[{key:'raspored',label:'Vrsta',opts:[['nasumicno','Svaki put drugi'],['spoji','Spoji parove'],['uljez','Pronađi uljeza']],def:'nasumicno'}],
 draw(ctx,o,r,p){const L=AGE_LEVEL[o.age];const lay=L===0?'spoji':layoutOf(o,r,['spoji','uljez']);const groups=shuffle(r,RHYMES);
  if(lay==='spoji'){const n=L===0?4:5;const f=frame(ctx,'izgovor','Što se rimuje?','Izgovori obje riječi. Spoji crtom sličice koje se rimuju (zvuče slično na kraju): krava – trava.',p);
    const pairs=groups.slice(0,n).map(([e,ws])=>shuffle(r,ws).slice(0,2));const right=shuffle(r,pairs.map(pq=>pq[1]));const rh=(f.bottom-f.top)/n;const cw=Math.min(420,rh*1.15);
    pairs.forEach((pq,i)=>{const y=f.top+i*rh;picCard(ctx,{w:pq[0][0],e:pq[0][1]},M,y+12,cw,rh-24,f.col,{fill:f.col+'08'});endDot(ctx,M+cw+30,y+rh/2,f.col);
      picCard(ctx,{w:right[i][0],e:right[i][1]},PW-M-cw,y+12,cw,rh-24,f.col);endDot(ctx,PW-M-cw-30,y+rh/2,f.col);});return;}
  const f=frame(ctx,'izgovor','Pronađi uljeza','Izgovori sve riječi u redu. Tri se rimuju, a jedna ne. Prekriži uljeza!',p);const n=5,rh=(f.bottom-f.top)/n;
  const big=groups.filter(([e,ws])=>ws.length>=3);for(let i=0;i<n;i++){const [e,ws]=big[i%big.length];const three=shuffle(r,ws).slice(0,3);const odd=pick(r,groups.filter(g=>g[0]!==e))[1];const odd1=pick(r,odd);
    const row=shuffle(r,[...three,odd1]);const cw=(PW-2*M)/4;row.forEach((w,k)=>picCard(ctx,{w:w[0],e:w[1]},M+k*cw+10,f.top+i*rh+12,cw-20,rh-24,f.col,{fill:i%2?'#fff':f.col+'08'}));}}};

// ---------- 3. Spajanje (sinteza) ----------
GENS.sinteza={cat:'izgovor',sub:'Glasovna analiza i sinteza',label:'Spoji u riječ',desc:'Roditelj kaže riječ rastavljenu na slogove ili glasove, a dijete pronađe sličicu (slušna sinteza).',
 params:[{key:'nacin',label:'Rastavi na',opts:[['dob','Prema dobi'],['slogovi','Slogove (MA – ČKA)'],['glasovi','Glasove (M – A – Č – K – A)']],def:'dob'},P_RIJECI],
 draw(ctx,o,r,p){const L=AGE_LEVEL[o.age];const g=o.nacin==='glasovi'||(o.nacin!=='slogovi'&&L>=2);
  const f=frame(ctx,'izgovor','Što sam rekao?',g?'Roditelj polako kaže glasove, dijete ih spoji u riječ i zaokruži sličicu.':'Roditelj kaže riječ po slogovima, dijete je spoji i zaokruži sličicu.',p);
  const pool=wordsOf(o,r,b=>b.e&&(g?b.g.length<=[3,4,5,6][L]:b.syl.length>=2&&b.syl.length<=maxSylFor(L)));const n=6,rh=(f.bottom-f.top)/n;
  for(let i=0;i<n;i++){const b=pool[i%pool.length];const y=f.top+i*rh;const others=shuffle(r,BANK.filter(x=>x.w!==b.w&&x.e)).slice(0,2);const opts=shuffle(r,[b,...others]);
    ctx.save();rrect(ctx,M,y+18,520,rh-36,30);ctx.fillStyle='#fff7df';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle='#e9c46a';ctx.stroke();ctx.restore();
    emoji(ctx,'🗣️',M+60,y+rh/2,70);const said=(g?b.g:b.syl).map(s=>s.toUpperCase()).join(g?' – ':' – ');
    txt(ctx,'Roditelj kaže:',M+110,y+rh*0.36,24,'#8a7340','left',700);txt(ctx,said,M+110,y+rh*0.66,said.length>16?34:44,INK,'left',700);
    const cw=(PW-2*M-560)/3;opts.forEach((ob,k)=>picCard(ctx,ob,M+560+k*cw+8,y+14,cw-16,rh-28,f.col,{caption:false}));}
 }};

// ---------- 4. Slušno razlikovanje (minimalni parovi) ----------
const MIN_PAIRS=[[['koza','🐐'],['kosa','💇‍♀️'],'Z / S'],[['ruka','✋'],['luka','⚓'],'R / L'],[['kapa','🧢'],['šapa','🐾'],'K / Š'],[['kost','🦴'],['most','🌉'],'K / M'],[['luk','🧅'],['vuk','🐺'],'L / V'],[['ruža','🌹'],['ruka','✋'],'Ž / K'],[['čaša','🥛'],['kaša','🥣'],'Č / K'],[['mama','👩'],['lama','🦙'],'M / L'],[['kuka','🪝'],['ruka','✋'],'K / R'],[['kost','🦴'],['kist','🖌️'],'O / I'],[['rak','🦀'],['mak','🌺'],'R / M'],[['žaba','🐸'],['baba','👵'],'Ž / B'],[['list','🍁'],['kist','🖌️'],'L / K'],[['pile','🐥'],['vile','🧚'],'P / V']];
GENS.razlikovanje={cat:'izgovor',sub:'Vježbe izgovora',label:'Što čuješ? (parovi riječi)',desc:'Minimalni parovi: riječi koje se razlikuju u jednom glasu (koza – kosa). Dijete pokaže ili zaokruži riječ koju je čulo.',
 params:[{key:'raspored',label:'Vrsta',opts:[['nasumicno','Svaki put drugi'],['pokazi','Zaokruži što čuješ'],['isto','Isto ili različito?']],def:'nasumicno'}],
 draw(ctx,o,r,p){const lay=layoutOf(o,r,['pokazi','isto']);const pairs=shuffle(r,MIN_PAIRS);const n=6;
  const f=frame(ctx,'izgovor',lay==='isto'?'Isto ili različito?':'Što čuješ?',lay==='isto'?'Roditelj kaže dvije riječi (isto ili različito). Ako su iste, oboji sunce, ako su različite, oboji oblak.':'Roditelj kaže jednu riječ iz para. Dijete zaokruži sličicu koju je čulo.',p);const rh=(f.bottom-f.top)/n;
  for(let i=0;i<n;i++){const [a,b,lab]=pairs[i%pairs.length];const y=f.top+i*rh;card(ctx,M,y+10,PW-2*M,rh-20,f.col,i%2?'#fff':f.col+'08');
    const cw=Math.min(330,rh*1.1);picCard(ctx,{w:a[0],e:a[1]},M+30,y+24,cw,rh-48,f.col);picCard(ctx,{w:b[0],e:b[1]},M+60+cw,y+24,cw,rh-48,f.col);
    const sx=M+100+2*cw;chip(ctx,lab,sx,y+rh*0.3,'#8a7d9b',26);
    if(lay==='isto'){const said=r()<0.5?`${a[0]} – ${a[0]}`:`${a[0]} – ${b[0]}`;txt(ctx,'Roditelj kaže: '+said,sx,y+rh*0.6,30,INK,'left',700);emoji(ctx,'☀️',PW-M-220,y+rh/2,90);emoji(ctx,'☁️',PW-M-90,y+rh/2,90);
      ctx.save();[PW-M-220,PW-M-90].forEach(x=>{ctx.beginPath();ctx.arc(x,y+rh/2,62,0,7);ctx.setLineDash([8,8]);ctx.lineWidth=4;ctx.strokeStyle=f.col;ctx.stroke();});ctx.restore();}
    else txt(ctx,'Roditelj kaže: '+(r()<0.5?a[0]:b[0]),sx,y+rh*0.62,30,INK,'left',700);}
  txt(ctx,'Najprije dijete samo sluša i pokazuje. Tek kad dobro razlikuje, neka i samo izgovara obje riječi.',PW/2,f.bottom-6,24,'#8a8496','center',700);}};

// ---------- 5. Vježbe za usta i jezik ----------
const ORAL=[['🐱','Maca pije mlijeko','Isplazi jezik i brzo ga vrati, kao maca kad pije.'],['🕰️','Sat tik-tak','Vrh jezika ide lijevo-desno u kutove usana.'],['🐴','Konjić','Klikni jezikom o nepce: klop-klop.'],['🍯','Medo liže med','Jezikom obliži gornju usnu u krug.'],['🐟','Ribica','Usne u O, pa široki osmijeh. Ponovi 5 puta.'],['🎈','Balon','Napuhni obraze i zadrži zrak, pa pusti: pfff.'],['🕯️','Puhni svjećicu','Puši polako i dugo, pa kratko i jako.'],['🦷','Četkica','Jezikom „operi” zube iznutra, gore i dolje.'],['🐶','Psić dahće','Jezik van, brzo dišemo kao psić.'],['😘','Pusa','Ispruži usne kao za pusu, pa ih razvuci u osmijeh.'],['🦒','Žirafa','Vrh jezika gore prema nosu, pa dolje prema bradi.'],['🥁','Bubanj','Vrh jezika brzo tapka iza gornjih zubi: d-d-d-d.']];
GENS.usta={cat:'izgovor',sub:'Vježbe izgovora',label:'Vježbe za usta i jezik',desc:'Igre za zagrijavanje usana i jezika (2–3 minute dnevno) s tablicom za tjedan.',params:[],
 draw(ctx,o,r,p){const L=AGE_LEVEL[o.age];const f=frame(ctx,'izgovor','Gimnastika za usta','Radite pred ogledalom, kao igru. Svaku vježbu ponovite 5 puta. Kad je dijete napravi, oboji zvjezdicu za taj dan.',p);
  const ex=shuffle(r,ORAL).slice(0,L===0?6:8);const cols=2,rows=Math.ceil(ex.length/cols),cw=(PW-2*M)/cols,rh=(f.bottom-f.top-50)/rows;
  ex.forEach(([e,n,d],i)=>{const x=M+(i%cols)*cw,y=f.top+Math.floor(i/cols)*rh;card(ctx,x+10,y+10,cw-20,rh-20,f.col,i%2?'#fff':f.col+'08');emoji(ctx,e,x+100,y+rh*0.38,110);
    txt(ctx,n,x+190,y+70,36,INK,'left',700);wrapText(ctx,d,x+190,y+115,cw-230,26,32,'#4a4458');
    ['P','U','S','Č','P'].forEach((dd,k)=>{const sx=x+210+k*((cw-260)/5);star5(ctx,sx,y+rh-70,28,null,'#c9c4d3');txt(ctx,dd,sx,y+rh-24,22,'#8a8496','center',700);});});
  txt(ctx,'Vježbe za usta su igra i zagrijavanje. Glas se najbolje uči vježbanjem samog glasa (slog, riječ, rečenica).',PW/2,f.bottom-6,24,'#8a8496','center',700);}};

// ---------- 6. Koliko glasova? (kućice za glasove) ----------
GENS.brojglasova={cat:'izgovor',sub:'Glasovna analiza i sinteza',label:'Koliko glasova?',desc:'Glasovne kućice: dijete polako izgovara riječ i za svaki glas stavi žeton ili oboji kućicu (za starije).',
 params:[{key:'raspored',label:'Vrsta',opts:[['nasumicno','Svaki put drugi'],['kucice','Kućice za glasove'],['brojka','Napiši koliko glasova']],def:'nasumicno'},P_RIJECI],
 draw(ctx,o,r,p){const L=AGE_LEVEL[o.age];const lay=layoutOf(o,r,['kucice','brojka']);const mx=[3,4,5,6][L];const ws=wordsOf(o,r,b=>b.g.length<=mx&&(b.own||b.e));
  const f=frame(ctx,'izgovor','Koliko glasova?',lay==='kucice'?'Izgovori riječ polako, glas po glas. Za svaki glas oboji jednu kućicu (ili stavi žeton).':'Izgovori riječ glas po glas, broji na prste i upiši broj.',p);
  const ex=BANK.find(b=>b.w==='sir')||ws[0];card(ctx,M,f.top,PW-2*M,200,f.col,f.col+'10');chip(ctx,'PRIMJER',M+30,f.top+50,f.col,26);emoji(ctx,ex.e,M+140,f.top+120,110);
  ex.g.forEach((g,k)=>{ctx.save();rrect(ctx,M+260+k*130,f.top+60,110,110,16);ctx.fillStyle=['#ffb3c1','#a7d8ff','#ffe08a','#b8ecc7'][k%4];ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.stroke();ctx.restore();txt(ctx,g.toUpperCase(),M+315+k*130,f.top+140,56,INK,'center',700);});
  txt(ctx,`= ${ex.g.length} glasa`,M+300+ex.g.length*130,f.top+140,46,INK,'left',700);
  const top=f.top+240,cols=2,rows=4,cw=(PW-2*M)/cols,rh=(f.bottom-top)/rows;
  for(let i=0;i<8;i++){const b=ws[i%ws.length];const x=M+(i%cols)*cw,y=top+Math.floor(i/cols)*rh;picCard(ctx,b,x+10,y+10,260,rh-20,f.col);
    if(lay==='kucice'){const n=b.g.length;const s=Math.min(90,(cw-320)/n-10);for(let k=0;k<n;k++){ctx.save();rrect(ctx,x+300+k*(s+12),y+rh/2-s/2,s,s,12);ctx.lineWidth=5;ctx.strokeStyle=f.col;ctx.stroke();ctx.restore();}}
    else{emoji(ctx,'✋',x+360,y+rh/2,90);txt(ctx,'=',x+450,y+rh/2+25,70,INK,'center',700);answerBox(ctx,x+500,y+rh/2-65,130,f.col);}}
 }};

// redoslijed u izborniku: od lakšeg prema težem
GENS.slogovi.sub='Rima i slogovi';
(function(){const order=['crte','put','labirint','slova','ime','brojke','brojanje','kolicina','brojevna','usporedi','zbrajanje','oduzimanje','nizovi','oblici','rime','slogovi','prviglas','zadnjiglas','sinteza','brojglasova','razlikovanje','usta','gdjeglas','logoped','vodic'];
  const all=Object.assign({},GENS);Object.keys(GENS).forEach(k=>delete GENS[k]);order.forEach(k=>{if(all[k])GENS[k]=all[k];});Object.keys(all).forEach(k=>{if(!GENS[k])GENS[k]=all[k];});})();
