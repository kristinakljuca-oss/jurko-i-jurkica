// ===== Drugaši: više vrsta listića za množenje i dijeljenje + pravi tanjuri =====
(function(){if(typeof RAZRED==='undefined'||RAZRED<2||typeof GENS==='undefined')return;const MC='matematika';const G2='#2e7d32';
const BRJ=[['mix','Sve (2–10)'],...[2,3,4,5,6,7,8,9,10].map(n=>[String(n),'s '+n])];const PB={key:'broj',label:'Broj',opts:BRJ,def:'mix'};
const nb=(o,r,lo,hi)=>o.broj&&o.broj!=='mix'?+o.broj:ri(r,lo||2,hi||10);
const RG=(ctx,f,it,c)=>window.racuniGrid(ctx,f,it,c,false,false);
// tanjur: Canva slika ako postoji (jk_tanjur), inače nacrtani porculanski tanjur s plavim rubom
function tanjur(ctx,cx,cy,rx,ry){const im=(typeof jkImg==='function')?jkImg('jk_tanjur'):null;if(im){ctx.drawImage(im,cx-rx*1.04,cy-ry*1.04,rx*2.08,ry*2.08);return;}
 ctx.save();ctx.fillStyle='rgba(60,50,80,0.16)';ctx.beginPath();ctx.ellipse(cx+6,cy+ry*0.12,rx,ry,0,0,7);ctx.fill();
 let g=ctx.createRadialGradient(cx-rx*0.3,cy-ry*0.4,rx*0.1,cx,cy,rx);g.addColorStop(0,'#ffffff');g.addColorStop(0.75,'#f4f3f8');g.addColorStop(1,'#d9d6e2');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(cx,cy,rx,ry,0,0,7);ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='#b8b3c6';ctx.stroke();
 ctx.lineWidth=Math.max(4,rx*0.035);ctx.strokeStyle='#4a7fd4';ctx.beginPath();ctx.ellipse(cx,cy,rx*0.92,ry*0.92,0,0,7);ctx.stroke();
 ctx.fillStyle='#4a7fd4';for(let i=0;i<24;i++){const a=i/24*Math.PI*2;ctx.beginPath();ctx.arc(cx+Math.cos(a)*rx*0.84,cy+Math.sin(a)*ry*0.84,Math.max(2.5,rx*0.022),0,7);ctx.fill();}
 g=ctx.createRadialGradient(cx,cy-ry*0.1,rx*0.1,cx,cy,rx*0.7);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#eceaf2');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(cx,cy,rx*0.68,ry*0.68,0,0,7);ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='#d0ccdb';ctx.stroke();
 ctx.fillStyle='rgba(255,255,255,0.8)';ctx.beginPath();ctx.ellipse(cx-rx*0.35,cy-ry*0.55,rx*0.18,ry*0.07,-0.3,0,7);ctx.fill();ctx.restore();}
window.jkTanjur=tanjur;
function primjer(ctx,x,y){txt(ctx,'PRIMJER ✔',x,y,24,G2,'left',800);}

// 1. Dijeljenje: velike sličice i pravi tanjuri, prvi zadatak riješen
GENS.dijeljenje.desc='Sličice treba podijeliti jednako na tanjure: dijete ih nacrta na tanjure i napiše račun dijeljenja. Prvi zadatak je riješen primjer.';
GENS.dijeljenje._wrapped=false;GENS.dijeljenje.draw=function(ctx,o,r,p){const f=frame(ctx,MC,'Dijeljenje','Pogledaj primjer. Podijeli sličice jednako na tanjure: nacrtaj ih na tanjure. Napiši račun dijeljenja.',p);const W=PW-2*M,hh=(f.bottom-f.top)*0.62;
 for(let q=0;q<2;q++){const y=f.top+q*hh/2,H=hh/2;const ex=q===0;const t=o.broj&&o.broj!=='mix'?Math.min(4,+o.broj):ri(r,2,4),k=ri(r,2,ex?3:4);const e=pick(r,['🍪','🍬','🍓','🥕','🍎','🧁','🍌']);
  card(ctx,M,y+6,W,H-12,ex?'#43a047':f.col,ex?'#eef8ee':'#fff');if(ex)primjer(ctx,M+24,y+40);
  const n=t*k,es=n>12?64:76,per=Math.min(n,Math.floor((W-80)/(es+14)));const ix0=M+40;for(let i=0;i<n;i++){const ix=ix0+(i%per)*(es+14)+es/2,iy=y+(ex?70:40)+es/2+Math.floor(i/per)*(es+8);emoji(ctx,e,ix,iy,es);if(ex){ctx.save();ctx.strokeStyle=G2;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(ix-es*0.4,iy+es*0.4);ctx.lineTo(ix+es*0.4,iy-es*0.4);ctx.stroke();ctx.restore();}}
  const pw=Math.min(300,(W*0.7)/t-20),cy=y+H-110;for(let i=0;i<t;i++){const cx=M+40+pw/2+i*(pw+20);tanjur(ctx,cx,cy,pw/2,82);if(ex)for(let j=0;j<k;j++)emoji(ctx,e,cx+(j-(k-1)/2)*Math.min(58,pw*0.6/k*1.3),cy,48);}
  const bx=PW-M-370,by=cy-40;if(ex){txt(ctx,`${n} : ${t} = ${k}`,bx+180,cy+16,58,G2,'center',800);txt(ctx,'sličice : tanjuri = na svakom',bx+180,cy+58,22,G2,'center',600);}
  else{answerBox(ctx,bx,by,80,f.col);txt(ctx,':',bx+110,by+60,50,INK,'center',700);answerBox(ctx,bx+140,by,80,f.col);txt(ctx,'=',bx+250,by+60,50,INK,'center',700);answerBox(ctx,bx+280,by,80,f.col);}}
 const it=[...Array(9)].map(()=>{const b=nb(o,r),c=ri(r,1,10);return [`${b*c} : ${b}`,c];});RG(ctx,{...f,top:f.top+hh+10},it,3);};

// 2. Polje (redovi i stupci)
GENS.poljemn={cat:MC,sub:'Množenje i dijeljenje',label:'Množenje u redovima (polje)',desc:'Sličice složene u redove i stupce: dijete napiše dva računa množenja (redovi · u redu i obrnuto). Prvi je riješen.',params:[PB],
 draw(ctx,o,r,p){const f=frame(ctx,MC,'Redovi i stupci','Pogledaj primjer. Koliko je redova? Koliko je u jednom redu? Napiši dva računa množenja.',p);const W=PW-2*M,H=(f.bottom-f.top)/4;
  for(let q=0;q<4;q++){const y=f.top+q*H,ex=q===0;const a=ri(r,2,5),b=Math.min(nb(o,r,2,6),7);const e=pick(r,['🌼','🐞','⭐','🍒','🐣','🎈','🍩']);card(ctx,M,y+6,W,H-12,ex?'#43a047':f.col,ex?'#eef8ee':(q%2?'#fff':f.col+'08'));
   const es=Math.min(56,(H-50)/a-6);for(let i=0;i<a;i++)for(let j=0;j<b;j++)emoji(ctx,e,M+50+j*(es+8),y+30+es/2+i*(es+6),es);
   const bx=M+W*0.55;[[`${a} · ${b} = ${a*b}`,'redovi · u redu'],[`${b} · ${a} = ${a*b}`,'u redu · redovi']].forEach(([t,h],k)=>{const yy=y+H*(0.38+k*0.36);if(ex){txt(ctx,t,bx,yy,46,G2,'left',800);txt(ctx,h,bx+300,yy,22,G2,'left',600);}else{answerBox(ctx,bx,yy-48,62,f.col);txt(ctx,'·',bx+78,yy,44,INK,'left',700);answerBox(ctx,bx+104,yy-48,62,f.col);txt(ctx,'=',bx+182,yy,44,INK,'left',700);answerBox(ctx,bx+218,yy-48,82,f.col);}});
   if(ex)primjer(ctx,M+24,y+H-18);}}};

// 3. Skokovi po brojevnoj crti
GENS.skokovimn={cat:MC,sub:'Množenje i dijeljenje',label:'Skokovi po brojevnoj crti',desc:'Žabica skače jednako duge skokove: dijete nacrta skokove po brojevnoj crti i napiše račun množenja. Prvi je riješen.',params:[PB],
 draw(ctx,o,r,p){const f=frame(ctx,MC,'Žabica skače','Pogledaj primjer. Nacrtaj skokove po brojevnoj crti. Napiši koliko je skokova, koliko je dug skok i gdje je žabica stala.',p);const W=PW-2*M,H=(f.bottom-f.top)/4;
  for(let q=0;q<4;q++){const y=f.top+q*H,ex=q===0;const s=Math.min(nb(o,r,2,5),6),n=ri(r,2,Math.min(6,Math.floor(30/s)));const sk=n<=4?'skoka':'skokova';const max=Math.max(s*n,10)+s;card(ctx,M,y+6,W,H-12,ex?'#43a047':f.col,ex?'#eef8ee':'#fff');
   const x0=M+50,x1=PW-M-40,ly=y+H*0.55,u=(x1-x0)/max;ctx.save();ctx.lineWidth=4;ctx.strokeStyle=INK;ctx.beginPath();ctx.moveTo(x0,ly);ctx.lineTo(x1,ly);ctx.stroke();ctx.restore();
   for(let v=0;v<=max;v++){const x=x0+v*u;ctx.save();ctx.lineWidth=v%5===0?4:2;ctx.strokeStyle=INK;ctx.beginPath();ctx.moveTo(x,ly-(v%5===0?16:9));ctx.lineTo(x,ly+(v%5===0?16:9));ctx.stroke();ctx.restore();if(v%5===0||u>40)txt(ctx,String(v),x,ly+48,u>40?26:24,'#6d6878','center',700);}
   emoji(ctx,'🐸',x0,ly-40,46);
   if(ex)for(let i=0;i<n;i++){const a=x0+i*s*u,b=x0+(i+1)*s*u;ctx.save();ctx.strokeStyle=G2;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(a,ly-6);ctx.quadraticCurveTo((a+b)/2,ly-s*u*0.7-30,b,ly-6);ctx.stroke();ctx.restore();txt(ctx,'+'+s,(a+b)/2,ly-s*u*0.35-30,24,G2,'center',800);}
   const ty=y+56;if(ex){txt(ctx,`${n} ${sk} po ${s} = ${n} · ${s} = ${n*s}`,PW-M-40,ty,40,G2,'right',800);primjer(ctx,M+24,y+H-18);}
   else txt(ctx,`${n} ${sk} po ${s}:      ___ · ___ = ___`,PW-M-40,ty,38,INK,'right',700);}}};

// 4. Kotač množenja
GENS.kotacmn={cat:MC,sub:'Množenje i dijeljenje',label:'Kotač množenja',desc:'U sredini je broj s kojim množimo. Dijete pomnoži svaki broj u unutarnjem krugu i upiše umnožak u vanjski krug.',params:[PB],
 draw(ctx,o,r,p){const f=frame(ctx,MC,'Kotač množenja','Pomnoži broj iz sredine sa svakim brojem u krugu. Umnožak upiši u vanjsko polje. Jedno je već upisano.',p);const W=PW-2*M;const cw=W/2,ch=(f.bottom-f.top)/2;
  for(let q=0;q<4;q++){const cx=M+cw*(q%2)+cw/2,cy=f.top+ch*Math.floor(q/2)+ch/2,R=Math.min(cw,ch)/2-20;const c=nb(o,r);const ns=shuffle(r,[1,2,3,4,5,6,7,8,9,10]).slice(0,8);const col=BOJE[q%BOJE.length];
   ctx.save();ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.fillStyle=col+'33';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=col;ctx.stroke();ctx.beginPath();ctx.arc(cx,cy,R*0.62,0,7);ctx.fillStyle='#fff';ctx.fill();ctx.stroke();ctx.beginPath();ctx.arc(cx,cy,R*0.25,0,7);ctx.fillStyle=col;ctx.fill();ctx.restore();
   txt(ctx,'· '+c,cx,cy+22,62,'#fff','center',800);
   ns.forEach((v,i)=>{const a=-Math.PI/2+i/8*Math.PI*2;ctx.save();ctx.strokeStyle=col;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(cx+Math.cos(a+Math.PI/8)*R*0.25,cy+Math.sin(a+Math.PI/8)*R*0.25);ctx.lineTo(cx+Math.cos(a+Math.PI/8)*R,cy+Math.sin(a+Math.PI/8)*R);ctx.stroke();ctx.restore();
    txt(ctx,String(v),cx+Math.cos(a)*R*0.44,cy+Math.sin(a)*R*0.44+16,44,INK,'center',800);const ox=cx+Math.cos(a)*R*0.81,oy=cy+Math.sin(a)*R*0.81;if(i===0)txt(ctx,String(v*c),ox,oy+16,42,G2,'center',800);else{ctx.save();ctx.setLineDash([6,6]);ctx.lineWidth=3;ctx.strokeStyle='#9a94a8';ctx.beginPath();ctx.arc(ox,oy,R*0.13,0,7);ctx.stroke();ctx.restore();}});}}};

// 5. Trokuti: tri broja žive zajedno
GENS.trokutmd={cat:MC,sub:'Množenje i dijeljenje',label:'Trokuti množenja i dijeljenja',desc:'Na vrhu trokuta je umnožak, dolje dva faktora; jedan broj nedostaje. Dijete ga dopuni i napiše množenje i dijeljenje.',params:[PB],
 draw(ctx,o,r,p){const f=frame(ctx,MC,'Tri broja žive zajedno','Koji broj nedostaje? Upiši ga u krug. Zatim napiši jedno množenje i jedno dijeljenje. Prvi je riješen.',p);const W=PW-2*M,cw=W/2,ch=(f.bottom-f.top)/3;
  for(let q=0;q<6;q++){const x=M+cw*(q%2),y=f.top+ch*Math.floor(q/2),ex=q===0;const a=nb(o,r),b=ri(r,2,10),c=a*b;const miss=ex?0:ri(r,0,2);const col=ex?'#43a047':BOJE[q%BOJE.length];
   const tx=x+cw*0.3,top=y+24,bh=ch*0.8,hw=Math.min(bh*0.62,cw*0.28);ctx.save();ctx.beginPath();ctx.moveTo(tx,top);ctx.lineTo(tx+hw,top+bh);ctx.lineTo(tx-hw,top+bh);ctx.closePath();ctx.fillStyle=col+'22';ctx.fill();ctx.lineWidth=5;ctx.lineJoin='round';ctx.strokeStyle=col;ctx.stroke();ctx.restore();
   const P=[[tx,top+bh*0.3,c],[tx-hw*0.55,top+bh*0.8,a],[tx+hw*0.55,top+bh*0.8,b]];P.forEach(([px,py,v],i)=>{ctx.save();ctx.beginPath();ctx.arc(px,py,48,0,7);ctx.fillStyle='#fff';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=col;if(i===miss&&!ex)ctx.setLineDash([7,6]);ctx.stroke();ctx.restore();if(i!==miss||ex)txt(ctx,String(v),px,py+17,46,i===miss&&ex?G2:INK,'center',800);});
   txt(ctx,'·',tx,top+bh*0.84,40,'#6d6878','center',800);
   const lx=x+cw*0.62;if(ex){txt(ctx,`${a} · ${b} = ${c}`,lx,y+ch*0.38,40,G2,'left',800);txt(ctx,`${c} : ${a} = ${b}`,lx,y+ch*0.62,40,G2,'left',800);primjer(ctx,lx,y+ch*0.84);}
   else{wline(ctx,lx,x+cw-20,y+ch*0.4);wline(ctx,lx,x+cw-20,y+ch*0.64);}}}};

// 6. Vlak dijeljenja
GENS.vlakdij={cat:MC,sub:'Množenje i dijeljenje',label:'Vlak dijeljenja',desc:'Lokomotiva kaže s kojim brojem dijelimo; dijete podijeli broj u svakom vagonu i upiše rezultat ispod.',params:[PB],
 draw(ctx,o,r,p){const f=frame(ctx,MC,'Vlak dijeljenja','Podijeli broj u svakom vagonu brojem s lokomotive. Rezultat upiši ispod vagona. Prvi je riješen.',p);const W=PW-2*M,H=(f.bottom-f.top)/4;
  for(let q=0;q<4;q++){const y=f.top+q*H;const d=nb(o,r);const vs=shuffle(r,[1,2,3,4,5,6,7,8,9,10]).slice(0,5);const col=BOJE[(q+2)%BOJE.length];
   const lw=230,vw=(W-lw-30)/5-12,vy=y+40,vh=H*0.42;ctx.save();rrect(ctx,M+10,vy,lw-40,vh,18);ctx.fillStyle=col;ctx.fill();rrect(ctx,M+30,vy-50,70,60,10);ctx.fill();ctx.restore();txt(ctx,': '+d,M+10+(lw-40)/2,vy+vh/2+22,62,INK,'center',800);
   [[M+60,vy+vh],[M+150,vy+vh]].forEach(([wx,wy])=>{ctx.save();ctx.beginPath();ctx.arc(wx,wy+6,22,0,7);ctx.fillStyle=INK;ctx.fill();ctx.restore();});
   vs.forEach((v,i)=>{const x=M+lw+i*(vw+12);ctx.save();ctx.strokeStyle=INK;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x-12,vy+vh*0.6);ctx.lineTo(x,vy+vh*0.6);ctx.stroke();rrect(ctx,x,vy,vw,vh,14);ctx.fillStyle=col+'33';ctx.fill();ctx.strokeStyle=col;ctx.stroke();ctx.restore();txt(ctx,String(v*d),x+vw/2,vy+vh/2+20,52,INK,'center',800);
    [x+vw*0.25,x+vw*0.75].forEach(wx=>{ctx.save();ctx.beginPath();ctx.arc(wx,vy+vh+6,16,0,7);ctx.fillStyle=INK;ctx.fill();ctx.restore();});
    const by=vy+vh+34;if(i===0&&q===0)txt(ctx,String(v),x+vw/2,by+56,48,G2,'center',800);else answerBox(ctx,x+vw/2-38,by,76,col);});}}};

// 7. Zadaci riječima: množenje i dijeljenje
const ZM=[(a,b,n)=>[`${n} ima ${a} vrećica. U svakoj vrećici su ${b} bombona. Koliko bombona ima ${n}?`,`${a} · ${b} = ${a*b}`],(a,b,n)=>[`U razredu je ${a+4} klupa. Za svakom klupom sjede 2 učenika. Koliko je učenika?`,''],
 (a,b,n)=>[`${n} je ubrala ${a*b} jagoda i podijelila ih jednako u ${a} zdjelice. Koliko je jagoda u jednoj zdjelici?`,`${a*b} : ${a}`],(a,b,n)=>[`Jedna bilježnica stoji ${b} eura. Koliko stoji ${a} bilježnica?`,`${a} · ${b}`],
 (a,b,n)=>[`${a*b} djece podijeli se u skupine po ${b}. Koliko je skupina?`,`${a*b} : ${b}`],(a,b,n)=>[`Pas ima 4 noge. Koliko nogu ima ${a} pasa?`,`${a} · 4`],(a,b,n)=>[`Baka je ispekla ${a*b} kolačića i stavila ih na ${b} tanjura, jednako na svaki. Koliko je kolačića na tanjuru?`,`${a*b} : ${b}`]];
GENS.zadacimd={cat:MC,sub:'Množenje i dijeljenje',label:'Zadaci riječima: množenje i dijeljenje',desc:'Tekstualni zadaci s množenjem i dijeljenjem (vrećice, klupe, zdjelice, skupine). Dijete napiše račun i odgovor.',params:[],
 draw(ctx,o,r,p){const f=frame(ctx,MC,'Zadaci riječima','Pročitaj zadatak. Napiši račun i odgovor punom rečenicom.',p);const n=(p&&p.name)||'Lara';const L=shuffle(r,ZM).slice(0,5);const H=(f.bottom-f.top)/5;
  L.forEach((z,i)=>{const y=f.top+i*H;const [t]=z(ri(r,2,6),ri(r,2,5),n);card(ctx,M,y+6,PW-2*M,H-12,f.col,i%2?'#fff':f.col+'08');wrapText(ctx,`${i+1}. ${t}`,M+30,y+56,PW-2*M-60,34,44,INK);txt(ctx,'Račun:',M+30,y+H-90,28,'#6d6878','left',700);wline(ctx,M+150,PW-M-30,y+H-84);txt(ctx,'Odgovor:',M+30,y+H-34,28,'#6d6878','left',700);wline(ctx,M+170,PW-M-30,y+H-28);});}};

try{const G=window.GRUPE;if(G){const g=G.mat.find(x=>x[0]==='Množenje i dijeljenje');const nov=['poljemn','skokovimn','kotacmn','trokutmd','vlakdij','zadacimd'];if(g)nov.forEach(k=>{if(!g[1].includes(k))g[1].push(k);});if(window.grupirajListice)grupirajListice();}}catch(e){}
try{if(typeof wrapAllGens==='function')wrapAllGens();}catch(e){}
})();
