// ===== Priroda i društvo: puno raznovrsnih listića (istraživanje, živa priroda, vrijeme, zdravlje, sigurnost) =====
const DANI7=['ponedjeljak','utorak','srijeda','četvrtak','petak','subota','nedjelja'];
const DANI_BOJ=['#ff8a80','#ffb74d','#fff176','#aed581','#81d4fa','#ce93d8','#f48fb1'];
function pidCols(ctx,f,cols,yTop,yBot){const cw=(PW-2*M)/cols.length;cols.forEach(([e,l,c],i)=>{const x=M+i*cw;ctx.save();rrect(ctx,x+8,yTop,cw-16,yBot-yTop,26);ctx.fillStyle=c+'33';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=c;ctx.stroke();ctx.restore();emoji(ctx,e,x+cw/2,yTop+70,100);if(l)txt(ctx,l,x+cw/2,yTop+160,34,INK,'center',700);});return cw;}
function krugBoje(ctx,x,y,s,col,dash){ctx.save();ctx.beginPath();ctx.arc(x,y,s,0,7);ctx.fillStyle='#fff';ctx.fill();ctx.lineWidth=4;if(dash)ctx.setLineDash([8,6]);ctx.strokeStyle=col||INK;ctx.stroke();ctx.restore();}
function strelica(ctx,x1,y1,x2,y2,col){ctx.save();ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=7;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();const a=Math.atan2(y2-y1,x2-x1);ctx.beginPath();ctx.moveTo(x2,y2);ctx.lineTo(x2-26*Math.cos(a-0.5),y2-26*Math.sin(a-0.5));ctx.lineTo(x2-26*Math.cos(a+0.5),y2-26*Math.sin(a+0.5));ctx.closePath();ctx.fill();ctx.restore();}
function pidReg(id,sub,label,desc,params,draw){GENS[id]={cat:'pid',sub,label,desc,params:params||[],draw};}

// 1. Životni ciklus
const CIKLUSI={kokos:['Od jajeta do kokoši',['🥚','🐣','🐥','🐔']],leptir:['Od jajašca do leptira',['🥚','🐛','KUK','🦋']],biljka:['Od sjemenke do cvijeta',['🫘','🌱','🌿','🌻']],zaba:['Od jajašca do žabe',['🫧','PUN','ZAB','🐸']],jabuka:['Od cvijeta do jabuke',['🌳','🌸','🍏','🍎']]};
function ciklusSlika(ctx,e,x,y,s){if(e==='KUK'){ctx.save();ctx.fillStyle='#a1887f';ctx.strokeStyle=INK;ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(x,y,s*0.2,s*0.38,0.2,0,7);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(x-s*0.05,y-s*0.38);ctx.lineTo(x-s*0.1,y-s*0.48);ctx.stroke();ctx.restore();return;}
  if(e==='PUN'){ctx.save();ctx.fillStyle='#6d8f5a';ctx.strokeStyle=INK;ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(x-s*0.1,y,s*0.2,s*0.16,0,0,7);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(x+s*0.08,y);ctx.quadraticCurveTo(x+s*0.3,y-s*0.15,x+s*0.42,y+s*0.05);ctx.stroke();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x-s*0.17,y-s*0.04,s*0.04,0,7);ctx.fill();ctx.restore();return;}
  if(e==='ZAB'){emoji(ctx,'🐸',x,y-s*0.05,s*0.6);ctx.save();ctx.strokeStyle='#6d8f5a';ctx.lineWidth=8;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x+s*0.2,y+s*0.2);ctx.quadraticCurveTo(x+s*0.4,y+s*0.1,x+s*0.45,y+s*0.3);ctx.stroke();ctx.restore();return;}
  emoji(ctx,e,x,y,s*0.75);}
pidReg('ciklus','Živa priroda','Životni ciklus','Kokoš, leptir, žaba, biljka, jabuka: poredaj slike i nacrtaj krug života.',[{key:'vrsta',label:'Ciklus',opts:[['nasumicno','Svaki put drugi'],['kokos','Kokoš'],['leptir','Leptir'],['zaba','Žaba'],['biljka','Biljka'],['jabuka','Jabuka']],def:'nasumicno'}],
 function(ctx,o,r,p){const k=o.vrsta&&CIKLUSI[o.vrsta]?o.vrsta:pick(r,Object.keys(CIKLUSI));const [nm,S]=CIKLUSI[k];const f=frame(ctx,'pid','Životni ciklus: '+nm,'Prebroji redom: što je bilo prvo? Upiši 1, 2, 3, 4 ispod slika. Zatim pogledaj krug i nacrtaj što nedostaje.',p);
  const order=shuffle(r,[0,1,2,3]);const cw=(PW-2*M)/4,top=f.top;order.forEach((j,i)=>{const x=M+i*cw;card(ctx,x+10,top,cw-20,360,f.col,'#fff');ciklusSlika(ctx,S[j],x+cw/2,top+140,300);answerBox(ctx,x+cw/2-50,top+250,100,f.col);if(neCita()&&i===0)numIn(ctx,j+1,x+cw/2-50,top+250,100,100,null,true);});
  const cx=PW/2,cy=top+400+(f.bottom-top-400)/2,R=Math.min(620,(f.bottom-top-400)/2+40);ctx.save();ctx.beginPath();ctx.arc(cx,cy,R*0.62,0,7);ctx.setLineDash([16,12]);ctx.lineWidth=5;ctx.strokeStyle=f.col+'88';ctx.stroke();ctx.restore();
  const miss=ri(r,1,3);const P=[[cx,cy-R*0.72],[cx+R*0.72,cy],[cx,cy+R*0.72],[cx-R*0.72,cy]];P.forEach(([x,y],j)=>{ctx.save();ctx.beginPath();ctx.arc(x,y,R*0.27,0,7);ctx.fillStyle='#fff';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=f.col;if(j===miss)ctx.setLineDash([12,10]);ctx.stroke();ctx.restore();if(j!==miss)ciklusSlika(ctx,S[j],x,y,R*0.48);});
  for(let j=0;j<4;j++){const a1=-Math.PI/2+j*Math.PI/2+0.42,a2=a1+Math.PI/2-0.84;strelica(ctx,cx+Math.cos(a1)*R*0.72,cy+Math.sin(a1)*R*0.72,cx+Math.cos(a2)*R*0.72,cy+Math.sin(a2)*R*0.72,f.col);}
  emoji(ctx,'🔄',cx,cy,R*0.3);});

