// ===== Jurko: nove i proširene vrste listića (nadjačava dio iz gens.js) =====

// ---------- vlastiti motivi: roditelj upiše što dijete broji ----------
const EXTRA_EMOJI=[['jabuka','🍎'],['kruška','🍐'],['banana','🍌'],['jagoda','🍓'],['trešnja','🍒'],['grožđe','🍇'],['naranča','🍊'],['limun','🍋'],['lubenica','🍉'],['mrkva','🥕'],['kukuruz','🌽'],['rajčica','🍅'],['krastavac','🥒'],['gljiva','🍄'],['kolač','🧁'],['torta','🎂'],['keks','🍪'],['sladoled','🍦'],['bombon','🍬'],['lizalica','🍭'],['pizza','🍕'],['pica','🍕'],['pomfrit','🍟'],['krafna','🍩'],['čokolada','🍫'],['sir','🧀'],['jaje','🥚'],
 ['pas','🐶'],['psić','🐶'],['pesek','🐶'],['mačka','🐱'],['maca','🐱'],['zec','🐰'],['zeko','🐰'],['miš','🐭'],['medo','🐻'],['medvjed','🐻'],['lisica','🦊'],['vuk','🐺'],['jež','🦔'],['vjeverica','🐿️'],['sova','🦉'],['ptica','🐦'],['pile','🐥'],['kokoš','🐔'],['patka','🦆'],['krava','🐄'],['svinja','🐷'],['prase','🐷'],['konj','🐴'],['ovca','🐑'],['koza','🐐'],['žaba','🐸'],['riba','🐟'],['ribica','🐠'],['kit','🐳'],['dupin','🐬'],['hobotnica','🐙'],['rak','🦀'],['kornjača','🐢'],['zmija','🐍'],['lav','🦁'],['tigar','🐯'],['slon','🐘'],['žirafa','🦒'],['zebra','🦓'],['majmun','🐒'],['pingvin','🐧'],['jednorog','🦄'],['zmaj','🐉'],['dinosaur','🦕'],['dino','🦖'],['leptir','🦋'],['pčela','🐝'],['bubamara','🐞'],['mrav','🐜'],['puž','🐌'],['pauk','🕷️'],['gusjenica','🐛'],
 ['auto','🚗'],['autić','🚗'],['kamion','🚚'],['autobus','🚌'],['vlak','🚂'],['avion','✈️'],['brod','🚢'],['bicikl','🚲'],['traktor','🚜'],['raketa','🚀'],['helikopter','🚁'],['vatrogasno','🚒'],['policija','🚓'],['hitna','🚑'],['motor','🏍️'],
 ['lopta','⚽'],['balon','🎈'],['poklon','🎁'],['kruna','👑'],['zvijezda','⭐'],['srce','❤️'],['sunce','☀️'],['mjesec','🌙'],['oblak','☁️'],['duga','🌈'],['pahulja','❄️'],['snjegović','⛄'],['cvijet','🌸'],['tulipan','🌷'],['ruža','🌹'],['suncokret','🌻'],['drvo','🌳'],['bor','🎄'],['list','🍁'],['lišće','🍂'],['kesten','🌰'],['žir','🌰'],['bundeva','🎃'],['školjka','🐚'],['kamen','🪨'],
 ['kuća','🏠'],['dvorac','🏰'],['lutka','🪆'],['medvjedić','🧸'],['kocka','🎲'],['knjiga','📕'],['olovka','✏️'],['bojica','🖍️'],['škare','✂️'],['sat','⏰'],['zvono','🔔'],['kapa','🧢'],['šešir','🎩'],['čarapa','🧦'],['rukavica','🧤'],['cipela','👟'],['haljina','👗'],['majica','👕'],['kišobran','☂️'],['ključ','🔑'],['gitara','🎸'],['bubanj','🥁'],['princeza','👸'],['vila','🧚'],['robot','🤖'],['duh','👻'],['vještica','🧙']];
function emojiDict(){if(emojiDict.c)return emojiDict.c;const m=new Map();EXTRA_EMOJI.forEach(([w,e])=>m.set(w,e));(typeof BANK!=='undefined'?BANK:[]).forEach(b=>{if(!m.has(b.w))m.set(b.w,b.e);});return emojiDict.c=[...m.entries()];}
function stem(w){return w.slice(0,Math.max(3,w.length-2));}
function wordToEmoji(w){w=w.toLowerCase().trim();if(!w)return null;if(/\p{Extended_Pictographic}/u.test(w))return w;
  let best=null,bl=0;for(const [k,e] of emojiDict()){if(k===w)return e;const s1=stem(w),s2=stem(k);if((k.startsWith(s1)||w.startsWith(s2))&&Math.min(s1.length,s2.length)>bl){best=e;bl=Math.min(s1.length,s2.length);}}return best;}
function parseCustom(s){if(!s)return [];const out=[];
  const em=[...String(s).matchAll(/\p{Extended_Pictographic}(️|‍\p{Extended_Pictographic})*/gu)].map(m=>m[0]);out.push(...em);
  String(s).replace(/\p{Extended_Pictographic}(️|‍\p{Extended_Pictographic})*/gu,' ').split(/[\s,;.]+|\bi\b/).forEach(t=>{const e=wordToEmoji(t);if(e&&!out.includes(e))out.push(e);});return out;}
function iconsOf(o){const c=parseCustom(o.vlastiti);if(c.length)return c;return motifIcons(o.motiv);}
const P_MOTIV={key:'motiv',label:'Motiv',opts:MOTIF_OPTS,def:'auto'};
const P_VLASTITI={key:'vlastiti',label:'Ili upišite što brojati',type:'text',hint:'npr. auti, jabuke, dinosauri',def:''};
const P_VEL={key:'velicina',label:'Veličina redova',opts:[['mali','Mali (10 redova)'],['srednji','Srednji (8 redova)'],['veliki','Veliki (6 redova)']],def:'srednji'};
const P_REDOVI={key:'redovi',label:'Ili upiši broj redova (3–16)',type:'num',hint:'npr. 9',def:''};
function rowsOf(o,def){const u=parseInt(o.redovi,10);if(u>=3&&u<=16)return u;return {mali:10,srednji:8,veliki:6}[o.velicina]||def||8;}
function layoutOf(o,r,list){return (o.raspored&&o.raspored!=='nasumicno'&&list.includes(o.raspored))?o.raspored:pick(r,list);}

// ---------- pomoćni crteži ----------
function card(ctx,x,y,w,h,col,fill){ctx.save();rrect(ctx,x,y,w,h,30);ctx.fillStyle=fill||'#fff';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=col+'66';ctx.stroke();ctx.restore();}
function chip(ctx,s,x,y,col,size){size=size||30;ctx.save();ctx.font=`700 ${size}px ${FONT}`;const w=ctx.measureText(s).width+size*1.2;rrect(ctx,x,y-size*0.95,w,size*1.5,size*0.75);ctx.fillStyle=col;ctx.fill();ctx.fillStyle='#fff';ctx.textBaseline='alphabetic';ctx.fillText(s,x+size*0.6,y+size*0.18);ctx.restore();return w;}
function scatterPts(r,n,x,y,w,h,d){const pts=[];let tries=0;while(pts.length<n&&tries<6000){tries++;const px=x+d/2+r()*(w-d),py=y+d/2+r()*(h-d);if(pts.every(([a,b])=>(a-px)**2+(b-py)**2>d*d))pts.push([px,py]);if(tries%1500===0)d*=0.9;}return pts;}
function numStrip(ctx,max,cx,y,col,size){size=size||56;const n=Math.min(max,10);const step=size*1.25;for(let k=1;k<=n;k++){const x=cx-(n-1)*step/2+(k-1)*step;ctx.beginPath();ctx.arc(x,y,size*0.55,0,7);ctx.fillStyle='#f6f4fa';ctx.fill();txt(ctx,String(k),x,y+size*0.35,size,INK,'center',700);}}
function diceFace(ctx,n,cx,cy,s,col){ctx.save();rrect(ctx,cx-s/2,cy-s/2,s,s,s*0.18);ctx.fillStyle='#fff';ctx.fill();ctx.lineWidth=6;ctx.strokeStyle=INK;ctx.stroke();
  const P={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]};
  const pts=n<=6?P[n]:[...P[6].map(([a,b])=>[a-0.15,b]),...[...Array(n-6)].map((_,k)=>[0.55,-1+k*0.66])];
  pts.forEach(([a,b])=>{ctx.beginPath();ctx.arc(cx+a*s*0.28,cy+b*s*0.28,s*0.09,0,7);ctx.fillStyle=col||INK;ctx.fill();});ctx.restore();}
