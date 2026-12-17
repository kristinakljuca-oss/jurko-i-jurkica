// ===================== DORADE PO KRISTININOM PREGLEDU (predškola + 1. razred) =====================
(function(){if(typeof GENS==='undefined')return;
const W0=()=>PW-2*M;
function circ(ctx,x,y,rad,fill,stroke,lw,dash){ctx.save();ctx.beginPath();ctx.arc(x,y,rad,0,7);if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.lineWidth=lw||4;if(dash)ctx.setLineDash(dash);ctx.strokeStyle=stroke;ctx.stroke();}ctx.restore();}
function rbox(ctx,x,y,w,h,rad,fill,stroke,lw,dash){ctx.save();rrect(ctx,x,y,w,h,rad);if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.lineWidth=lw||4;if(dash)ctx.setLineDash(dash);ctx.strokeStyle=stroke;ctx.stroke();}ctx.restore();}
function bx(ctx,x,y,s,col){answerBox(ctx,x,y,s,col);}
function pipsOf(n){return {0:[],1:[[1,1]],2:[[0,0],[2,2]],3:[[0,0],[1,1],[2,2]],4:[[0,0],[2,0],[0,2],[2,2]],5:[[0,0],[2,0],[1,1],[0,2],[2,2]],6:[[0,0],[2,0],[0,1],[2,1],[0,2],[2,2]]}[n]||[];}
function kocka(ctx,cx,cy,s,n,col){rbox(ctx,cx-s/2,cy-s/2,s,s,s*0.18,'#fff',INK,5);pipsOf(n).forEach(([i,j])=>circ(ctx,cx-s/3+i*s/3,cy-s/3+j*s/3,s*0.09,col||'#e8553a'));}
function hasClip(e){try{return !!(typeof JK!=='undefined'&&JK&&JK['jk_clip_'+[...String(e).replace(/️/g,'')].map(c=>c.codePointAt(0).toString(16)).join('_')]);}catch(x){return false;}}
const CLIPS=['🍎','🍌','🍐','🍓','🍉','🍇','🥕','🌰','🍄','🍊','🍋','🥦','⭐','🌸','🌷','🌻','🐰','🐟','🐝','🐱','🐸','🦋','🐣','🐞','🐶','🐻','🦊','🦔','🐦','🐭','🦉','🐷','🐌','🐔','🐠','🐑','🚗','🎈','🧸','⚽','🚀','🎃','🌲','🎁','🍪','🍭','🧁','🍩'];
function addVar(id,pkey,plabel,orig,list,def){const g=GENS[id];if(!g||g._dor&&g._dor[pkey])return;g._dor=g._dor||{};g._dor[pkey]=1;const od=g.draw;
 const ex=(g.params||[]).find(q=>q.key===pkey);
 if(ex){list.forEach(v=>{if(!ex.opts.some(o=>o[0]===v[0]))ex.opts.push([v[0],v[1]]);});}
 else g.params=(g.params||[]).concat([{key:pkey,label:plabel,opts:[['nasumicno','Svaki put drugi']].concat(orig?[[orig[0],orig[1]]]:[]).concat(list.map(v=>[v[0],v[1]])),def:def||'nasumicno'}]);
 g.draw=function(ctx,o,r,p){let v=o[pkey];const all=(orig?[orig[0]]:[]).concat(ex?ex.opts.map(q=>q[0]).filter(k=>k!=='nasumicno'&&!list.some(x=>x[0]===k)):[]).concat(list.map(x=>x[0]));
  if(!v||v==='nasumicno')v=all[Math.floor(r()*all.length)];const it=list.find(x=>x[0]===v);if(!it)return od.call(this,ctx,Object.assign({},o,{[pkey]:v}),r,p);return it[2](ctx,o,r,p);};}
const DIG=n=>String(n);

// ---------------------------------------------------------------- 1. BALONI, ČARAPE, KLJUČEVI (veliko i malo slovo)
function balon(ctx,x,y,w,h,fill,r){const t=r?r()*0.5-0.25:0;
 ctx.save();ctx.beginPath();const sx=x+(r?(r()-0.5)*40:0);ctx.moveTo(x,y+h*0.56);ctx.bezierCurveTo(x+12,y+h*0.72,sx-14,y+h*0.86,sx+6,y+h*1.12);ctx.lineWidth=3;ctx.strokeStyle='#8f8a99';ctx.stroke();ctx.restore();
 ctx.save();ctx.beginPath();ctx.moveTo(x,y+h*0.5);ctx.bezierCurveTo(x-w*0.62,y+h*0.32,x-w*0.58,y-h*0.5,x,y-h*0.5);ctx.bezierCurveTo(x+w*0.58,y-h*0.5,x+w*0.62,y+h*0.32,x,y+h*0.5);ctx.closePath();ctx.fillStyle=fill||'#fff';ctx.fill();ctx.lineWidth=6;ctx.strokeStyle=INK;ctx.stroke();
 ctx.beginPath();ctx.moveTo(x-10,y+h*0.58);ctx.lineTo(x+10,y+h*0.58);ctx.lineTo(x,y+h*0.49);ctx.closePath();ctx.fillStyle=fill||'#fff';ctx.fill();ctx.lineWidth=4;ctx.stroke();
 ctx.beginPath();ctx.ellipse(x-w*0.24,y-h*0.22,w*0.07,h*0.13,0.5,0,7);ctx.fillStyle='rgba(180,180,190,0.35)';ctx.fill();ctx.restore();}
function carapa(ctx,x,y,s,flip,fill){ctx.save();ctx.translate(x,y);if(flip)ctx.scale(-1,1);ctx.beginPath();ctx.moveTo(-s*0.28,0);ctx.lineTo(s*0.28,0);ctx.lineTo(s*0.28,s*0.95);ctx.quadraticCurveTo(s*0.3,s*1.32,-s*0.08,s*1.32);ctx.lineTo(-s*0.55,s*1.32);ctx.quadraticCurveTo(-s*0.85,s*1.3,-s*0.8,s*1.08);ctx.quadraticCurveTo(-s*0.74,s*0.92,-s*0.4,s*0.88);ctx.lineTo(-s*0.28,s*0.82);ctx.closePath();ctx.fillStyle=fill||'#fff';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.stroke();
 ctx.beginPath();ctx.moveTo(-s*0.28,s*0.2);ctx.lineTo(s*0.28,s*0.2);ctx.lineWidth=3;ctx.stroke();ctx.restore();}
function kvacica(ctx,x,y){rbox(ctx,x-8,y-26,16,40,5,'#c58b52',INK,3);}
function lokot(ctx,x,y,s,fill){ctx.save();ctx.beginPath();ctx.arc(x,y-s*0.28,s*0.3,Math.PI,0);ctx.lineWidth=s*0.1;ctx.strokeStyle=INK;ctx.stroke();ctx.restore();rbox(ctx,x-s*0.48,y-s*0.3,s*0.96,s*0.8,s*0.14,fill||'#ffe08a',INK,5);}
function kljuc(ctx,x,y,s,fill){ctx.save();circ(ctx,x-s*0.55,y,s*0.32,fill||'#fff',INK,5);circ(ctx,x-s*0.55,y,s*0.1,'#fff',INK,3);ctx.beginPath();ctx.moveTo(x-s*0.23,y);ctx.lineTo(x+s*0.75,y);ctx.moveTo(x+s*0.5,y);ctx.lineTo(x+s*0.5,y+s*0.22);ctx.moveTo(x+s*0.7,y);ctx.lineTo(x+s*0.7,y+s*0.28);ctx.lineWidth=s*0.1;ctx.strokeStyle=INK;ctx.lineCap='round';ctx.stroke();ctx.restore();}
if(GENS.slovaspoji){const COL=['#ff8fb1','#7cc4ff','#ffd166','#8fd694','#c3a6ff','#ffb074'];
 const legenda=(ctx,f,list)=>{const ky=f.bottom-90;txt(ctx,'Boje:',M,ky+14,34,INK,'left',700);list.forEach((Ls,i)=>{const x=M+150+i*((PW-2*M-150)/list.length);circ(ctx,x+28,ky,28,COL[i%6]);txt(ctx,Ls+' '+Ls.toLowerCase(),x+68,ky+14,38,INK,'left',700);});};
 const letters=(o,r,p,mx)=>{let l=shuffle(r,parseLetters(o.slova,p));return l.slice(0,Math.max(2,Math.min(l.length,mx)));};
 addVar('slovaspoji','raspored','Vrsta',null,[
 ['baloni','Baloni u paru',(ctx,o,r,p)=>{const list=letters(o,r,p,6);const f=frame(ctx,'pisanje','Baloni u paru','Pronađi veliko i malo slovo koja idu zajedno. Oboji ta dva balona istom bojom.',p);
   card(ctx,M,f.top,W0(),f.bottom-f.top-150,f.col,'#f2f9ff');const items=shuffle(r,list.flatMap(L=>[L,L.toLowerCase()]));const cols=items.length>8?4:3,rows=Math.ceil(items.length/cols);const cw=W0()/cols,rh=(f.bottom-f.top-200)/rows;
   const bw=Math.min(cw*0.62,220),bh=Math.min(rh*0.62,bw*1.22);
   items.forEach((s,i)=>{const x=M+cw*(i%cols+0.5)+(r()-0.5)*cw*0.18,y=f.top+30+rh*(Math.floor(i/cols)+0.4)+(r()-0.5)*rh*0.12;balon(ctx,x,y,bw,bh,'#fff',r);txt(ctx,s,x,y+bh*0.17,bh*0.48,INK,'center',700);});
   legenda(ctx,f,list);}],
 ['carape','Čarape na štriku',(ctx,o,r,p)=>{const list=letters(o,r,p,6);const f=frame(ctx,'pisanje','Čarape u paru','Na štriku su se pomiješale čarape. Pronađi par: veliko i malo slovo. Oboji ih istom bojom.',p);
   const items=shuffle(r,list.flatMap(L=>[L,L.toLowerCase()]));const per=Math.ceil(items.length/2);const H=(f.bottom-f.top-160)/2;
   for(let q=0;q<2;q++){const y=f.top+40+q*H;ctx.save();ctx.beginPath();ctx.moveTo(M-20,y+20);ctx.quadraticCurveTo(PW/2,y+90,PW-M+20,y+20);ctx.lineWidth=5;ctx.strokeStyle='#8a6d4a';ctx.stroke();ctx.restore();circ(ctx,M-20,y+20,12,'#8a6d4a');circ(ctx,PW-M+20,y+20,12,'#8a6d4a');
    const row=items.slice(q*per,(q+1)*per);const st=W0()/row.length;row.forEach((s,k)=>{const x=M+st*(k+0.5);const t=(x-M+20)/(W0()+40);const yy=y+20+4*70*t*(1-t);const sz=Math.min(st*0.62,H*0.5);carapa(ctx,x,yy,sz,k%2===1,'#fff');kvacica(ctx,x,yy);txt(ctx,s,x-sz*0.02,yy+sz*0.72,sz*0.5,INK,'center',700);});}
   legenda(ctx,f,list);}],
 ['kljucevi','Lokot i ključ',(ctx,o,r,p)=>{const list=letters(o,r,p,6);const f=frame(ctx,'pisanje','Lokot i ključ','Svaki lokot otvara ključ s malim slovom. Spoji lokot i pravi ključ crtom.',p);const right=shuffle(r,list);const rh=(f.bottom-f.top)/list.length;const s=Math.min(190,rh*0.7);
   list.forEach((L,i)=>{const y=f.top+rh*(i+0.5);lokot(ctx,M+150,y+s*0.08,s,COL[i%6]+'99');txt(ctx,L,M+150,y+s*0.36,s*0.5,INK,'center',700);endDot(ctx,M+150+s*0.6,y+s*0.1,f.col);
    const k=right[i];kljuc(ctx,PW-M-180,y,s*0.75,'#fff');txt(ctx,k.toLowerCase(),PW-M-180-s*0.41,y+s*0.11,s*0.3,INK,'center',700);endDot(ctx,PW-M-180-s*0.85,y,f.col);});}],
 ]);
 // nasumični izbor neka uključuje i stare izglede
}

