// ===================== DORADE 2: dani u tjednu (velika tiskana slova, imena dana) =====================
(function(){if(typeof GENS==='undefined')return;
const JM=typeof JURKO_MODE!=='undefined'&&JURKO_MODE;
const W0=()=>PW-2*M;
const D7=['PONEDJELJAK','UTORAK','SRIJEDA','ČETVRTAK','PETAK','SUBOTA','NEDJELJA'];
const DB=['#ff8a80','#ffb74d','#fff176','#aed581','#81d4fa','#ce93d8','#f48fb1'];
function rbox(ctx,x,y,w,h,rad,fill,stroke,lw,dash){ctx.save();rrect(ctx,x,y,w,h,rad);if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.lineWidth=lw||4;if(dash)ctx.setLineDash(dash);ctx.strokeStyle=stroke;ctx.stroke();}ctx.restore();}
function fitSize(ctx,s,size,maxW){ctx.save();ctx.font=`700 ${size}px ${FONT}`;const w=ctx.measureText(s).width;ctx.restore();return w>maxW?size*maxW/w:size;}
// visina velikog slova (od crte do crte) pri kojoj riječ stane u širinu w – slova se nikad ne smanjuju unutar crta
function capFit(ctx,words,w,max){ctx.save();ctx.font=`700 100px ${FONT}`;let c=max;[].concat(words).forEach(s=>{const tw=ctx.measureText(s).width;c=Math.min(c,(w-34)*100*capRatio()/tw);});ctx.restore();return Math.floor(c);}
// crtovlje: gornja crta = vrh velikog slova, donja = osnovna crta; riječ za ocrtavanje točno ispunjava razmak
function trag(ctx,word,x,yb,w,cap){guideLines(ctx,x,x+w,yb-cap,yb);if(!word)return;const S=cap/capRatio();ctx.save();ctx.font=`700 ${S}px ${FONT}`;traceGlyph(ctx,S,word,x+14,yb);ctx.restore();}
function pisano(ctx,word,x,yb,w,cap,col){guideLines(ctx,x,x+w,yb-cap,yb);txt(ctx,word,x+14,yb,cap/capRatio(),col||INK,'left',700);}
function primjer(ctx,x,y){ctx.save();rrect(ctx,x,y,150,40,20);ctx.fillStyle='#fff3c4';ctx.fill();ctx.restore();txt(ctx,'PRIMJER',x+75,y+29,24,'#8a6d00','center',700);}
function dayStrip(ctx,top,h){const cw=W0()/7;D7.forEach((d,i)=>{rbox(ctx,M+i*cw+4,top,cw-8,h,18,DB[i]);fitTxt(ctx,d,M+i*cw+cw/2,top+h*0.62,30,cw-20,INK,'center');});return top+h+30;}
const REG=(id,o)=>{if(!GENS[id])GENS[id]={cat:'pid',sub:'Vrijeme',params:[]};Object.assign(GENS[id],o);};
const LONG='PONEDJELJAK';

// 1. DANI U TJEDNU: prije – dan – poslije (imena), crte pune širine
REG('dani',{label:'Dani u tjednu',desc:'PRIJE – DAN – POSLIJE: dijete upisuje imena dana velikim tiskanim slovima na crte pune širine. Gore je traka s danima kao pomoć.',
 params:[{key:'pomoc',label:'Traka s danima',opts:[['da','Da'],['ne','Ne']],def:'da'}],
 draw(ctx,o,r,p){const f=frame(ctx,'pid','Dani u tjednu','Pročitaj dan u sredini. Gore napiši dan PRIJE, dolje dan POSLIJE.',p);let top=f.top;if(o.pomoc!=='ne')top=dayStrip(ctx,top,90);
  const n=3,bh=(f.bottom-top)/n,LW=250,lx=M+LW,lw=W0()-LW-24;const ks=shuffle(r,[0,1,2,3,4,5,6]);
  for(let i=0;i<n;i++){const y=top+i*bh,k=ks[i];card(ctx,M,y+8,W0(),bh-16,f.col,i%2?'#fff':f.col+'08');const rh=(bh-40)/3;const cap=capFit(ctx,LONG,lw,Math.min(110,rh*0.62));
   if(i===0)primjer(ctx,PW-M-170,y+20);
   const r0=y+20+rh*0.5+cap/2,r2=y+20+rh*2.5+cap/2;txt(ctx,'PRIJE',M+30,r0-cap/2+12,34,'#6d6878','left',700);trag(ctx,i===0?D7[(k+6)%7]:'',lx,r0,lw,cap);
   const bw=620,by=y+20+rh*1.12,bhh=rh*0.76;txt(ctx,'DAN',M+30,by+bhh*0.62,34,'#6d6878','left',700);rbox(ctx,lx,by,bw,bhh,24,DB[k],INK,3);fitTxt(ctx,D7[k],lx+bw/2,by+bhh*0.68,Math.min(64,bhh*0.6),bw-40,INK,'center');
   txt(ctx,'POSLIJE',M+30,r2-cap/2+12,34,'#6d6878','left',700);trag(ctx,i===0?D7[(k+1)%7]:'',lx,r2,lw,cap);}}});

// 2. GUSJENICA: upiši dane koji nedostaju
REG('gusjenica',{label:'Gusjenica dana u tjednu',desc:'Gusjenica od 7 kolutića s imenima dana. Dijete ocrtava ili upisuje dane koji nedostaju (velika tiskana slova).',
 params:[{key:'tezina',label:'Težina',opts:[['lako','Ocrtaj sve dane'],['srednje','Upiši 3 dana koja nedostaju'],['tesko','Upiši sve osim ponedjeljka']],def:'srednje'}],
 draw(ctx,o,r,p){const f=frame(ctx,'pid','Gusjenica dana u tjednu',o.tezina==='lako'?'Ocrtaj imena dana redom. Glava gusjenice je PONEDJELJAK.':'Upiši dane koji nedostaju. Kreni od glave: PONEDJELJAK, UTORAK…',p);
  const t=o.tezina||'srednje';const hide=new Set(t==='lako'?[0,1,2,3,4,5,6]:t==='tesko'?[1,2,3,4,5,6]:shuffle(r,[1,2,3,4,5,6]).slice(0,3));
  const rh=(f.bottom-f.top)/7;const R0=Math.min(rh*0.42,100);const xs=M+60+2*R0+80;const lw=PW-M-xs;const cap=capFit(ctx,LONG,lw,Math.min(115,rh*0.6));
  for(let i=0;i<7;i++){const y=f.top+rh*(i+0.5);const cx=M+60+R0+((i%2)?40:0);ctx.save();ctx.beginPath();ctx.arc(cx,y,R0,0,7);ctx.fillStyle=DB[i];ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.stroke();ctx.restore();
   if(i===0){ctx.save();ctx.fillStyle=INK;[[-0.35,-0.15],[0.35,-0.15]].forEach(([u,v])=>{ctx.beginPath();ctx.arc(cx+u*R0,y+v*R0,R0*0.1,0,7);ctx.fill();});ctx.beginPath();ctx.arc(cx,y+R0*0.15,R0*0.35,0.2,Math.PI-0.2);ctx.lineWidth=4;ctx.strokeStyle=INK;ctx.stroke();[[-0.4,-1.3],[0.4,-1.3]].forEach(([u,v])=>{ctx.beginPath();ctx.moveTo(cx+u*R0*0.6,y-R0*0.85);ctx.lineTo(cx+u*R0,y+v*R0);ctx.stroke();});ctx.restore();}
   else txt(ctx,String(i+1),cx,y+R0*0.25,R0*0.7,INK,'center',700);
   const yb=y+cap/2;if(t==='lako')trag(ctx,D7[i],xs,yb,lw,cap);else if(hide.has(i))trag(ctx,'',xs,yb,lw,cap);else pisano(ctx,D7[i],xs,yb,lw,cap);}}});

// 3. KOTAČ DANA: kotač s imenima, prazni dijelovi se upisuju na crte ispod kotača
REG('kotacdana',{label:'Kotač dana u tjednu',desc:'Kotač od 7 dijelova. Dani koji nedostaju upisuju se na crte ispod kotača (broj i boja pokazuju koji je dio). Vikend je posebno označen.',
 params:[{key:'tezina',label:'Težina',opts:[['lako','Ocrtaj imena'],['srednje','Upiši dane koji nedostaju'],['tesko','Upiši sve dane']],def:'srednje'}],
 draw(ctx,o,r,p){const t=o.tezina||'srednje';const f=frame(ctx,'pid','Kotač dana u tjednu','Tjedan se vrti u krug: poslije NEDJELJE opet dolazi PONEDJELJAK. '+(t==='lako'?'Ocrtaj imena dana na crtama.':'Upiši dane koji nedostaju na crte ispod kotača.'),p);
  const hide=t==='lako'?[]:t==='tesko'?[1,2,3,4,5,6]:shuffle(r,[1,2,3,4,5,6]).slice(0,3).sort((a,b)=>a-b);const rows=t==='lako'?[0,1,2,3,4,5,6]:hide;const H=f.bottom-f.top;
  const rowH=Math.min(150,(H*0.55)/(rows.length+1));const qH=rowH+40;const wheelH=H-rows.length*rowH-qH-30;const R0=Math.min(W0()/2-20,wheelH/2-10);const cx=PW/2,cy=f.top+wheelH/2;const hs=new Set(hide);
  for(let i=0;i<7;i++){const a0=-Math.PI/2+i*2*Math.PI/7-Math.PI/7,a1=a0+2*Math.PI/7;ctx.save();ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,R0,a0,a1);ctx.closePath();ctx.fillStyle=hs.has(i)?'#fff':DB[i]+'cc';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.stroke();ctx.restore();
   const am=(a0+a1)/2;if(hs.has(i)){ctx.save();ctx.beginPath();ctx.arc(cx+Math.cos(am)*R0*0.6,cy+Math.sin(am)*R0*0.6,R0*0.13,0,7);ctx.fillStyle=DB[i];ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=INK;ctx.stroke();ctx.restore();txt(ctx,'?',cx+Math.cos(am)*R0*0.6,cy+Math.sin(am)*R0*0.6+R0*0.06,R0*0.16,INK,'center',700);}
   else{const tx=cx+Math.cos(am)*R0*0.58,ty=cy+Math.sin(am)*R0*0.58;ctx.save();ctx.translate(tx,ty);let rot=am;if(Math.cos(am)<-0.01)rot+=Math.PI;if(Math.abs(Math.cos(am))<0.01)rot=-Math.PI/2;ctx.rotate(rot);const S=fitSize(ctx,D7[i],R0*0.12,R0*0.62);txt(ctx,D7[i],0,S*0.35,S,INK,'center',700);ctx.restore();}
   txt(ctx,String(i+1),cx+Math.cos(am)*R0*0.88,cy+Math.sin(am)*R0*0.88+14,36,'#6d6878','center',700);}
  ctx.save();ctx.beginPath();ctx.arc(cx,cy,R0*0.2,0,7);ctx.fillStyle='#fff';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.stroke();ctx.restore();fitTxt(ctx,'TJEDAN',cx,cy+12,36,R0*0.36,INK,'center');
  let y=f.top+wheelH+20;const lx=M+130,lw=W0()-130;const cap=capFit(ctx,LONG,lw,Math.min(105,rowH*0.62));
  rows.forEach(i=>{ctx.save();ctx.beginPath();ctx.arc(M+40,y+rowH/2,32,0,7);ctx.fillStyle=DB[i];ctx.fill();ctx.restore();txt(ctx,String(i+1),M+40,y+rowH/2+13,34,INK,'center',700);trag(ctx,t==='lako'?D7[i]:'',lx,y+rowH/2+cap/2,lw,cap);y+=rowH;});
  y+=20;txt(ctx,'Koliko dana ima tjedan?',M,y+60,40,INK,'left',700);answerBox(ctx,M+520,y,90,f.col);}});