function capRatio(){if(capRatio.v)return capRatio.v;const c=document.createElement('canvas').getContext('2d');c.font=`700 100px ${FONT}`;const m=c.measureText('H');return capRatio.v=(m.actualBoundingBoxAscent||70)/100;}
function hollowText(ctx,s,x,y,size,col,maxW){ctx.save();ctx.font=`700 ${size}px ${FONT}`;if(maxW){const w=ctx.measureText(s).width;if(w>maxW){size*=maxW/w;ctx.font=`700 ${size}px ${FONT}`;}}ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.lineJoin='round';ctx.lineWidth=size*0.09;ctx.strokeStyle=col||INK;ctx.strokeText(s,x,y);ctx.fillStyle='#fff';ctx.fillText(s,x,y);ctx.restore();}
function sectionTitle(ctx,s,x,y,col){ctx.save();ctx.beginPath();ctx.arc(x+14,y-12,14,0,7);ctx.fillStyle=col;ctx.fill();ctx.restore();txt(ctx,s,x+40,y,34,INK,'left',700);}

// ---------- PISANJE: labirint ----------
GENS.labirint={cat:'pisanje',sub:'Grafomotorika',label:'Labirint',desc:'Pronađi put kroz labirint. Lagani, srednji ili teški, uz motive.',
 params:[{key:'tezina',label:'Težina',opts:[['laki','Laki'],['srednji','Srednji'],['teski','Teški']],def:'laki'},P_MOTIV],
 draw(ctx,o,r,p){
  const L=AGE_LEVEL[o.age];const base=[[4,5],[5,7],[7,9],[9,12]][L];const k={laki:1,srednji:1.6,teski:2.3}[o.tezina]||1;
  const cw=Math.min(18,Math.round(base[0]*k)),ch=Math.min(24,Math.round(base[1]*k));
  const pairs=motifPairs(o.motiv)||PAIRS;const [a,b,cap]=pick(r,pairs);
  const tl={laki:'',srednji:' (srednji)',teski:' (teški)'}[o.tezina]||'';
  const f=frame(ctx,'pisanje',(motifName(o.motiv)?motifName(o.motiv)+': ':'')+'Labirint'+tl,cap?`${cap}! Pronađi put od zelene točkice do cilja.`:`Pomozi da ${a} dođe do ${b}. Kreni od zelene točkice.`,p);
  const W=PW-2*M-260,H=f.bottom-f.top-120;const cs=Math.min(W/cw,H/ch);const ox=(PW-cs*cw)/2,oy=f.top+60+(H-cs*ch)/2;
  // labirint (DFS s nasumičnim izborom; teži = duži hodnici)
  const vis=[...Array(ch)].map(()=>Array(cw).fill(false));const walls=[...Array(ch)].map(()=>[...Array(cw)].map(()=>({n:1,e:1,s:1,w:1})));
  const st=[[0,0]];vis[0][0]=true;
  while(st.length){const [y,x]=st[st.length-1];const nb=[[y-1,x,'n','s'],[y+1,x,'s','n'],[y,x-1,'w','e'],[y,x+1,'e','w']].filter(([yy,xx])=>yy>=0&&xx>=0&&yy<ch&&xx<cw&&!vis[yy][xx]);
    if(!nb.length){st.pop();continue;}const [yy,xx,d1,d2]=pick(r,nb);walls[y][x][d1]=0;walls[yy][xx][d2]=0;vis[yy][xx]=true;st.push([yy,xx]);}
  walls[0][0].w=0;walls[ch-1][cw-1].e=0;
  // podloga
  ctx.save();rrect(ctx,ox-24,oy-24,cs*cw+48,cs*ch+48,36);ctx.fillStyle=f.col+'10';ctx.fill();ctx.restore();
  const lw=Math.max(6,Math.min(16,cs*0.14));
  ctx.save();ctx.lineWidth=lw;ctx.lineCap='round';ctx.strokeStyle=INK;
  for(let y=0;y<ch;y++)for(let x=0;x<cw;x++){const c=walls[y][x],X=ox+x*cs,Y=oy+y*cs;ctx.beginPath();
    if(c.n){ctx.moveTo(X,Y);ctx.lineTo(X+cs,Y);} if(c.w){ctx.moveTo(X,Y);ctx.lineTo(X,Y+cs);} if(y===ch-1&&c.s){ctx.moveTo(X,Y+cs);ctx.lineTo(X+cs,Y+cs);} if(x===cw-1&&c.e){ctx.moveTo(X+cs,Y);ctx.lineTo(X+cs,Y+cs);} ctx.stroke();}
  ctx.restore();
  const isz=Math.max(90,Math.min(130,cs*1.1));
  emoji(ctx,a,ox-isz*0.75,oy+cs/2,isz);emoji(ctx,b,ox+cw*cs+isz*0.75,oy+(ch-0.5)*cs,isz);
  LSC=Math.max(0.5,Math.min(1,cs/110));startDot(ctx,ox+cs*0.3,oy+cs/2,f.col);LSC=1;
  if(cap)capText(ctx,cap,PW/2,f.bottom-10,34,'#8a8496','center');
 }};

// ---------- PISANJE: tiskana slova ----------
function traceGlyph(ctx,size,s,x,y){ctx.fillStyle='#efedf3';ctx.fillText(s,x,y);ctx.setLineDash([Math.max(10,size*0.07),Math.max(7,size*0.045)]);ctx.lineCap='round';ctx.lineJoin='round';ctx.lineWidth=Math.max(3,size*0.028);ctx.strokeStyle='#9d97ab';ctx.strokeText(s,x,y);ctx.setLineDash([]);}
function rowPattern(lvl,row){return k=>{if(row===0&&k===0)return 'S';if(lvl==='lako')return 'T';if(lvl==='srednje'){if(row<=1)return 'T';if(row===2)return k%2?'D':'T';return k===0?'T':k===1?'D':'E';}if(row===0)return k<3?'T':k===3?'D':'E';return k===0?'T':k===1?'D':'E';};}
function slozenostOf(o){const L=AGE_LEVEL[o.age];return o.slozenost&&o.slozenost!=='dob'?o.slozenost:['lako','lako','srednje','tesko'][L];}
function letterRow(ctx,s,x1,x2,yt,yb,col,nSolid,nTrace,icon,caption,pat){
  const h=yb-yt;LSC=Math.max(0.55,Math.min(1,h/185));
  if(icon)emoji(ctx,icon,x1-80,(yt+yb)/2,Math.min(90,h*1.1));
  if(caption)capText(ctx,caption,M,yt-(LSC<1?14:30),LSC<1?22:27,'#8a8496','left');
  guideLines(ctx,x1-10,x2,yt,yb);
  const lower=s===s.toLowerCase()&&s!==s.toUpperCase();
  const size=h/capRatio();ctx.save();ctx.font=`700 ${size}px ${FONT}`;const gw=ctx.measureText(s).width;ctx.restore();
  const step=gw+Math.max(40,h*0.45);const n=Math.max(2,Math.floor((x2-x1-10)/step));
  for(let k=0;k<n;k++){const x=x1+10+k*step;
    if(pat){const m=pat(k);if(m==='S')txt(ctx,s,x,yb,size,col,'left',700);else if(m==='T'){ctx.save();ctx.font=`700 ${size}px ${FONT}`;traceGlyph(ctx,size,s,x,yb);ctx.restore();}else if(m==='D'){ctx.save();ctx.beginPath();ctx.arc(x+4,lower?(yt+yb)/2:yt,7*LSC+3,0,7);ctx.fillStyle='#2a9d3a';ctx.fill();ctx.restore();}continue;}
    if(k<nSolid)txt(ctx,s,x,yb,size,col,'left',700);
    else if(k<nSolid+nTrace){ctx.save();ctx.font=`700 ${size}px ${FONT}`;traceGlyph(ctx,size,s,x,yb);ctx.restore();}
    else if(k===nSolid+nTrace){ctx.save();ctx.beginPath();ctx.arc(x+4,lower?(yt+yb)/2:yt,7*LSC+3,0,7);ctx.fillStyle='#2a9d3a';ctx.fill();ctx.restore();}
  }
  LSC=1;}