// 2. Gdje živi? (staništa)
const STAN={suma:['🌲','šuma','#66bb6a',['🦊','🐻','🦔','🐿️','🦉','🦌','🐺','🐗']],more:['🌊','more','#4fc3f7',['🐟','🐙','🦀','🐬','🐳','🦭','🐢','🦈']],farma:['🏡','farma','#ffb74d',['🐄','🐖','🐑','🐓','🐴','🐐','🦆','🐇']],zrak:['☁️','nebo','#b39ddb',['🦅','🐦','🦋','🐝','🕊️','🦇']]};
pidReg('staniste','Živa priroda','Gdje živi?','Šuma, more, farma i nebo: spoji ili oboji životinje prema mjestu gdje žive.',[],
 function(ctx,o,r,p){const R=o._raz||3;const ks=R<=2?['suma','more','farma']:['suma','more','farma','zrak'];const f=frame(ctx,'pid','Gdje živi?','Pogledaj životinju. Oboji krug ispod nje bojom mjesta gdje živi.',p);
  const yb=f.top+220;const cw=pidCols(ctx,f,ks.map(k=>[STAN[k][0],STAN[k][1],STAN[k][2]]),f.top,yb);
  const per=R<=2?3:R<=3?4:5;let an=[];ks.forEach(k=>shuffle(r,STAN[k][3]).slice(0,per).forEach(a=>an.push(a)));an=shuffle(r,an);
  const cols=R<=2?3:4,rows=Math.ceil(an.length/cols),gw=(PW-2*M)/cols,gh=(f.bottom-yb-30)/rows;const s=Math.min(gw,gh);
  an.forEach((a,i)=>{const x=M+(i%cols)*gw,y=yb+30+Math.floor(i/cols)*gh;card(ctx,x+10,y+8,gw-20,gh-16,f.col,'#fff');emoji(ctx,a,x+gw/2,y+gh*0.42,s*0.5);krugBoje(ctx,x+gw/2,y+gh*0.82,Math.min(34,gh*0.1),f.col,true);});});

// 3. Čime je pokriveno tijelo?
const POKROV=[['krzno','#8d6e63',['🐻','🐶','🐱','🦊','🐰','🐑','🐿️','🐄']],['perje','#64b5f6',['🐔','🦆','🦉','🐦','🦜','🦢','🐧','🦚']],['ljuske','#81c784',['🐟','🐍','🦎','🐊','🐢','🐠']]];
pidReg('pokrov','Živa priroda','Krzno, perje ili ljuske?','Razvrstaj životinje prema tome čime im je pokriveno tijelo: oboji ključem i prebroji.',[],
 function(ctx,o,r,p){const f=frame(ctx,'pid','Krzno, perje ili ljuske?','Čime je pokriveno tijelo životinje? Oboji krug bojom iz ključa. Prebroji koliko je kojih.',p);
  const kh=150;const kw=(PW-2*M)/3;POKROV.forEach(([l,c],i)=>{const x=M+i*kw;ctx.save();rrect(ctx,x+10,f.top,kw-20,kh,24);ctx.fillStyle=c+'33';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=c;ctx.stroke();ctx.beginPath();ctx.arc(x+70,f.top+kh/2,36,0,7);ctx.fillStyle=c;ctx.fill();ctx.restore();txt(ctx,l,x+130,f.top+kh/2+14,40,INK,'left',700);});
  let an=[];POKROV.forEach(([l,c,a],k)=>shuffle(r,a).slice(0,k===2?3:4).forEach(e=>an.push(e)));an=shuffle(r,an);const cols=4,rows=Math.ceil(an.length/cols),y0=f.top+kh+30,ah=f.bottom-y0-170,gw=(PW-2*M)/cols,gh=ah/rows;
  an.forEach((a,i)=>{const x=M+(i%cols)*gw,y=y0+Math.floor(i/cols)*gh;emoji(ctx,a,x+gw/2,y+gh*0.42,Math.min(gw,gh)*0.55);krugBoje(ctx,x+gw/2,y+gh*0.85,26,INK,true);});
  POKROV.forEach(([l,c],i)=>{const x=M+i*kw;ctx.save();ctx.beginPath();ctx.arc(x+70,f.bottom-80,30,0,7);ctx.fillStyle=c;ctx.fill();ctx.restore();txt(ctx,'=',x+140,f.bottom-62,60,INK,'center',700);answerBox(ctx,x+180,f.bottom-135,100,f.col);});});

// 4. Što jede?
const HRANA=[['🐰','🥕'],['🐿️','🌰'],['🐝','🌸'],['🐄','🌿'],['🐱','🐟'],['🐶','🦴'],['🐵','🍌'],['🐼','🎋'],['🐦','🐛'],['🐭','🧀']];
pidReg('stojede','Živa priroda','Što jede?','Spoji životinju s hranom koju jede.',[],
 function(ctx,o,r,p){const R=o._raz||3;const T=shuffle(r,HRANA).slice(0,R<=2?4:6);const f=frame(ctx,'pid','Što jede?','Spoji životinju s hranom koju jede.',p);matchSheet(ctx,f,T,shuffle(r,T),(t,x,y,w,h)=>emoji(ctx,t[0],x+w/2,y+h/2,Math.min(w,h)*0.62),(t,x,y,w,h)=>emoji(ctx,t[1],x+w/2,y+h/2,Math.min(w,h)*0.55));});