// 4. JUČER, DANAS, SUTRA (imena dana, težina: prekjučer/prekosutra, prije/za N dana)
REG('jucerdanas',{label:'Jučer, danas, sutra',desc:'Danas je zadan imenom. Dijete upisuje JUČER i SUTRA; teže: PREKJUČER i PREKOSUTRA; najteže: prije ili za nekoliko dana.',
 params:[{key:'tezina',label:'Težina',opts:[['lako','Jučer – danas – sutra'],['srednje','+ prekjučer i prekosutra'],['tesko','+ prije / za nekoliko dana']],def:'lako'}],
 draw(ctx,o,r,p){const t=o.tezina||'lako';const f=frame(ctx,'pid','Jučer, danas, sutra','Pročitaj koji je dan DANAS. Upiši koji je dan bio prije i koji dolazi poslije.',p);let top=dayStrip(ctx,f.top,90);
  const rws=t==='lako'?[['JUČER',-1],['DANAS',0],['SUTRA',1]]:[['PREKJUČER',-2],['JUČER',-1],['DANAS',0],['SUTRA',1],['PREKOSUTRA',2]];const n=t==='lako'?3:t==='srednje'?2:1;
  const qBox=t==='tesko'?660:0;const bh=(f.bottom-top-qBox)/n;const LW=320,lx=M+LW,lw=W0()-LW-24;const ks=shuffle(r,[0,1,2,3,4,5,6]);
  for(let i=0;i<n;i++){const y=top+i*bh,k=ks[i];card(ctx,M,y+8,W0(),bh-16,f.col,i%2?'#fff':f.col+'08');const rh=(bh-40)/rws.length;const cap=capFit(ctx,LONG,lw,Math.min(105,rh*0.62));if(i===0&&n>1)primjer(ctx,PW-M-170,y+16);
   rws.forEach(([lab,d],q)=>{const cy=y+20+rh*(q+0.5);fitTxt(ctx,lab,M+30,cy+12,34,LW-50,d===0?INK:'#6d6878','left');
    if(d===0){const bw=620,bhh=Math.min(rh*0.8,130);rbox(ctx,lx,cy-bhh/2,bw,bhh,24,DB[k],INK,3);fitTxt(ctx,D7[k],lx+bw/2,cy+bhh*0.2,Math.min(60,bhh*0.55),bw-40,INK,'center');}
    else trag(ctx,(i===0&&n>1)?D7[(k+d+7)%7]:'',lx,cy+cap/2,lw,cap);});}
  if(t==='tesko'){const y=f.bottom-qBox+10;card(ctx,M,y,W0(),qBox-10,f.col,'#fffaf0');const k=ri(r,0,6);txt(ctx,'Danas je '+D7[k]+'.',M+30,y+66,42,INK,'left',700);
   const qs=shuffle(r,[[-3,'Koji je dan bio prije 3 dana?'],[3,'Koji će dan biti za 3 dana?'],[-5,'Koji je dan bio prije 5 dana?'],[4,'Koji će dan biti za 4 dana?'],[7,'Koji će dan biti za 7 dana?']]).slice(0,3);
   const lw2=W0()-60,cap2=capFit(ctx,LONG,lw2,95);qs.forEach(([d,q],i)=>{const yy=y+100+i*180;txt(ctx,(i+1)+'. '+q,M+30,yy+34,34,INK,'left',700);trag(ctx,'',M+30,yy+60+cap2,lw2,cap2);});}}});