function lettersCase(L,vel){return vel==='mala'?[L.toLowerCase()]:vel==='oboje'?[L,L.toLowerCase()]:[L];}
function slovaPages(o,p){const list=parseLetters(o.slova,p);if(o.nacin==='svasta')return list.length;const rows=rowsOf(o,8);const perPage=Math.max(1,Math.floor(rows/2));return Math.max(1,Math.ceil(list.length/perPage));}
GENS.slova={cat:'pisanje',sub:'Slova',label:'Tiskana slova',desc:'Velika i mala tiskana slova. Samo redovi za pisanje ili „sve i svašta” s jednim slovom (oboji, pronađi, sličice, piši).',
 params:[{key:'slova',label:'Slova',type:'text',def:'A, E, I',hint:'npr. A ili A, B, C, „sva”, „ime”'},{key:'vel',label:'Slova',opts:[['velika','Velika tiskana'],['mala','Mala tiskana'],['oboje','Velika i mala']],def:'velika'},
  {key:'nacin',label:'Vrsta listića',opts:[['svasta','Sve i svašta (1 slovo po listiću)'],['redovi','Samo redovi za pisanje']],def:'svasta'},P_VEL,P_REDOVI],
 draw(ctx,o,r,p){
  const all=parseLetters(o.slova,p);const page=o._page||0;const L=AGE_LEVEL[o.age];
  if(o.nacin==='redovi'){
    const rows=rowsOf(o,8);const perPage=Math.max(1,Math.floor(rows/2));const list=all.slice(page*perPage,page*perPage+perPage);if(!list.length)list.push('A');
    const f=frame(ctx,'pisanje',list.length===1?`Pišem slovo ${list[0]}`:'Pišem slova','Kreni od zelene točkice. Prvo piši po sivim točkicama, a onda sam/sama.',p);
    // raspodjela redova po slovima
    const seq=[];const base=Math.floor(rows/list.length),extra=rows%list.length;list.forEach((Ls,i)=>{const n=base+(i<extra?1:0);const cs=lettersCase(Ls,o.vel);for(let k=0;k<n;k++)seq.push([Ls,cs[k%cs.length],k]);});
    const rh=(f.bottom-f.top)/rows;
    seq.forEach(([Ls,s,k],i)=>{const ex=exampleWord(Ls,r);const yt=f.top+i*rh+rh*0.3,yb=f.top+(i+1)*rh-rh*0.12;
      const nS=k===0?1:0,nT=k===0?3:(k===1?2:1);
      letterRow(ctx,s,M+150,PW-M,yt,yb,f.col,nS+ (L<1?1:0),nT,ex.e,k===0?`${Ls} kao ${ex.w}`:'');});
    return;}
  // sve i svašta s jednim slovom
  const Ls=all[page]||all[0]||'A';const cs=lettersCase(Ls,o.vel);const main=cs.join(' ');
  const f=frame(ctx,'pisanje',`Slovo ${cs.join(' ')}`,`Upoznaj slovo ${Ls}! Oboji ga, pronađi ga, prepoznaj sličice i piši.`,p);
  let y=f.top+10;
  // 1. veliko slovo za bojanje + sličice
  const words=shuffle(r,BANK.filter(b=>b.g[0]===Ls));
  card(ctx,M,y,560,560,f.col,f.col+'0d');hollowText(ctx,main,M+280,y+430,420,f.col,480);
  txt(ctx,'Oboji me!',M+280,y+530,30,'#8a8496','center',700);
  const others=shuffle(r,BANK.filter(b=>b.g[0]!==Ls)).slice(0,6);const good=words.slice(0,3);const pics=shuffle(r,[...good,...others.slice(0,Math.max(3,6-good.length))]).slice(0,6);
  const bx=M+600,bw=PW-M-bx;sectionTitle(ctx,`Zaokruži sličice koje počinju na ${Ls}`,bx,y+40,f.col);
  pics.forEach((b,i)=>{const cx=bx+bw/6+(i%3)*bw/3,cy=y+170+Math.floor(i/3)*200;card(ctx,cx-90,cy-85,180,180,f.col);emoji(ctx,b.e,cx,cy-8,110);txt(ctx,b.w,cx,cy+78,24,'#6d6878','center',700);});
  y+=600;
  // 2. pronađi slovo
  sectionTitle(ctx,`Pronađi i zaokruži slovo ${Ls}`,M,y+40,f.col);
  const pool=shuffle(r,ALPHA.filter(x=>x!==Ls&&x.length===1)).slice(0,8);const bub=[];const cnt=7+ri(r,0,3);for(let i=0;i<22;i++)bub.push(i<cnt?Ls:pick(r,pool));
  shuffle(r,bub).forEach((ch,i)=>{const c=i%11,rw=Math.floor(i/11);const cx=M+60+c*(PW-2*M-120)/10,cy=y+120+rw*120+(c%2)*20;const s=o.vel==='mala'?ch.toLowerCase():(o.vel==='oboje'&&r()<0.5?ch.toLowerCase():ch);
    ctx.save();ctx.beginPath();ctx.arc(cx,cy,50,0,7);ctx.fillStyle=['#fff3d6','#e7f3ff','#ffe8ec','#e8f7ee'][i%4];ctx.fill();ctx.restore();txt(ctx,s,cx,cy+24,70,INK,'center',700);});
  y+=380;
  // 3. redovi za pisanje
  sectionTitle(ctx,`Piši slovo ${Ls}`,M,y+30,f.col);
  const rows=[3,4,4,4][L];const rh=(f.bottom-y-70)/rows;
  for(let i=0;i<rows;i++){const s=cs[i%cs.length];const yt=y+70+i*rh+rh*0.18,yb=y+70+(i+1)*rh-rh*0.12;letterRow(ctx,s,M+150,PW-M,yt,yb,f.col,i===0?1:0,i===0?3:(i<2?2:1),i===0&&good[0]?good[0].e:(good[i]?good[i].e:'✏️'),'');}
 }};