// 5. Dijelovi biljke
pidReg('biljkadijelovi','Živa priroda','Dijelovi biljke','Velika biljka: oboji dijelove bojom iz ključa (cvijet, list, stabljika, korijen). Čitači: napiši nazive.',[],
 function(ctx,o,r,p){const cit=!neCita();const f=frame(ctx,'pid','Dijelovi biljke',cit?'Napiši kako se zove svaki dio biljke. Zatim ga oboji.':'Oboji dijelove biljke bojom iz ključa.',p);
  const cx=M+520,top=f.top+80,bot=f.bottom-80,gy=top+(bot-top)*0.62;ctx.save();ctx.lineWidth=6;ctx.strokeStyle=INK;ctx.lineCap='round';ctx.lineJoin='round';
  // zemlja
  ctx.fillStyle='#efe3d3';ctx.fillRect(M+60,gy,900,bot-gy);ctx.beginPath();ctx.moveTo(M+60,gy);ctx.lineTo(M+960,gy);ctx.stroke();
  // korijen
  ctx.lineWidth=5;[[-120,180],[-50,240],[0,260],[60,230],[130,170],[-170,90],[170,100]].forEach(([dx,dy])=>{ctx.beginPath();ctx.moveTo(cx,gy);ctx.quadraticCurveTo(cx+dx*0.3,gy+dy*0.6,cx+dx,gy+dy);ctx.stroke();});
  // stabljika
  ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(cx-12,gy);ctx.quadraticCurveTo(cx-30,(gy+top+260)/2,cx-12,top+260);ctx.lineTo(cx+12,top+260);ctx.quadraticCurveTo(cx-6,(gy+top+260)/2,cx+12,gy);ctx.stroke();
  // listovi
  const leaf=(x,y,dir)=>{ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+dir*120,y-110,x+dir*230,y-30);ctx.quadraticCurveTo(x+dir*120,y+40,x,y);ctx.stroke();ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+dir*200,y-30);ctx.stroke();};leaf(cx,gy-180,1);leaf(cx,gy-330,-1);
  // cvijet
  const fy=top+170;for(let k=0;k<8;k++){const a=k*Math.PI/4;ctx.beginPath();ctx.ellipse(cx+Math.cos(a)*95,fy+Math.sin(a)*95,70,42,a,0,7);ctx.stroke();}ctx.beginPath();ctx.arc(cx,fy,58,0,7);ctx.fillStyle='#fff';ctx.fill();ctx.stroke();ctx.restore();
  const parts=[['cvijet','#ef5350',fy],['list','#66bb6a',gy-260],['stabljika','#9ccc65',gy-90],['korijen','#8d6e63',gy+150]];
  parts.forEach(([n,c,y])=>{const lx=M+1060;ctx.save();ctx.setLineDash([10,8]);ctx.lineWidth=3;ctx.strokeStyle='#9a94a8';ctx.beginPath();ctx.moveTo(cx+(n==='cvijet'?190:n==='list'?120:n==='stabljika'?20:160),y);ctx.lineTo(lx-20,y);ctx.stroke();ctx.restore();
   ctx.save();ctx.beginPath();ctx.arc(lx+30,y,30,0,7);ctx.fillStyle=c;ctx.fill();ctx.restore();if(cit)wline(ctx,lx+80,PW-M-10,y+20);else txt(ctx,n,lx+80,y+14,40,INK,'left',700);});});

// 6. Zdravi tanjur
const ZDR=['🍎','🥕','🥦','🍌','🥛','🐟','🥚','🍐','🥒','🍅','🫐','🍞'],NEZ=['🍭','🍩','🍟','🥤','🍫','🧁','🍬','🍔'];
pidReg('tanjur','Zdravlje','Zdravi tanjur','Zdravo ili manje zdravo: oboji krug zeleno ili crveno. Nacrtaj svoj zdravi obrok na tanjur.',[],
 function(ctx,o,r,p){const f=frame(ctx,'pid','Zdravi tanjur','Ako je hrana zdrava, oboji krug zeleno. Ako je treba jesti malo, oboji ga crveno. Zatim nacrtaj zdravi obrok na tanjur.',p);
  const it=shuffle(r,[...shuffle(r,ZDR).slice(0,7),...shuffle(r,NEZ).slice(0,5)]);const cols=6,gw=(PW-2*M)/cols,gh=250;it.forEach((e,i)=>{const x=M+(i%cols)*gw,y=f.top+Math.floor(i/cols)*gh;emoji(ctx,e,x+gw/2,y+90,160);krugBoje(ctx,x+gw/2,y+205,28,INK,true);});
  const y0=f.top+2*gh+40;ctx.save();ctx.beginPath();ctx.arc(PW/2-120,y0+(f.bottom-y0)/2,Math.min(430,(f.bottom-y0)/2-20),0,7);ctx.fillStyle='#fff';ctx.fill();ctx.lineWidth=8;ctx.strokeStyle='#cfd8dc';ctx.stroke();ctx.beginPath();ctx.arc(PW/2-120,y0+(f.bottom-y0)/2,Math.min(330,(f.bottom-y0)/2-110),0,7);ctx.lineWidth=4;ctx.setLineDash([12,10]);ctx.stroke();ctx.restore();
  emoji(ctx,'🍴',PW-M-160,y0+(f.bottom-y0)/2,220);});

