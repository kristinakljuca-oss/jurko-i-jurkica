// ===== Jurko: labirinti u oblicima, više brojevnih crta, slikovite pozadine =====

// ---------- pozadine scena ----------
function sceneBg(ctx,x,y,w,h,theme,r){ctx.save();rrect(ctx,x,y,w,h,36);ctx.clip();
  const T={more:['#e3f4ff','#bfe3ff','#cdeefe','#f6e7c1'],zima:['#eef6ff','#dcecff','#ffffff','#e8f1fb'],jesen:['#fff4e0','#ffe6c2','#ffe0b8','#f3d3a4'],svemir:['#eef0ff','#dfe3ff','#e9e4ff','#d9d4f2'],dzungla:['#eaffea','#d4f5d4','#c9efc0','#bfe6a8'],ljeto:['#e8f7ff','#cfeeff','#fff6d6','#ffe7a3']}[theme]||['#eef8ff','#dff1ff','#e3f7df','#cdeec1'];
  const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,T[0]);g.addColorStop(1,T[1]);ctx.fillStyle=g;ctx.fillRect(x,y,w,h);
  if(theme==='more'){ctx.fillStyle=T[2];ctx.beginPath();ctx.moveTo(x,y+h*0.25);for(let k=0;k<=w;k+=20)ctx.lineTo(x+k,y+h*0.25+Math.sin(k/60)*12);ctx.lineTo(x+w,y+h);ctx.lineTo(x,y+h);ctx.fill();ctx.fillStyle=T[3];ctx.beginPath();ctx.ellipse(x+w/2,y+h+60,w*0.7,140,0,0,7);ctx.fill();
    for(let k=0;k<14;k++){ctx.beginPath();ctx.arc(x+r()*w,y+h*0.3+r()*h*0.6,6+r()*14,0,7);ctx.strokeStyle='rgba(120,180,230,.6)';ctx.lineWidth=3;ctx.stroke();}}
  else if(theme==='svemir'){for(let k=0;k<30;k++){ctx.fillStyle='rgba(150,140,220,.5)';const sx=x+r()*w,sy=y+r()*h;ctx.font=`${14+r()*20}px ${EMOJI}`;ctx.fillText('✦',sx,sy);}ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(x+w-130,y+120,70,0,7);ctx.fill();ctx.strokeStyle='#c9c2ee';ctx.lineWidth=5;ctx.stroke();}
  else{ctx.fillStyle=T[2];ctx.beginPath();ctx.moveTo(x,y+h*0.62);ctx.quadraticCurveTo(x+w*0.3,y+h*0.52,x+w*0.55,y+h*0.6);ctx.quadraticCurveTo(x+w*0.8,y+h*0.68,x+w,y+h*0.58);ctx.lineTo(x+w,y+h);ctx.lineTo(x,y+h);ctx.fill();
    ctx.fillStyle=T[3];ctx.beginPath();ctx.moveTo(x,y+h*0.8);ctx.quadraticCurveTo(x+w*0.5,y+h*0.7,x+w,y+h*0.82);ctx.lineTo(x+w,y+h);ctx.lineTo(x,y+h);ctx.fill();
    if(theme!=='zima'){ctx.fillStyle='#ffe28a';ctx.beginPath();ctx.arc(x+w-120,y+110,62,0,7);ctx.fill();}
    ctx.fillStyle='rgba(255,255,255,.9)';[[0.18,0.12],[0.5,0.08]].forEach(([a,b])=>{const cx=x+w*a,cy=y+h*b+40;[[0,0,40],[40,-14,48],[86,0,38]].forEach(([dx,dy,rr])=>{ctx.beginPath();ctx.arc(cx+dx,cy+dy,rr,0,7);ctx.fill();});});
    if(theme==='zima')for(let k=0;k<26;k++){ctx.fillStyle='rgba(160,190,230,.6)';ctx.beginPath();ctx.arc(x+r()*w,y+r()*h*0.6,4+r()*6,0,7);ctx.fill();}}
  ctx.restore();ctx.save();rrect(ctx,x,y,w,h,36);ctx.lineWidth=5;ctx.strokeStyle='#cfd8e6';ctx.stroke();ctx.restore();}
