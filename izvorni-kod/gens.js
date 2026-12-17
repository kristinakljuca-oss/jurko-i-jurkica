// ===== Crtanje listića (A4, 200 dpi) =====
const PW=1654, PH=2339, M=90;
const INK='#2b2236', GREY='#9a96a3', LIGHT='#e3e0ea', TRACE='#d4d0dc';
const CAT_COL={pisanje:'#e8553a', racunanje:'#2f7fd1', izgovor:'#2e9b57'};
const FONT='"AndikaHR", "Andika", "Nunito", sans-serif';
const EMOJI='"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';

function rngFrom(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const ri=(r,a,b)=>a+Math.floor(r()*(b-a+1));
const pick=(r,arr)=>arr[Math.floor(r()*arr.length)];
function shuffle(r,a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
const AGE_LEVEL={'3-4':0,'4-5':1,'5-6':2,'6-7':3};

var REC=null;
function capText(ctx,s,x,y,size,col,align){if(REC){const [X,Y,k]=recPt(ctx,x,y);REC.push({t:'tekst',txt:s,x:X,y:Y,s:size*k,col,align:align||'left',cap:true});return;}txt(ctx,s,x,y,size,col,align||'left',700);}
function recPt(ctx,x,y){const m=ctx.getTransform();const p=m.transformPoint(new DOMPoint(x,y));return [p.x,p.y,Math.hypot(m.a,m.b)];}
function crossMark(ctx,cx,cy,s){if(REC){const [X,Y,k]=recPt(ctx,cx,cy);REC.push({t:'kriz',x:X,y:Y,s:s*k,col:'#d33'});return;}ctx.save();ctx.strokeStyle='#d33';ctx.lineWidth=7;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(cx-s/2,cy-s/2);ctx.lineTo(cx+s/2,cy+s/2);ctx.stroke();ctx.restore();}
function emoji(ctx,ch,x,y,size){if(!ch)return;if(!REC&&typeof ch==='string'&&ch.startsWith('img:')){drawPhoto(ctx,ch,x,y,size);return;}if(REC){const [X,Y,k]=recPt(ctx,x,y);REC.push({t:'emoji',ch,x:X,y:Y,s:size*k,a:ctx.globalAlpha});return;}if(typeof clipImg==='function'){const ci=clipImg(ch);if(ci){const r=Math.min(size*1.02/ci.width,size*1.02/ci.height),w=ci.width*r,h=ci.height*r;ctx.drawImage(ci,x-w/2,y-h/2+size*0.02,w,h);return;}}ctx.save();ctx.font=`${size}px ${EMOJI}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(ch,x,y+size*0.04);ctx.restore();}
function txt(ctx,s,x,y,size,col=INK,align='left',weight=400,font=FONT){ctx.save();ctx.font=`${weight} ${size}px ${font}`;ctx.fillStyle=col;ctx.textAlign=align;ctx.textBaseline='alphabetic';ctx.fillText(s,x,y);ctx.restore();}
function rrect(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
let LSC=1;
function startDot(ctx,x,y,col){const s=LSC;ctx.save();ctx.beginPath();ctx.arc(x,y,15*s,0,7);ctx.fillStyle='#fff';ctx.fill();ctx.lineWidth=5*s;ctx.strokeStyle=col;ctx.stroke();ctx.beginPath();ctx.arc(x,y,6*s,0,7);ctx.fillStyle='#2a9d3a';ctx.fill();ctx.restore();}
function endDot(ctx,x,y,col){const s=LSC;ctx.save();ctx.beginPath();ctx.arc(x,y,15*s,0,7);ctx.fillStyle='#fff';ctx.fill();ctx.lineWidth=5*s;ctx.strokeStyle=col;ctx.stroke();ctx.restore();}
function styleSolid(ctx,col){ctx.setLineDash([]);ctx.lineWidth=10*LSC;ctx.strokeStyle=col;ctx.lineCap='round';ctx.lineJoin='round';}
function styleDots(ctx){ctx.setLineDash([1,19*LSC]);ctx.lineWidth=8*LSC;ctx.strokeStyle=GREY;ctx.lineCap='round';ctx.lineJoin='round';}
function guideLines(ctx,x1,x2,yt,yb){ctx.save();ctx.setLineDash([]);ctx.lineWidth=3;ctx.strokeStyle='#c9c4d3';[yt,yb].forEach(y=>{ctx.beginPath();ctx.moveTo(x1,y);ctx.lineTo(x2,y);ctx.stroke();});ctx.setLineDash([14,12]);ctx.strokeStyle='#e2dee9';ctx.beginPath();ctx.moveTo(x1,(yt+yb)/2);ctx.lineTo(x2,(yt+yb)/2);ctx.stroke();ctx.restore();}
function answerBox(ctx,x,y,s,col=INK){if(REC){const [X,Y,k]=recPt(ctx,x+s/2,y+s/2);REC.push({t:'box',kind:'kucica',x:X,y:Y,s:s*k,col});return;}ctx.save();rrect(ctx,x,y,s,s,16);ctx.lineWidth=5;ctx.strokeStyle=col;ctx.setLineDash([16,10]);ctx.stroke();ctx.restore();}
function star5(ctx,cx,cy,R,fill,stroke){ctx.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?R*0.45:R;ctx.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);}ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill();}ctx.lineWidth=5;ctx.strokeStyle=stroke||INK;ctx.stroke();}

// zaglavlje i podnožje
var SHEET_OVR=null;
function frame(ctx,cat,title,instr,prof){
  const ov=SHEET_OVR||{};const col=ov.col||CAT_COL[cat]||INK;if(ov.title)title=ov.title;if(ov.instr)instr=ov.instr;if(ov.noName)prof={name:'',img:null};
  ctx.fillStyle='#fff';ctx.fillRect(0,0,PW,PH);
  ctx.save();rrect(ctx,M-20,50,PW-2*M+40,270,40);ctx.fillStyle=col+'14';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=col;ctx.stroke();ctx.restore();
  let tx=M+20;
  if(prof&&prof.img){
    ctx.save();ctx.beginPath();ctx.arc(M+105,185,100,0,7);ctx.clip();
    const im=prof.img,s=Math.max(200/im.width,200/im.height);ctx.drawImage(im,M+105-im.width*s/2,185-im.height*s/2,im.width*s,im.height*s);ctx.restore();
    ctx.beginPath();ctx.arc(M+105,185,100,0,7);ctx.lineWidth=7;ctx.strokeStyle=col;ctx.stroke();
    tx=M+235;
  } else if(prof){ star5(ctx,M+105,185,80,'#ffd23a',INK); tx=M+235; }
  txt(ctx,title,tx,140,62,col,'left',700);
  wrapText(ctx,instr,tx,205,PW-M-tx,40,48,'#4a4458');
  const nm=(prof&&prof.name)?prof.name:'';
  txt(ctx,'Ime: '+(nm||'______________'),PW-M,300,38,INK,'right',700);
  // podnožje
  txt(ctx,'Datum: ____________',M,PH-70,34,'#6d6878');
  txt(ctx,'Jurko',PW/2,PH-30,24,'#b9b4c3','center',700);
  txt(ctx,'Kako mi je išlo?',PW-M-330,PH-70,34,'#6d6878','right');
  for(let i=0;i<3;i++) star5(ctx,PW-M-280+i*100,PH-82,36,null,'#b9b4c3');
  return {top:360,bottom:PH-150,col};
}
function wrapText(ctx,s,x,y,maxW,size,lh,col){ctx.save();ctx.font=`400 ${size}px ${FONT}`;ctx.fillStyle=col;const words=s.split(' ');let line='',yy=y;for(const w of words){const t=line?line+' '+w:w;if(ctx.measureText(t).width>maxW&&line){ctx.fillText(line,x,yy);line=w;yy+=lh;}else line=t;}if(line)ctx.fillText(line,x,yy);ctx.restore();return yy;}

// ===== jedinice crta =====
const LINE_TYPES={vodoravne:'vodoravne crte',okomite:'okomite crte',kose_d:'kose crte /',kose_l:'kose crte \\',cikcak:'cik-cak',valovi:'valovite crte',lukovi:'lukovi',petlje:'petlje',krugovi:'krugovi',spirale:'spirale'};
const LINE_ICON={vodoravne:'🐛',okomite:'🌧️',kose_d:'☔',kose_l:'🍂',cikcak:'⛰️',valovi:'🌊',lukovi:'🌈',petlje:'🎀',krugovi:'🍪',spirale:'🐌'};
function unitW(t){return {vodoravne:180,okomite:105,kose_d:115,kose_l:115,cikcak:130,valovi:200,lukovi:150,petlje:120,krugovi:150,spirale:170}[t];}
function unitStart(t,x,w,yt,yb){const m=(yt+yb)/2;switch(t){case'vodoravne':return[x,m];case'okomite':return[x+w/2,yt];case'kose_d':return[x+w*0.75,yt];case'kose_l':return[x+w*0.1,yt];case'cikcak':return[x,yb];case'valovi':return[x,m];case'lukovi':return[x+w*0.1,yt];case'petlje':return[x,yb];case'krugovi':return[x+w/2,yt];case'spirale':return[x+w/2,m];}}
function unitPath(ctx,t,x,w,yt,yb,cont){
  const m=(yt+yb)/2,h=yb-yt;
  if(!cont)ctx.moveTo(...unitStart(t,x,w,yt,yb));
  switch(t){
    case'vodoravne':ctx.lineTo(x+w*0.8,m);break;
    case'okomite':ctx.lineTo(x+w/2,yb);break;
    case'kose_d':ctx.lineTo(x+w*0.1,yb);break;
    case'kose_l':ctx.lineTo(x+w*0.75,yb);break;
    case'cikcak':ctx.lineTo(x+w/2,yt);ctx.lineTo(x+w,yb);break;
    case'valovi':ctx.bezierCurveTo(x+w*0.15,yt-h*0.1,x+w*0.35,yt-h*0.1,x+w/2,m);ctx.bezierCurveTo(x+w*0.65,yb+h*0.1,x+w*0.85,yb+h*0.1,x+w,m);break;
    case'lukovi':ctx.bezierCurveTo(x+w*0.1,yb+h*0.25,x+w*0.9,yb+h*0.25,x+w*0.9,yt);break;
    case'petlje':ctx.bezierCurveTo(x+w*0.9,yb,x+w*1.0,yt,x+w*0.55,yt);ctx.bezierCurveTo(x+w*0.1,yt,x+w*0.25,yb,x+w,yb);break;
    case'krugovi':ctx.arc(x+w/2,m,h/2,-Math.PI/2,-Math.PI/2-Math.PI*2+0.001,true);break;
    case'spirale':{const cx=x+w/2;for(let a=0;a<=Math.PI*4.2;a+=0.12){const r=(a/(Math.PI*4.2))*h/2;ctx.lineTo(cx+Math.cos(-a)*r*1.05,m+Math.sin(-a)*r);}break;}
  }
}
const CONT={cikcak:1,valovi:1,petlje:1};
function lineRow(ctx,t,x1,x2,yt,yb,col,nSolid,nDots,icon,target,caption){
  const h=yb-yt;LSC=Math.max(0.55,Math.min(1,h/185));const isz=Math.min(90,h*1.15);
  if(icon)emoji(ctx,icon,x1-90,(yt+yb)/2,isz);
  if(target)emoji(ctx,target,x2+95,(yt+yb)/2,isz);
  if(caption)capText(ctx,caption,M,yt-(LSC<1?17:38),LSC<1?22:27,'#8a8496','left');
  guideLines(ctx,x1-20,x2+20,yt,yb);
  const w=(t==='krugovi'||t==='spirale')?(yb-yt)*1.3:unitW(t)*LSC;const n=Math.max(2,Math.floor((x2-x1)/w));const ww=(x2-x1)/n;
  for(let k=0;k<n;k++){
    const x=x1+k*ww; ctx.save();
    if(k<nSolid)styleSolid(ctx,col); else if(k<nSolid+nDots)styleDots(ctx); else {ctx.restore(); if(!CONT[t]||k===0) startDot(ctx,...unitStart(t,x,ww,yt,yb),col); continue;}
    ctx.beginPath();unitPath(ctx,t,x,ww,yt,yb,false);ctx.stroke();ctx.restore();
    if(!CONT[t]||k===0||k===nSolid) startDot(ctx,...unitStart(t,x,ww,yt,yb),col);
  }
  if(CONT[t]){ // završna točka
    const xe=x1+n*ww, ye={cikcak:yb,valovi:(yt+yb)/2,petlje:yb}[t]; endDot(ctx,xe,ye,col);
  }
  LSC=1;
}

// ===== GENERATORI =====
const GENS={};
// ---------- PISANJE ----------
GENS.crte={cat:'pisanje',sub:'Grafomotorika',label:'Crte i oblici',desc:'Vodoravne, okomite, kose, cik-cak, valovi, lukovi, petlje, krugovi, spirale.',
 params:[{key:'vrsta',label:'Vrsta crta',opts:[['mix','Mješavina'],...Object.entries(LINE_TYPES)],def:'mix'},{key:'motiv',label:'Motiv',opts:MOTIF_OPTS,def:'auto'},{key:'velicina',label:'Veličina redova',opts:[['mali','Mali (10 redova)'],['srednji','Srednji (8 redova)'],['veliki','Veliki (6 redova)'],['dob','Prema dobi djeteta']],def:'mali'},{key:'redovi',label:'Ili upiši broj redova (3–16)',type:'num',hint:'npr. 9',def:''}],
 draw(ctx,o,r,p){
  const L=AGE_LEVEL[o.age]; const lab=o.vrsta==='mix'?'Crte i oblici':LINE_TYPES[o.vrsta][0].toUpperCase()+LINE_TYPES[o.vrsta].slice(1);
  const mp=motifPairs(o.motiv);const mpairs=mp?shuffle(r,mp):null;
  const f=frame(ctx,'pisanje',(mp?motifName(o.motiv)+': ':'')+(mp?lab.toLowerCase():lab),mp?'Pomozi im doći do cilja! Kreni od zelene točkice, prati sivu crtu, a onda nastavi sam/sama.':'Kreni od zelene točkice. Prvo prati sivu crtu, a onda nastavi sam/sama.',p);
  const upis=parseInt(o.redovi,10);const rows=(upis>=3&&upis<=16)?upis:({mali:10,srednji:8,veliki:6}[o.velicina]||[10,12,12,14][L]); const rh=(f.bottom-f.top)/rows; const keys=Object.keys(LINE_TYPES);
  const order=o.vrsta==='mix'?(()=>{const a=shuffle(r,keys).slice(0,Math.ceil(rows/2));return a.flatMap(x=>[x,x]).slice(0,rows);})():Array(rows).fill(o.vrsta);
  for(let i=0;i<rows;i++){const t=order[i%order.length];const yt=f.top+i*rh+rh*(mpairs?0.3:0.2), yb=f.top+(i+1)*rh-rh*0.14;
    const nS=[2,2,1,1][L], nD=[99,6,5,4][L]; if(mpairs){const pr=mpairs[i%mpairs.length];lineRow(ctx,t,M+150,PW-M-170,yt,yb,f.col,nS,(i>=rows-4&&L>1)?2:nD,pr[0],pr[1],pr[2]);}
    else lineRow(ctx,t,M+150,PW-M-20,yt,yb,f.col,nS,(i>=rows-4&&L>1)?2:nD,LINE_ICON[t]);}
 }};
GENS.put={cat:'pisanje',sub:'Grafomotorika',label:'Put do cilja',desc:'Povuci crtu od životinje do njezine hrane po isprekidanom putu.',params:[{key:'motiv',label:'Motiv',opts:MOTIF_OPTS,def:'auto'}],
 draw(ctx,o,r,p){
  const f=frame(ctx,'pisanje',(motifName(o.motiv)?motifName(o.motiv)+': ':'')+'Put do cilja','Pomozi svakome doći do onoga što voli. Prati put od zelene točkice.',p);
  const L=AGE_LEVEL[o.age];const rows=[5,6,6,7][L];const rh=(f.bottom-f.top)/rows;const mp=motifPairs(o.motiv);const pairs=shuffle(r,mp||PAIRS);
  const kinds=['ravno','valovi','cikcak','lukovi','stube','petlje'];
  for(let i=0;i<rows;i++){const [a,b,cap]=pairs[i%pairs.length];const y=f.top+i*rh+rh/2;const x1=M+170,x2=PW-M-170;if(cap)capText(ctx,cap,x1,y-rh*0.36,28,'#8a8496','left');
    emoji(ctx,a,M+80,y,110);emoji(ctx,b,PW-M-80,y,110);
    const k=pick(r,L<1?kinds.slice(0,3):kinds);const amp=rh*0.28;
    const P=(tt)=>{let x=x1+(x2-x1)*tt,yy=y;
      if(k==='valovi')yy=y-Math.sin(tt*Math.PI*6)*amp;
      else if(k==='cikcak'){const ph=(tt*10)%2;yy=y+(ph<1?(1-ph*2):(ph*2-3))*amp;}
      else if(k==='lukovi')yy=y+Math.abs(Math.sin(tt*Math.PI*5))*amp-amp/2;
      else if(k==='stube'){const st=Math.min(11,Math.floor(tt*12));const fr=tt*12-st;const h2=st>>1;x=x1+(x2-x1)*(h2+(st%2?1:fr))/6;yy=y+amp-(h2+(st%2?fr:0))*amp*2/6;}
      else if(k==='petlje'){const a2=tt*Math.PI*2*6;x+=Math.sin(a2)*30;yy=y-(1-Math.cos(a2))*amp*0.5;}
      return [x,yy];};
    ctx.save();styleDots(ctx);ctx.lineWidth=9;ctx.beginPath();ctx.moveTo(...P(0));
    for(let s=1;s<=400;s++)ctx.lineTo(...P(s/400));
    ctx.stroke();ctx.restore();startDot(ctx,...P(0),f.col);endDot(ctx,...P(1),f.col);}
 }};
GENS.labirint={cat:'pisanje',sub:'Grafomotorika',label:'Labirint',desc:'Pronađi put kroz labirint. Veličina prema dobi.',params:[],
 draw(ctx,o,r,p){
  const L=AGE_LEVEL[o.age];const [cw,ch]=[[4,5],[5,7],[7,9],[9,12]][L];
  const [a,b]=pick(r,PAIRS);const f=frame(ctx,'pisanje','Labirint',`Pomozi da ${a} dođe do ${b}. Kreni od zelene točkice.`,p);
  const W=PW-2*M-120,H=f.bottom-f.top-260;const cs=Math.min(W/cw,H/ch);const ox=(PW-cs*cw)/2,oy=f.top+150;
  const vis=[...Array(ch)].map(()=>Array(cw).fill(false));const walls=[...Array(ch)].map(()=>[...Array(cw)].map(()=>({n:1,e:1,s:1,w:1})));
  const st=[[0,0]];vis[0][0]=true;
  while(st.length){const [y,x]=st[st.length-1];const nb=[[y-1,x,'n','s'],[y+1,x,'s','n'],[y,x-1,'w','e'],[y,x+1,'e','w']].filter(([yy,xx])=>yy>=0&&xx>=0&&yy<ch&&xx<cw&&!vis[yy][xx]);
    if(!nb.length){st.pop();continue;}const [yy,xx,d1,d2]=pick(r,nb);walls[y][x][d1]=0;walls[yy][xx][d2]=0;vis[yy][xx]=true;st.push([yy,xx]);}
  walls[0][0].w=0;walls[ch-1][cw-1].e=0;
  ctx.save();ctx.lineWidth=12;ctx.lineCap='round';ctx.strokeStyle=INK;
  for(let y=0;y<ch;y++)for(let x=0;x<cw;x++){const c=walls[y][x],X=ox+x*cs,Y=oy+y*cs;ctx.beginPath();
    if(c.n){ctx.moveTo(X,Y);ctx.lineTo(X+cs,Y);} if(c.w){ctx.moveTo(X,Y);ctx.lineTo(X,Y+cs);} if(y===ch-1&&c.s){ctx.moveTo(X,Y+cs);ctx.lineTo(X+cs,Y+cs);} if(x===cw-1&&c.e){ctx.moveTo(X+cs,Y);ctx.lineTo(X+cs,Y+cs);} ctx.stroke();}
  ctx.restore();
  emoji(ctx,a,ox-80,oy+cs/2,Math.min(120,cs*0.9));emoji(ctx,b,ox+cw*cs+80,oy+(ch-0.5)*cs,Math.min(120,cs*0.9));startDot(ctx,ox+cs*0.25,oy+cs/2,f.col);
 }};
GENS.slova={cat:'pisanje',sub:'Slova',label:'Tiskana slova',desc:'Velika ili mala tiskana slova: primjer, sivo slovo za praćenje i prazan red.',
 params:[{key:'slova',label:'Slova',type:'text',def:'A, E, I',hint:'npr. A, B, C ili „sva” ili „ime”'},{key:'vel',label:'Veličina',opts:[['velika','Velika tiskana'],['mala','Mala tiskana']],def:'velika'}],
 draw(ctx,o,r,p){
  let list=parseLetters(o.slova,p); const per=3; const page=o._page||0; list=list.slice(page*per,page*per+per); if(!list.length)list=['A'];
  const f=frame(ctx,'pisanje','Pišem slova','Pogledaj slovo i izgovori ga. Prati siva slova, a onda ga napiši sam/sama.',p);
  const bh=(f.bottom-f.top)/per;
  list.forEach((Ls,i)=>{const y0=f.top+i*bh;const s=o.vel==='mala'?Ls.toLowerCase():Ls;
    const ex=exampleWord(Ls,r);
    ctx.save();rrect(ctx,M,y0+20,330,bh-50,30);ctx.fillStyle=f.col+'12';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=f.col+'88';ctx.stroke();ctx.restore();
    txt(ctx,s,M+165,y0+bh*0.48,Ls.length>1?150:200,f.col,'center',700);
    if(ex.e)emoji(ctx,ex.e,M+110,y0+bh*0.72,90);txt(ctx,ex.w,ex.e?M+235:M+165,y0+bh*0.76,38,INK,ex.e?'center':'center',700);
    const x1=M+380,x2=PW-M; const lh=(bh-80)/2;
    for(let row=0;row<2;row++){const yt=y0+40+row*lh+lh*0.18, yb=yt+lh*0.62; guideLines(ctx,x1,x2,yt,yb);
      const size=(yb-yt)*1.05; ctx.save();ctx.font=`700 ${size}px ${FONT}`;const cw=ctx.measureText(s).width+60;ctx.restore();
      const n=Math.floor((x2-x1)/cw); for(let k=0;k<n;k++){ if(row===1&&k>0)break; const x=x1+20+k*cw; txt(ctx,s,x,yb,size,TRACE,'left',700);} }
  });
 }};
GENS.ime={cat:'pisanje',sub:'Slova',label:'Moje ime',desc:'Ime djeteta za praćenje i samostalno pisanje.',params:[],
 draw(ctx,o,r,p){
  const name=((p&&p.name)||'IME').toUpperCase();
  const f=frame(ctx,'pisanje','Moje ime','Ovo je tvoje ime! Prati siva slova, a u zadnjim redovima napiši ga sam/sama.',p);
  const rows=6,rh=(f.bottom-f.top)/rows;
  for(let i=0;i<rows;i++){const yt=f.top+i*rh+rh*0.2,yb=yt+rh*0.6;guideLines(ctx,M,PW-M,yt,yb);
    let size=(yb-yt)*1.05;ctx.save();ctx.font=`700 ${size}px ${FONT}`;let w=ctx.measureText(name).width;ctx.restore();
    if(w>PW-2*M-80){size*= (PW-2*M-80)/w;}
    const col=i===0?f.col:(i<4?TRACE:null);
    if(col)txt(ctx,name,M+40,yb,size,col,'left',700); else {txt(ctx,name[0],M+40,yb,size,TRACE,'left',700);}
    if(i===0)emoji(ctx,'⭐',PW-M-60,(yt+yb)/2,70);}
 }};
GENS.brojke={cat:'pisanje',sub:'Brojke',label:'Pišem brojke',desc:'Brojka, količina i praćenje.',params:[{key:'od',label:'Od',type:'num',def:1},{key:'do',label:'Do',type:'num',def:5}],
 draw(ctx,o,r,p){
  const a=+o.od||0,b=+o.do||5;const nums=[];for(let i=a;i<=b;i++)nums.push(i);const per=5;const pg=o._page||0;const list=nums.slice(pg*per,pg*per+per);
  const f=frame(ctx,'pisanje','Pišem brojke','Prebroji točkice, prati sive brojke i napiši brojku sam/sama.',p);
  const rh=(f.bottom-f.top)/per; const ic=pick(r,motifIcons(o.motiv));
  list.forEach((n,i)=>{const y0=f.top+i*rh;const yt=y0+rh*0.2,yb=y0+rh*0.8;
    txt(ctx,String(n),M+80,yb,(yb-yt)*1.05,f.col,'center',700);
    const dots=Math.min(n,10);for(let k=0;k<dots;k++){const cx=M+190+(k%5)*42,cy=yt+30+Math.floor(k/5)*48;ctx.beginPath();ctx.arc(cx,cy,16,0,7);ctx.fillStyle=f.col;ctx.fill();}
    if(n===0)txt(ctx,'nula',M+230,yt+60,36,GREY);
    guideLines(ctx,M+420,PW-M,yt,yb);const size=(yb-yt)*1.05;ctx.save();ctx.font=`700 ${size}px ${FONT}`;const cw=ctx.measureText(String(n)).width+90;ctx.restore();
    const cnt=Math.floor((PW-M-450)/cw);for(let k=0;k<cnt;k++){if(k<Math.ceil(cnt/2))txt(ctx,String(n),M+450+k*cw,yb,size,TRACE,'left',700);}
  });
 }};
// ---------- RAČUNANJE ----------
function rangeFor(o){const L=AGE_LEVEL[o.age];return +o.do||[3,5,10,10][L];}
function iconGroup(ctx,ic,n,cx,cy,w,h,size){const cols=n<=3?n:(n<=6?3:(n<=8?4:5));const rows=Math.ceil(n/cols);const sx=Math.min(size*1.15,w/cols),sy=Math.min(size*1.15,h/Math.max(rows,1));
  for(let k=0;k<n;k++){const c=k%cols,rw=Math.floor(k/cols);emoji(ctx,ic,cx-(cols-1)*sx/2+c*sx,cy-(rows-1)*sy/2+rw*sy,Math.min(size,sx*0.9,sy*0.9));}}
GENS.brojanje={cat:'racunanje',sub:'Brojanje',label:'Prebroji i napiši',desc:'Prebroji sličice i upiši ili zaokruži broj.',params:[{key:'do',label:'Brojevi do',opts:[['3','3'],['5','5'],['10','10']],def:'5'},{key:'motiv',label:'Motiv',opts:MOTIF_OPTS,def:'auto'}],
 draw(ctx,o,r,p){
  const L=AGE_LEVEL[o.age];const max=rangeFor(o);const circle=L<2;
  const f=frame(ctx,'racunanje','Prebroji!',circle?'Prebroji sličice. Oboji onoliko kućica koliko ima sličica.':'Prebroji sličice i upiši broj u kućicu.',p);
  const cols=2,rows=4,cw=(PW-2*M)/cols,rh=(f.bottom-f.top)/rows;const icons=shuffle(r,motifIcons(o.motiv));
  for(let i=0;i<cols*rows;i++){const c=i%cols,rw=Math.floor(i/cols);const x=M+c*cw,y=f.top+rw*rh;const n=ri(r,1,max);
    ctx.save();rrect(ctx,x+15,y+15,cw-30,rh-30,30);ctx.lineWidth=4;ctx.strokeStyle=f.col+'66';ctx.stroke();ctx.restore();
    iconGroup(ctx,icons[i%icons.length],n,x+cw*0.36,y+rh*0.45,cw*0.62,rh*0.62,max>5?95:130);
    if(circle){const opts=shuffle(r,[n,...shuffle(r,[...Array(max)].map((_,k)=>k+1).filter(v=>v!==n)).slice(0,2)]);opts.forEach((v,k)=>txt(ctx,String(v),x+cw*0.36+(k-1)*110,y+rh-50,64,INK,'center',700));}
    else answerBox(ctx,x+cw-200,y+rh/2-75,150,f.col);}
 }};
GENS.kolicina={cat:'racunanje',sub:'Brojanje',label:'Spoji količinu i broj',desc:'Spoji skupinu sličica s točnim brojem.',params:[{key:'do',label:'Brojevi do',opts:[['5','5'],['10','10']],def:'5'},{key:'motiv',label:'Motiv',opts:MOTIF_OPTS,def:'auto'}],
 draw(ctx,o,r,p){
  const max=+o.do||5;const f=frame(ctx,'racunanje','Spoji!','Prebroji sličice i povuci crtu do točnog broja.',p);
  const n=5;const vals=shuffle(r,[...Array(max)].map((_,k)=>k+1)).slice(0,n);const right=shuffle(r,vals);const rh=(f.bottom-f.top)/n;const ic=shuffle(r,motifIcons(o.motiv));
  vals.forEach((v,i)=>{const y=f.top+i*rh+rh/2;ctx.save();rrect(ctx,M,y-rh*0.4,600,rh*0.8,30);ctx.lineWidth=4;ctx.strokeStyle=f.col+'66';ctx.stroke();ctx.restore();
    iconGroup(ctx,ic[i],v,M+300,y,560,rh*0.72,max>5?90:115);endDot(ctx,M+640,y,f.col);
    const ry=f.top+i*rh+rh/2;txt(ctx,String(right[i]),PW-M-80,ry+40,120,f.col,'center',700);endDot(ctx,PW-M-200,ry,f.col);});
 }};
GENS.usporedi={cat:'racunanje',sub:'Uspoređivanje',label:'Više – manje',desc:'Usporedi dvije skupine. Za starije: znakovi <, >, =.',params:[{key:'motiv',label:'Motiv',opts:MOTIF_OPTS,def:'auto'}],
 draw(ctx,o,r,p){
  const L=AGE_LEVEL[o.age];const max=rangeFor(o);const signs=L>=3;
  const f=frame(ctx,'racunanje',signs?'Veće, manje, jednako':'Gdje ima više?',signs?'Prebroji i u krug upiši znak <, > ili =.':'Prebroji sličice i zaokruži skupinu u kojoj ima VIŠE.',p);
  const n=5,rh=(f.bottom-f.top)/n;const ic=shuffle(r,motifIcons(o.motiv));
  for(let i=0;i<n;i++){const y=f.top+i*rh+rh/2;let a=ri(r,1,max),b=ri(r,1,max);if(!signs)while(a===b)b=ri(r,1,max);
    [[a,M],[b,PW/2+90]].forEach(([v,x])=>{ctx.save();rrect(ctx,x,y-rh*0.4,PW/2-M-90,rh*0.8,30);ctx.lineWidth=4;ctx.strokeStyle=f.col+'66';ctx.stroke();ctx.restore();iconGroup(ctx,ic[i],v,x+(PW/2-M-90)/2,y,PW/2-M-150,rh*0.72,max>5?90:115);});
    if(signs){ctx.beginPath();ctx.arc(PW/2,y,60,0,7);ctx.lineWidth=5;ctx.strokeStyle=f.col;ctx.setLineDash([12,10]);ctx.stroke();ctx.setLineDash([]);}}
 }};
function sumRow(ctx,f,y,rh,parts,op,ic,showNum){
  // parts: [a,b], op '+' or '-'
  const [a,b]=parts;const gw=430;let x=M;
  const box=(v,cross)=>{ctx.save();rrect(ctx,x,y-rh*0.4,gw,rh*0.8,28);ctx.lineWidth=4;ctx.strokeStyle=f.col+'66';ctx.stroke();ctx.restore();
    iconGroup(ctx,ic,v,x+gw/2,y-10,gw-40,rh*0.62,v>6?78:100);
    if(cross){const cols=v<=3?v:(v<=6?3:(v<=8?4:5));const rows=Math.ceil(v/cols);const size=v>6?78:100;const sx=Math.min(size*1.15,(gw-40)/cols),sy=Math.min(size*1.15,rh*0.62/rows);
      for(let k=v-cross;k<v;k++){const c=k%cols,rw=Math.floor(k/cols);const cx=x+gw/2-(cols-1)*sx/2+c*sx,cy=y-10-(rows-1)*sy/2+rw*sy;crossMark(ctx,cx,cy,68);}}
    if(showNum)txt(ctx,String(cross?v:v),x+gw/2,y+rh*0.36,40,GREY,'center',700); x+=gw;};
  if(op==='+'){box(a);txt(ctx,'+',x+55,y+35,100,INK,'center',700);x+=110;box(b);}
  else {box(a,b);txt(ctx,'−',x+55,y+35,100,INK,'center',700);x+=110;txt(ctx,String(b),x+80,y+40,100,'#d33','center',700);x+=160;}
  txt(ctx,'=',PW-M-230,y+35,100,INK,'center',700);answerBox(ctx,PW-M-160,y-75,150,f.col);
}
GENS.zbrajanje={cat:'racunanje',sub:'Zbrajanje i oduzimanje',label:'Zbrajanje sa sličicama',desc:'Zbroji sličice i upiši rezultat.',params:[{key:'do',label:'Zbroj do',opts:[['5','5'],['10','10']],def:'5'},{key:'motiv',label:'Motiv',opts:MOTIF_OPTS,def:'auto'}],
 draw(ctx,o,r,p){const max=+o.do||5;const L=AGE_LEVEL[o.age];const f=frame(ctx,'racunanje','Zbrajam','Koliko je sličica ukupno? Prebroji i upiši u kućicu.',p);
  const n=6,rh=(f.bottom-f.top)/n;const ic=shuffle(r,motifIcons(o.motiv));for(let i=0;i<n;i++){const s=ri(r,2,max),a=ri(r,1,s-1);sumRow(ctx,f,f.top+i*rh+rh/2,rh,[a,s-a],'+',ic[i],L>=2);}}};
GENS.oduzimanje={cat:'racunanje',sub:'Zbrajanje i oduzimanje',label:'Oduzimanje sa sličicama',desc:'Precrtane sličice su otišle. Koliko je ostalo?',params:[{key:'do',label:'Brojevi do',opts:[['5','5'],['10','10']],def:'5'},{key:'motiv',label:'Motiv',opts:MOTIF_OPTS,def:'auto'}],
 draw(ctx,o,r,p){const max=+o.do||5;const L=AGE_LEVEL[o.age];const f=frame(ctx,'racunanje','Oduzimam','Precrtane sličice su otišle. Koliko je ostalo? Upiši u kućicu.',p);
  const n=6,rh=(f.bottom-f.top)/n;const ic=shuffle(r,motifIcons(o.motiv));for(let i=0;i<n;i++){const a=ri(r,2,max),b=ri(r,1,a-1);sumRow(ctx,f,f.top+i*rh+rh/2,rh,[a,b],'-',ic[i],L>=2);}}};
GENS.nizovi={cat:'racunanje',sub:'Nizovi i oblici',label:'Nastavi niz',desc:'Uoči pravilo i nastavi niz (AB, AAB, ABC…).',params:[{key:'motiv',label:'Motiv',opts:MOTIF_OPTS,def:'auto'}],
 draw(ctx,o,r,p){const L=AGE_LEVEL[o.age];const f=frame(ctx,'racunanje','Nastavi niz','Što dolazi sljedeće? Nacrtaj ili oboji u praznim kućicama.',p);
  const pats=[['AB','AAB','ABB'],['AB','AAB','ABB','ABC'],['AAB','ABB','ABC','AABB'],['ABC','AABB','ABCD','ABBC']][L];const n=6,rh=(f.bottom-f.top)/n;
  for(let i=0;i<n;i++){const pat=pick(r,pats);const ics=shuffle(r,motifIcons(o.motiv));const map={};[...new Set(pat)].forEach((ch,k)=>map[ch]=ics[k]);
    const seq=[];while(seq.length<11)seq.push(...pat);const show=8,blanks=3;const y=f.top+i*rh+rh/2;const step=(PW-2*M)/(show+blanks);
    for(let k=0;k<show+blanks;k++){const x=M+step*(k+0.5);if(k<show)emoji(ctx,map[seq[k]],x,y,Math.min(125,step*0.85));else{ctx.save();rrect(ctx,x-step*0.42,y-step*0.42,step*0.84,step*0.84,18);ctx.setLineDash([14,10]);ctx.lineWidth=5;ctx.strokeStyle=f.col;ctx.stroke();ctx.restore();}}}}};
const SHAPES={krug:'#e53935',trokut:'#2f7fd1',kvadrat:'#fdd835',pravokutnik:'#43a047'};
const SHAPE_NAME={krug:'krug',trokut:'trokut',kvadrat:'kvadrat',pravokutnik:'pravokutnik'};
function shape(ctx,t,x,y,s,rot){shapeWH(ctx,t,x,y,t==='pravokutnik'?s*1.4:s,t==='pravokutnik'?s*0.7:s,rot,false);}
function shapeWH(ctx,t,x,y,w,h,rot,fill,lw){ctx.save();ctx.translate(x,y);ctx.rotate(rot||0);ctx.beginPath();
  if(t==='krug')ctx.ellipse(0,0,w/2,h/2,0,0,7);
  else if(t==='trokut'){ctx.moveTo(0,-h/2);ctx.lineTo(w/2,h/2);ctx.lineTo(-w/2,h/2);ctx.closePath();}
  else ctx.rect(-w/2,-h/2,w,h);
  if(fill){ctx.fillStyle=fill;ctx.fill();}
  ctx.lineWidth=lw||8;ctx.lineJoin='round';ctx.strokeStyle=INK;ctx.stroke();ctx.restore();}
// Likovi složeni od oblika: [oblik, x, y, širina, visina, rotacija] u okviru 100 x 120
const PI=Math.PI;
const FIGURES={
 kuca:{naziv:'Kuća',d:[['krug',90,12,14,14],['pravokutnik',76,36,9,20],['pravokutnik',57,84,56,44],['trokut',57,45,72,34],['pravokutnik',57,95,14,22],['kvadrat',43,74,13,13],['kvadrat',71,74,13,13],['krug',57,50,9,9],['pravokutnik',8,96,6,30],['krug',8,74,16,16],['krug',8,60,13,13]]},
 klaun:{naziv:'Klaun',d:[['pravokutnik',50,100,40,30],['krug',27,52,14,14],['krug',73,52,14,14],['krug',50,55,44,44],['trokut',50,21,30,26],['krug',50,7,9,9],['krug',41,50,8,8],['krug',59,50,8,8],['krug',50,60,10,10],['pravokutnik',50,70,20,5],['trokut',43,84,14,14,PI/2],['trokut',57,84,14,14,-PI/2],['krug',50,84,6,6],['krug',50,98,6,6],['krug',50,108,6,6],['kvadrat',38,117,12,8],['kvadrat',62,117,12,8]]},
 psic:{naziv:'Psić',d:[['pravokutnik',89,64,6,20,0.6],['pravokutnik',60,78,52,26],['pravokutnik',41,100,8,20],['pravokutnik',53,100,8,20],['pravokutnik',67,100,8,20],['pravokutnik',79,100,8,20],['kvadrat',36,46,34,34],['pravokutnik',17,46,10,26],['pravokutnik',55,46,10,26],['krug',29,42,6,6],['krug',43,42,6,6],['trokut',36,54,10,8,PI],['krug',75,30,10,10]]},
 robot:{naziv:'Robot',d:[['pravokutnik',50,10,4,14],['krug',50,4,8,8],['kvadrat',50,32,34,34],['krug',42,28,8,8],['krug',58,28,8,8],['pravokutnik',50,40,16,4],['pravokutnik',50,72,46,38],['pravokutnik',19,70,12,30],['pravokutnik',81,70,12,30],['krug',19,90,10,10],['krug',81,90,10,10],['kvadrat',43,66,8,8],['kvadrat',57,66,8,8],['krug',50,80,7,7],['pravokutnik',39,105,12,22],['pravokutnik',61,105,12,22]]},
 raketa:{naziv:'Raketa',d:[['trokut',50,108,16,16,PI],['trokut',30,86,16,24],['trokut',70,86,16,24],['pravokutnik',50,62,28,58],['trokut',50,22,28,22],['krug',50,48,12,12],['krug',50,68,12,12],['krug',14,20,7,7],['krug',86,40,7,7],['krug',12,74,7,7],['krug',88,100,7,7]]},
 dvorac:{naziv:'Dvorac',d:[['pravokutnik',50,84,50,46],['pravokutnik',18,76,16,62],['pravokutnik',82,76,16,62],['trokut',18,36,22,20],['trokut',82,36,22,20],['pravokutnik',50,50,6,22],['trokut',58,42,12,10,PI/2],['pravokutnik',50,96,16,22],['kvadrat',38,72,10,10],['kvadrat',62,72,10,10],['kvadrat',18,62,8,8],['kvadrat',82,62,8,8],['krug',50,98,0.1,0.1]]},
 macka:{naziv:'Mačka',d:[['pravokutnik',80,78,8,36,0.5],['krug',50,86,46,40],['trokut',33,22,14,16],['trokut',67,22,14,16],['krug',50,44,40,36],['krug',42,40,7,7],['krug',58,40,7,7],['trokut',50,49,8,6,PI],['krug',38,106,12,8],['krug',62,106,12,8]]},
 vlak:{naziv:'Vlak',d:[['krug',20,14,12,12],['krug',28,28,9,9],['pravokutnik',24,47,10,18],['kvadrat',70,46,28,28],['pravokutnik',44,68,64,26],['kvadrat',70,44,12,12],['trokut',10,82,14,10,-PI/2],['krug',24,88,16,16],['krug',46,88,16,16],['krug',70,88,16,16]]},
 sova:{naziv:'Sova',d:[['pravokutnik',50,110,70,6],['trokut',30,18,14,18],['trokut',70,18,14,18],['krug',50,62,58,74],['krug',38,44,20,20],['krug',62,44,20,20],['krug',38,44,8,8],['krug',62,44,8,8],['trokut',50,58,10,10,PI],['trokut',22,70,12,26,0.2],['trokut',78,70,12,26,-0.2],['krug',42,100,8,6],['krug',58,100,8,6]]},
 brod:{naziv:'Brod',d:[['krug',88,12,14,14],['pravokutnik',50,46,4,60],['trokut',34,50,26,40,0],['trokut',66,56,20,28,0],['pravokutnik',50,84,52,18],['trokut',18,84,12,18,PI],['trokut',82,84,12,18,PI],['krug',38,84,7,7],['krug',50,84,7,7],['krug',62,84,7,7],['trokut',58,20,12,8,PI/2]]},
 cvijet:{naziv:'Cvijet',d:[['pravokutnik',50,90,5,50],['trokut',38,92,16,10,-PI/2],['trokut',62,84,16,10,PI/2],['krug',50,18,20,20],['krug',68,32,20,20],['krug',32,32,20,20],['krug',62,52,20,20],['krug',38,52,20,20],['krug',50,36,22,22],['pravokutnik',50,116,40,6]]},
 jez:{naziv:'Ježić',d:[['trokut',30,42,16,22,-0.6],['trokut',46,32,16,22,-0.2],['trokut',62,32,16,22,0.2],['trokut',78,40,16,22,0.6],['krug',55,62,56,40],['trokut',22,66,22,24,-PI/2],['krug',12,66,6,6],['krug',30,60,6,6],['pravokutnik',44,86,8,12],['pravokutnik',66,86,8,12],['krug',90,20,12,12]]}
};
// ukloni pomoćni neviđeni element
FIGURES.dvorac.d.pop();
const FIG_OPTS=[['nasumicno','Nasumično'],...Object.entries(FIGURES).map(([k,v])=>[k,v.naziv])];
function legendShapes(ctx,y,col){const types=Object.keys(SHAPES);const step=(PW-2*M)/4;types.forEach((t,i)=>{const x=M+i*step;
  ctx.save();rrect(ctx,x+8,y-66,step-16,150,26);ctx.fillStyle='#f6f4fa';ctx.fill();ctx.restore();
  shape(ctx,t,x+80,y,t==='pravokutnik'?62:80,0);ctx.beginPath();ctx.arc(x+step-70,y,30,0,7);ctx.fillStyle=SHAPES[t];ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=INK;ctx.stroke();
  txt(ctx,SHAPE_NAME[t],x+80,y+72,26,'#6d6878','center',700);});}
function countRow(ctx,y,col,counts){const types=Object.keys(SHAPES);const step=(PW-2*M)/4;types.forEach((t,i)=>{const x=M+i*step;
  shape(ctx,t,x+70,y,t==='pravokutnik'?50:64,0);txt(ctx,'=',x+150,y+20,56,INK,'center',700);answerBox(ctx,x+190,y-55,110,col);});}
GENS.oblici={cat:'racunanje',sub:'Nizovi i oblici',label:'Oboji oblike',desc:'Slika složena od oblika (kuća, klaun, psić, robot…) ili razbacani oblici: oboji bojom iz ključa i prebroji.',
 params:[{key:'nacin',label:'Vrsta',opts:[['slika','Slika od oblika'],['razbacani','Razbacani oblici']],def:'slika'},{key:'lik',label:'Lik',opts:FIG_OPTS,def:'nasumicno'}],
 draw(ctx,o,r,p){const L=AGE_LEVEL[o.age];const types=Object.keys(SHAPES);
  if(o.nacin==='razbacani'){
    const f=frame(ctx,'racunanje','Oblici','Oboji oblike bojom iz ključa. Zatim prebroji koliko ih je.',p);
    legendShapes(ctx,f.top+70,f.col);
    const gx=[4,5,5,6][L],gy=[4,5,5,6][L];const top=f.top+190,bot=f.bottom-200;const cw=(PW-2*M)/gx,ch=(bot-top)/gy;
    const cnt={krug:0,trokut:0,kvadrat:0,pravokutnik:0};
    const bag=shuffle(r,[...Array(gx*gy)].map((_,k)=>types[k%4]));for(let i=0;i<gx;i++)for(let j=0;j<gy;j++){if(r()<0.15)continue;const t=bag[i*gy+j];cnt[t]++;
      const s=Math.min(cw/1.55,ch)*0.62;const jx=(cw-s*1.55)/2*0.6,jy=(ch-s*1.1)/2*0.6;
      shape(ctx,t,M+cw*(i+0.5)+(r()-0.5)*2*Math.max(0,jx),top+ch*(j+0.5)+(r()-0.5)*2*Math.max(0,jy),s,(L>1&&t!=='krug')?(r()-0.5)*0.6:0);}
    countRow(ctx,f.bottom-90,f.col);return;}
  const key=(o.lik&&FIGURES[o.lik])?o.lik:pick(r,L===0?['kuca','raketa','robot','macka','cvijet','psic']:Object.keys(FIGURES));const fig=FIGURES[key];
  const f=frame(ctx,'racunanje',`Oblici: ${fig.naziv.toLowerCase()}`,`Ovaj ${fig.naziv==='Kuća'||fig.naziv==='Raketa'||fig.naziv==='Mačka'||fig.naziv==='Sova'?'lik':'lik'} je složen od oblika! Oboji svaki oblik bojom iz ključa i prebroji ih.`,p);
  legendShapes(ctx,f.top+80,f.col);
  const top=f.top+180,bot=f.bottom-210;const sc=Math.min((PW-2*M-40)/100,(bot-top)/122);const ox=PW/2-50*sc,oy=top+((bot-top)-120*sc)/2;
  // podloga
  ctx.save();rrect(ctx,M,top-10,PW-2*M,bot-top+20,40);ctx.setLineDash([18,14]);ctx.lineWidth=4;ctx.strokeStyle='#d8d3e2';ctx.stroke();ctx.restore();
  fig.d.forEach(([t,x,y,w,h,rot])=>{if(t==='kvadrat'){const s=Math.min(w,h);w=h=s;}shapeWH(ctx,t,ox+x*sc,oy+y*sc,w*sc,h*sc,rot||0,'#fff',Math.max(5,sc*0.7));});
  countRow(ctx,f.bottom-90,f.col);
 }};
GENS.brojevna={cat:'racunanje',sub:'Brojanje',label:'Brojevna crta',desc:'Upiši brojeve koji nedostaju.',params:[{key:'do',label:'Brojevi do',opts:[['5','5'],['10','10'],['20','20']],def:'10'}],
 draw(ctx,o,r,p){const max=+o.do||10;const f=frame(ctx,'racunanje','Brojevna crta','Koji broj nedostaje? Upiši ga u kućicu.',p);
  const n=6,rh=(f.bottom-f.top)/n;for(let i=0;i<n;i++){const len=Math.min(8,max+1);const start=ri(r,0,Math.max(0,max-len+1));const y=f.top+i*rh+rh/2;const step=(PW-2*M-60)/len;
    ctx.save();ctx.lineWidth=6;ctx.strokeStyle=INK;ctx.beginPath();ctx.moveTo(M,y);ctx.lineTo(PW-M,y);ctx.stroke();ctx.beginPath();ctx.moveTo(PW-M,y);ctx.lineTo(PW-M-30,y-18);ctx.moveTo(PW-M,y);ctx.lineTo(PW-M-30,y+18);ctx.stroke();ctx.restore();
    const hide=new Set(shuffle(r,[...Array(len)].map((_,k)=>k)).slice(0,Math.max(2,Math.floor(len/3))));
    for(let k=0;k<len;k++){const x=M+30+step*(k+0.5);ctx.beginPath();ctx.moveTo(x,y-20);ctx.lineTo(x,y+20);ctx.lineWidth=6;ctx.strokeStyle=INK;ctx.stroke();
      if(hide.has(k))answerBox(ctx,x-48,y+35,96,f.col);else txt(ctx,String(start+k),x,y+100,64,INK,'center',700);}}}};
// ---------- IZGOVOR ----------
function wordsWith(gl,pos){return BANK.filter(b=>{const g=b.g;if(!gl)return true;if(pos==='pocetak')return g[0]===gl;if(pos==='kraj')return g[g.length-1]===gl;if(pos==='sredina')return g.slice(1,-1).includes(gl);return g.includes(gl);});}
function cardPic(ctx,b,x,y,w,h,col,caption=true){ctx.save();rrect(ctx,x,y,w,h,30);ctx.lineWidth=4;ctx.strokeStyle=col+'66';ctx.stroke();ctx.restore();emoji(ctx,b.e,x+w/2,y+h*0.42,Math.min(w,h)*0.5);if(caption)txt(ctx,b.w,x+w/2,y+h*0.82,34,GREY,'center',700);}
function glasGrid(ctx,o,r,p,title,instr,fill){const f=frame(ctx,'izgovor',title,instr,p);const cols=2,rows=5;const cw=(PW-2*M)/cols,rh=(f.bottom-f.top)/rows;const words=shuffle(r,BANK);
  for(let i=0;i<cols*rows;i++){const c=i%cols,rw=Math.floor(i/cols);const x=M+c*cw,y=f.top+rw*rh;const b=words[i];cardPic(ctx,b,x+15,y+15,330,rh-30,f.col);fill(b,x+370,y,cw-390,rh,f);}}
GENS.prviglas={cat:'izgovor',sub:'Glasovi u riječi',label:'Prvi glas',desc:'Imenuj sličicu i zaokruži prvi glas.',params:[],
 draw(ctx,o,r,p){glasGrid(ctx,o,r,p,'Prvi glas','Imenuj sličicu. Koji glas čuješ na početku? Zaokruži ga.',(b,x,y,w,h,f)=>{const g=b.g[0];const opts=shuffle(r,[g,...shuffle(r,ALPHA.filter(a=>a!==g)).slice(0,2)]);opts.forEach((v,k)=>txt(ctx,v,x+w*(k+0.5)/3,y+h*0.62,90,INK,'center',700));});}};
GENS.zadnjiglas={cat:'izgovor',sub:'Glasovi u riječi',label:'Zadnji glas',desc:'Imenuj sličicu i zaokruži zadnji glas.',params:[],
 draw(ctx,o,r,p){glasGrid(ctx,o,r,p,'Zadnji glas','Imenuj sličicu. Koji glas čuješ na kraju? Zaokruži ga.',(b,x,y,w,h,f)=>{const g=b.g[b.g.length-1];const opts=shuffle(r,[g,...shuffle(r,ALPHA.filter(a=>a!==g)).slice(0,2)]);opts.forEach((v,k)=>txt(ctx,v,x+w*(k+0.5)/3,y+h*0.62,90,INK,'center',700));});}};
GENS.slogovi={cat:'izgovor',sub:'Slogovi i glasovi',label:'Pljesni slogove',desc:'Izgovori riječ, pljesni slogove i oboji kružić za svaki slog.',params:[],
 draw(ctx,o,r,p){glasGrid(ctx,o,r,p,'Pljesni slogove','Izgovori riječ i pljesni za svaki slog. Za svaki pljesak oboji jedan kružić.',(b,x,y,w,h,f)=>{for(let k=0;k<5;k++){ctx.beginPath();ctx.arc(x+50+k*((w-60)/5),y+h/2,38,0,7);ctx.lineWidth=5;ctx.strokeStyle=f.col;ctx.stroke();}});}};
GENS.brojglasova={cat:'izgovor',sub:'Slogovi i glasovi',label:'Koliko glasova?',desc:'Izgovori riječ polako i oboji kvadratić za svaki glas (za starije).',params:[],
 draw(ctx,o,r,p){const f=frame(ctx,'izgovor','Koliko glasova?','Izgovori riječ polako, glas po glas. Za svaki glas oboji jedan kvadratić.',p);
  const ws=shuffle(r,BANK.filter(b=>b.g.length<=5));const cols=2,rows=5;const cw=(PW-2*M)/cols,rh=(f.bottom-f.top)/rows;
  for(let i=0;i<10;i++){const c=i%cols,rw=Math.floor(i/cols);const x=M+c*cw,y=f.top+rw*rh;cardPic(ctx,ws[i],x+15,y+15,330,rh-30,f.col);
    for(let k=0;k<6;k++){ctx.save();rrect(ctx,x+380+k*58,y+rh/2-26,48,52,8);ctx.lineWidth=4;ctx.strokeStyle=f.col;ctx.stroke();ctx.restore();}}}};
const SOUNDS=['S','Z','C','Š','Ž','Č','Ć','L','LJ','NJ','R','K','G','H','F','V'];
GENS.gdjeglas={cat:'izgovor',sub:'Vježbe izgovora',label:'Gdje čuješ glas?',desc:'Označi čuješ li glas na početku, u sredini ili na kraju riječi.',params:[{key:'glas',label:'Glas',opts:SOUNDS.map(s=>[s,s]),def:'R'}],
 draw(ctx,o,r,p){const gl=o.glas||'R';const f=frame(ctx,'izgovor',`Gdje čuješ ${gl}?`,`Imenuj sličicu. Čuješ li ${gl} na početku, u sredini ili na kraju? Oboji kućicu.`,p);
  let ws=shuffle(r,wordsWith(gl));while(ws.length&&ws.length<10)ws=ws.concat(ws);const cols=2,rows=5;const cw=(PW-2*M)/cols,rh=(f.bottom-f.top)/rows;
  for(let i=0;i<Math.min(10,ws.length);i++){const c=i%cols,rw=Math.floor(i/cols);const x=M+c*cw,y=f.top+rw*rh;cardPic(ctx,ws[i],x+15,y+15,330,rh-30,f.col);
    ['početak','sredina','kraj'].forEach((l,k)=>{const bx=x+375+k*112;ctx.save();rrect(ctx,bx,y+rh/2-50,96,96,14);ctx.lineWidth=5;ctx.strokeStyle=f.col;ctx.stroke();ctx.restore();txt(ctx,l,bx+48,y+rh/2+85,24,GREY,'center');});}
  if(!ws.length)txt(ctx,'Za ovaj glas još nema sličica u bazi.',PW/2,PH/2,50,GREY,'center');}};
GENS.logoped={cat:'izgovor',sub:'Vježbe izgovora',label:'Vježbam glas',desc:'Kartica sličica s odabranim glasom: na početku, u sredini i na kraju riječi.',params:[{key:'glas',label:'Glas',opts:SOUNDS.map(s=>[s,s]),def:'R'}],
 draw(ctx,o,r,p){const gl=o.glas||'R';const f=frame(ctx,'izgovor',`Vježbam glas ${gl}`,`Imenuj sličicu i jasno izgovori ${gl}. Za svaki dobar izgovor oboji jedan kružić.`,p);
  const groups=[['pocetak','Na početku'],['sredina','U sredini'],['kraj','Na kraju']];let y=f.top;const avail=f.bottom-f.top-230;const rowH=avail/3;
  groups.forEach(([pos,lab])=>{const ws=shuffle(r,wordsWith(gl,pos)).slice(0,4);txt(ctx,lab,M,y+44,40,f.col,'left',700);
    if(!ws.length){txt(ctx,'(nema riječi u bazi za ovaj položaj)',M+300,y+44,32,GREY);}
    const cw=(PW-2*M)/4;ws.forEach((b,k)=>{const x=M+k*cw;cardPic(ctx,b,x+10,y+60,cw-20,rowH-90,f.col);for(let c=0;c<3;c++){ctx.beginPath();ctx.arc(x+cw/2-60+c*60,y+rowH-50,20,0,7);ctx.lineWidth=4;ctx.strokeStyle=f.col;ctx.stroke();}});y+=rowH;});
  ctx.save();rrect(ctx,M,f.bottom-210,PW-2*M,190,28);ctx.fillStyle='#fff7e0';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle='#f0c050';ctx.stroke();ctx.restore();
  txt(ctx,'Za roditelje:',M+30,f.bottom-150,34,'#9a6a00','left',700);
  wrapText(ctx,'Vježbajte kratko (5 do 10 minuta) i kroz igru. Pohvalite trud, ne ispravljajte strogo. Ako dijete s 5 ili 6 godina i dalje ne izgovara glas, savjetujte se s logopedom.',M+30,f.bottom-100,PW-2*M-60,30,40,'#5a4a20');}};

const CATS=[['pisanje','Pisanje','Grafomotorika, slova, ime i brojke'],['racunanje','Računanje','Brojanje, uspoređivanje, zbrajanje, nizovi i oblici'],['izgovor','Izgovor','Glasovi, slogovi i vježbe izgovora']];

function parseLetters(s,p){s=(s||'').trim();if(!s)return['A'];const low=s.toLowerCase();
  if(low.startsWith('sva'))return ALPHA.slice();if(low.startsWith('samog'))return VOWELS.slice();
  if(low==='ime'){return [...new Set(glasovi((p&&p.name)||'A'))];}
  return s.split(/[\s,;]+/).map(x=>x.toUpperCase()).filter(x=>ALPHA.includes(x));}
function exampleWord(L,r){const ws=BANK.filter(b=>b.g[0]===L);if(ws.length){const b=pick(r,ws);return{w:b.w.toUpperCase(),e:b.e};}return{w:(EXTRA_WORDS[L]||'').toUpperCase(),e:null};}
function pagesFor(id,o,p){if(id==='slova')return Math.max(1,Math.ceil(parseLetters(o.slova,p).length/3));if(id==='brojke')return Math.max(1,Math.ceil(((+o.do||5)-(+o.od||0)+1)/5));return 1;}

// ===== crtež usta =====
function drawMouth(ctx,type,cx,cy,s){
  ctx.save();ctx.translate(cx,cy);ctx.scale(s,s);ctx.lineJoin='round';ctx.lineCap='round';
  const SKINF='#f6cdb0',LIP='#e8707a',TE='#fff',TO='#f08a9a',DK='#5a2a32';
  ctx.beginPath();ctx.ellipse(0,0,150,120,0,0,7);ctx.fillStyle=SKINF;ctx.fill();
  const lips=(path)=>{ctx.beginPath();path();ctx.fillStyle=LIP;ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.stroke();};
  if(type==='osmijeh'){
    lips(()=>{ctx.moveTo(-110,-5);ctx.quadraticCurveTo(0,-55,110,-5);ctx.quadraticCurveTo(0,75,-110,-5);});
    ctx.beginPath();ctx.moveTo(-85,-8);ctx.quadraticCurveTo(0,-35,85,-8);ctx.quadraticCurveTo(0,45,-85,-8);ctx.fillStyle=DK;ctx.fill();
    ctx.fillStyle=TE;ctx.beginPath();ctx.moveTo(-75,-12);ctx.quadraticCurveTo(0,-32,75,-12);ctx.lineTo(70,-2);ctx.quadraticCurveTo(0,-18,-70,-2);ctx.fill();
    ctx.beginPath();ctx.moveTo(-68,4);ctx.quadraticCurveTo(0,-8,68,4);ctx.lineTo(60,16);ctx.quadraticCurveTo(0,28,-60,16);ctx.fill();
  } else if(type==='trubica'){
    lips(()=>{ctx.ellipse(0,5,58,50,0,0,7);});
    ctx.beginPath();ctx.ellipse(0,5,30,26,0,0,7);ctx.fillStyle=DK;ctx.fill();
    ctx.fillStyle=TE;ctx.fillRect(-22,-12,44,12);ctx.fillRect(-20,10,40,10);
  } else if(type==='zubi_usna'){
    lips(()=>{ctx.moveTo(-95,-15);ctx.quadraticCurveTo(0,-50,95,-15);ctx.quadraticCurveTo(0,-5,-95,-15);});
    ctx.fillStyle=TE;ctx.beginPath();ctx.rect(-55,-22,110,30);ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='#ccc';for(let x=-27;x<=27;x+=27){ctx.beginPath();ctx.moveTo(x,-22);ctx.lineTo(x,8);ctx.stroke();}
    lips(()=>{ctx.moveTo(-95,10);ctx.quadraticCurveTo(0,0,95,10);ctx.quadraticCurveTo(0,60,-95,10);});
  } else { // otvoreno
    lips(()=>{ctx.ellipse(0,5,95,70,0,0,7);});
    ctx.beginPath();ctx.ellipse(0,5,75,52,0,0,7);ctx.fillStyle=DK;ctx.fill();
    ctx.fillStyle=TE;ctx.fillRect(-55,-45,110,16);ctx.fillRect(-50,40,100,14);
    ctx.beginPath();ctx.moveTo(-55,45);ctx.quadraticCurveTo(-60,-10,0,-25);ctx.quadraticCurveTo(60,-10,55,45);ctx.closePath();ctx.fillStyle=TO;ctx.fill();
    ctx.beginPath();ctx.moveTo(0,-20);ctx.lineTo(0,30);ctx.lineWidth=3;ctx.strokeStyle='#c5606e';ctx.stroke();
  }
  ctx.restore();
}
const MOUTH_LABEL={osmijeh:'Usne u osmijehu, zubi skoro spojeni',trubica:'Usne naprijed kao trubica',otvoreno:'Usta otvorena, vidi se jezik',zubi_usna:'Gornji zubi na donjoj usni'};
function bulletList(ctx,items,x,y,maxW,size,lh,col){items.forEach(it=>{ctx.beginPath();ctx.arc(x+8,y-size*0.32,7,0,7);ctx.fillStyle=col;ctx.fill();y=wrapText(ctx,it,x+30,y,maxW-30,size,lh,INK)+lh*1.15;});return y;}
GENS.vodic={cat:'izgovor',sub:'Vježbe izgovora',label:'Vodič za roditelje',desc:'Kako se glas izgovara, česte pogreške, vježbe i igre, riječi za vježbu i kada logopedu.',params:[{key:'glas',label:'Glas',opts:Object.keys(GUIDE).map(s=>[s,s]),def:'R'}],
 draw(ctx,o,r,p){const gl=o.glas||'R';const G=GUIDE[gl];const f=frame(ctx,'izgovor',`Kako vježbati glas ${gl}`,`Za roditelje: vježbajte svaki dan 5 do 10 minuta, pred ogledalom i kroz igru. ${G.slika}`,p);
  let y=f.top+20;const col=f.col;const W=PW-2*M;
  ctx.save();rrect(ctx,M,y,W,470,30);ctx.fillStyle=col+'10';ctx.fill();ctx.restore();
  drawMouth(ctx,G.usta,M+190,y+190,1.0);txt(ctx,MOUTH_LABEL[G.usta],M+190,y+380,28,'#4a4458','center',700);
  txt(ctx,'Kako se izgovara',M+400,y+70,42,col,'left',700);bulletList(ctx,G.kako,M+400,y+130,W-420,32,40,col);
  y+=510;
  txt(ctx,'Česte pogreške',M,y+40,42,col,'left',700);y=bulletList(ctx,G.greske,M,y+100,W,32,40,col);
  txt(ctx,'Vježbe i igre',M,y+30,42,col,'left',700);y=bulletList(ctx,G.vjezbe,M,y+90,W,31,38,col);
  txt(ctx,'Riječi za vježbu',M,y+30,42,col,'left',700);y=wrapText(ctx,G.rijeci,M,y+85,W,34,44,INK)+40;
  txt(ctx,'Redoslijed vježbanja',M,y+30,42,col,'left',700);y+=80;
  GUIDE_GENERAL.koraci.forEach(([h,t],i)=>{ctx.beginPath();ctx.arc(M+22,y-12,22,0,7);ctx.fillStyle=col;ctx.fill();txt(ctx,String(i+1),M+22,y,28,'#fff','center',700);
    txt(ctx,h+':',M+60,y,27,INK,'left',700);ctx.save();ctx.font=`700 27px ${FONT}`;const hw=ctx.measureText(h+': ').width;ctx.restore();
    y=wrapText(ctx,t,M+60+hw,y,W-60-hw,27,34,'#4a4458')+44;});
  const lb=Math.max(y-10,f.bottom-180);
  ctx.save();rrect(ctx,M,lb,W,f.bottom-lb,24);ctx.fillStyle='#fff7e0';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle='#f0c050';ctx.stroke();ctx.restore();
  txt(ctx,'Kada logopedu?',M+24,lb+50,34,'#9a6a00','left',700);
  wrapText(ctx,'Ako nakon nekoliko tjedana vježbanja nema napretka, ako je dijete starije od uobičajene dobi za taj glas, ako jezik ispada između zubi, zrak izlazi sa strane ili se R izgovara u grlu.',M+24,lb+95,W-48,27,34,'#5a4a20');}};