// 7. Redoslijed: higijena
const HIG={ruke:['Peremo ruke',['💧','🧼','👐','🚰','🧻']],zubi:['Peremo zube',['🪥','🧴','🦷','💧','😁']],jutro:['Moje jutro',['⏰','🚿','👕','🥣','🎒']],vecer:['Moja večer',['🛁','🪥','📖','🛌','🌙']]};
pidReg('redoslijed','Zdravlje','Što je prvo? (redoslijed)','Pranje ruku, pranje zubi, jutro, večer: poredaj slike brojevima i ispričaj.',[{key:'vrsta',label:'Tema',opts:[['nasumicno','Svaki put druga'],['ruke','Pranje ruku'],['zubi','Pranje zubi'],['jutro','Moje jutro'],['vecer','Moja večer']],def:'nasumicno'}],
 function(ctx,o,r,p){const ks=o.vrsta&&HIG[o.vrsta]?[o.vrsta]:shuffle(r,Object.keys(HIG)).slice(0,2);const f=frame(ctx,'pid','Što je prvo?','Pogledaj slike. Upiši broj: što radiš prvo, drugo, treće… Zatim ispričaj.',p);const hh=(f.bottom-f.top)/ks.length;
  ks.forEach((k,q)=>{const [nm,S]=HIG[k];const y=f.top+q*hh;txt(ctx,nm,M+10,y+50,44,f.col,'left',700);const ord=shuffle(r,S.map((_,i)=>i));const cw=(PW-2*M)/S.length;const sz=Math.min(cw*0.7,hh-280,220);
   ord.forEach((j,i)=>{const x=M+i*cw;card(ctx,x+8,y+80,cw-16,hh-110,f.col,'#fff');emoji(ctx,S[j],x+cw/2,y+80+(hh-230)/2,sz);answerBox(ctx,x+cw/2-50,y+hh-150,100,f.col);if(q===0&&i===0&&neCita())numIn(ctx,j+1,x+cw/2-50,y+hh-150,100,100,null,true);});
   txt(ctx,'Rješenje: '+ord.map(j=>j+1).join(' '),PW-M,y+50,18,'#c9c4d3','right',400);});});

// 8. Razvrstaj otpad
const OTPAD=[['papir','#2f7fd1',['📰','📦','📄','📚','🗞️']],['plastika','#fbc02d',['🧴','🥤','🛍️','🪣','🧃']],['staklo','#43a047',['🍾','🫙','🍷','🥛']],['bio','#8d6e63',['🍌','🍎','🥚','🍂','🥕']]];
function kanta(ctx,x,y,w,h,c){ctx.save();ctx.fillStyle=c;ctx.strokeStyle=INK;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(x+w*0.08,y+h*0.18);ctx.lineTo(x+w*0.92,y+h*0.18);ctx.lineTo(x+w*0.82,y+h);ctx.lineTo(x+w*0.18,y+h);ctx.closePath();ctx.fill();ctx.stroke();rrect(ctx,x,y+h*0.04,w,h*0.14,10);ctx.fill();ctx.stroke();ctx.restore();emoji(ctx,'♻️',x+w/2,y+h*0.58,Math.min(w,h)*0.32);}
pidReg('otpad','Ja i okoliš','Razvrstaj otpad','Papir, plastika, staklo i biootpad: oboji krug bojom kante u koju ide otpad.',[],
 function(ctx,o,r,p){const R=o._raz||3;const f=frame(ctx,'pid','Razvrstaj otpad','U koju kantu ide otpad? Oboji krug ispod bojom te kante.',p);const kw=(PW-2*M)/4;OTPAD.forEach(([l,c],i)=>{kanta(ctx,M+i*kw+kw*0.2,f.top,kw*0.6,250,c);txt(ctx,l,M+i*kw+kw/2,f.top+300,36,INK,'center',700);});
  let it=[];OTPAD.forEach(([l,c,a])=>shuffle(r,a).slice(0,R<=2?2:3).forEach(e=>it.push(e)));it=shuffle(r,it);const y0=f.top+350,cols=4,rows=Math.ceil(it.length/cols),gw=(PW-2*M)/cols,gh=(f.bottom-y0)/rows;
  it.forEach((e,i)=>{const x=M+(i%cols)*gw,y=y0+Math.floor(i/cols)*gh;card(ctx,x+10,y+8,gw-20,gh-16,f.col,'#fff');emoji(ctx,e,x+gw/2,y+gh*0.42,Math.min(gw,gh)*0.5);krugBoje(ctx,x+gw/2,y+gh*0.82,Math.min(30,gh*0.1),INK,true);});});

// 9. Obuci se za vrijeme
const ODJ={sunce:['☀️','#ffd54f',['🩳','🧢','🕶️','👕','🩴']],kisa:['🌧️','#64b5f6',['☂️','🥾','🧥']],snijeg:['❄️','#b3e5fc',['🧤','🧣','🧥','🥾']]};
pidReg('odjeca','Vrijeme','Što ću obući?','Sunce, kiša ili snijeg: spoji odjeću s vremenom (bojom ključa).',[],
 function(ctx,o,r,p){const f=frame(ctx,'pid','Što ću obući?','Kakvo je vrijeme? Oboji krug ispod odjeće bojom vremena za koje je ta odjeća.',p);const ks=['sunce','kisa','snijeg'];const cw=(PW-2*M)/3;
  ks.forEach((k,i)=>{const [e,c]=ODJ[k];ctx.save();rrect(ctx,M+i*cw+10,f.top,cw-20,220,24);ctx.fillStyle=c+'55';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=c;ctx.stroke();ctx.restore();emoji(ctx,e,M+i*cw+cw/2,f.top+110,150);});
  const it=shuffle(r,[...ODJ.sunce[2].slice(0,3).map(e=>e),'☂️','🥾','🧤','🧣','🩴','🕶️']).filter((v,i,a)=>a.indexOf(v)===i).slice(0,9);const y0=f.top+260,cols=3,rows=3,gw=(PW-2*M)/cols,gh=(f.bottom-y0-260)/rows;
  it.forEach((e,i)=>{const x=M+(i%cols)*gw,y=y0+Math.floor(i/cols)*gh;emoji(ctx,e,x+gw/2,y+gh*0.42,Math.min(gw,gh)*0.5);krugBoje(ctx,x+gw/2,y+gh*0.85,26,INK,true);});
  const yb=f.bottom-230;ctx.save();rrect(ctx,M,yb,PW-2*M,220,24);ctx.lineWidth=4;ctx.setLineDash([12,10]);ctx.strokeStyle=f.col;ctx.stroke();ctx.restore();emoji(ctx,'🔎',M+70,yb+60,70);txt(ctx,'Danas je:',M+120,yb+75,36,INK,'left',700);['☀️','⛅','🌧️','❄️','🌬️'].forEach((e,i)=>{emoji(ctx,e,M+420+i*210,yb+110,100);krugBoje(ctx,M+420+i*210,yb+185,22,INK,true);});});