// ---------------------------------------------------------------- 2. PRONAĐI SKRIVENA SLOVA (novi listić)
const PIC={srce:['.........','.##...##.','####.####','#########','#########','#########','.#######.','..#####..','...###...','....#....','.........'],
 kuca:['....#....','...###...','..#####..','.#######.','#########','.#######.','.##...##.','.##...##.','.##.#.##.','.##.#.##.','.#######.'],
 riba:['.........','.........','..####..#','.######.#','########.','#.######.','########.','.######.#','..####..#','.........','.........'],
 drvo:['...###...','..#####..','.#######.','#########','#########','.#######.','..#####..','....#....','....#....','....#....','..#####..'],
 gljiva:['..#####..','.#######.','#########','#########','.#######.','...###...','...###...','...###...','...###...','..#####..','.........'],
 zvijezda:['....#....','....#....','...###...','#########','.#######.','..#####..','..#####..','.###.###.','.##...##.','.#.....#.','.........']};
GENS.slovatrazi={cat:GENS.slovaspoji?GENS.slovaspoji.cat:'pisanje',sub:GENS.slovaspoji?GENS.slovaspoji.sub:'Slova',label:'Pronađi skrivena slova',desc:'Slovo se sakrilo: u slici, u mozaiku, među balončićima ili u labirintu. Dijete ga traži, zaokruži ili oboji.',
 params:[{key:'slova',label:'Slovo',type:'text',def:'A',hint:'npr. A ili M'},{key:'vrsta',label:'Vrsta',opts:[['nasumicno','Svaki put drugi'],['scena','Slova skrivena u slici'],['mozaik','Oboji i otkrij sliku'],['mreza','Zaokruži slovo'],['labirint','Labirint slova']],def:'nasumicno'}],
 draw(ctx,o,r,p){const LL=parseLetters(o.slova,p);const T=LL[p%LL.length]||'A';const t=T.toLowerCase();const v=(o.vrsta&&o.vrsta!=='nasumicno')?o.vrsta:pick(r,['scena','mozaik','mreza','labirint']);
  const ABC='ABCČĆDEFGHIJKLMNOPRSŠTUVZŽ'.split('').filter(c=>c!==T);const other=()=>{const c=pick(r,ABC);return r()<0.5?c:c.toLowerCase();};
  if(v==='scena'){const f=frame(ctx,'pisanje','Slovo '+T+' se sakrilo','U slici se sakrilo slovo '+T+' '+t+'. Pronađi ga i zaokruži svako koje vidiš. Pazi, ima i drugih slova!',p);
   const mot=pick(r,['jesen','zima','proljece','ljeto','prijateljstvo','obitelj','skola','zivotinje','blagdani','zdravlje','promet','okolis']);const W=W0(),H=W*9/16;const x0=M,y0=f.top;
   const im=(typeof jkImg==='function')?jkImg('jk_pin_m_'+mot):null;ctx.save();rrect(ctx,x0,y0,W,H,26);ctx.clip();if(im)ctx.drawImage(im,x0,y0,W,H);else{ctx.fillStyle='#f4f1f8';ctx.fillRect(x0,y0,W,H);}ctx.restore();rbox(ctx,x0,y0,W,H,26,null,'#cfc9da',4);
   const nT=ri(r,6,9),nO=ri(r,5,7);const pts=scatterPts(r,nT+nO,x0+40,y0+40,W-80,H-80,120);const kind=pts.map((_,i)=>i<nT?(i%2?t:T):other());
   pts.forEach(([x,y],i)=>{const s=ri(r,52,84);let c=[120,110,140];try{const m=ctx.getTransform();const q=m.transformPoint(new DOMPoint(x,y));const d=ctx.getImageData(Math.round(q.x)-6,Math.round(q.y)-6,12,12).data;let R=0,G=0,B=0;for(let k=0;k<d.length;k+=4){R+=d[k];G+=d[k+1];B+=d[k+2];}const nn=d.length/4;c=[R/nn,G/nn,B/nn];}catch(e){}
    const dk=f2=>`rgb(${Math.round(c[0]*f2)},${Math.round(c[1]*f2)},${Math.round(c[2]*f2)})`;const lum=(c[0]+c[1]+c[2])/3;const fill=lum>200?dk(0.82):lum>120?dk(0.7):dk(1.35);
    ctx.save();ctx.translate(x,y);ctx.rotate((r()-0.5)*1.1);ctx.font=`700 ${s}px ${FONT}`;ctx.textAlign='center';ctx.lineJoin='round';ctx.globalAlpha=0.9;ctx.fillStyle=fill;ctx.fillText(kind[i],0,s*0.35);ctx.lineWidth=2;ctx.strokeStyle=dk(lum>120?0.5:0.6);ctx.strokeText(kind[i],0,s*0.35);ctx.restore();});
   let y=y0+H+60;txt(ctx,'Koliko si pronašao?',M,y+20,40,INK,'left',700);txt(ctx,T,M+520,y+24,64,f.col,'center',700);bx(ctx,M+580,y-40,90,f.col);txt(ctx,t,M+820,y+24,64,f.col,'center',700);bx(ctx,M+880,y-40,90,f.col);
   y+=110;txt(ctx,'Piši slovo '+T+' '+t,M,y+20,36,INK,'left',700);const rh=(f.bottom-y-40)/2;for(let k=0;k<2;k++){const yt=y+60+k*rh,yb=yt+Math.min(150,rh-50);guideLines(ctx,M,PW-M,yt,yb);const S=(yb-yt)/capRatio();const ch=k?t:T;ctx.save();ctx.font=`700 ${S}px ${FONT}`;const cw=ctx.measureText(ch).width+S*0.45;ctx.restore();txt(ctx,ch,M+20,yb,S,f.col,'left',700);for(let q=1;q*cw<W0()-cw;q++){ctx.save();ctx.font=`700 ${S}px ${FONT}`;traceGlyph(ctx,S,ch,M+20+q*cw,yb);ctx.restore();}}
   txt(ctx,'Slovo '+T+': '+nT,PW-M,f.bottom-6,18,'#d0cbd9','right',400);return;}
  if(v==='mozaik'){const key=pick(r,Object.keys(PIC));const P=PIC[key];const f=frame(ctx,'pisanje','Oboji i otkrij sliku','Oboji svako polje u kojem je slovo '+T+' ili '+t+'. Što se pojavilo na slici?',p);
   const cols=9,rows=P.length;const cs=Math.min(W0()/cols,(f.bottom-f.top-260)/rows);const x0=PW/2-cs*cols/2,y0=f.top+10;
   for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const on=P[j][i]==='#';const ch=on?(r()<0.5?T:t):other();ctx.save();ctx.strokeStyle='#8a8496';ctx.lineWidth=3;ctx.strokeRect(x0+i*cs,y0+j*cs,cs,cs);ctx.restore();txt(ctx,ch,x0+(i+0.5)*cs,y0+(j+0.5)*cs+cs*0.2,cs*0.52,INK,'center',700);}
   const y=y0+rows*cs+70;txt(ctx,'Na slici je:',M,y+30,40,INK,'left',700);wline(ctx,M+260,PW-M,y+40);txt(ctx,'('+key+')',PW-M,f.bottom-6,18,'#d0cbd9','right',400);return;}
  if(v==='mreza'){const f=frame(ctx,'pisanje','Zaokruži slovo '+T,'Zaokruži svako slovo '+T+' i '+t+'. Pa ih prebroji!',p);const cols=7,rows=8;const cw=W0()/cols,rh=(f.bottom-f.top-200)/rows;let n=0;const BC=['#ffe1ea','#e1f0ff','#fff3c9','#e2f6e4','#efe5ff','#ffe9d6'];
   for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const on=r()<0.32;if(on)n++;const ch=on?(r()<0.5?T:t):other();const cx=M+cw*(i+0.5)+(j%2?cw*0.12:-cw*0.12),cy=f.top+rh*(j+0.5);circ(ctx,cx,cy,Math.min(cw,rh)*0.4,BC[(i+j)%6]);txt(ctx,ch,cx,cy+Math.min(cw,rh)*0.17,Math.min(cw,rh)*0.48,INK,'center',700);}
   const y=f.bottom-120;txt(ctx,'Slovo '+T+' '+t+' sam pronašao/la',M,y+50,40,INK,'left',700);bx(ctx,M+660,y,100,f.col);txt(ctx,'puta.',M+790,y+50,40,INK,'left',700);txt(ctx,String(n),PW-M,f.bottom-6,18,'#d0cbd9','right',400);return;}
  // labirint
  const f=frame(ctx,'pisanje','Labirint slova '+T,'Pomozi Jurku doći do kuće. Smiješ hodati samo po poljima sa slovom '+T+' ili '+t+'. Oboji svoj put.',p);const cols=7,rows=8;const cs=Math.min(W0()/(cols+0.9),(f.bottom-f.top-170)/rows);const x0=PW/2-cs*cols/2+cs*0.35,y0=f.top+20;
  const path=new Set();let i=0,j=0;path.add('0,0');while(i<cols-1||j<rows-1){const goR=(i<cols-1)&&(j===rows-1||r()<0.5);if(goR)i++;else j++;path.add(i+','+j);}
  for(let jj=0;jj<rows;jj++)for(let ii=0;ii<cols;ii++){const on=path.has(ii+','+jj);const ch=on?(r()<0.5?T:t):other();rbox(ctx,x0+ii*cs+4,y0+jj*cs+4,cs-8,cs-8,16,'#fff','#8a8496',3);txt(ctx,ch,x0+(ii+0.5)*cs,y0+(jj+0.5)*cs+cs*0.18,cs*0.5,INK,'center',700);}
  emoji(ctx,'🦉',x0-cs*0.5,y0+cs*0.5,cs*0.7);emoji(ctx,'🏡',x0+cols*cs-cs*0.5,y0+rows*cs+cs*0.45,cs*0.8);}};