// ---------- PISANJE: moje ime ----------
GENS.ime={cat:'pisanje',sub:'Slova',label:'Moje ime',desc:'Ime djeteta za praćenje i samostalno pisanje, s odabirom veličine redova.',params:[P_VEL,P_REDOVI,{key:'vel',label:'Slova',opts:[['velika','VELIKA'],['mala','Velika i mala (Lara)']],def:'velika'}],
 draw(ctx,o,r,p){
  let name=((p&&p.name)||'IME');name=o.vel==='mala'?name[0].toUpperCase()+name.slice(1).toLowerCase():name.toUpperCase();
  const f=frame(ctx,'pisanje','Moje ime','Ovo je tvoje ime! Prati točkasta slova, a u zadnjim redovima napiši ga sam/sama.',p);
  const rows=rowsOf(o,8),rh=(f.bottom-f.top)/rows;const icons=shuffle(r,['⭐','🌈','🎈','🦋','🌸','👑','🐞','🍓','🚀','🐶','🐱','🌻','🦄','🍭','🐠','🍀']);
  for(let i=0;i<rows;i++){const yt=f.top+i*rh+rh*0.24,yb=f.top+(i+1)*rh-rh*0.12;const h=yb-yt;guideLines(ctx,M+130,PW-M,yt,yb);
    emoji(ctx,icons[i%icons.length],M+55,(yt+yb)/2,Math.min(90,h*1.1));
    let size=h/capRatio();ctx.save();ctx.font=`700 ${size}px ${FONT}`;let w=ctx.measureText(name).width;ctx.restore();const avail=PW-2*M-200;if(w>avail){size*=avail/w;w=avail;}
    const x=M+160;
    if(i===0)txt(ctx,name,x,yb,size,f.col,'left',700);
    else if(i<Math.ceil(rows*0.6)){ctx.save();ctx.font=`700 ${size}px ${FONT}`;traceGlyph(ctx,size,name,x,yb);ctx.restore();}
    else {ctx.save();ctx.beginPath();ctx.arc(x+4,yt,8,0,7);ctx.fillStyle='#2a9d3a';ctx.fill();ctx.restore();}}
 }};

// ---------- PISANJE: brojke ----------
function brojkeList(o){const a=Math.max(0,+o.od||0),b=Math.min(20,Math.max(a,+o.do||5));const out=[];for(let i=a;i<=b;i++)out.push(i);return out;}
function brojkePages(o){const nums=brojkeList(o);if(o.vrsta==='svasta')return nums.length;if(o.vrsta==='niz')return 1;const rows=rowsOf(o,8);const per=Math.max(1,Math.floor(rows/2));return Math.max(1,Math.ceil(nums.length/per));}
GENS.brojke={cat:'pisanje',sub:'Brojke',label:'Pišem brojke',desc:'Redovi za pisanje brojki, „sve i svašta” s jednom brojkom ili dopuni niz brojeva.',
 params:[{key:'od',label:'Od',type:'num',def:1},{key:'do',label:'Do',type:'num',def:5},{key:'vrsta',label:'Vrsta listića',opts:[['redovi','Redovi za pisanje'],['svasta','Sve i svašta (1 brojka po listiću)'],['niz','Dopuni niz brojeva']],def:'redovi'},P_VEL,P_REDOVI,P_MOTIV,P_VLASTITI],
 draw(ctx,o,r,p){
  const nums=brojkeList(o);const page=o._page||0;const L=AGE_LEVEL[o.age];const ics=shuffle(r,iconsOf(o));
  if(o.vrsta==='niz'){
    const f=frame(ctx,'pisanje','Dopuni niz brojeva','Koji broj nedostaje? Napiši ga u prazno mjesto.',p);
    const rows=rowsOf(o,8);const rh=(f.bottom-f.top)/rows;const hi=Math.max(nums[nums.length-1],5);
    for(let i=0;i<rows;i++){const len=Math.min(8,hi+1);const st=ri(r,Math.max(0,nums[0]),Math.max(nums[0],hi-len+1));const yt=f.top+i*rh+rh*0.26,yb=f.top+(i+1)*rh-rh*0.12;const h=yb-yt;
      emoji(ctx,ics[i%ics.length],M+50,(yt+yb)/2,Math.min(80,h*1.1));guideLines(ctx,M+110,PW-M,yt,yb);
      const step=(PW-2*M-140)/len;const hide=new Set(shuffle(r,[...Array(len)].map((_,k)=>k)).slice(0,Math.max(2,Math.floor(len/(L<2?3:2.4)))));
      const size=h/capRatio();for(let k=0;k<len;k++){const x=M+140+k*step+step*0.5;if(hide.has(k)){ctx.save();rrect(ctx,x-step*0.36,yt-6,step*0.72,h+12,14);ctx.setLineDash([12,9]);ctx.lineWidth=4;ctx.strokeStyle=f.col;ctx.stroke();ctx.restore();}
        else txt(ctx,String(st+k),x,yb,size,INK,'center',700);}}
    return;}
  if(o.vrsta==='svasta'){
    const n=nums[page]??nums[0];const f=frame(ctx,'pisanje',`Brojka ${n}`,`Upoznaj brojku ${n}! Oboji je, prebroji, nacrtaj i piši.`,p);let y=f.top+10;
    card(ctx,M,y,520,600,f.col,f.col+'0d');hollowText(ctx,String(n),M+260,y+470,470,f.col,440);txt(ctx,'Oboji me!',M+260,y+570,30,'#8a8496','center',700);
    const bx=M+560,bw=PW-M-bx;sectionTitle(ctx,`Zaokruži skupinu u kojoj je ${n}`,bx,y+40,f.col);
    const opts=shuffle(r,[n,...shuffle(r,[...Array(Math.max(n+3,6))].map((_,k)=>k+1).filter(v=>v!==n&&v<=10)).slice(0,2)]);
    opts.forEach((v,i)=>{const cy=y+80+i*175;card(ctx,bx,cy,bw,160,f.col);iconGroup(ctx,ics[i%ics.length],v,bx+bw/2,cy+80,bw-60,150,v>6?80:110);});
    y+=640;sectionTitle(ctx,`Nacrtaj ${n} ${n===1?'krug':n<5?'kruga':'krugova'}`,M,y+30,f.col);ctx.save();rrect(ctx,M,y+60,PW-2*M,250,30);ctx.setLineDash([16,12]);ctx.lineWidth=4;ctx.strokeStyle=f.col+'99';ctx.stroke();ctx.restore();
    y+=340;sectionTitle(ctx,`Piši brojku ${n}`,M,y+30,f.col);const rows=[3,4,4,4][L];const rh=(f.bottom-y-60)/rows;
    for(let i=0;i<rows;i++){const yt=y+60+i*rh+rh*0.18,yb=y+60+(i+1)*rh-rh*0.12;letterRow(ctx,String(n),M+150,PW-M,yt,yb,f.col,i===0?1:0,i===0?4:(i<2?3:1),ics[i%ics.length],'');}
    return;}
  // redovi
  const rows=rowsOf(o,8);const per=Math.max(1,Math.floor(rows/2));const list=nums.slice(page*per,page*per+per);if(!list.length)list.push(1);
  const f=frame(ctx,'pisanje',list.length===1?`Pišem brojku ${list[0]}`:'Pišem brojke','Prebroji sličice, piši po točkicama, a onda sam/sama. Kreni od zelene točkice.',p);
  const seq=[];const base=Math.floor(rows/list.length),extra=rows%list.length;list.forEach((n,i)=>{const c=base+(i<extra?1:0);for(let k=0;k<c;k++)seq.push([n,k]);});
  const rh=(f.bottom-f.top)/rows;
  seq.forEach(([n,k],i)=>{const yt=f.top+i*rh+rh*0.3,yb=f.top+(i+1)*rh-rh*0.12;const ic=ics[nums.indexOf(n)%ics.length];
    if(k===0){const cap=n===0?'0 – nula':`${n} ${ic}`.trim();txt(ctx,String(n)+' =',M,yt-(rh<200?12:26),rh<200?24:30,'#8a8496','left',700);
      const sz=Math.min(34,rh*0.18);for(let q=0;q<Math.min(n,10);q++)emoji(ctx,ic,M+70+q*sz*1.05,yt-(rh<200?20:36),sz);}
    letterRow(ctx,String(n),M+150,PW-M,yt,yb,f.col,k===0?1:0,99,ic,'',rowPattern(slozenostOf(o),k));});
 }};