// 10. Pokusi: pluta ili tone, magnet
const POKUS={pluta:['Pluta ili tone?','🛁','🛟','⚓','pluta','tone',['🪨','🍎','🪙','🔑','🪵','🧽','🖍️','🥄','🍃','⚽','📎','🧸']],magnet:['Privlači li magnet?','🧲','✅','❌','privlači','ne privlači',['📎','🔑','🪙','🥄','🖍️','🧸','🍃','📄','🔩','🧷','🪵','🧦']]};
pidReg('pokus','Istraživanje','Mali pokus: predvidi i provjeri','Pluta ili tone? Privlači li magnet? Dijete prvo predvidi, zatim napravi pokus i označi što je vidjelo.',[{key:'vrsta',label:'Pokus',opts:[['nasumicno','Svaki put drugi'],['pluta','Pluta ili tone'],['magnet','Magnet']],def:'nasumicno'}],
 function(ctx,o,r,p){const k=o.vrsta&&POKUS[o.vrsta]?o.vrsta:pick(r,['pluta','magnet']);const [nm,ic,a,b,la,lb,items]=POKUS[k];const f=frame(ctx,'pid',nm,'Prvo pogodi i oboji krug u stupcu MISLIM. Zatim napravi pokus i oboji krug u stupcu VIDIM.',p);
  const n=7,its=shuffle(r,items).slice(0,n);const hy=f.top,hh=170,rh=(f.bottom-hy-hh)/n;const c0=M,c1=M+360,c2=c1+(PW-M-c1)/2;
  ctx.save();rrect(ctx,M,hy,PW-2*M,hh,24);ctx.fillStyle=f.col+'22';ctx.fill();ctx.restore();emoji(ctx,ic,c0+180,hy+hh/2,120);emoji(ctx,'🤔',c1+90,hy+hh/2,90);txt(ctx,'MISLIM',c1+150,hy+hh/2+14,40,INK,'left',700);emoji(ctx,'👀',c2+90,hy+hh/2,90);txt(ctx,'VIDIM',c2+150,hy+hh/2+14,40,INK,'left',700);
  its.forEach((e,i)=>{const y=hy+hh+i*rh;card(ctx,M,y+6,PW-2*M,rh-12,f.col,i%2?'#fff':f.col+'08');emoji(ctx,e,c0+180,y+rh/2,Math.min(110,rh*0.7));
   [c1,c2].forEach(cx=>{const w=(PW-M-c1)/2;[[a,la],[b,lb]].forEach(([em,l],j)=>{const x=cx+w*(0.27+j*0.46);const lt=String(l).toUpperCase();ctx.save();ctx.font=`700 26px ${FONT}`;const lw2=ctx.measureText(lt).width;ctx.restore();emoji(ctx,em,x-lw2/2-60,y+rh/2-22,40);txt(ctx,lt,x-lw2/2-30+lw2/2,y+rh/2+34,26,INK,'center',700);krugBoje(ctx,x+30,y+rh/2,26,INK,true);});});});
  ctx.save();ctx.strokeStyle=f.col+'66';ctx.lineWidth=3;[c1,c2].forEach(x=>{ctx.beginPath();ctx.moveTo(x,hy+10);ctx.lineTo(x,f.bottom-10);ctx.stroke();});ctx.restore();});

// 11. Hitne službe
const HITNE=[['🚑','194','hitna pomoć'],['🚓','192','policija'],['🚒','193','vatrogasci'],['☎️','112','svi zajedno']];
pidReg('hitne','Sigurnost','Tko nam pomaže? (112)','Hitna pomoć, policija, vatrogasci i 112: spoji vozilo i broj, prepiši broj.',[],
 function(ctx,o,r,p){const f=frame(ctx,'pid','Tko nam pomaže?','Spoji vozilo s brojem koji zovemo. Prepiši broj u kućice.',p);const T=HITNE;
  matchSheet(ctx,f,T,shuffle(r,T),(t,x,y,w,h)=>{emoji(ctx,t[0],x+w*0.32,y+h/2,Math.min(w*0.5,h*0.7));if(!neCita())fitTxt(ctx,t[2],x+w*0.75,y+h*0.58,30,w*0.4,'#6d6878','center');},(t,x,y,w,h)=>{txt(ctx,t[1],x+w/2,y+h*0.42,90,'#e53935','center',700);const bs=Math.min(70,h*0.25);for(let k=0;k<3;k++){ctx.save();rrect(ctx,x+w/2-1.6*bs+k*1.1*bs,y+h*0.6,bs,bs,10);ctx.lineWidth=3;ctx.strokeStyle=f.col;ctx.stroke();ctx.restore();}});});

// 12. Zanimanja
const ZAN=[['🧑‍⚕️','🩺'],['🧑‍🍳','🍳'],['🧑‍🏫','📚'],['🧑‍🚒','🧯'],['🧑‍🌾','🚜'],['💇','✂️'],['🧑‍🔧','🔧'],['👮','🚓'],['🧑‍🎨','🎨'],['🧑‍✈️','✈️']];
pidReg('zanimanja','Ja i drugi','Tko što radi? (zanimanja)','Spoji osobu i predmet kojim radi. Nacrtaj tko želiš biti.',[],
 function(ctx,o,r,p){const R=o._raz||3;const T=shuffle(r,ZAN).slice(0,R<=2?4:5);const f=frame(ctx,'pid','Tko što radi?','Spoji osobu s predmetom kojim radi. Dolje nacrtaj što želiš biti kad odrasteš.',p);const f2={...f,bottom:f.bottom-380};
  matchSheet(ctx,f2,T,shuffle(r,T),(t,x,y,w,h)=>emoji(ctx,t[0],x+w/2,y+h/2,Math.min(w,h)*0.66),(t,x,y,w,h)=>emoji(ctx,t[1],x+w/2,y+h/2,Math.min(w,h)*0.55));
  ctx.save();rrect(ctx,M,f.bottom-350,PW-2*M,350,24);ctx.lineWidth=4;ctx.setLineDash([14,10]);ctx.strokeStyle=f.col;ctx.stroke();ctx.restore();emoji(ctx,'✨',M+60,f.bottom-300,60);});