try{if(window.GRUPE){}}catch(e){}

// ---------------------------------------------------------------- 3. NAPIŠI RIJEČ UZ SLIKU: broj kućica 4–12, bolje sličice
if(GENS.rijecslika){const g=GENS.rijecslika;const od=g.draw;g.params=(g.params||[]).concat([{key:'broj',label:'Broj kućica',opts:[['auto','Prema razini'],['4','4'],['6','6'],['8','8'],['9','9'],['10','10'],['12','12']],def:'auto'}]);
 g.draw=function(ctx,o,r,p){const N=+o.broj||0;const oN=window.nOf,oW=window.wordsLearned;try{if(N)window.nOf=()=>N;if(typeof oW==='function')window.wordsLearned=function(o2,r2,n2,flt){const a=oW(o2,r2,n2,b=>(!flt||flt(b))&&hasClip(b.e));if(a&&a.length>=n2)return a;return oW(o2,r2,n2,flt);};return od.call(this,ctx,o,r,p);}finally{window.nOf=oN;window.wordsLearned=oW;}};}

// ---------------------------------------------------------------- 4. SPOJI KOLIČINU I BROJ – stupci s većim sličicama
if(GENS.kolicina){const g=GENS.kolicina;const od=g.draw;g.draw=function(ctx,o,r,p){const want=o.raspored;if(!(want==='goredolje'||((!want||want==='nasumicno')&&r()<0.34)))return od.call(this,ctx,(!want||want==='nasumicno')?Object.assign({},o,{raspored:pick(r,['lijevodesno','kockica'])}):o,r,p);
  const max=+o.do||[3,5,5,10][AGE_LEVEL[o.age]]||5;const ic=shuffle(r,iconsOf(o));const f=frame(ctx,'racunanje','Spoji!','Prebroji sličice u svakom stupcu i povuci crtu do točnog broja.',p);const n=5;
  const vals=shuffle(r,[...Array(max)].map((_,k)=>k+1)).slice(0,n);while(vals.length<n)vals.push(ri(r,1,max));const right=shuffle(r,vals);const cw=W0()/n,ch=Math.min(1120,f.bottom-f.top-420);
  vals.forEach((v,i)=>{const x=M+i*cw;card(ctx,x+10,f.top,cw-20,ch,f.col,i%2?'#fff':f.col+'0d');const per=v>4?2:1,rows=Math.ceil(v/per);const s=Math.min((cw-50)/per*0.9,(ch-40)/rows*0.86,150);
   for(let k=0;k<v;k++){const cx=x+cw/2+(per===2?(k%2?1:-1)*s*0.55:0)*(per===2&&k===v-1&&v%2===1?0:1),cy=f.top+20+(ch-40)/2+(Math.floor(k/per)-(rows-1)/2)*s*1.08;emoji(ctx,ic[i%ic.length],cx,cy,s*0.92);}
   endDot(ctx,x+cw/2,f.top+ch+34,f.col);const by=f.bottom-180;endDot(ctx,x+cw/2,by-70,f.col);circ(ctx,x+cw/2,by+40,100,f.col+'14');txt(ctx,String(right[i]),x+cw/2,by+86,130,f.col,'center',700);});};}

// ---------------------------------------------------------------- 5. OKVIR OD 10 – veći okvir, kućice desno
if(GENS.okvir10){GENS.okvir10.draw=function(ctx,o,r,p){const max=+(o.do||10);const f=frame(ctx,'racunanje','Okvir od 10','Prebroji točkice u okviru. Upiši koliko ih ima i koliko još nedostaje do punog okvira.',p);const n=max>10?3:4,rh=(f.bottom-f.top)/n;
  for(let i=0;i<n;i++){const y=f.top+i*rh;const N=ri(r,1,max-1);const ex=i===0;card(ctx,M,y+10,W0(),rh-20,f.col,ex?'#f6f3fb':'#fff');const fr=max>10?2:1;const cs=Math.min(((rh-60)/(2*fr)),118,(W0()-560)/5);
   for(let q=0;q<fr;q++)for(let k=0;k<10;k++){const xx=M+40+(k%5)*cs,yy=y+30+q*(2*cs+14)+Math.floor(k/5)*cs;ctx.save();ctx.fillStyle='#fff';ctx.fillRect(xx,yy,cs,cs);ctx.strokeStyle=INK;ctx.lineWidth=5;ctx.strokeRect(xx,yy,cs,cs);ctx.restore();if(q*10+k<N)circ(ctx,xx+cs/2,yy+cs/2,cs*0.34,q?'#e8553a':'#2f7fd1');}
   const bs=Math.min(130,rh*0.32),X=PW-M-420;const T=fr*10;const yA=y+rh*0.3,yB=y+rh*0.7;
   txt(ctx,'Ima:',X,yA+16,42,INK,'left',700);bx(ctx,X+230,yA-bs/2,bs,f.col);txt(ctx,'Do '+T+':',X,yB+16,42,'#6d6878','left',700);bx(ctx,X+230,yB-bs/2,bs,f.col);
   if(ex){numIn(ctx,N,X+230,yA-bs/2,bs,bs,null,true);numIn(ctx,T-N,X+230,yB-bs/2,bs,bs,null,true);primjerOznaka(ctx,M+24,y+48);}}};}

// ---------------------------------------------------------------- 6. VEĆE, MANJE, JEDNAKO – više vrsta
addVar('usporedibr','vrsta','Vrsta listića',['klasicno','Brojevi i znak'],[
 ['slicice','Usporedi skupine sličica',(ctx,o,r,p)=>{const max=Math.min(10,+o.do||10);const f=frame(ctx,'matematika','Gdje ima više?','Prebroji sličice u svakoj skupini. Upiši broj i između stavi znak <, > ili =.',p);const n=5,rh=(f.bottom-f.top)/n;
   for(let i=0;i<n;i++){const y=f.top+i*rh;const a=ri(r,1,max);let b=r()<0.2?a:ri(r,1,max);const e1=pick(r,CLIPS),e2=pick(r,CLIPS);card(ctx,M,y+8,W0(),rh-16,f.col,i%2?'#fff':f.col+'08');const gw=520,gh=rh-120;
    iconGroup(ctx,e1,a,M+30+gw/2,y+18+gh/2,gw,gh,Math.min(110,gh/2));iconGroup(ctx,e2,b,PW-M-30-gw/2,y+18+gh/2,gw,gh,Math.min(110,gh/2));
    const bs=78;bx(ctx,M+30+gw/2-bs/2,y+rh-bs-20,bs,f.col);bx(ctx,PW-M-30-gw/2-bs/2,y+rh-bs-20,bs,f.col);const s2=Math.min(150,rh*0.5);bx(ctx,PW/2-s2/2,y+rh/2-s2/2,s2,'#e8553a');if(i===0){numIn(ctx,a,M+30+gw/2-bs/2,y+rh-bs-20,bs,bs,null,true);numIn(ctx,b,PW-M-30-gw/2-bs/2,y+rh-bs-20,bs,bs,null,true);txt(ctx,a<b?'<':a>b?'>':'=',PW/2,y+rh/2+s2*0.3,s2*0.8,'#c9c4d3','center',700);}}}],
 ['oboji','Oboji veći broj',(ctx,o,r,p)=>{const max=+o.do||10;const f=frame(ctx,'matematika','Oboji veći broj','U svakom paru balona oboji balon s VEĆIM brojem. U zadnjim redovima oboji MANJI broj.',p);const n=6,cols=2,rh=(f.bottom-f.top)/(n/cols*1),cw=W0()/cols;
   for(let i=0;i<n;i++){const x=M+(i%cols)*cw,y=f.top+Math.floor(i/cols)*rh;const a=ri(r,0,max);let b=ri(r,0,max);while(b===a)b=ri(r,0,max);const man=i>=4;if(i%2===0&&man)txt(ctx,'Oboji MANJI broj',M,y+30,36,'#e8553a','left',700);card(ctx,x+10,y+46,cw-20,rh-56,f.col,'#fff');
    [a,b].forEach((v,k)=>{const cx=x+cw*(k?0.7:0.3),cy=y+rh*0.47;const w=Math.min(190,cw*0.34),h=Math.min(rh*0.55,w*1.22);balon(ctx,cx,cy,w,h,'#fff',r);txt(ctx,String(v),cx,cy+h*0.16,h*0.44,INK,'center',700);});}}],
 ['poredaj','Poredaj od najmanjeg',(ctx,o,r,p)=>{const max=+o.do||10;const f=frame(ctx,'matematika','Poredaj brojeve','Brojevi su se izgubili! Upiši ih u vagone redom od najmanjeg do najvećeg.',p);const n=4,rh=(f.bottom-f.top)/n;
   for(let i=0;i<n;i++){const y=f.top+i*rh;const k=5;const nums=shuffle(r,[...Array(max+1).keys()]).slice(0,k);card(ctx,M,y+8,W0(),rh-16,f.col,i%2?'#fff':f.col+'08');const cw=W0()/k;nums.forEach((v,q)=>{const cx=M+cw*(q+0.5);circ(ctx,cx,y+80,52,BOJE[(q+i)%BOJE.length]);txt(ctx,String(v),cx,y+102,60,INK,'center',700);});
    const wy=y+rh-150,ww=(W0()-160)/k;emoji(ctx,'🚂',M+70,wy+50,110);for(let q=0;q<k;q++){const wx=M+150+q*ww;rbox(ctx,wx+6,wy,ww-12,92,16,'#fff',INK,4);circ(ctx,wx+ww*0.28,wy+104,14,INK);circ(ctx,wx+ww*0.72,wy+104,14,INK);bx(ctx,wx+ww/2-36,wy+10,72,f.col);if(i===0){const s=nums.slice().sort((a,b)=>a-b);numIn(ctx,s[q],wx+ww/2-36,wy+10,72,72,null,true);}}}}],
 ['upisi','Upiši manji ili veći broj',(ctx,o,r,p)=>{const max=+o.do||10;const f=frame(ctx,'matematika','Koji broj može stati?','Upiši broj koji odgovara znaku. Krokodil uvijek jede veći broj.',p);emoji(ctx,'🐊',PW-M-70,f.top+30,80);const n=8,cols=2,rh=(f.bottom-f.top-80)/(n/cols),cw=W0()/cols;
   for(let i=0;i<n;i++){const x=M+(i%cols)*cw,y=f.top+80+Math.floor(i/cols)*rh;const a=ri(r,1,max-1);const z=pick(r,['<','>']);const left=r()<0.5;card(ctx,x+10,y+8,cw-20,rh-16,f.col,'#fff');const s=Math.min(110,rh*0.55);const cx=x+cw/2,cy=y+rh/2;
    if(left){bx(ctx,cx-s*1.9,cy-s/2,s,f.col);txt(ctx,z,cx,cy+s*0.32,s*0.9,'#e8553a','center',700);txt(ctx,String(a),cx+s*1.4,cy+s*0.32,s*0.9,INK,'center',700);}else{txt(ctx,String(a),cx-s*1.4,cy+s*0.32,s*0.9,INK,'center',700);txt(ctx,z,cx,cy+s*0.32,s*0.9,'#e8553a','center',700);bx(ctx,cx+s*0.9,cy-s/2,s,f.col);}}}],
]);