// 5. POREDAJ DANE: ispremiješana imena → upiši redom
REG('danipored',{label:'Poredaj dane u tjednu',desc:'Dani su se ispremiješali (obojana imena). Dijete ih upisuje redom, od ponedjeljka do nedjelje.',params:[],
 draw(ctx,o,r,p){const f=frame(ctx,'pid','Dani su se ispremiješali','Pročitaj ispremiješane dane. Napiši ih redom: koji je prvi, drugi, treći… Pomaže ti boja!',p);const mix=shuffle(r,[0,1,2,3,4,5,6]);
  const pts=[[0.18,0.2],[0.5,0.12],[0.82,0.24],[0.3,0.55],[0.7,0.6],[0.15,0.85],[0.55,0.88]];const H=470;mix.forEach((k,i)=>{const [u,v]=pts[i];const x=M+u*W0(),y=f.top+20+v*(H-60);const w=fitSize(ctx,D7[k],46,380);ctx.save();ctx.translate(x,y);ctx.rotate((r()-0.5)*0.35);rbox(ctx,-200,-44,400,88,44,DB[k],INK,4);txt(ctx,D7[k],0,16,w,INK,'center',700);ctx.restore();});
  const top=f.top+H+20;const rh=(f.bottom-top)/7;const lx=M+100,lw=W0()-100;const cap=capFit(ctx,LONG,lw,Math.min(120,rh*0.64));for(let i=0;i<7;i++){const y=top+i*rh;ctx.save();ctx.beginPath();ctx.arc(M+40,y+rh/2,32,0,7);ctx.fillStyle=DB[i];ctx.fill();ctx.restore();txt(ctx,(i+1)+'.',M+40,y+rh/2+14,34,INK,'center',700);trag(ctx,i===0?D7[0]:'',lx,y+rh/2+cap/2,lw,cap);}}});

// 6. MOJ TJEDAN: velika slova, u vrtiću
if(GENS.mojtjedan){GENS.mojtjedan.draw=function(ctx,o,r,p){const f=frame(ctx,'pid','Moj tjedan','Za svaki dan: oboji gdje si bio ('+(JM?'vrtić':'škola')+' ili kuća), kakvo je bilo vrijeme i nacrtaj nešto što si radio.',p);const rh=(f.bottom-f.top)/7,lw=420;
  D7.forEach((d,i)=>{const y=f.top+i*rh;rbox(ctx,M,y+6,W0(),rh-12,18,DB[i]+'40',DB[i],3);fitTxt(ctx,d,M+20+lw/2-20,y+rh*0.6,40,lw-50,INK,'center');
   emoji(ctx,JM?'🧸':'🏫',M+lw+30,y+rh/2,80);emoji(ctx,'🏡',M+lw+120,y+rh/2,80);['☀️','🌧️','❄️'].forEach((e,k)=>emoji(ctx,e,M+lw+230+k*80,y+rh/2,66));
   rbox(ctx,M+lw+470,y+18,W0()-lw-490,rh-36,14,'#fff','#b9b4c3',3,[10,8]);});};}

if(typeof wrapAllGens==='function')wrapAllGens();
})();