// 13. Stablo kroz godišnja doba
function stablo(ctx,x,y,w,h){ctx.save();ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(x-w*0.07,y+h);ctx.lineTo(x-w*0.05,y+h*0.5);ctx.lineTo(x+w*0.05,y+h*0.5);ctx.lineTo(x+w*0.07,y+h);ctx.closePath();ctx.stroke();
  const cy=y+h*0.32;const C=[[0,-0.18,0.3],[-0.22,-0.02,0.26],[0.22,-0.02,0.26],[-0.12,0.12,0.24],[0.12,0.12,0.24]];ctx.lineWidth=10;C.forEach(([dx,dy,rr])=>{ctx.beginPath();ctx.arc(x+dx*w,cy+dy*h,rr*w,0,7);ctx.stroke();});C.forEach(([dx,dy,rr])=>{ctx.beginPath();ctx.arc(x+dx*w,cy+dy*h,rr*w,0,7);ctx.fill();});ctx.restore();}
pidReg('stablodoba','Vrijeme','Stablo kroz godišnja doba','Četiri ista stabla: dijete ih oboji i docrta kako izgledaju u proljeće, ljeto, jesen i zimu.',[],
 function(ctx,o,r,p){const f=frame(ctx,'pid','Stablo kroz godišnja doba','Oboji i docrtaj stablo kako izgleda u svako godišnje doba (cvjetovi, plodovi, lišće, snijeg).',p);const D=[['🌸','proljeće','#f8bbd0'],['☀️','ljeto','#fff59d'],['🍂','jesen','#ffcc80'],['❄️','zima','#e1f5fe']];
  const cw=(PW-2*M)/2,rh=(f.bottom-f.top)/2;D.forEach(([e,l,c],i)=>{const x=M+(i%2)*cw,y=f.top+Math.floor(i/2)*rh;ctx.save();rrect(ctx,x+10,y+10,cw-20,rh-20,26);ctx.fillStyle=c+'55';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=c;ctx.stroke();ctx.restore();emoji(ctx,e,x+80,y+80,80);if(!neCita()||true)txt(ctx,l,x+140,y+95,38,INK,'left',700);stablo(ctx,x+cw/2,y+140,cw*0.75,rh-200);});});

// 14. Dan ili noć?
const DANSTV=[['🏫','dan'],['⚽','dan'],['🌞','dan'],['🧺','dan'],['🚌','dan'],['🌻','dan'],['🛌','noc'],['🦉','noc'],['🌙','noc'],['⭐','noc'],['🦇','noc'],['🌃','noc'],['🦔','noc'],['🕯️','noc']];
pidReg('dannoc','Vrijeme','Dan ili noć?','Što se događa danju, a što noću? Oboji sunce ili mjesec. Nacrtaj svoj dan i svoju noć.',[],
 function(ctx,o,r,p){const f=frame(ctx,'pid','Dan ili noć?','Je li to danju ili noću? Oboji sunce ili mjesec ispod slike. Dolje nacrtaj što radiš danju i što noću.',p);const it=shuffle(r,DANSTV).slice(0,8);const cols=4,gw=(PW-2*M)/cols,gh=300;
  it.forEach(([e],i)=>{const x=M+(i%cols)*gw,y=f.top+Math.floor(i/cols)*gh;card(ctx,x+10,y+8,gw-20,gh-16,f.col,'#fff');emoji(ctx,e,x+gw/2,y+105,150);emoji(ctx,'☀️',x+gw/2-60,y+230,72);emoji(ctx,'🌙',x+gw/2+60,y+230,72);ctx.save();ctx.lineWidth=3;ctx.strokeStyle='#cfc9da';ctx.setLineDash([6,6]);[x+gw/2-60,x+gw/2+60].forEach(cx=>{ctx.beginPath();ctx.arc(cx,y+230,42,0,7);ctx.stroke();});ctx.restore();});
  const y0=f.top+2*gh+30,h=f.bottom-y0;[['☀️','#fff59d'],['🌙','#c5cae9']].forEach(([e,c],i)=>{const x=M+i*(PW-2*M)/2;ctx.save();rrect(ctx,x+10,y0,(PW-2*M)/2-20,h,26);ctx.fillStyle=c+'66';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=c;ctx.stroke();ctx.restore();emoji(ctx,e,x+80,y0+70,80);});});

// ===== DANI U TJEDNU: puno različitih listića =====
// a) Gusjenica dana
pidReg('gusjenica','Vrijeme','Gusjenica dana u tjednu','Gusjenica od 7 kolutića: upiši dane koji nedostaju, oboji vikend. Nepismeni: brojevi i boje dana.',[],
 function(ctx,o,r,p){const R=o._raz||3;const cit=!neCita();const f=frame(ctx,'pid','Gusjenica dana u tjednu',cit?'Upiši dane koji nedostaju. Oboji kolutiće vikenda žuto.':'Svaki kolutić je jedan dan. Oboji ih redom bojama iz ključa. Vikend oboji žuto.',p);
  const hide=new Set(shuffle(r,[0,1,2,3,4,5,6]).slice(0,R<=2?2:R<=3?3:5));const W=PW-2*M,rr=Math.min(W/16,150);const pts=[...Array(7).keys()].map(i=>[M+rr*1.6+i*(W-rr*3.2)/6.6,f.top+330+Math.sin(i*1.1)*60]);
  ctx.save();ctx.lineWidth=6;ctx.strokeStyle=INK;const hx=pts[6][0]+rr*1.6,hy=pts[6][1]-30;ctx.beginPath();ctx.arc(hx,hy,rr*1.05,0,7);ctx.fillStyle='#c5e1a5';ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(hx-20,hy-rr);ctx.lineTo(hx-50,hy-rr*1.6);ctx.moveTo(hx+20,hy-rr);ctx.lineTo(hx+50,hy-rr*1.6);ctx.stroke();ctx.restore();emoji(ctx,'😊',hx,hy,rr*1.3);
  for(let i=6;i>=0;i--){const [x,y]=pts[i];ctx.save();ctx.beginPath();ctx.arc(x,y,rr,0,7);ctx.fillStyle='#fff';ctx.fill();ctx.lineWidth=6;ctx.strokeStyle=INK;ctx.stroke();ctx.restore();txt(ctx,String(i+1),x,y+rr*0.25,rr*0.7,'#cfc9da','center',700);}
  const y0=f.top+620;if(cit){const rh=(f.bottom-y0)/7;DANI7.forEach((d,i)=>{const y=y0+i*rh;txt(ctx,(i+1)+'.',M+40,y+rh*0.62,40,INK,'left',700);ctx.save();ctx.beginPath();ctx.arc(M+140,y+rh/2,24,0,7);ctx.fillStyle=DANI_BOJ[i];ctx.fill();ctx.restore();if(hide.has(i))wline(ctx,M+200,PW-M-40,y+rh*0.75);else txt(ctx,d,M+200,y+rh*0.65,48,INK,'left',400);});}
  else{const kw=(PW-2*M)/7;DANI7.forEach((d,i)=>{const x=M+i*kw;ctx.save();ctx.beginPath();ctx.arc(x+kw/2,y0+80,48,0,7);ctx.fillStyle=DANI_BOJ[i];ctx.fill();ctx.restore();txt(ctx,String(i+1),x+kw/2,y0+98,50,INK,'center',700);emoji(ctx,i<5?'🏫':'🏡',x+kw/2,y0+200,90);});
   const yb=y0+300;ctx.save();rrect(ctx,M,yb,PW-2*M,f.bottom-yb,24);ctx.lineWidth=4;ctx.setLineDash([12,10]);ctx.strokeStyle=f.col;ctx.stroke();ctx.restore();emoji(ctx,'🏡',M+70,yb+70,80);emoji(ctx,'✏️',M+160,yb+70,60);}});