// ---------------------------------------------------------------- 7. REDNI BROJEVI – više vrsta
const RED=['prvi','drugi','treći','četvrti','peti','šesti','sedmi','osmi','deveti','deseti'];const REDf=['prvu','drugu','treću','četvrtu','petu','šestu','sedmu','osmu','devetu','desetu'];
addVar('redni','vrsta','Vrsta listića',['zivotinje','Životinje u redu'],[
 ['vlak','Vlak: nacrtaj u vagon',(ctx,o,r,p)=>{const f=frame(ctx,'matematika','Vlak putuje','Pročitaj (ili poslušaj) i nacrtaj sličicu u pravi vagon. Prvi vagon je odmah iza lokomotive.',p);const k=5;const ic=shuffle(r,CLIPS).slice(0,k);const ord=shuffle(r,[0,1,2,3,4]);
   const y0=f.top+20;const ww=(W0()-230)/k;emoji(ctx,'🚂',M+90,y0+120,190);for(let q=0;q<k;q++){const x=M+220+q*ww;rbox(ctx,x+6,y0+30,ww-12,180,20,'#fff',INK,5);circ(ctx,x+ww*0.28,y0+222,20,INK);circ(ctx,x+ww*0.72,y0+222,20,INK);txt(ctx,(q+1)+'.',x+ww/2,y0+290,40,'#8a8496','center',700);}
   const rh=(f.bottom-y0-340)/k;ord.forEach((q,i)=>{const y=y0+340+i*rh;card(ctx,M,y+6,W0(),rh-12,f.col,i%2?'#fff':f.col+'08');emoji(ctx,ic[i],M+90,y+rh/2,Math.min(110,rh*0.7));txt(ctx,'Nacrtaj ovo u '+RED[q].replace(/i$/,'i')+' vagon.',M+180,y+rh/2+16,44,INK,'left',700);});}],
 ['zgrada','Tko živi na kojem katu?',(ctx,o,r,p)=>{const f=frame(ctx,'matematika','Zgrada sa životinjama','Pogledaj tko živi na kojem katu. Odgovori na pitanja.',p);const k=5;const an=shuffle(r,['🐰','🐱','🐶','🐻','🦊','🐸','🦉','🐷','🐭','🦔']).slice(0,k);
   const bxw=600,flh=Math.min(300,(f.bottom-f.top-260)/k),x0=M+30,y0=f.top+120;ctx.save();ctx.beginPath();ctx.moveTo(x0-30,y0);ctx.lineTo(x0+bxw/2,y0-110);ctx.lineTo(x0+bxw+30,y0);ctx.closePath();ctx.fillStyle='#e8553a';ctx.fill();ctx.restore();
   for(let q=0;q<k;q++){const y=y0+(k-1-q)*flh;rbox(ctx,x0,y,bxw,flh,0,q%2?'#fff7e6':'#fff',INK,5);txt(ctx,(q+1)+'. kat',x0+20,y+flh/2+14,34,'#8a8496','left',700);rbox(ctx,x0+250,y+18,flh-36,flh-36,10,'#dff1ff',INK,3);emoji(ctx,an[q],x0+250+(flh-36)/2,y+flh/2,flh*0.62);}
   const qx=x0+bxw+80,qs=shuffle(r,[0,1,2,3,4]).slice(0,4);const qh=(k*flh)/4;qs.forEach((q,i)=>{const y=y0+i*qh;const s=Math.min(110,qh*0.6);emoji(ctx,an[q],qx+50,y+qh/2,s);txt(ctx,'živi na',qx+120,y+qh/2+14,38,INK,'left',700);bx(ctx,qx+280,y+qh/2-45,90,f.col);txt(ctx,'. katu.',qx+380,y+qh/2+14,38,INK,'left',700);});
   txt(ctx,'Tko živi na najvišem katu? Zaokruži ga.',M,f.bottom-30,38,f.col,'left',700);}],
 ['utrka','Utrka: tko je stigao koji?',(ctx,o,r,p)=>{const f=frame(ctx,'matematika','Utrka životinja','Životinje trče prema cilju. Upiši ispod svakoga na kojem je mjestu (1., 2., 3. …). Zatim oboji onoga tko je treći.',p);const n=3,rh=(f.bottom-f.top)/n;
   for(let i=0;i<n;i++){const y=f.top+i*rh;const k=5;const an=shuffle(r,['🐌','🐢','🐞','🐛','🦔','🐸','🐰','🐭']).slice(0,k);card(ctx,M,y+10,W0(),rh-20,f.col,'#fff');const fx=PW-M-60;ctx.save();for(let q=0;q<8;q++){ctx.fillStyle=q%2?'#222':'#fff';ctx.fillRect(fx,y+30+q*(rh-60)/8,24,(rh-60)/8);}ctx.restore();
    const pos=shuffle(r,[0,1,2,3,4]);an.forEach((e,q)=>{const lane=y+40+q*((rh-80)/k);const d=(rh-80)/k;const xx=fx-110-pos[q]*215;ctx.save();ctx.setLineDash([10,10]);ctx.strokeStyle='#d9d4e3';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(M+30,lane+d/2);ctx.lineTo(fx,lane+d/2);ctx.stroke();ctx.restore();emoji(ctx,e,xx,lane+d/2,Math.min(120,d*1.05));bx(ctx,M+40,lane+d/2-Math.min(34,d*0.4),Math.min(68,d*0.8),f.col);if(i===0&&q===0){}});}}],
]);

// ---------------------------------------------------------------- 8. DESETICE I JEDINICE – broj zadataka 2–12 i više prikaza
if(GENS.desetice){const g=GENS.desetice;g.params=[{key:'do',label:'Brojevi do',opts:[['20','20'],['50','50'],['100','100']],def:'20'},{key:'broj',label:'Broj zadataka',opts:[['2','2'],['3','3'],['4','4'],['5','5'],['6','6'],['8','8'],['10','10'],['12','12']],def:'5'},{key:'prikaz',label:'Prikaz',opts:[['nasumicno','Svaki put drugi'],['stapici','Štapići i kockice'],['snopovi','Snopovi štapića'],['okviri','Okviri od 10'],['jaja','Kutije s jajima'],['mjesano','Svaki red drugačije']],def:'nasumicno'}];
 const draws={stapici(ctx,x,y,w,h,D,J){const cell=Math.min(h/10.6,w/(D*1.3+4.5),64);for(let d=0;d<D;d++)for(let k=0;k<10;k++){ctx.save();ctx.fillStyle='#a7d8ff';ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.fillRect(x+d*(cell+10),y+k*cell,cell,cell);ctx.strokeRect(x+d*(cell+10),y+k*cell,cell,cell);ctx.restore();}
   for(let k=0;k<J;k++){ctx.save();ctx.fillStyle='#ffd166';ctx.strokeStyle=INK;ctx.lineWidth=3;const jx=x+D*(cell+10)+24+(k%3)*(cell+6),jy=y+10*cell-cell-Math.floor(k/3)*(cell+6);ctx.fillRect(jx,jy,cell,cell);ctx.strokeRect(jx,jy,cell,cell);ctx.restore();}},
  snopovi(ctx,x,y,w,h,D,J){const sh=h*0.95,sw=Math.min(22,h/18,w/(D*8.4+J*2+4));const st=sw*1.6;let cx=x;for(let d=0;d<D;d++){for(let k=0;k<10;k++){rbox(ctx,cx+k*st*0.62,y,sw,sh,sw/2,'#e9b872',INK,2);}ctx.save();ctx.fillStyle='#e8553a';ctx.fillRect(cx-6,y+sh*0.45,10*st*0.62+sw+8,16);ctx.restore();cx+=10*st*0.62+sw+26;}
   for(let k=0;k<J;k++)rbox(ctx,cx+12+k*(st+4),y,sw,sh,sw/2,'#e9b872',INK,2);},
  okviri(ctx,x,y,w,h,D,J){const fr=D+(J?1:0);let cs=0;for(let per=1;per<=fr;per++){const rows=Math.ceil(fr/per);cs=Math.max(cs,Math.min((w-20*per)/(per*5),(h-12*rows)/(rows*2),90));}for(let q=0;q<fr;q++){const ox=x+(q%Math.max(1,Math.floor(w/(cs*5+20))))*(cs*5+20),oy=y+Math.floor(q/Math.max(1,Math.floor(w/(cs*5+20))))*(cs*2+12);const m=q<D?10:J;for(let k=0;k<10;k++){const xx=ox+(k%5)*cs,yy=oy+Math.floor(k/5)*cs;ctx.save();ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.strokeRect(xx,yy,cs,cs);ctx.restore();if(k<m)circ(ctx,xx+cs/2,yy+cs/2,cs*0.34,q<D?'#2f7fd1':'#e8553a');}}},
  jaja(ctx,x,y,w,h,D,J){const fr=D+(J?1:0);let cs=0;for(let per=1;per<=fr;per++){const rows=Math.ceil(fr/per);cs=Math.max(cs,Math.min((w-16*per)/(per*5),(h-18*rows)/(rows*2.1),86));}let per=Math.max(1,Math.floor(w/(cs*5+16)));for(let q=0;q<fr;q++){const ox=x+(q%per)*(cs*5+16),oy=y+Math.floor(q/per)*(cs*2+18);rbox(ctx,ox-4,oy-4,cs*5+8,cs*2+8,12,'#c9a27a',INK,3);const m=q<D?10:J;for(let k=0;k<10;k++){const xx=ox+(k%5)*cs+cs/2,yy=oy+Math.floor(k/5)*cs+cs/2;circ(ctx,xx,yy,cs*0.4,'#b08356');if(k<m){ctx.save();ctx.beginPath();ctx.ellipse(xx,yy,cs*0.3,cs*0.38,0,0,7);ctx.fillStyle='#fffaf0';ctx.fill();ctx.lineWidth=2;ctx.strokeStyle=INK;ctx.stroke();ctx.restore();}}}}};
 g.draw=function(ctx,o,r,p){const max=+o.do||20;const n=Math.max(2,Math.min(12,+o.broj||5));const f=frame(ctx,'racunanje','Desetice i jedinice','Prebroji desetice (po 10) i jedinice. Upiši koliko je desetica (D), jedinica (J) i koji je to broj.',p);
  const cols=n>6?2:1,rows=Math.ceil(n/cols),cw=W0()/cols,rh=(f.bottom-f.top)/rows;const kinds=['stapici','snopovi','okviri','jaja'];let one=o.prikaz&&o.prikaz!=='nasumicno'&&o.prikaz!=='mjesano'?o.prikaz:null;if(!one&&o.prikaz!=='mjesano')one=pick(r,kinds);
  for(let i=0;i<n;i++){const x=M+(i%cols)*cw,y=f.top+Math.floor(i/cols)*rh;const lim=Math.min(max,(one==='okviri'||one==='jaja')&&cols===2?39:max);const N=ri(r,11,lim);const D=Math.floor(N/10),J=N%10;card(ctx,x+6,y+6,cw-12,rh-12,f.col,i%2?'#fff':f.col+'08');
   const kind=one||kinds[i%kinds.length];const bs=Math.min(cols===2?84:120,rh*0.4);const ansW=cols===2?3*bs+80:3*bs+150;const aw=cw-ansW-60;draws[kind](ctx,x+30,y+24,aw,rh-48,D,J);
   const ax=x+cw-ansW-10,ay=y+rh/2-bs/2+10;txt(ctx,'D',ax+bs/2,ay-12,28,'#8a8496','center',700);bx(ctx,ax,ay,bs,f.col);txt(ctx,'J',ax+bs*1.5+20,ay-12,28,'#8a8496','center',700);bx(ctx,ax+bs+20,ay,bs,f.col);txt(ctx,'=',ax+2*bs+45,ay+bs*0.7,bs*0.6,INK,'center',700);bx(ctx,ax+2*bs+70,ay,bs,f.col);
   if(i===0){numIn(ctx,D,ax,ay,bs,bs,null,true);numIn(ctx,J,ax+bs+20,ay,bs,bs,null,true);numIn(ctx,N,ax+2*bs+70,ay,bs,bs,null,true);}}};}