// ---------- RAČUNANJE: prebroji ----------
const R_PARAMS=(extra)=>[...(extra||[]),P_MOTIV,P_VLASTITI];
GENS.brojanje={cat:'racunanje',sub:'Brojanje',label:'Prebroji i napiši',desc:'Kartice, slika za prebrojavanje, graf ili redovi. Svaka nova verzija ima drugi raspored.',
 params:R_PARAMS([{key:'do',label:'Brojevi do',opts:[['dob','Prema dobi'],['3','3'],['5','5'],['10','10']],def:'dob'},{key:'raspored',label:'Raspored',opts:[['nasumicno','Svaki put drugi'],['kartice','Kartice'],['scena','Velika slika'],['graf','Prebroji i oboji graf'],['redovi','Redovi s brojevima']],def:'nasumicno'}]),
 draw(ctx,o,r,p){
  const L=AGE_LEVEL[o.age];const max=rangeFor(o);const icons=shuffle(r,iconsOf(o));const lay=layoutOf(o,r,['kartice','scena','graf','redovi']);
  if(lay==='scena'||lay==='graf'){
    const f=frame(ctx,'racunanje',lay==='graf'?'Prebroji i oboji':'Prebroji na slici',lay==='graf'?'Prebroji svaku vrstu sličica na slici i oboji toliko kvadratića.':'Prebroji svaku vrstu sličica na slici i upiši broj.',p);
    const kinds=Math.min(icons.length,lay==='graf'?(max>5?5:4):(L<1?3:4));const cnt=[...Array(kinds)].map(()=>ri(r,1,max));
    const sh=lay==='graf'?820:1150;sceneBg(ctx,M,f.top,PW-2*M,sh,themeOf(o),r);
    const all=[];cnt.forEach((c,k)=>{for(let q=0;q<c;q++)all.push(icons[k]);});const isz=Math.min(170,Math.sqrt((PW-2*M)*sh/all.length)*0.6);
    const pts=scatterPts(r,all.length,M+20,f.top+20,PW-2*M-40,sh-40,isz*1.25);shuffle(r,all).forEach((ic,i)=>{if(pts[i])emoji(ctx,ic,pts[i][0],pts[i][1],isz);});
    if(lay==='scena'){const y0=f.top+sh+50;const cols=kinds>2?2:kinds;const cw=(PW-2*M)/cols;const rh=(f.bottom-y0)/Math.ceil(kinds/cols);
      for(let k=0;k<kinds;k++){const x=M+(k%cols)*cw,y=y0+Math.floor(k/cols)*rh;card(ctx,x+10,y+10,cw-20,rh-20,f.col);emoji(ctx,icons[k],x+110,y+rh/2,110);txt(ctx,'=',x+240,y+rh/2+30,90,INK,'center',700);answerBox(ctx,x+300,y+rh/2-75,150,f.col);}}
    else {const y0=f.top+sh+40,gh=f.bottom-y0-20;const colw=(PW-2*M)/kinds;const cell=Math.min(colw*0.6,(gh-140)/max);
      for(let k=0;k<kinds;k++){const cx=M+colw*(k+0.5);emoji(ctx,icons[k],cx,f.bottom-60,100);for(let q=0;q<max;q++){ctx.save();rrect(ctx,cx-cell/2,f.bottom-140-(q+1)*cell,cell,cell*0.92,10);ctx.lineWidth=4;ctx.strokeStyle=f.col;ctx.stroke();ctx.restore();txt(ctx,String(q+1),M+18,f.bottom-140-(q+0.5)*cell+10,26,GREY,'center',700);}}}
    return;}
  if(lay==='redovi'){
    const f=frame(ctx,'racunanje','Prebroji!','Prebroji sličice u redu i zaokruži točan broj.',p);const n=6,rh=(f.bottom-f.top)/n;
    for(let i=0;i<n;i++){const y=f.top+i*rh;const v=ri(r,1,max);card(ctx,M,y+12,PW-2*M,rh-24,f.col,i%2?'#fff':f.col+'08');
      const sz=Math.min(120,(PW-2*M-60)/Math.max(v,5)*0.8,rh*0.42);for(let q=0;q<v;q++)emoji(ctx,icons[i%icons.length],M+70+q*sz*1.15,y+rh*0.36,sz);
      numStrip(ctx,max,PW/2,y+rh*0.76,f.col,max>5?56:72);}
    return;}
  const circle=L<2;const f=frame(ctx,'racunanje','Prebroji!',circle?'Prebroji sličice i zaokruži točan broj.':'Prebroji sličice i upiši broj u kućicu.',p);
  const cols=ri(r,2,3)===2?2:3,rows=cols===2?4:5,cw=(PW-2*M)/cols,rh=(f.bottom-f.top)/rows;
  for(let i=0;i<cols*rows;i++){const c=i%cols,rw=Math.floor(i/cols);const x=M+c*cw,y=f.top+rw*rh;const n=ri(r,1,max);
    card(ctx,x+12,y+12,cw-24,rh-24,f.col,(c+rw)%2?'#fff':f.col+'08');const scat=r()<0.5;const gw=circle?cw*0.8:cw*0.6;
    if(scat){const d=max>5?(cols===3?80:100):(cols===3?105:130);const pts=scatterPts(r,n,x+24,y+24,gw-10,rh*(circle?0.6:0.85)-30,d);pts.forEach(([px,py])=>emoji(ctx,icons[i%icons.length],px,py,d*0.8));}
    else iconGroup(ctx,icons[i%icons.length],n,x+12+gw/2,y+rh*(circle?0.36:0.5),gw-30,rh*(circle?0.56:0.72),max>5?(cols===3?72:90):(cols===3?95:125));
    if(circle){const opts=shuffle(r,[n,...shuffle(r,[...Array(max)].map((_,k)=>k+1).filter(v=>v!==n)).slice(0,2)]);opts.forEach((v,k)=>txt(ctx,String(v),x+cw/2+(k-1)*(cw/4),y+rh-50,56,INK,'center',700));}
    else answerBox(ctx,x+cw-(cols===3?150:200),y+rh/2-(cols===3?55:70),cols===3?110:140,f.col);}
 }};

// ---------- RAČUNANJE: spoji ----------
GENS.kolicina={cat:'racunanje',sub:'Brojanje',label:'Spoji količinu i broj',desc:'Spoji sličice s brojem ili s kockicom; lijevo–desno ili gore–dolje.',
 params:R_PARAMS([{key:'do',label:'Brojevi do',opts:[['dob','Prema dobi'],['5','5'],['10','10']],def:'dob'},{key:'raspored',label:'Raspored',opts:[['nasumicno','Svaki put drugi'],['lijevodesno','Lijevo – desno'],['goredolje','Gore – dolje'],['kockica','Spoji s kockicom']],def:'nasumicno'}]),
 draw(ctx,o,r,p){
  const max=+o.do||[3,5,5,10][AGE_LEVEL[o.age]];const lay=layoutOf(o,r,['lijevodesno','goredolje','kockica']);const ic=shuffle(r,iconsOf(o));
  const f=frame(ctx,'racunanje','Spoji!',lay==='kockica'?'Prebroji sličice i povuci crtu do kockice s jednako točkica.':'Prebroji sličice i povuci crtu do točnog broja.',p);
  const n=lay==='goredolje'?5:5;const vals=shuffle(r,[...Array(Math.min(max,lay==='kockica'?6:max))].map((_,k)=>k+1)).slice(0,n);while(vals.length<n)vals.push(ri(r,1,max));const right=shuffle(r,vals);
  if(lay==='goredolje'){const cw=(PW-2*M)/n;const ch=1150;
    vals.forEach((v,i)=>{const x=M+i*cw;card(ctx,x+10,f.top,cw-20,ch,f.col,i%2?'#fff':f.col+'08');const pts=scatterPts(r,v,x+30,f.top+20,cw-60,ch-80,max>5?85:110);pts.forEach(([px,py])=>emoji(ctx,ic[i%ic.length],px,py,max>5?70:90));endDot(ctx,x+cw/2,f.top+ch+30,f.col);
      const v2=right[i];const by=f.bottom-170;endDot(ctx,x+cw/2,by-90,f.col);ctx.save();ctx.beginPath();ctx.arc(x+cw/2,by+20,90,0,7);ctx.fillStyle=f.col+'14';ctx.fill();ctx.restore();txt(ctx,String(v2),x+cw/2,by+62,120,f.col,'center',700);});
    return;}
  const rh=(f.bottom-f.top)/n;
  vals.forEach((v,i)=>{const y=f.top+i*rh+rh/2;card(ctx,M,y-rh*0.42,620,rh*0.84,f.col,i%2?'#fff':f.col+'08');
    if(r()<0.5)iconGroup(ctx,ic[i%ic.length],v,M+310,y,580,rh*0.74,max>5?88:112);else{const pts=scatterPts(r,v,M+20,y-rh*0.38,580,rh*0.76,max>5?90:115);pts.forEach(([px,py])=>emoji(ctx,ic[i%ic.length],px,py,max>5?72:92));}
    endDot(ctx,M+660,y,f.col);endDot(ctx,PW-M-250,y,f.col);
    if(lay==='kockica')diceFace(ctx,right[i],PW-M-110,y,Math.min(190,rh*0.72),f.col);
    else{ctx.save();ctx.beginPath();ctx.arc(PW-M-110,y,Math.min(95,rh*0.4),0,7);ctx.fillStyle=f.col+'14';ctx.fill();ctx.restore();txt(ctx,String(right[i]),PW-M-110,y+42,120,f.col,'center',700);}});
 }};