function themeOf(o){const m=o.motiv;if(['more','ljeto'].includes(m))return m==='more'?'more':'ljeto';if(m==='zima'||m==='bozic')return 'zima';if(m==='jesen'||m==='halloween')return 'jesen';if(m==='svemir')return 'svemir';if(m==='dzungla'||m==='dinosauri')return 'dzungla';return 'livada';}

// ---------- labirinti u oblicima ----------
const MAZE_SHAPES=[['pravokutnik','Pravokutnik'],['krug','Krug'],['srce','Srce'],['zvijezda','Zvijezda'],['cvijet','Cvijet'],['spirala','Spirala'],['zivotinja','Životinja (prema motivu)'],['riba','Riba 🐟'],['macka','Mačka 🐱'],['sova','Sova 🦉'],['leptir','Leptir 🦋'],['jabuka','Jabuka 🍎'],['kuca','Kuća 🏠'],['dino','Dinosaur 🦕'],['zec','Zeko 🐰'],['puz','Puž 🐌']];
const SHAPE_EMOJI={riba:'🐟',macka:'🐱',sova:'🦉',leptir:'🦋',jabuka:'🍎',kuca:'🏠',dino:'🦕',zec:'🐰',puz:'🐌'};
function emojiMask(e,N){const c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d');x.font=`${N*0.9}px ${EMOJI}`;x.textAlign='center';x.textBaseline='middle';x.fillText(e,N/2,N/2+N*0.04);const d=x.getImageData(0,0,N,N).data;return (u,v)=>{const px=Math.min(N-1,Math.max(0,Math.round(u*(N-1)))),py=Math.min(N-1,Math.max(0,Math.round(v*(N-1))));return d[(py*N+px)*4+3]>110;};}
function shapeMask(kind,emo){const P=Math.PI;
  if(kind==='krug')return (u,v)=>(u-0.5)**2+(v-0.5)**2<=0.25;
  if(kind==='srce')return (u,v)=>{const X=(u-0.5)*2.8,Y=1.25-v*2.5;return (X*X+Y*Y-1)**3-X*X*Y**3<=0;};
  if(kind==='zvijezda')return (u,v)=>{const X=u-0.5,Y=v-0.52,rr=Math.hypot(X,Y),t=Math.atan2(Y,X)+P/2;const k=((t%(2*P/5))+2*P/5)%(2*P/5)-P/5;const R=0.5*(0.48+0.52*Math.pow(Math.cos(k*2.5),6));return rr<=Math.max(0.24,R);};
  if(kind==='cvijet')return (u,v)=>{const X=u-0.5,Y=v-0.5,rr=Math.hypot(X,Y),t=Math.atan2(Y,X);return rr<=0.5*(0.55+0.45*Math.abs(Math.cos(2.5*t)))||rr<0.2;};
  if(kind==='spirala')return (u,v)=>{const X=u-0.5,Y=v-0.5,rr=Math.hypot(X,Y);if(rr>0.5)return false;if(rr<0.06)return true;const t=Math.atan2(Y,X);const d=0.105;let best=9;for(let k=-1;k<6;k++){const rs=d*((t+P)/(2*P)+k);best=Math.min(best,Math.abs(rr-rs));}return best<d*0.36;};
  if(emo)return emojiMask(emo,220);return ()=>true;}
GENS.labirint={cat:'pisanje',sub:'Grafomotorika',label:'Labirint',desc:'Labirinti u obliku kruga, srca, zvijezde, cvijeta, spirale ili životinje. Laki, srednji i teški.',
 params:[{key:'oblik',label:'Oblik',opts:[['nasumicno','Svaki put drugi'],...MAZE_SHAPES],def:'nasumicno'},{key:'tezina',label:'Težina',opts:[['laki','Laki'],['srednji','Srednji'],['teski','Teški']],def:'laki'},P_MOTIV],
 draw(ctx,o,r,p){const L=AGE_LEVEL[o.age];let kind=o.oblik&&o.oblik!=='nasumicno'?o.oblik:pick(r,MAZE_SHAPES.map(s=>s[0]));const pairs=motifPairs(o.motiv)||PAIRS;const [a,b,cap]=pick(r,pairs);
  let emo=SHAPE_EMOJI[kind];if(kind==='zivotinja')emo=pick(r,(motifIcons(o.motiv)||['🐟']).filter(e=>!e.startsWith('img:')&&!/[☀-⟿]/.test(e)))||'🐟';
  const k={laki:1,srednji:1.5,teski:2.1}[o.tezina]||1;const base=kind==='pravokutnik'?[5,6,8,10][L]:[9,11,13,15][L];const N=Math.round(base*k*(kind==='spirala'||kind==='cvijet'?1.5:1));
  const nm=kind==='pravokutnik'?'Labirint':kind==='zivotinja'||emo?'Labirint – '+(MAZE_SHAPES.find(s=>s[0]===kind)||['','životinja'])[1].replace(/ .*$/,'').toLowerCase():'Labirint – '+(MAZE_SHAPES.find(s=>s[0]===kind)||['',''])[1].toLowerCase();
  const tl={laki:'',srednji:' (srednji)',teski:' (teški)'}[o.tezina]||'';
  const f=frame(ctx,'pisanje',(motifName(o.motiv)?motifName(o.motiv)+': ':'')+nm+tl,cap?`${cap}! Pronađi put od zelene točkice do cilja.`:`Pomozi da ${a} dođe do ${b}.`,p);
  const W=PW-2*M-260,H=f.bottom-f.top-140;const cols=N,rows=Math.round(N*(kind==='pravokutnik'?1.3:1.22));const cs=Math.min(W/cols,H/rows);const ox=(PW-cs*cols)/2,oy=f.top+40+(H-cs*rows)/2;
  const mask=kind==='pravokutnik'?(()=>true):shapeMask(kind,emo);const inside=[...Array(rows)].map((_,y)=>[...Array(cols)].map((_,x)=>mask((x+0.5)/cols,(y+0.5)/rows)));
  // najveći povezani dio
  const comp=[...Array(rows)].map(()=>Array(cols).fill(-1));let best=-1,bestN=0,id=0;
  for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){if(!inside[y][x]||comp[y][x]>=0)continue;let cnt=0;const st=[[y,x]];comp[y][x]=id;while(st.length){const [cy,cx]=st.pop();cnt++;[[1,0],[-1,0],[0,1],[0,-1]].forEach(([dy,dx])=>{const ny=cy+dy,nx=cx+dx;if(ny>=0&&nx>=0&&ny<rows&&nx<cols&&inside[ny][nx]&&comp[ny][nx]<0){comp[ny][nx]=id;st.push([ny,nx]);}});}if(cnt>bestN){bestN=cnt;best=id;}id++;}
  const ok=(y,x)=>y>=0&&x>=0&&y<rows&&x<cols&&comp[y][x]===best;
  const walls=[...Array(rows)].map(()=>[...Array(cols)].map(()=>({n:1,e:1,s:1,w:1})));const vis=[...Array(rows)].map(()=>Array(cols).fill(false));
  let start=null,end=null;for(let x=0;x<cols&&!start;x++)for(let y=0;y<rows;y++)if(ok(y,x)){start=[y,x];break;}for(let x=cols-1;x>=0&&!end;x--)for(let y=rows-1;y>=0;y--)if(ok(y,x)){end=[y,x];break;}
  const st=[start];vis[start[0]][start[1]]=true;
  while(st.length){const [y,x]=st[st.length-1];const nb=[[y-1,x,'n','s'],[y+1,x,'s','n'],[y,x-1,'w','e'],[y,x+1,'e','w']].filter(([yy,xx])=>ok(yy,xx)&&!vis[yy][xx]);if(!nb.length){st.pop();continue;}const [yy,xx,d1,d2]=pick(r,nb);walls[y][x][d1]=0;walls[yy][xx][d2]=0;vis[yy][xx]=true;st.push([yy,xx]);}
  walls[start[0]][start[1]].w=0;walls[end[0]][end[1]].e=0;
  // podloga
  if(emo){ctx.save();ctx.globalAlpha=0.13;emoji(ctx,emo,ox+cs*cols/2,oy+cs*rows/2,cs*rows*0.95);ctx.restore();}
  ctx.save();ctx.fillStyle=f.col+'12';for(let y=0;y<rows;y++)for(let x=0;x<cols;x++)if(ok(y,x))ctx.fillRect(ox+x*cs-0.5,oy+y*cs-0.5,cs+1,cs+1);ctx.restore();
  const lw=Math.max(5,Math.min(14,cs*0.13));ctx.save();ctx.lineWidth=lw;ctx.lineCap='round';ctx.strokeStyle=INK;ctx.beginPath();
  for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){if(!ok(y,x))continue;const c=walls[y][x],X=ox+x*cs,Y=oy+y*cs;
    if(c.n||!ok(y-1,x)){if(!(ok(y-1,x)&&!c.n)){ctx.moveTo(X,Y);ctx.lineTo(X+cs,Y);}}
    if(c.w&&!(x===start[1]&&y===start[0])){ctx.moveTo(X,Y);ctx.lineTo(X,Y+cs);}
    if(!ok(y+1,x)&&c.s){ctx.moveTo(X,Y+cs);ctx.lineTo(X+cs,Y+cs);}
    if(!ok(y,x+1)&&c.e){ctx.moveTo(X+cs,Y);ctx.lineTo(X+cs,Y+cs);}}
  ctx.stroke();ctx.restore();
  const isz=Math.max(80,Math.min(130,cs*1.6));emoji(ctx,a,ox+start[1]*cs-isz*0.6,oy+(start[0]+0.5)*cs,isz);emoji(ctx,b,ox+(end[1]+1)*cs+isz*0.6,oy+(end[0]+0.5)*cs,isz);
  LSC=Math.max(0.45,Math.min(1,cs/110));startDot(ctx,ox+start[1]*cs+cs*0.35,oy+(start[0]+0.5)*cs,f.col);LSC=1;
  if(cap)capText(ctx,cap,PW/2,f.bottom-10,34,'#8a8496','center');}};