// ---------------------------------------------------------------- 9. RAČUNAM – cvijet, kotač, ribe
function racun(r,max,op){let a,b,res;if(op==='-'){a=ri(r,1,max);b=ri(r,0,a);res=a-b;}else{res=ri(r,1,max);a=ri(r,0,res);b=res-a;}return [a,b,res];}
addVar('racunam','vrsta','Vrsta',null,[
 ['cvijet','Računski cvijet',(ctx,o,r,p)=>{const max=+o.do||10;const f=frame(ctx,'racunanje','Računski cvijet','U sredini cvijeta je broj koji dodaješ. Izračunaj račun na svakoj latici i upiši rezultat.',p);const n=2,rh=(f.bottom-f.top)/n;
   for(let i=0;i<n;i++){const cx=PW/2,cy=f.top+rh*(i+0.5);const plus=(o.op==='minus')?false:(o.op==='plus'?true:r()<0.6);const d=plus?ri(r,1,Math.max(1,Math.floor(max/2))):ri(r,1,Math.max(1,Math.floor(max/2)));const R0=Math.min(rh*0.4,560);const k=8;
    const col=BOJE[i*3%BOJE.length];for(let q=0;q<k;q++){const a=q/k*Math.PI*2-Math.PI/2;const px=cx+Math.cos(a)*R0*0.62,py=cy+Math.sin(a)*R0*0.62;ctx.save();ctx.translate(px,py);ctx.rotate(a+Math.PI/2);ctx.beginPath();ctx.ellipse(0,0,R0*0.2,R0*0.36,0,0,7);ctx.fillStyle=col+'55';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=INK;ctx.stroke();ctx.restore();
     const base=plus?ri(r,0,max-d):ri(r,d,max);txt(ctx,String(base),px,py-R0*0.06,R0*0.11,INK,'center',700);bx(ctx,px-R0*0.08,py+R0*0.0,R0*0.16,f.col);}
    circ(ctx,cx,cy,R0*0.3,'#ffd166',INK,5);txt(ctx,(plus?'+':'−')+d,cx,cy+R0*0.11,R0*0.28,INK,'center',700);}}],
 ['kotac','Računski kotač',(ctx,o,r,p)=>{const max=+o.do||10;const f=frame(ctx,'racunanje','Računski kotač','Broj iz unutarnjeg kruga i broj u sredini izračunaj zajedno. Rezultat upiši u vanjski krug.',p);const n=2,rh=(f.bottom-f.top)/n;
   for(let i=0;i<n;i++){const cx=PW/2,cy=f.top+rh*(i+0.5);const R0=Math.min(rh*0.46,600);const plus=(o.op==='minus')?false:(o.op==='plus'?true:i===0);const d=ri(r,1,Math.max(1,Math.floor(max/2)));const k=8;
    circ(ctx,cx,cy,R0,'#f4fbff',INK,5);circ(ctx,cx,cy,R0*0.62,'#fff',INK,4);for(let q=0;q<k;q++){const a=q/k*Math.PI*2;ctx.save();ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*R0*0.24,cy+Math.sin(a)*R0*0.24);ctx.lineTo(cx+Math.cos(a)*R0,cy+Math.sin(a)*R0);ctx.lineWidth=3;ctx.strokeStyle=INK;ctx.stroke();ctx.restore();}
    for(let q=0;q<k;q++){const a=(q+0.5)/k*Math.PI*2;const base=plus?ri(r,0,max-d):ri(r,d,max);txt(ctx,String(base),cx+Math.cos(a)*R0*0.44,cy+Math.sin(a)*R0*0.44+R0*0.05,R0*0.13,INK,'center',700);const bs=R0*0.17;bx(ctx,cx+Math.cos(a)*R0*0.81-bs/2,cy+Math.sin(a)*R0*0.81-bs/2,bs,f.col);}
    circ(ctx,cx,cy,R0*0.24,'#ffd166',INK,5);txt(ctx,(plus?'+':'−')+d,cx,cy+R0*0.09,R0*0.22,INK,'center',700);}}],
 ['ribe','Ribice i akvariji',(ctx,o,r,p)=>{const max=+o.do||10;const f=frame(ctx,'racunanje','Ribice traže akvarij','Izračunaj račun na ribici. Povuci crtu do akvarija s tim brojem.',p);const n=6;const op=o.op==='plus'?'+':o.op==='minus'?'-':null;const calc=[];const used=new Set();while(calc.length<n){const c=racun(r,max,op||(r()<0.5?'+':'-'));if(used.has(c[2]))continue;used.add(c[2]);calc.push(c);}
   const rh=(f.bottom-f.top)/n;const right=shuffle(r,calc.map(c=>c[2]));calc.forEach(([a,b,res],i)=>{const y=f.top+rh*(i+0.5);const isP=a+b===res&&!(a-b===res&&b>0)?true:false;const sgn=(a+b===res)?'+':'−';
    ctx.save();ctx.translate(M+260,y);ctx.beginPath();ctx.ellipse(0,0,200,rh*0.36,0,0,7);ctx.fillStyle=BOJE[i%BOJE.length];ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.stroke();ctx.beginPath();ctx.moveTo(-190,0);ctx.lineTo(-260,-rh*0.26);ctx.lineTo(-260,rh*0.26);ctx.closePath();ctx.fill();ctx.stroke();circ(ctx,130,-rh*0.08,12,INK);ctx.restore();
    txt(ctx,`${a} ${sgn} ${b}`,M+240,y+22,Math.min(64,rh*0.3),INK,'center',700);endDot(ctx,M+490,y,f.col);
    const ax=PW-M-170;rbox(ctx,ax-120,y-rh*0.38,240,rh*0.76,24,'#dff3ff',INK,5);ctx.save();ctx.fillStyle='#9ad3f5';ctx.fillRect(ax-116,y-rh*0.1,232,rh*0.46);ctx.restore();txt(ctx,String(right[i]),ax,y+rh*0.16,Math.min(84,rh*0.4),INK,'center',700);endDot(ctx,ax-150,y,f.col);});}],
]);

// ---------------------------------------------------------------- 10. OBITELJ RAČUNA – kućica, stablo, gljiva, raketa (centrirano)
if(GENS.obiteljracuna){const g=GENS.obiteljracuna;g.params=(g.params||[]).concat([{key:'oblik',label:'Gdje žive brojevi',opts:[['nasumicno','Svaki put drugo'],['kuca','Kućica'],['stablo','Stablo'],['gljiva','Gljiva'],['raketa','Raketa'],['mjesano','Svaki drugačije']],def:'nasumicno'}]);
 g.draw=function(ctx,o,r,p){const max=+(o.do||10);const f=frame(ctx,'racunanje','Obitelj računa','Tri broja gore žive zajedno. Napiši dva računa zbrajanja i dva računa oduzimanja.',p);const n=4,cols=2,cw=W0()/cols,hh=(f.bottom-f.top)/2;const col=['#e8553a','#2f7fd1','#2e9b57','#9c4dcc'];
  let one=o.oblik&&o.oblik!=='nasumicno'&&o.oblik!=='mjesano'?o.oblik:null;if(!one&&o.oblik!=='mjesano')one=pick(r,['kuca','stablo','gljiva','raketa']);
  for(let i=0;i<n;i++){const x=M+(i%cols)*cw,y=f.top+Math.floor(i/cols)*hh;const c=ri(r,3,max),a=ri(r,1,c-1),b=c-a;const kind=one||['kuca','stablo','gljiva','raketa'][i];const C=col[i];const w=cw-90,X=x+45,head=hh*0.32;const bodyY=y+head+10,bodyH=hh-head-40;
   ctx.save();ctx.lineWidth=5;ctx.strokeStyle=C;ctx.fillStyle=C+'2a';
   if(kind==='kuca'){ctx.beginPath();ctx.moveTo(X-14,bodyY);ctx.lineTo(X+w/2,y+18);ctx.lineTo(X+w+14,bodyY);ctx.closePath();ctx.fill();ctx.stroke();}
   else if(kind==='stablo'){[[0.5,0.5,0.36],[0.25,0.62,0.26],[0.75,0.62,0.26],[0.36,0.35,0.24],[0.64,0.35,0.24]].forEach(([u,v,q])=>{ctx.beginPath();ctx.ellipse(X+w*u,y+head*v+8,w*q,head*q*1.25,0,0,7);ctx.fillStyle='#8fd694';ctx.fill();});ctx.strokeStyle='#2e9b57';ctx.beginPath();ctx.ellipse(X+w/2,y+head*0.52+8,w*0.52,head*0.5,0,0,7);ctx.stroke();}
   else if(kind==='gljiva'){ctx.beginPath();ctx.moveTo(X-20,bodyY);ctx.quadraticCurveTo(X+w/2,y-head*0.35,X+w+20,bodyY);ctx.closePath();ctx.fillStyle='#ff8f8f';ctx.fill();ctx.strokeStyle='#c62828';ctx.stroke();ctx.fillStyle='#fff';[[0.18,0.75],[0.82,0.75],[0.5,0.25]].forEach(([u,v])=>{ctx.beginPath();ctx.arc(X+w*u,y+head*v,18,0,7);ctx.fill();});}
   else{ctx.beginPath();ctx.moveTo(X+w*0.08,bodyY);ctx.quadraticCurveTo(X+w*0.1,y+head*0.25,X+w/2,y+10);ctx.quadraticCurveTo(X+w*0.9,y+head*0.25,X+w*0.92,bodyY);ctx.closePath();ctx.fillStyle='#ffd166';ctx.fill();ctx.stroke();ctx.fillStyle=C;ctx.beginPath();ctx.moveTo(X,bodyY+bodyH);ctx.lineTo(X-40,bodyY+bodyH+30);ctx.lineTo(X,bodyY+bodyH-80);ctx.fill();ctx.beginPath();ctx.moveTo(X+w,bodyY+bodyH);ctx.lineTo(X+w+40,bodyY+bodyH+30);ctx.lineTo(X+w,bodyY+bodyH-80);ctx.fill();}
   ctx.restore();
   const bw=kind==='raketa'?w*0.84:w,bX=X+(w-bw)/2;[a,b,c].forEach((v,k)=>{const cx=X+w/2+(k-1)*Math.min(110,w*0.22),cy=y+head*0.6+(kind==='raketa'?20:0);circ(ctx,cx,cy,40,'#fff',C,4);txt(ctx,String(v),cx,cy+16,44,INK,'center',700);});
   if(kind==='stablo'){rbox(ctx,X+w*0.08,bodyY,w*0.84,bodyH,18,'#f6e7d6','#8a5a2b',5);}else rbox(ctx,bX,bodyY,bw,bodyH,kind==='gljiva'?30:6,'#fff',C,5);
   const fh=bodyH/4,bs=Math.min(fh-22,76);const rowW=3*bs+2*58;const rx=X+w/2-rowW/2;for(let k=0;k<4;k++){const yy=bodyY+k*fh;if(k)wline(ctx,bX+10,bX+bw-10,yy,C+'66');const ops=k<2?'+':'−';bx(ctx,rx,yy+(fh-bs)/2,bs,C);txt(ctx,ops,rx+bs+29,yy+fh/2+15,42,INK,'center',700);bx(ctx,rx+bs+58,yy+(fh-bs)/2,bs,C);txt(ctx,'=',rx+2*bs+87,yy+fh/2+15,42,INK,'center',700);bx(ctx,rx+2*bs+116,yy+(fh-bs)/2,bs,C);
    if(i===0&&k===0){numIn(ctx,a,rx,yy+(fh-bs)/2,bs,bs,null,true);numIn(ctx,b,rx+bs+58,yy+(fh-bs)/2,bs,bs,null,true);numIn(ctx,c,rx+2*bs+116,yy+(fh-bs)/2,bs,bs,null,true);}}}};}