// b) Moj tjedan (dnevnik)
pidReg('mojtjedan','Vrijeme','Moj tjedan','Tjedni dnevnik: za svaki dan označi školu ili kuću, vrijeme i nacrtaj što si radio.',[],
 function(ctx,o,r,p){const f=frame(ctx,'pid','Moj tjedan','Za svaki dan: oboji 🏫 ili 🏡, oboji kakvo je bilo vrijeme i nacrtaj nešto što si radio.',p);const rh=(f.bottom-f.top)/7,lw=360;
  DANI7.forEach((d,i)=>{const y=f.top+i*rh;ctx.save();rrect(ctx,M,y+6,PW-2*M,rh-12,18);ctx.fillStyle=DANI_BOJ[i]+'40';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=DANI_BOJ[i];ctx.stroke();ctx.restore();
   txt(ctx,(i+1)+'.',M+30,y+rh*0.6,40,INK,'left',700);txt(ctx,d,M+90,y+rh*0.6,36,INK,'left',700);
   emoji(ctx,'🏫',M+lw+30,y+rh/2,80);emoji(ctx,'🏡',M+lw+120,y+rh/2,80);['☀️','🌧️','❄️'].forEach((e,k)=>emoji(ctx,e,M+lw+230+k*80,y+rh/2,66));
   ctx.save();rrect(ctx,M+lw+470,y+18,PW-2*M-lw-490,rh-36,14);ctx.fillStyle='#fff';ctx.fill();ctx.lineWidth=3;ctx.setLineDash([10,8]);ctx.strokeStyle='#b9b4c3';ctx.stroke();ctx.restore();});});

// c) Kotač dana
pidReg('kotacdana','Vrijeme','Kotač dana u tjednu','Kotač od 7 dijelova: oboji dane, označi vikend i odgovori: koliko dana ima tjedan, koliko idem u školu?',[],
 function(ctx,o,r,p){const cit=!neCita();const f=frame(ctx,'pid','Kotač dana u tjednu','Oboji svaki dio kotača drugom bojom. Vikend označi 🏡. Prebroji i upiši.',p);const cx=PW/2,cy=f.top+560,R=520;
  for(let i=0;i<7;i++){const a0=-Math.PI/2+i*2*Math.PI/7,a1=a0+2*Math.PI/7;ctx.save();ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,R,a0,a1);ctx.closePath();ctx.fillStyle=i===0&&!cit?DANI_BOJ[0]+'66':'#fff';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.stroke();ctx.restore();
   const am=(a0+a1)/2;txt(ctx,String(i+1),cx+Math.cos(am)*R*0.82,cy+Math.sin(am)*R*0.82+18,52,INK,'center',700);if(cit)fitTxt(ctx,DANI7[i],cx+Math.cos(am)*R*0.55,cy+Math.sin(am)*R*0.55+12,36,R*0.42,INK,'center');else emoji(ctx,i<5?'🏫':'🏡',cx+Math.cos(am)*R*0.55,cy+Math.sin(am)*R*0.55,110);}
  ctx.save();ctx.beginPath();ctx.arc(cx,cy,90,0,7);ctx.fillStyle='#fff';ctx.fill();ctx.lineWidth=5;ctx.stroke();ctx.restore();emoji(ctx,'📅',cx,cy,100);
  const y0=cy+R+60,rh=(f.bottom-y0)/3;[['📅','Koliko dana ima tjedan?'],['🏫','Koliko dana idem u školu?'],['🏡','Koliko dana traje vikend?']].forEach(([e,t],i)=>{const y=y0+i*rh;emoji(ctx,e,M+60,y+rh/2,80);if(cit)txt(ctx,t,M+130,y+rh/2+14,40,INK,'left',700);else{emoji(ctx,'❓',M+160,y+rh/2,60);}answerBox(ctx,PW-M-140,y+rh/2-55,110,f.col);});});