// ---------- brojevna crta: puno vrsta ----------
const NL_KINDS=[['lopoci','Žabica i lopoči'],['vlak','Vlakić'],['stonoga','Stonoga'],['baloni','Baloni'],['ograda','Ograda'],['kamenje','Kamenčići u potoku'],['zvijezde','Zvjezdice na nebu'],['skokovi','Skokovi po crti']];
GENS.brojevna.params=[{key:'do',label:'Brojevi do',opts:[['dob','Prema dobi'],['5','5'],['10','10'],['20','20']],def:'dob'},{key:'raspored',label:'Vrsta',opts:[['nasumicno','Sve izmiješano'],...NL_KINDS]},P_MOTIV];
GENS.brojevna.params[1].def='nasumicno';
GENS.brojevna.desc='Žabica na lopočima, vlakić, stonoga, baloni, ograda, kamenčići, zvjezdice i skokovi. Upiši brojeve koji nedostaju.';
GENS.brojevna.draw=function(ctx,o,r,p){const L=AGE_LEVEL[o.age];const max=+o.do||[5,10,10,20][L];const f=frame(ctx,'racunanje','Brojevna crta','Koji broj nedostaje? Upiši ga. Kod skokova: gdje će životinja doskočiti?',p);
  const n=5,rh=(f.bottom-f.top)/n;const pairs=shuffle(r,motifPairs(o.motiv)||PAIRS);const kinds=NL_KINDS.map(k=>k[0]).filter(k=>L>=1||k!=='skokovi');
  const order=o.raspored&&o.raspored!=='nasumicno'?Array(n).fill(o.raspored):shuffle(r,kinds).slice(0,n);
  for(let i=0;i<n;i++){const kind=order[i];const y0=f.top+i*rh;const len=Math.min(['vlak','stonoga'].includes(kind)?7:8,max+1);const start=ri(r,0,Math.max(0,max-len+1));const x0=M+150,step=(PW-M-20-x0)/len;
    const hide=new Set(shuffle(r,[...Array(len)].map((_,k)=>k)).slice(0,Math.max(2,Math.floor(len/(L<1?4:3)))));const [a,b,cap]=pairs[i%pairs.length];
    const label=(t)=>txt(ctx,t,M+20,y0+56,26,'#8a8496','left',700);const num=(k,x,y,s,box)=>{if(hide.has(k))answerBox(ctx,x-(box||42),y-(box||42),(box||42)*2,f.col);else txt(ctx,String(start+k),x,y+s*0.36,s,INK,'center',700);};
    card(ctx,M-10,y0+12,PW-2*M+20,rh-24,f.col,i%2?'#fff':f.col+'08');
    if(kind==='lopoci'){const yy=y0+rh*0.62;label('Žabica skače po lopočima');for(let k=0;k<len;k++){const x=x0+step*(k+0.5);ctx.save();ctx.beginPath();ctx.ellipse(x,yy,step*0.42,rh*0.17,0,0,7);ctx.fillStyle='#bfe8c2';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle='#3c8f4e';ctx.stroke();ctx.beginPath();ctx.ellipse(x,yy,Math.min(step*0.3,60),rh*0.13,0,0,7);ctx.fillStyle='#fff';ctx.fill();ctx.restore();num(k,x,yy,64);}emoji(ctx,'🐸',M+70,yy-10,100);}
    else if(kind==='vlak'){const yy=y0+rh*0.55;const ws=Math.min(step*0.9,200);label('Vlakić vozi brojeve');emoji(ctx,'🚂',M+80,yy,120);
      for(let k=0;k<len;k++){const x=x0+step*(k+0.5);ctx.save();rrect(ctx,x-ws/2,yy-rh*0.2,ws,rh*0.36,16);ctx.fillStyle=['#ffd6d6','#d6ecff','#fff1c2','#d9f5e0'][k%4];ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.stroke();ctx.restore();[-0.28,0.28].forEach(d=>{ctx.beginPath();ctx.arc(x+d*ws,yy+rh*0.2,rh*0.06,0,7);ctx.fillStyle=INK;ctx.fill();});
        if(k<len-1){ctx.save();ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.beginPath();ctx.moveTo(x+ws/2,yy);ctx.lineTo(x+step-ws/2,yy);ctx.stroke();ctx.restore();}num(k,x,yy,60,40);}}
    else if(kind==='stonoga'){const yy=y0+rh*0.58;const R0=Math.min(step*0.55,rh*0.27);label('Stonoga broji svoje kolutiće');const cols=['#b8ecc7','#a7e3b5','#c9f2d2'];
      for(let k=len-1;k>=0;k--){const x=x0+R0*0.7+(step-R0*0.7/len*1.0)*(k+0.5)-k*R0*0.7/len;const yk=yy+Math.sin(k*0.9)*10;ctx.save();ctx.strokeStyle=INK;ctx.lineWidth=4;[-0.4,0.4].forEach(d=>{ctx.beginPath();ctx.moveTo(x+d*R0,yk+R0*0.8);ctx.lineTo(x+d*R0*1.2,yk+R0*1.25);ctx.stroke();});ctx.beginPath();ctx.arc(x,yk,R0,0,7);ctx.fillStyle=cols[k%3];ctx.fill();ctx.lineWidth=5;ctx.stroke();ctx.restore();num(k,x,yk,58,38);}
      const hx=x0-R0*0.4,hy=yy;ctx.save();ctx.beginPath();ctx.arc(hx,hy,R0*1.1,0,7);ctx.fillStyle='#8fd694';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.stroke();[[-0.35,-0.15],[0.25,-0.15]].forEach(([dx,dy])=>{ctx.beginPath();ctx.arc(hx+dx*R0,hy+dy*R0,R0*0.2,0,7);ctx.fillStyle='#fff';ctx.fill();ctx.stroke();ctx.beginPath();ctx.arc(hx+dx*R0,hy+dy*R0,R0*0.09,0,7);ctx.fillStyle=INK;ctx.fill();});
      ctx.beginPath();ctx.arc(hx,hy+R0*0.25,R0*0.35,0.2,Math.PI-0.2);ctx.stroke();[[-0.4,-1.5],[0.3,-1.55]].forEach(([dx,dy])=>{ctx.beginPath();ctx.moveTo(hx+dx*R0*0.6,hy-R0*0.9);ctx.lineTo(hx+dx*R0,hy+dy*R0);ctx.stroke();ctx.beginPath();ctx.arc(hx+dx*R0,hy+dy*R0,7,0,7);ctx.fillStyle=INK;ctx.fill();});ctx.restore();}
    else if(kind==='baloni'){const yy=y0+rh*0.92;label('Baloni s brojevima');const bc=['#ff8fb1','#7cc4ff','#ffd166','#8fd694','#c3a6ff','#ffb074'];ctx.save();ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.beginPath();ctx.moveTo(x0-20,yy-20);ctx.lineTo(PW-M-20,yy-20);ctx.stroke();ctx.restore();
      for(let k=0;k<len;k++){const x=x0+step*(k+0.5),by=y0+rh*0.45+(k%2)*14;const rx=Math.min(step*0.4,70),ry=rx*1.2;ctx.save();ctx.beginPath();ctx.moveTo(x,by+ry);ctx.quadraticCurveTo(x+12,(by+ry+yy-20)/2,x,yy-20);ctx.lineWidth=3;ctx.strokeStyle='#8a8496';ctx.stroke();ctx.beginPath();ctx.ellipse(x,by,rx,ry,0,0,7);ctx.fillStyle=bc[k%6];ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=INK;ctx.stroke();ctx.beginPath();ctx.ellipse(x-rx*0.4,by-ry*0.45,rx*0.15,ry*0.2,-0.5,0,7);ctx.fillStyle='rgba(255,255,255,.7)';ctx.fill();ctx.restore();
        if(hide.has(k)){ctx.save();ctx.beginPath();ctx.arc(x,by,rx*0.62,0,7);ctx.fillStyle='#fff';ctx.fill();ctx.setLineDash([8,6]);ctx.lineWidth=4;ctx.strokeStyle=INK;ctx.stroke();ctx.restore();}else txt(ctx,String(start+k),x,by+20,56,INK,'center',700);}emoji(ctx,'🧸',M+70,yy-80,100);}
    else if(kind==='ograda'){const yy=y0+rh*0.6;label('Ograda oko vrta');const pw=Math.min(step*0.7,130);ctx.save();ctx.fillStyle='#e9d3b0';ctx.strokeStyle=INK;ctx.lineWidth=4;ctx.fillRect(x0,yy-rh*0.08,PW-M-20-x0,rh*0.08);ctx.strokeRect(x0,yy-rh*0.08,PW-M-20-x0,rh*0.08);ctx.fillRect(x0,yy+rh*0.18,PW-M-20-x0,rh*0.08);ctx.strokeRect(x0,yy+rh*0.18,PW-M-20-x0,rh*0.08);
      for(let k=0;k<len;k++){const x=x0+step*(k+0.5);ctx.beginPath();ctx.moveTo(x-pw/2,yy+rh*0.32);ctx.lineTo(x-pw/2,yy-rh*0.22);ctx.lineTo(x,yy-rh*0.34);ctx.lineTo(x+pw/2,yy-rh*0.22);ctx.lineTo(x+pw/2,yy+rh*0.32);ctx.closePath();ctx.fillStyle='#fff6e6';ctx.fill();ctx.stroke();}ctx.restore();
      for(let k=0;k<len;k++)num(k,x0+step*(k+0.5),yy,58,38);emoji(ctx,pick(r,['🌻','🌷','🐓','🐇']),M+70,yy,100);}
    else if(kind==='kamenje'){const yy=y0+rh*0.6;label('Prijeđi potok po kamenčićima');ctx.save();ctx.fillStyle='#d6efff';ctx.beginPath();ctx.moveTo(x0-30,yy-rh*0.25);for(let x=x0-30;x<=PW-M;x+=20)ctx.lineTo(x,yy-rh*0.25+Math.sin(x/50)*8);ctx.lineTo(PW-M,yy+rh*0.25);for(let x=PW-M;x>=x0-30;x-=20)ctx.lineTo(x,yy+rh*0.25+Math.sin(x/50)*8);ctx.fill();ctx.restore();
      for(let k=0;k<len;k++){const x=x0+step*(k+0.5);ctx.save();ctx.beginPath();ctx.ellipse(x,yy+(k%2?8:-8),step*0.42,rh*0.16,(k%3-1)*0.15,0,7);ctx.fillStyle='#e4e1e8';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#6d6878';ctx.stroke();ctx.restore();num(k,x,yy+(k%2?8:-8),58,38);}emoji(ctx,a,M+70,yy-10,100);}
    else if(kind==='zvijezde'){const yy=y0+rh*0.6;label('Zvjezdice na nebu');ctx.save();rrect(ctx,x0-30,y0+80,PW-M-x0+10,rh-110,24);ctx.fillStyle='#eef0ff';ctx.fill();ctx.restore();
      for(let k=0;k<len;k++){const x=x0+step*(k+0.5),sy=yy+(k%2?-14:14);star5(ctx,x,sy,Math.min(step*0.5,rh*0.3),'#fff3b0',INK);if(hide.has(k)){ctx.save();ctx.beginPath();ctx.arc(x,sy+6,Math.min(step*0.2,32),0,7);ctx.setLineDash([6,6]);ctx.lineWidth=4;ctx.strokeStyle=INK;ctx.stroke();ctx.restore();}else txt(ctx,String(start+k),x,sy+22,52,INK,'center',700);}emoji(ctx,'🚀',M+70,yy,100);}
    else {const yy=y0+rh*0.68;const jumps=ri(r,1,Math.min(3,len-2));const from=ri(r,0,len-1-jumps);label((cap||`${a} skače`)+`: ${jumps} ${jumps===1?'skok':'skoka'} naprijed`);
      ctx.save();ctx.lineWidth=6;ctx.strokeStyle=INK;ctx.beginPath();ctx.moveTo(x0,yy);ctx.lineTo(PW-M-20,yy);ctx.stroke();ctx.restore();
      for(let k=0;k<len;k++){const x=x0+step*(k+0.5);ctx.beginPath();ctx.moveTo(x,yy-16);ctx.lineTo(x,yy+16);ctx.lineWidth=6;ctx.strokeStyle=INK;ctx.stroke();txt(ctx,String(start+k),x,yy+76,54,INK,'center',700);}
      for(let j=0;j<jumps;j++){const x1=x0+step*(from+j+0.5),x2=x1+step;ctx.save();ctx.setLineDash([10,9]);ctx.lineWidth=5;ctx.strokeStyle=f.col;ctx.beginPath();ctx.moveTo(x1,yy-20);ctx.quadraticCurveTo((x1+x2)/2,yy-rh*0.42,x2,yy-20);ctx.stroke();ctx.restore();}
      emoji(ctx,a,x0+step*(from+0.5),yy-rh*0.26,Math.min(80,step*0.8));emoji(ctx,b,M+70,yy-10,80);txt(ctx,'Doskok:',PW-M-260,y0+56,28,INK,'left',700);answerBox(ctx,PW-M-120,y0+20,90,f.col);}}};