// ---------- RAČUNANJE: više – manje ----------
function tower(ctx,n,cx,by,cell,col){for(let q=0;q<n;q++){ctx.save();rrect(ctx,cx-cell/2,by-(q+1)*cell,cell,cell*0.94,10);ctx.fillStyle=col;ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=INK;ctx.stroke();ctx.restore();}}
GENS.usporedi={cat:'racunanje',sub:'Uspoređivanje',label:'Više – manje',desc:'Usporedi skupine ili tornjeve kockica. Za starije: znakovi <, >, =.',
 params:R_PARAMS([{key:'raspored',label:'Raspored',opts:[['nasumicno','Svaki put drugi'],['parovi','Dvije skupine'],['tornjevi','Tornjevi od kockica'],['kartice','Kartice više/manje']],def:'nasumicno'}]),
 draw(ctx,o,r,p){
  const L=AGE_LEVEL[o.age];const max=rangeFor(o);const signs=L>=3;const ic=shuffle(r,iconsOf(o));const lay=layoutOf(o,r,['parovi','tornjevi','kartice']);
  if(lay==='tornjevi'){const f=frame(ctx,'racunanje','Koji je toranj viši?','Prebroji kockice i upiši broj ispod tornja. Zaokruži toranj s VIŠE kockica.',p);
    const cols=3,rows=2,cw=(PW-2*M)/cols,rh=(f.bottom-f.top)/rows;const colors=['#ffb3c1','#a7d8ff','#ffe08a','#b8ecc7','#d9c2ff','#ffcf9e'];
    for(let i=0;i<cols*rows;i++){const x=M+(i%cols)*cw,y=f.top+Math.floor(i/cols)*rh;card(ctx,x+10,y+10,cw-20,rh-20,f.col);let a=ri(r,1,Math.min(max,8)),b=ri(r,1,Math.min(max,8));while(a===b)b=ri(r,1,Math.min(max,8));
      const cell=Math.min(80,(rh-300)/8);[a,b].forEach((v,k)=>{const cx=x+cw*(k?0.68:0.32);tower(ctx,v,cx,y+rh-170,cell,colors[(i*2+k)%colors.length]);answerBox(ctx,cx-50,y+rh-150,100,f.col);});
      emoji(ctx,ic[i%ic.length],x+cw/2,y+62,64);}
    return;}
  if(lay==='kartice'){const f=frame(ctx,'racunanje','Više ili manje?','Pročitaj oznaku na kartici: zaokruži skupinu u kojoj ima VIŠE ili MANJE.',p);
    const cols=2,rows=3,cw=(PW-2*M)/cols,rh=(f.bottom-f.top)/rows;
    for(let i=0;i<6;i++){const x=M+(i%cols)*cw,y=f.top+Math.floor(i/cols)*rh;card(ctx,x+12,y+12,cw-24,rh-24,f.col);const more=r()<0.5;chip(ctx,more?'VIŠE':'MANJE',x+40,y+65,more?'#e8553a':'#2f7fd1',30);
      let a=ri(r,1,max),b=ri(r,1,max);while(a===b)b=ri(r,1,max);[a,b].forEach((v,k)=>{const yy=y+110+k*(rh-150)/2;ctx.save();rrect(ctx,x+40,yy,cw-80,(rh-170)/2,20);ctx.setLineDash([10,8]);ctx.lineWidth=3;ctx.strokeStyle='#cfcadb';ctx.stroke();ctx.restore();
        iconGroup(ctx,ic[(i+k)%ic.length],v,x+cw/2,yy+(rh-170)/4,cw-120,(rh-190)/2,max>5?62:80);});}
    return;}
  const f=frame(ctx,'racunanje',signs?'Veće, manje, jednako':'Gdje ima više?',signs?'Prebroji i u krug upiši znak <, > ili =.':'Prebroji sličice i zaokruži skupinu u kojoj ima VIŠE.',p);
  const n=5,rh=(f.bottom-f.top)/n;
  for(let i=0;i<n;i++){const y=f.top+i*rh+rh/2;let a=ri(r,1,max),b=ri(r,1,max);if(!signs)while(a===b)b=ri(r,1,max);const ia=ic[i%ic.length],ib=r()<0.5?ia:ic[(i+3)%ic.length];
    [[a,M,ia],[b,PW/2+90,ib]].forEach(([v,x,icn],k)=>{card(ctx,x,y-rh*0.42,PW/2-M-90,rh*0.84,f.col,k?'#fff':f.col+'08');if(r()<0.5)iconGroup(ctx,icn,v,x+(PW/2-M-90)/2,y,PW/2-M-150,rh*0.72,max>5?88:112);else{const pts=scatterPts(r,v,x+20,y-rh*0.38,PW/2-M-130,rh*0.76,max>5?88:110);pts.forEach(([px,py])=>emoji(ctx,icn,px,py,max>5?70:90));}});
    if(signs){ctx.beginPath();ctx.arc(PW/2,y,60,0,7);ctx.lineWidth=5;ctx.strokeStyle=f.col;ctx.setLineDash([12,10]);ctx.stroke();ctx.setLineDash([]);}else emoji(ctx,'🤔',PW/2,y,70);}
 }};

// ---------- RAČUNANJE: zbrajanje i oduzimanje ----------
function opCard(ctx,f,x,y,w,h,a,b,op,ic,showNum,r){card(ctx,x,y,w,h,f.col,'#fff');const gh=h*0.55;const gw=(w-120)/2;
  if(op==='+'){const sz=Math.min(115,gh*0.5);iconGroup(ctx,ic,a,x+30+gw/2,y+30+gh/2,gw-10,gh-10,a>5?sz*0.7:sz);txt(ctx,'+',x+w/2,y+30+gh/2+28,80,INK,'center',700);iconGroup(ctx,ic,b,x+w-30-gw/2,y+30+gh/2,gw-10,gh-10,b>5?sz*0.7:sz);}
  else{const tot=a;const cols=tot<=5?tot:Math.ceil(tot/2);const rows=Math.ceil(tot/cols);const s=Math.min(115,(w-80)/cols*0.8,(gh-10)/rows*0.82);
    for(let k=0;k<tot;k++){const c=k%cols,rw=Math.floor(k/cols);const cx=x+w/2-(cols-1)*s*1.15/2+c*s*1.15,cy=y+30+gh/2-(rows-1)*s*1.15/2+rw*s*1.15;emoji(ctx,ic,cx,cy,s);
      if(k>=tot-b)crossMark(ctx,cx,cy,s*0.9);}}
  const ly=y+h-55;const parts=showNum?[String(a),op==='+'?'+':'−',String(b),'=']:['□',op==='+'?'+':'−','□','='];
  const pw=(w-200)/4;parts.forEach((s,k)=>{if(s==='□')answerBox(ctx,x+40+k*pw,ly-60,80,f.col);else txt(ctx,s,x+80+k*pw,ly,64,INK,'center',700);});answerBox(ctx,x+w-150,ly-75,110,f.col);}