// d) Vlak: jučer, danas, sutra
pidReg('jucerdanas','Vrijeme','Jučer, danas, sutra (vlak)','Vlak s tri vagona: danas je zadan, upiši jučer i sutra. Čitači: dani riječima; ostali: brojevima dana.',[],
 function(ctx,o,r,p){const cit=!neCita();const f=frame(ctx,'pid','Jučer, danas, sutra',cit?'U srednji vagon piše DANAS. Upiši koji je dan bio JUČER, a koji će biti SUTRA.':'Srednji vagon je DANAS. Upiši broj dana koji je bio jučer i koji će biti sutra.',p);
  const n=4,rh=(f.bottom-f.top)/n;for(let i=0;i<n;i++){const y=f.top+i*rh;const d=ri(r,1,5);const ww=(PW-2*M-200)/3,wh=Math.min(rh-110,200);
   emoji(ctx,'🚂',M+90,y+wh/2+40,170);[['jučer',d-1],['danas',d],['sutra',d+1]].forEach(([l,k],j)=>{const x=M+200+j*ww;ctx.save();rrect(ctx,x+10,y+30,ww-20,wh,20);ctx.fillStyle=j===1?DANI_BOJ[k]+'88':'#fff';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.stroke();ctx.restore();
    [x+ww*0.25,x+ww*0.75].forEach(cx=>{ctx.save();ctx.beginPath();ctx.arc(cx,y+30+wh+18,22,0,7);ctx.fillStyle='#555';ctx.fill();ctx.restore();});txt(ctx,l,x+ww/2,y+30+wh+75,30,'#6d6878','center',700);
    if(j===1)txt(ctx,cit?DANI7[k]:String(k+1),x+ww/2,y+30+wh/2+20,cit?Math.min(52,ww/7):90,INK,'center',700);else if(cit)wline(ctx,x+40,x+ww-40,y+30+wh*0.7);else answerBox(ctx,x+ww/2-55,y+30+wh/2-55,110,f.col);});}});

// e) Dani po redu (raspremješteni)
pidReg('danipored','Vrijeme','Poredaj dane u tjednu','Dani su ispremiješani: upiši redni broj. Pitanja: koji je dan prvi, koji je dan vikend.',[],
 function(ctx,o,r,p){const cit=!neCita();const f=frame(ctx,'pid','Poredaj dane u tjednu',cit?'Dani su se ispremiješali. Upiši koji je dan po redu (1–7). Oboji vikend.':'Pogledaj boje dana u ključu. Upiši broj dana u kućicu.',p);
  const ord=shuffle(r,[0,1,2,3,4,5,6]);const rh=(f.bottom-f.top-260)/7;if(!cit){const kw=(PW-2*M)/7;DANI7.forEach((d,i)=>{const x=M+i*kw;ctx.save();ctx.beginPath();ctx.arc(x+kw/2,f.top+70,46,0,7);ctx.fillStyle=DANI_BOJ[i];ctx.fill();ctx.restore();txt(ctx,String(i+1),x+kw/2,f.top+88,46,INK,'center',700);emoji(ctx,i<5?'🏫':'🏡',x+kw/2,f.top+170,70);});}
  const y0=cit?f.top:f.top+260;const rh2=(f.bottom-y0)/7;ord.forEach((k,i)=>{const y=y0+i*rh2;ctx.save();rrect(ctx,M+200,y+8,PW-2*M-420,rh2-16,20);ctx.fillStyle=cit?'#fff':DANI_BOJ[k]+'aa';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=f.col;ctx.stroke();ctx.restore();
   if(cit)txt(ctx,DANI7[k],PW/2,y+rh2*0.62,Math.min(56,rh2*0.4),INK,'center',700);else emoji(ctx,k<5?'🏫':'🏡',PW/2,y+rh2/2,rh2*0.55);const bs=Math.min(110,rh2-30);answerBox(ctx,PW-M-bs-30,y+rh2/2-bs/2,bs,f.col);});});

// ===== Istražujem sliku iz priče (Pospanko slikovnice) =====
pidReg('slikaistrazi','Istraživanje','Istražujem sliku iz priče','Velika slika iz Jurkovih slikovnica: dan ili noć, godišnje doba, gdje je, koje životinje vidiš, koliko ih je.',[],
 function(ctx,o,r,p){const f=frame(ctx,'pid','Istražujem sliku','Dobro pogledaj sliku. Oboji krug uz točan odgovor. Prebroji životinje i nacrtaj što bi još moglo biti na slici.',p);
  const s=typeof pospPick==='function'?pospPick({_raz:o._raz},r):null;const w=PW-2*M,h=w*0.5625;if(s){pospLoad(s.id);pospFrame(ctx,s.id,ri(r,0,s.f-1),M,f.top,w,h,f.col);}else{ctx.save();rrect(ctx,M,f.top,w,h,24);ctx.fillStyle='#eef3fb';ctx.fill();ctx.restore();txt(ctx,'Slika se učitava s web adrese.',PW/2,f.top+h/2,36,'#8a8496','center',700);}
  let y=f.top+h+40;const rows=[['🕐',['☀️','🌙']],['📅',['🌸','☀️','🍂','❄️']],['📍',['🌲','🏡','🌊','🌼']],['🐾',null]];const rh=(f.bottom-y)/rows.length;
  rows.forEach(([q,opts],i)=>{const yy=y+i*rh;ctx.save();rrect(ctx,M,yy+6,PW-2*M,rh-12,20);ctx.fillStyle=f.col+(i%2?'10':'1c');ctx.fill();ctx.restore();emoji(ctx,q,M+70,yy+rh/2,80);
   if(opts)opts.forEach((e,k)=>{const x=M+260+k*290;emoji(ctx,e,x,yy+rh/2,85);krugBoje(ctx,x+90,yy+rh/2,26,INK,true);});else{['🐰','🦔','🐻','🦊'].forEach((e,k)=>{const x=M+240+k*300;emoji(ctx,e,x,yy+rh/2,80);answerBox(ctx,x+60,yy+rh/2-45,90,f.col);});}});});

(function(){const ids=['ciklus','staniste','pokrov','stojede','biljkadijelovi','tanjur','redoslijed','otpad','odjeca','pokus','hitne','zanimanja','stablodoba','dannoc','gusjenica','mojtjedan','kotacdana','jucerdanas','danipored','slikaistrazi'];
  if(typeof JURKO_MODE!=='undefined'&&JURKO_MODE)ids.forEach(k=>{if(GENS[k])GENS[k].cat='svijet';});if(typeof wrapAllGens==='function')wrapAllGens();})();