// ---------------------------------------------------------------- 11. LANAC RAČUNA – brijeg, zmija, stepenice
function lanacOps(r,max,len){let v=ri(r,1,Math.max(2,max-2));const st=v;const ops=[];for(let k=0;k<len;k++){let d=ri(r,1,Math.min(5,max>10?6:4));if(r()<0.5&&v-d>=0)d=-d;else if(v+d>max)d=-Math.min(d,v);if(d===0)d=1;ops.push(d);v+=d;}return [st,ops];}
function lanacCrtaj(ctx,f,pts,st,ops,cs){for(let k=0;k<pts.length-1;k++){const [x1,y1]=pts[k],[x2,y2]=pts[k+1];ctx.save();ctx.strokeStyle=f.col;ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();ctx.restore();const mx=(x1+x2)/2,my=(y1+y2)/2;rbox(ctx,mx-46,my-24,92,48,24,ops[k]>0?'#e8f5e9':'#ffebee','#fff',3);txt(ctx,(ops[k]>0?'+':'−')+Math.abs(ops[k]),mx,my+12,34,ops[k]>0?'#2e7d32':'#c62828','center',700);}
 pts.forEach(([x,y],k)=>{circ(ctx,x,y,cs,k===0?'#fff4d6':'#fff',INK,4,k?[8,6]:null);if(k===0)txt(ctx,String(st),x,y+cs*0.38,cs*1.05,INK,'center',700);});const [lx,ly]=pts[pts.length-1];emoji(ctx,'🏁',lx+cs*0.7,ly-cs*1.2,56);}