function domino(ctx,a,b,cx,cy,s,col){ctx.save();rrect(ctx,cx-s,cy-s/2,s*2,s,s*0.16);ctx.fillStyle='#fff';ctx.fill();ctx.lineWidth=6;ctx.strokeStyle=INK;ctx.stroke();ctx.beginPath();ctx.moveTo(cx,cy-s/2+12);ctx.lineTo(cx,cy+s/2-12);ctx.stroke();ctx.restore();
  const P={0:[],1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]};
  [[a,cx-s/2],[b,cx+s/2]].forEach(([v,x])=>P[Math.min(6,v)].forEach(([u,w])=>{ctx.beginPath();ctx.arc(x+u*s*0.27,cy+w*s*0.27,s*0.08,0,7);ctx.fillStyle=col;ctx.fill();}));}
function opSheet(op){return function(ctx,o,r,p){const max=+o.do||[3,5,10,10][AGE_LEVEL[o.age]];const L=AGE_LEVEL[o.age];const ic=shuffle(r,iconsOf(o));const lay=layoutOf(o,r,op==='+'?['redovi','kartice','domino']:['redovi','kartice']);
  const title=op==='+'?'Zbrajam':'Oduzimam';const gen=()=>{if(op==='+'){const s=ri(r,2,max),a=ri(r,1,s-1);return [a,s-a];}const a=ri(r,2,max),b=ri(r,1,a-1);return [a,b];};
  if(lay==='domino'){const f=frame(ctx,'racunanje','Domino zbrajanje','Prebroji točkice na obje strane domina i upiši koliko ih je ukupno.',p);const n=6,rh=(f.bottom-f.top)/n;
    for(let i=0;i<n;i++){let [a,b]=gen();a=Math.min(a,6);b=Math.min(b,6);const y=f.top+i*rh+rh/2;domino(ctx,a,b,M+280,y,Math.min(220,rh*0.72),f.col);
      if(L>=2){txt(ctx,String(a),M+640,y+30,80,INK,'center',700);txt(ctx,'+',M+740,y+30,80,INK,'center',700);txt(ctx,String(b),M+840,y+30,80,INK,'center',700);}
      else{answerBox(ctx,M+590,y-50,100,f.col);txt(ctx,'+',M+740,y+30,80,INK,'center',700);answerBox(ctx,M+790,y-50,100,f.col);}
      txt(ctx,'=',PW-M-230,y+30,90,INK,'center',700);answerBox(ctx,PW-M-160,y-75,150,f.col);}
    return;}
  if(lay==='kartice'){const f=frame(ctx,'racunanje',title,op==='+'?'Prebroji obje skupine, upiši brojeve i koliko je ukupno.':'Precrtane sličice su otišle. Upiši koliko ih je bilo, koliko je otišlo i koliko je ostalo.',p);
    const cols=2,rows=3,cw=(PW-2*M)/cols,rh=(f.bottom-f.top)/rows;for(let i=0;i<6;i++){const [a,b]=gen();opCard(ctx,f,M+(i%cols)*cw+12,f.top+Math.floor(i/cols)*rh+12,cw-24,rh-24,a,b,op,ic[i%ic.length],L>=3,r);}
    return;}
  const f=frame(ctx,'racunanje',title,op==='+'?'Koliko je sličica ukupno? Prebroji i upiši u kućicu.':'Precrtane sličice su otišle. Koliko je ostalo? Upiši u kućicu.',p);
  const n=6,rh=(f.bottom-f.top)/n;for(let i=0;i<n;i++){const [a,b]=gen();sumRow(ctx,f,f.top+i*rh+rh/2,rh,[a,b],op==='+'?'+':'-',ic[i%ic.length],L>=2);}};}
GENS.zbrajanje={cat:'racunanje',sub:'Zbrajanje i oduzimanje',label:'Zbrajanje sa sličicama',desc:'Redovi, kartice ili domino. Svaka nova verzija ima drugi raspored.',
 params:R_PARAMS([{key:'do',label:'Zbroj do',opts:[['dob','Prema dobi'],['5','5'],['10','10']],def:'dob'},{key:'raspored',label:'Raspored',opts:[['nasumicno','Svaki put drugi'],['redovi','Redovi'],['kartice','Kartice'],['domino','Domino']],def:'nasumicno'}]),draw:opSheet('+')};
GENS.oduzimanje={cat:'racunanje',sub:'Zbrajanje i oduzimanje',label:'Oduzimanje sa sličicama',desc:'Precrtane sličice su otišle. Redovi ili kartice.',
 params:R_PARAMS([{key:'do',label:'Brojevi do',opts:[['dob','Prema dobi'],['5','5'],['10','10']],def:'dob'},{key:'raspored',label:'Raspored',opts:[['nasumicno','Svaki put drugi'],['redovi','Redovi'],['kartice','Kartice']],def:'nasumicno'}]),draw:opSheet('-')};

// ---------- RAČUNANJE: nizovi ----------
GENS.nizovi={cat:'racunanje',sub:'Nizovi i oblici',label:'Nastavi niz',desc:'Nizovi sličica, boja, oblika, veličina i perlica. Svaki red drugačiji.',
 params:R_PARAMS([{key:'vrste',label:'Vrste nizova',opts:[['mix','Sve izmiješano'],['slicice','Samo sličice'],['boje','Boje i perlice'],['oblici','Oblici']],def:'mix'}]),
 draw(ctx,o,r,p){const L=AGE_LEVEL[o.age];const f=frame(ctx,'racunanje','Nastavi niz','Što dolazi sljedeće? Nacrtaj ili oboji u praznim kućicama.',p);
  const pats=[['AB','AAB','ABB'],['AB','AAB','ABB','ABC'],['AAB','ABB','ABC','AABB'],['ABC','AABB','ABCD','ABBC']][L];const n=7,rh=(f.bottom-f.top)/n;
  const kinds={mix:['slicice','boje','perle','oblici','velicina'],slicice:['slicice','velicina'],boje:['boje','perle'],oblici:['oblici']}[o.vrste]||['slicice'];const ksq=shuffle(r,[...kinds,...kinds,...kinds]);
  const COLS=['#e53935','#2f7fd1','#fdd835','#43a047','#9c4dcc'];const SH=['krug','trokut','kvadrat','pravokutnik'];
  for(let i=0;i<n;i++){const pat=pick(r,pats);const kind=ksq[i%ksq.length];const ics=shuffle(r,iconsOf(o));const cols=shuffle(r,COLS);const shs=shuffle(r,SH);const map={};[...new Set(pat)].forEach((ch,k)=>map[ch]=k);
    const seq=[];while(seq.length<12)seq.push(...pat);const show=8,blanks=3;const y=f.top+i*rh+rh/2;const step=(PW-2*M-40)/(show+blanks);
    card(ctx,M,y-rh*0.44,PW-2*M,rh*0.88,f.col,i%2?'#fff':f.col+'08');
    if(kind==='perle'){ctx.save();ctx.beginPath();ctx.moveTo(M+20,y);for(let x=M+20;x<=PW-M-20;x+=20)ctx.lineTo(x,y+Math.sin((x-M)/120)*14);ctx.lineWidth=4;ctx.strokeStyle='#8a7d6b';ctx.stroke();ctx.restore();}
    for(let k=0;k<show+blanks;k++){const x=M+20+step*(k+0.5);const v=map[seq[k]];const yy=kind==='perle'?y+Math.sin((x-M)/120)*14:y;
      if(k>=show){ctx.save();if(kind==='perle'){ctx.beginPath();ctx.arc(x,yy,step*0.36,0,7);}else rrect(ctx,x-step*0.42,y-step*0.42,step*0.84,step*0.84,18);ctx.setLineDash([12,9]);ctx.lineWidth=5;ctx.strokeStyle=f.col;ctx.fillStyle='#fff';ctx.fill();ctx.stroke();ctx.restore();continue;}
      if(kind==='slicice')emoji(ctx,ics[v],x,y,Math.min(115,step*0.82));
      else if(kind==='velicina')emoji(ctx,ics[0],x,y,Math.min(115,step*0.82)*(v===0?1:v===1?0.55:0.78));
      else if(kind==='boje'){ctx.save();rrect(ctx,x-step*0.36,y-step*0.36,step*0.72,step*0.72,16);ctx.fillStyle=cols[v];ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=INK;ctx.stroke();ctx.restore();}
      else if(kind==='perle'){ctx.save();ctx.beginPath();ctx.arc(x,yy,step*0.34,0,7);ctx.fillStyle=cols[v];ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=INK;ctx.stroke();ctx.beginPath();ctx.arc(x-step*0.1,yy-step*0.1,step*0.07,0,7);ctx.fillStyle='rgba(255,255,255,.7)';ctx.fill();ctx.restore();}
      else {shapeWH(ctx,shs[v],x,y,shs[v]==='pravokutnik'?step*0.8:step*0.62,shs[v]==='pravokutnik'?step*0.42:step*0.62,0,cols[v],5);}}}
 }};

// ---------- RAČUNANJE: brojevna crta ----------
GENS.brojevna={cat:'racunanje',sub:'Brojanje',label:'Brojevna crta',desc:'Žabica skače po lopočima, vlakić s vagonima, skokovi po crti. Upiši brojeve koji nedostaju.',
 params:[{key:'do',label:'Brojevi do',opts:[['dob','Prema dobi'],['5','5'],['10','10'],['20','20']],def:'dob'},{key:'raspored',label:'Vrsta',opts:[['nasumicno','Sve izmiješano'],['lopoci','Žabica i lopoči'],['vlak','Vlakić'],['skokovi','Skokovi po crti']],def:'nasumicno'},P_MOTIV],
 draw(ctx,o,r,p){const L=AGE_LEVEL[o.age];const max=+o.do||[5,10,10,20][L];const f=frame(ctx,'racunanje','Brojevna crta','Koji broj nedostaje? Upiši ga. Kod skokova: gdje će životinja doskočiti?',p);
  const n=5,rh=(f.bottom-f.top)/n;const pairs=shuffle(r,motifPairs(o.motiv)||PAIRS);const kinds=['lopoci','vlak',...(L>=1?['skokovi']:[])];
  const order=o.raspored&&o.raspored!=='nasumicno'?Array(n).fill(o.raspored):shuffle(r,[...kinds,...kinds,...kinds]).slice(0,n);
  for(let i=0;i<n;i++){const kind=order[i];const y0=f.top+i*rh;const len=Math.min(kind==='vlak'?6:8,max+1);const start=ri(r,0,Math.max(0,max-len+1));const step=(PW-2*M-180)/len;
    const hide=new Set(shuffle(r,[...Array(len)].map((_,k)=>k)).slice(0,Math.max(2,Math.floor(len/3))));const [a,b,cap]=pairs[i%pairs.length];
    card(ctx,M-10,y0+12,PW-2*M+20,rh-24,f.col,i%2?'#fff':f.col+'08');
    if(kind==='lopoci'){const yy=y0+rh*0.62;txt(ctx,'Žabica skače po lopočima',M+20,y0+56,26,'#8a8496','left',700);
      for(let k=0;k<len;k++){const x=M+150+step*(k+0.5);ctx.save();ctx.beginPath();ctx.ellipse(x,yy,step*0.42,rh*0.17,0,0,7);ctx.fillStyle='#bfe8c2';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle='#3c8f4e';ctx.stroke();ctx.beginPath();ctx.ellipse(x,yy,Math.min(step*0.3,60),rh*0.13,0,0,7);ctx.fillStyle='#fff';ctx.fill();ctx.restore();
        if(hide.has(k))answerBox(ctx,x-42,yy-42,84,f.col);else txt(ctx,String(start+k),x,yy+24,64,INK,'center',700);}
      emoji(ctx,'🐸',M+70,yy-10,100);if(i%2===0)emoji(ctx,'🪷',PW-M-30,y0+50,50);}
    else if(kind==='vlak'){const yy=y0+rh*0.55;const ws=Math.min(step*0.9,200);txt(ctx,'Vlakić vozi brojeve',M+20,y0+56,26,'#8a8496','left',700);emoji(ctx,'🚂',M+80,yy,120);
      for(let k=0;k<len;k++){const x=M+150+step*(k+0.5);ctx.save();rrect(ctx,x-ws/2,yy-rh*0.2,ws,rh*0.36,16);ctx.fillStyle=['#ffd6d6','#d6ecff','#fff1c2','#d9f5e0'][k%4];ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.stroke();ctx.restore();
        [-0.28,0.28].forEach(d=>{ctx.beginPath();ctx.arc(x+d*ws,yy+rh*0.2,rh*0.06,0,7);ctx.fillStyle=INK;ctx.fill();});
        if(k<len-1){ctx.save();ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.beginPath();ctx.moveTo(x+ws/2,yy);ctx.lineTo(x+step-ws/2,yy);ctx.stroke();ctx.restore();}
        if(hide.has(k))answerBox(ctx,x-40,yy-48,80,f.col);else txt(ctx,String(start+k),x,yy+22,60,INK,'center',700);}}
    else {const yy=y0+rh*0.68;const s0=start;const jumps=ri(r,1,Math.min(3,len-2));const from=ri(r,0,len-1-jumps);
      txt(ctx,(cap||`${a} skače`)+`: ${jumps} ${jumps===1?'skok':'skoka'} naprijed`,M+20,y0+56,26,'#8a8496','left',700);
      ctx.save();ctx.lineWidth=6;ctx.strokeStyle=INK;ctx.beginPath();ctx.moveTo(M+150,yy);ctx.lineTo(PW-M-20,yy);ctx.stroke();ctx.restore();
      for(let k=0;k<len;k++){const x=M+150+step*(k+0.5);ctx.beginPath();ctx.moveTo(x,yy-16);ctx.lineTo(x,yy+16);ctx.lineWidth=6;ctx.strokeStyle=INK;ctx.stroke();txt(ctx,String(s0+k),x,yy+76,54,INK,'center',700);}
      for(let j=0;j<jumps;j++){const x1=M+150+step*(from+j+0.5),x2=x1+step;ctx.save();ctx.setLineDash([10,9]);ctx.lineWidth=5;ctx.strokeStyle=f.col;ctx.beginPath();ctx.moveTo(x1,yy-20);ctx.quadraticCurveTo((x1+x2)/2,yy-rh*0.42,x2,yy-20);ctx.stroke();ctx.restore();}
      emoji(ctx,a,M+150+step*(from+0.5),yy-rh*0.26,Math.min(80,step*0.8));emoji(ctx,b,M+70,yy-10,80);txt(ctx,'Doskok:',PW-M-260,y0+56,28,INK,'left',700);answerBox(ctx,PW-M-120,y0+20,90,f.col);}}
 }};

// listići s više stranica
function pagesFor(id,o,p){if(id==='slova')return slovaPages(o,p);if(id==='brojke')return brojkePages(o);return 1;}