addVar('lanac','oblik','Oblik',['ravno','Ravni lanci'],[
 ['brijeg','Brijeg računa',(ctx,o,r,p)=>{const max=+(o.do||10);const f=frame(ctx,'racunanje','Brijeg računa','Penji se na brijeg i spusti se s druge strane. Računaj redom i upisuj rezultate u krugove.',p);const n=2,hh=(f.bottom-f.top)/n;
   for(let i=0;i<n;i++){const y=f.top+i*hh;const len=8;const [st,ops]=lanacOps(r,max,len);const cs=56;ctx.save();ctx.beginPath();ctx.moveTo(M,y+hh-20);ctx.lineTo(PW/2,y+40);ctx.lineTo(PW-M,y+hh-20);ctx.closePath();ctx.fillStyle=['#e2f6e4','#e1f0ff'][i];ctx.fill();ctx.beginPath();ctx.moveTo(PW/2-110,y+40+(hh-60)*110/(W0()/2));ctx.lineTo(PW/2,y+40);ctx.lineTo(PW/2+110,y+40+(hh-60)*110/(W0()/2));ctx.fillStyle='#fff';ctx.fill();ctx.restore();
    const pts=[];for(let k=0;k<=len;k++){const t=k/len;const x=M+90+t*(W0()-180);const hgt=1-Math.abs(t-0.5)*2;pts.push([x,y+hh-90-hgt*(hh-230)]);}lanacCrtaj(ctx,f,pts,st,ops,cs);}}],
 ['zmija','Zmija računa',(ctx,o,r,p)=>{const max=+(o.do||10);const f=frame(ctx,'racunanje','Zmija računa','Kreni od glave zmije. Računaj redom duž cijele zmije i upisuj rezultate.',p);const len=14;const [st,ops]=lanacOps(r,max,len);const cs=60;const rows=3,per=5;const rh=(f.bottom-f.top-80)/rows;const pts=[];
   for(let k=0;k<=len;k++){const row=Math.floor(k/per);const kk=k%per;const t=row%2?(per-1-kk):kk;const x=M+120+t*((W0()-240)/(per-1));const y=f.top+60+row*rh+rh*0.35+(kk===per-1&&row<rows-1?0:0);pts.push([x,y]);}
   const P=pts.slice(0,len+1);ctx.save();ctx.strokeStyle='#8fd694';ctx.lineWidth=70;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();P.forEach(([x,y],k)=>k?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();ctx.restore();emoji(ctx,'🐍',P[0][0]-90,P[0][1],90);lanacCrtaj(ctx,f,P,st,ops,cs);}],
 ['stepenice','Stepenice računa',(ctx,o,r,p)=>{const max=+(o.do||10);const f=frame(ctx,'racunanje','Stepenice računa','Penji se stepenicama. Na svakoj stepenici izračunaj i upiši rezultat.',p);const n=2,hh=(f.bottom-f.top)/n;
   for(let i=0;i<n;i++){const y=f.top+i*hh;const len=6;const [st,ops]=lanacOps(r,max,len);const sw=(W0())/(len+1),sh=(hh-120)/(len+1);const pts=[];for(let k=0;k<=len;k++){const x=M+k*sw;const top=y+hh-30-(k+1)*sh;rbox(ctx,x,top,sw,(k+1)*sh,0,BOJE[(k+i)%BOJE.length]+'66',INK,3);pts.push([x+sw/2,top-50]);}lanacCrtaj(ctx,f,pts,st,ops,46);}}],
]);

// ---------------------------------------------------------------- 12. DOMINO → i kocke i kartice
addVar('dominoracun','vrsta','Vrsta',['domino','Domino'],[
 ['kocke','Dvije kocke',(ctx,o,r,p)=>{const f=frame(ctx,'racunanje','Kockice računaju','Prebroji točkice na obje kocke. Napiši račun i zbroj.',p);const n=6,cols=2,rows=3,cw=W0()/cols,rh=(f.bottom-f.top)/rows;
   for(let i=0;i<n;i++){const x=M+(i%cols)*cw,y=f.top+Math.floor(i/cols)*rh;const a=ri(r,1,6),b=ri(r,1,6);card(ctx,x+10,y+10,cw-20,rh-20,f.col,'#fff');const s=Math.min(250,rh*0.5,cw*0.34);kocka(ctx,x+cw*0.28,y+50+s/2,s,a,'#2f7fd1');kocka(ctx,x+cw*0.72,y+50+s/2,s,b,'#e8553a');txt(ctx,'+',x+cw/2,y+50+s*0.62,80,INK,'center',700);
    const by=y+90+s,bs=Math.min(110,rh-s-130);const bx0=x+(cw-(bs*3+170))/2;bx(ctx,bx0,by,bs,f.col);txt(ctx,'+',bx0+bs+30,by+bs*0.7,44,INK,'center',700);bx(ctx,bx0+bs+60,by,bs,f.col);txt(ctx,'=',bx0+2*bs+90,by+bs*0.7,44,INK,'center',700);bx(ctx,bx0+2*bs+120,by,bs,f.col);
    if(i===0){numIn(ctx,a,bx0,by,bs,bs,null,true);numIn(ctx,b,bx0+bs+60,by,bs,bs,null,true);numIn(ctx,a+b,bx0+2*bs+120,by,bs,bs,null,true);}}}],
 ['kartice','Kartice sa sličicama',(ctx,o,r,p)=>{const f=frame(ctx,'racunanje','Kartice računaju','Na svakoj kartici prebroji sličice. Zbroji ih i napiši račun.',p);const n=6,cols=2,rows=3,cw=W0()/cols,rh=(f.bottom-f.top)/rows;
   for(let i=0;i<n;i++){const x=M+(i%cols)*cw,y=f.top+Math.floor(i/cols)*rh;const a=ri(r,1,5),b=ri(r,1,5);const e1=pick(r,CLIPS),e2=pick(r,CLIPS);const kw=cw*0.4,kh=rh*0.55;
    [[a,e1,x+cw*0.27],[b,e2,x+cw*0.73]].forEach(([v,e,cx])=>{rbox(ctx,cx-kw/2,y+20,kw,kh,20,'#fff',INK,5);rbox(ctx,cx-kw/2+10,y+30,kw-20,kh-20,14,null,'#e3dfea',3);iconGroup(ctx,e,v,cx,y+20+kh/2,kw-40,kh-40,Math.min(76,kw/3.2));});txt(ctx,'+',x+cw/2,y+20+kh/2+22,64,INK,'center',700);
    const by=y+40+kh,bs=Math.min(84,rh-kh-70);const bx0=x+(cw-(bs*3+170))/2;bx(ctx,bx0,by,bs,f.col);txt(ctx,'+',bx0+bs+30,by+bs*0.7,44,INK,'center',700);bx(ctx,bx0+bs+60,by,bs,f.col);txt(ctx,'=',bx0+2*bs+90,by+bs*0.7,44,INK,'center',700);bx(ctx,bx0+2*bs+120,by,bs,f.col);}}],
]);

// ---------------------------------------------------------------- 13. BACI KOCKU I OBOJI – različiti predlošci
if(GENS.bacikocku){const g=GENS.bacikocku;g.params=(g.params||[]).concat([{key:'predlozak',label:'Predložak',opts:[['nasumicno','Svaki put drugi'],['zvijezde','Zvjezdice'],['baloni','Baloni'],['ribe','Ribice'],['cvjetovi','Cvjetovi'],['jabuke','Jabuke na stablu'],['srca','Srca']],def:'nasumicno'}]);
 const shp=(ctx,t,cx,cy,rr,r)=>{ctx.save();ctx.lineWidth=4;ctx.strokeStyle=INK;ctx.fillStyle='#fff';ctx.beginPath();
  if(t==='zvijezde'){for(let a=0;a<10;a++){const R2=a%2?rr*0.55:rr;const ang=-Math.PI/2+a*Math.PI/5;ctx.lineTo(cx+Math.cos(ang)*R2,cy+Math.sin(ang)*R2);}ctx.closePath();ctx.fill();ctx.stroke();}
  else if(t==='ribe'){ctx.ellipse(cx,cy,rr*1.05,rr*0.7,0,0,7);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(cx+rr*0.95,cy);ctx.lineTo(cx+rr*1.45,cy-rr*0.5);ctx.lineTo(cx+rr*1.45,cy+rr*0.5);ctx.closePath();ctx.fill();ctx.stroke();ctx.beginPath();ctx.arc(cx-rr*0.6,cy-rr*0.15,rr*0.08,0,7);ctx.fillStyle=INK;ctx.fill();}
  else if(t==='cvjetovi'){for(let q=0;q<6;q++){const a=q*Math.PI/3;ctx.beginPath();ctx.ellipse(cx+Math.cos(a)*rr*0.62,cy+Math.sin(a)*rr*0.62,rr*0.42,rr*0.3,a,0,7);ctx.fill();ctx.stroke();}ctx.beginPath();ctx.arc(cx,cy,rr*0.5,0,7);ctx.fill();ctx.stroke();}
  else if(t==='jabuke'){ctx.moveTo(cx,cy-rr*0.6);ctx.bezierCurveTo(cx+rr*1.2,cy-rr*1.1,cx+rr*1.1,cy+rr*0.9,cx,cy+rr*0.8);ctx.bezierCurveTo(cx-rr*1.1,cy+rr*0.9,cx-rr*1.2,cy-rr*1.1,cx,cy-rr*0.6);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(cx,cy-rr*0.6);ctx.lineTo(cx+rr*0.1,cy-rr*0.95);ctx.stroke();}
  else if(t==='srca'){ctx.moveTo(cx,cy+rr*0.85);ctx.bezierCurveTo(cx-rr*1.4,cy-rr*0.1,cx-rr*0.6,cy-rr*1.1,cx,cy-rr*0.45);ctx.bezierCurveTo(cx+rr*0.6,cy-rr*1.1,cx+rr*1.4,cy-rr*0.1,cx,cy+rr*0.85);ctx.fill();ctx.stroke();}
  ctx.restore();if(t==='baloni')balon(ctx,cx,cy-rr*0.15,rr*1.5,rr*1.7,'#fff',r);};
 g.draw=function(ctx,o,r,p){const two=o.kocke==='2';const t=(o.predlozak&&o.predlozak!=='nasumicno')?o.predlozak:pick(r,['zvijezde','baloni','ribe','cvjetovi','jabuke','srca']);const f=frame(ctx,'racunanje','Baci kocku i oboji','Igra za dvoje. Baci kocku, prebroji točkice, pronađi taj broj u svom redu i oboji ga. Tko prvi oboji sve?',p);
  const kx=W0()/6;for(let k=1;k<=6;k++){kocka(ctx,M+kx*(k-0.5),f.top+70,100,k);txt(ctx,'= '+k,M+kx*(k-0.5),f.top+170,34,INK,'center',700);}
  const igr=['🐻','🐰'];const y0=f.top+230,H=(f.bottom-y0)/2;igr.forEach((e,q)=>{const y=y0+q*H;rbox(ctx,M,y+10,W0(),H-20,30,q?'#fff4f8':'#f2f8ff',f.col+'66',4);
   if(t==='jabuke'){ctx.save();ctx.beginPath();ctx.ellipse(M+W0()/2+90,y+H/2-10,W0()/2-130,H/2-50,0,0,7);ctx.fillStyle='#d9f2dc';ctx.fill();ctx.restore();}
   emoji(ctx,e,M+90,y+H/2,130);txt(ctx,'Igrač '+(q+1),M+90,y+H/2+100,26,'#6d6878','center',700);
   const nums=two?shuffle(r,[2,3,4,5,6,7,8,9,10,11,12]).slice(0,10):shuffle(r,[1,2,3,4,5,6,1,2,3,4,5,6]).slice(0,12);const cols=two?5:6,rows=2;const gw=(W0()-220)/cols,gh=(H-60)/rows;
   nums.forEach((v,i)=>{const cx=M+200+(i%cols+0.5)*gw,cy=y+30+(Math.floor(i/cols)+0.5)*gh;const rr=t==='ribe'?Math.min(gw/3.1,gh*0.4):Math.min(gw,gh)*0.38;shp(ctx,t,cx,cy,rr,r);txt(ctx,String(v),cx,cy+rr*0.22,rr*0.6,INK,'center',700);});});}}

// ---------------------------------------------------------------- 14. TAJNA PORUKA – punija stranica
if(GENS.tajnaporuka){const od=GENS.tajnaporuka.draw;GENS.tajnaporuka.draw=function(ctx,o,r,p){const max=+(o.do||10);const f=frame(ctx,'racunanje','Tajna poruka','Izračunaj svaki račun. Pronađi rezultat u šifri i upiši slovo ispod. Koja je tajna riječ? Nacrtaj je!',p);
  const ws=['SOVA','RIBA','MAČKA','SUNCE','JABUKA','LOPTA','KUĆA','MEDO','ZEKO','PUŽ','KRAVA','JEŽ','LISICA','ŽABA','BALON','RAKETA'];let nau=[];try{nau=naucenaSlova();}catch(e){}const S=new Set(nau);let pool=ws.filter(w=>S.size<6||[...w].every(ch=>S.has(ch)));if(pool.length<3)pool=ws;
  const words=shuffle(r,pool).slice(0,3);const letters=[...new Set(words.join(''))];const nums=shuffle(r,[...Array(Math.max(max,letters.length)+1).keys()]).slice(0,letters.length);const key={};letters.forEach((l,i)=>key[l]=nums[i]);
  const kc=Math.min(letters.length,9),kr=Math.ceil(letters.length/kc);const kw=W0()/kc,khh=96;rbox(ctx,M-10,f.top-6,W0()+20,kr*khh+70,24,'#fff8e1','#ffb300',4);txt(ctx,'🔑 ŠIFRA',M+10,f.top+36,32,'#b26a00','left',700);
  letters.forEach((l,i)=>{const x=M+(i%kc)*kw,y=f.top+50+Math.floor(i/kc)*khh;rbox(ctx,x+6,y,kw-12,khh-10,14,BOJE[i%BOJE.length]+'88');txt(ctx,String(key[l]),x+kw*0.32,y+60,44,INK,'center',700);txt(ctx,'= '+l,x+kw*0.66,y+60,44,INK,'center',700);});
  let y=f.top+kr*khh+90;const rowH=(f.bottom-y-40)/3;words.forEach((w,q)=>{const yy=y+q*rowH;const L=[...w];const cw=Math.min(210,(W0()-300)/L.length);const x0=M;L.forEach((l,i)=>{const t=key[l];let a,b,op;if(r()<0.5&&t<max){op='−';b=ri(r,1,max-t);a=t+b;}else{op='+';a=ri(r,0,t);b=t-a;}const x=x0+i*cw;const ch=rowH-40;rbox(ctx,x+6,yy+10,cw-12,ch,18,'#fff',f.col+'88',3);fitTxt(ctx,`${a}${op}${b}`,x+cw/2,yy+80,46,cw-24,INK,'center');wline(ctx,x+24,x+cw-24,yy+ch-50);bx(ctx,x+cw/2-40,yy+ch-140,80,f.col);});
   rbox(ctx,PW-M-270,yy+10,270,rowH-40,18,'#fff','#c9c4d3',3,[10,8]);txt(ctx,'nacrtaj',PW-M-135,yy+rowH-50,24,'#c9c4d3','center',700);txt(ctx,w,PW-M-280,yy+rowH-24,16,'#e3dfea','right',400);});};}

// ---------------------------------------------------------------- 15. RASTAVI BROJ (novi listić s više prikaza)
GENS.rastavi={cat:GENS.nacini?GENS.nacini.cat:'racunanje',sub:GENS.nacini?GENS.nacini.sub:'Problemski zadaci',label:'Rastavi broj',desc:'Broj u krugu i njegovi parovi, leptir s točkicama, tornjevi od kockica, dva tanjura: rastavi broj na dva dijela na sve načine.',
 params:[{key:'broj',label:'Broj',opts:[['nasumicno','Svaki put drugi'],['4','4'],['5','5'],['6','6'],['7','7'],['8','8'],['9','9'],['10','10']],def:'nasumicno'},{key:'vrsta',label:'Prikaz',opts:[['nasumicno','Svaki put drugi'],['grane','Broj u krugu s granama'],['leptir','Leptiri s točkicama'],['tornjevi','Tornjevi od kockica'],['tanjuri','Dva tanjura'],['prsti','Prsti na rukama']],def:'nasumicno'}],
 draw(ctx,o,r,p){const N=(o.broj&&o.broj!=='nasumicno')?+o.broj:ri(r,5,10);const v=(o.vrsta&&o.vrsta!=='nasumicno')?o.vrsta:pick(r,['grane','leptir','tornjevi','tanjuri','prsti']);
  if(v==='grane'){const f=frame(ctx,'racunanje','Rastavi broj '+N,'Broj '+N+' u sredini rastavi na dva broja. U svaki par krugova upiši dva broja koji zajedno daju '+N+'.',p);const cx=PW/2,cy=f.top+(f.bottom-f.top)/2-40;const k=Math.min(N+1,10);const R1=Math.min(W0()/2-150,(f.bottom-f.top)/2-170);
   circ(ctx,cx,cy,130,'#ffd166',INK,6);txt(ctx,String(N),cx,cy+56,160,INK,'center',700);
   for(let q=0;q<k;q++){const a=q/k*Math.PI*2-Math.PI/2;const px=cx+Math.cos(a)*R1,py=cy+Math.sin(a)*R1;ctx.save();ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*135,cy+Math.sin(a)*135);ctx.lineTo(cx+Math.cos(a)*(R1-90),cy+Math.sin(a)*(R1-90));ctx.lineWidth=9;ctx.strokeStyle=BOJE[q%BOJE.length];ctx.stroke();ctx.restore();
    const col=BOJE[q%BOJE.length];rbox(ctx,px-150,py-78,300,156,78,col+'55',INK,5);circ(ctx,px-70,py,60,'#fff',INK,4);circ(ctx,px+70,py,60,'#fff',INK,4);if(q===0){txt(ctx,String(N),px-70,py+26,68,'#b9b4c3','center',700);txt(ctx,'0',px+70,py+26,68,'#b9b4c3','center',700);}}
   txt(ctx,'Jesi li pronašao sve parove? Ima ih '+(N+1)+'.',M,f.bottom-20,36,f.col,'left',700);return;}
  if(v==='leptir'){const f=frame(ctx,'racunanje','Leptiri broja '+N,'Svaki leptir ima ukupno '+N+' točkica. Na jednom krilu su nacrtane. Nacrtaj koliko fali na drugom krilu i napiši račun.',p);const n=6,cols=2,cw=W0()/cols,rh=(f.bottom-f.top)/3;
   for(let i=0;i<n;i++){const x=M+(i%cols)*cw,y=f.top+Math.floor(i/cols)*rh;const a=i===0?Math.ceil(N/2):ri(r,0,N);const cx=x+cw/2,cy=y+rh*0.4,s=Math.min(cw*0.22,rh*0.3);const col=BOJE[(i*2)%BOJE.length];
    [-1,1].forEach(sd=>{ctx.save();ctx.beginPath();ctx.ellipse(cx+sd*s*0.95,cy-s*0.3,s*0.95,s*0.8,sd*0.3,0,7);ctx.fillStyle=sd<0?col+'66':'#fff';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.stroke();ctx.beginPath();ctx.ellipse(cx+sd*s*0.75,cy+s*0.65,s*0.6,s*0.5,-sd*0.3,0,7);ctx.fillStyle=sd<0?col+'66':'#fff';ctx.fill();ctx.stroke();ctx.restore();});
    rbox(ctx,cx-s*0.12,cy-s*0.9,s*0.24,s*2,s*0.12,'#6d4c41',INK,3);
    const pts=[[-1.3,-0.6],[-0.7,-0.75],[-1.1,-0.1],[-0.55,-0.25],[-1.45,-0.3],[-0.8,0.65],[-0.95,0.35],[-0.55,0.85],[-1.2,0.75],[-0.85,-0.45]];for(let k=0;k<a;k++){const [u,w]=pts[k%10];circ(ctx,cx+u*s,cy+w*s,s*0.11,INK);}
    const by=y+rh*0.78,bs=Math.min(76,rh*0.18);const bx0=cx-(3*bs+150)/2;bx(ctx,bx0,by,bs,f.col);txt(ctx,'+',bx0+bs+25,by+bs*0.7,40,INK,'center',700);bx(ctx,bx0+bs+50,by,bs,f.col);txt(ctx,'= '+N,bx0+2*bs+105,by+bs*0.7,44,INK,'center',700);
    if(i===0){numIn(ctx,a,bx0,by,bs,bs,null,true);numIn(ctx,N-a,bx0+bs+50,by,bs,bs,null,true);}}return;}
  if(v==='tornjevi'){const f=frame(ctx,'racunanje','Tornjevi od '+N+' kockica','Svaki toranj ima '+N+' kockica. Oboji ih dvjema bojama, svaki toranj drugačije. Napiši račun ispod.',p);const k=Math.min(N+1,8);const tw=W0()/k;const cs=Math.min(tw*0.62,(f.bottom-f.top-300)/N);
   for(let q=0;q<k;q++){const cx=M+tw*(q+0.5);for(let j=0;j<N;j++){const y=f.top+40+(N-1-j)*cs+(10-N)*0;ctx.save();ctx.fillStyle=q===0&&j<N-Math.ceil(N/3)?'#ffd166':q===0?'#7cc4ff':'#fff';ctx.fillRect(cx-cs/2,y,cs,cs);ctx.strokeStyle=INK;ctx.lineWidth=4;ctx.strokeRect(cx-cs/2,y,cs,cs);ctx.restore();}
    const by=f.top+60+N*cs,bs=Math.min(tw*0.5,70);bx(ctx,cx-bs/2,by,bs,f.col);txt(ctx,'+',cx,by+bs+46,40,INK,'center',700);bx(ctx,cx-bs/2,by+bs+60,bs,f.col);if(q===0){numIn(ctx,N-Math.ceil(N/3),cx-bs/2,by,bs,bs,null,true);numIn(ctx,Math.ceil(N/3),cx-bs/2,by+bs+60,bs,bs,null,true);}}
   txt(ctx,'Koliko si različitih tornjeva napravio?',M,f.bottom-20,36,f.col,'left',700);return;}
  if(v==='prsti'){const f=frame(ctx,'racunanje','Prsti na rukama','Na rukama treba biti podignuto ukupno '+N+' prstiju. Na lijevoj ruci su prsti podignuti. Nacrtaj ili upiši koliko prstiju treba podići na desnoj.',p);const n=Math.min(5,N+1),rh=(f.bottom-f.top)/n;const uses=shuffle(r,[...Array(Math.min(5,N)+1).keys()].filter(a=>N-a<=5)).slice(0,n);
   uses.forEach((a,i)=>{const y=f.top+i*rh;card(ctx,M,y+8,W0(),rh-16,f.col,i%2?'#fff':f.col+'08');const s=Math.min(rh*1.05,280);
    const ruka=(cx,cy,up,flip)=>{ctx.save();ctx.translate(cx,cy);if(flip)ctx.scale(-1,1);rbox(ctx,-s*0.3,-s*0.05,s*0.6,s*0.5,s*0.15,'#ffe0bd',INK,4);for(let q=0;q<5;q++){const fx=-s*0.24+q*s*0.12,h=q<up?s*0.42:s*0.12;if(q===4){ctx.save();ctx.translate(s*0.3,s*0.15);ctx.rotate(-0.8);rbox(ctx,-s*0.05,-(q<up?s*0.3:s*0.1),s*0.1,(q<up?s*0.3:s*0.1)+s*0.05,s*0.05,'#ffe0bd',INK,4);ctx.restore();continue;}rbox(ctx,fx-s*0.05,-s*0.05-h,s*0.1,h+s*0.08,s*0.05,'#ffe0bd',INK,4);}ctx.restore();};
    ruka(M+240,y+rh*0.55,a,false);txt(ctx,'+',M+460,y+rh/2+20,70,INK,'center',700);rbox(ctx,M+560,y+30,s*0.9,rh-60,20,'#fff','#c9c4d3',3,[10,8]);txt(ctx,'= '+N,M+620+s*0.9,y+rh/2+24,70,INK,'left',700);
    const bs=Math.min(90,rh*0.45),bxp=PW-M-3*bs-130;bx(ctx,bxp,y+rh/2-bs/2,bs,f.col);txt(ctx,'+',bxp+bs+28,y+rh/2+16,40,INK,'center',700);bx(ctx,bxp+bs+56,y+rh/2-bs/2,bs,f.col);txt(ctx,'= '+N,bxp+2*bs+80,y+rh/2+16,40,INK,'left',700);});return;}
  // tanjuri
  const f=frame(ctx,'racunanje','Dva tanjura','Na dva tanjura je ukupno '+N+' kolačića. Nacrtaj kolačiće na drugi tanjur tako da ih zajedno bude '+N+'. Napiši račun.',p);const n=4,rh=(f.bottom-f.top)/n;const used=shuffle(r,[...Array(N+1).keys()]).slice(0,n);
  used.forEach((a,i)=>{const y=f.top+i*rh;card(ctx,M,y+8,W0(),rh-16,f.col,i%2?'#fff':f.col+'08');const pr=Math.min(rh*0.4,190);[[M+60+pr,a],[M+120+pr*3,null]].forEach(([cx,v])=>{ctx.save();ctx.beginPath();ctx.ellipse(cx,y+rh/2,pr,pr*0.7,0,0,7);ctx.fillStyle='#fff';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#9aa7b8';ctx.stroke();ctx.beginPath();ctx.ellipse(cx,y+rh/2,pr*0.72,pr*0.48,0,0,7);ctx.lineWidth=3;ctx.strokeStyle='#d5dbe4';ctx.stroke();ctx.restore();if(v!=null){const pts=scatterPts(r,v,cx-pr*0.6,y+rh/2-pr*0.4,pr*1.2,pr*0.8,pr*0.34);pts.forEach(([px,py])=>emoji(ctx,'🍪',px,py,pr*0.32));}});
   const bs=Math.min(90,rh*0.42),bxp=PW-M-3*bs-150;bx(ctx,bxp,y+rh/2-bs/2,bs,f.col);txt(ctx,'+',bxp+bs+28,y+rh/2+16,40,INK,'center',700);bx(ctx,bxp+bs+56,y+rh/2-bs/2,bs,f.col);txt(ctx,'= '+N,bxp+2*bs+80,y+rh/2+16,42,INK,'left',700);});}};

// ---------------------------------------------------------------- 16. BROJEVNE KUĆICE → i stablo s lišćem
addVar('kucice','izgled','Izgled',['kucice','Kućice'],[
 ['stablo','Stablo s lišćem',(ctx,o,r,p)=>{const f=frame(ctx,'racunanje','Brojevno stablo','Na vrhu stabla je broj. Na svakoj grani dva lista zajedno daju taj broj. Upiši broj koji nedostaje.',p);const nh=2,cw=W0()/nh;
   for(let h=0;h<nh;h++){const N=ri(r,5,10);const cx=M+cw*(h+0.5);const top=f.top+20;const fl=6;const trunkW=60;const H=f.bottom-top-60;const crownY=top+90;
    ctx.save();ctx.fillStyle='#8a5a2b';ctx.fillRect(cx-trunkW/2,crownY,trunkW,H-60);ctx.restore();circ(ctx,cx,top+70,80,'#ffd166',INK,6);txt(ctx,String(N),cx,top+104,96,INK,'center',700);
    const used=shuffle(r,[...Array(N+1).keys()]).slice(0,fl);const gh=(H-160)/fl;used.forEach((a,k)=>{const y=crownY+120+k*gh;const L=Math.min(cw*0.4,300);
     [-1,1].forEach(sd=>{ctx.save();ctx.strokeStyle='#8a5a2b';ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(cx,y+20);ctx.lineTo(cx+sd*L*0.55,y);ctx.stroke();ctx.restore();const lx=cx+sd*L*0.72,ly=y;ctx.save();ctx.translate(lx,ly);ctx.rotate(sd*-0.25);ctx.beginPath();ctx.ellipse(0,0,L*0.32,gh*0.38,0,0,7);ctx.fillStyle=k%2?'#8fd694':'#b7e4a8';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle='#2e7d32';ctx.stroke();ctx.restore();
      const v=sd<0?a:N-a;const hide=(k+h)%2?sd<0:sd>0;const bs=Math.min(gh*0.55,74);if(hide&&!(k===0&&h===0))bigBox(ctx,lx-bs/2,ly-bs/2,bs,bs,'#2e7d32');else numIn(ctx,v,lx-bs/2,ly-bs/2,bs,bs,null,hide);});});}}],
]);

if(typeof wrapAllGens==='function')wrapAllGens();
try{const G=window.GRUPE;}catch(e){}
})();
