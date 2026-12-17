// ===================== DORADE 5: predškola – što manje pisanja riječi (oboji / izreži i zalijepi) =====================
// Vrijedi samo za Jurka (predškola). U Prvašima ostaju verzije s pisanjem.
(function(){if(typeof GENS==='undefined')return;const JM=typeof JURKO_MODE!=='undefined'&&JURKO_MODE;if(!JM)return;
const W0=()=>PW-2*M;
const D7=['PONEDJELJAK','UTORAK','SRIJEDA','ČETVRTAK','PETAK','SUBOTA','NEDJELJA'];
const DB=['#ff8a80','#ffb74d','#fff176','#aed581','#81d4fa','#ce93d8','#f48fb1'];
function rbox(ctx,x,y,w,h,rad,fill,stroke,lw,dash){ctx.save();rrect(ctx,x,y,w,h,rad);if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.lineWidth=lw||4;if(dash)ctx.setLineDash(dash);ctx.strokeStyle=stroke;ctx.stroke();}ctx.restore();}
function circ(ctx,x,y,rad,fill,stroke,lw){ctx.save();ctx.beginPath();ctx.arc(x,y,rad,0,7);if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.lineWidth=lw||4;ctx.strokeStyle=stroke;ctx.stroke();}ctx.restore();}
function V(ctx,key,x,y,w,h){const im=(typeof jkImg==='function')?jkImg(key):null;if(!im)return false;const s=Math.min(w/im.width,h/im.height);const iw=im.width*s,ih=im.height*s;ctx.drawImage(im,x+(w-iw)/2,y+(h-ih)/2,iw,ih);return true;}
function fitSize(ctx,s,size,maxW){ctx.save();ctx.font=`700 ${size}px ${FONT}`;const w=ctx.measureText(s).width;ctx.restore();return w>maxW?size*maxW/w:size;}
// bijela „pilula” s imenom: dijete je oboji
function pill(ctx,x,y,w,h,label,fill){rbox(ctx,x,y,w,h,Math.min(h/2,30),fill||'#fff',INK,4);fitTxt(ctx,label,x+w/2,y+h*0.5+Math.min(h*0.42,40)*0.36,Math.min(h*0.42,40),w-26,INK,'center');}
// mjesto za lijepljenje
function slot(ctx,x,y,w,h){rbox(ctx,x,y,w,h,14,'#fbfaff','#9d97ab',3,[12,9]);fitTxt(ctx,'ZALIJEPI',x+w/2,y+h/2+9,24,w-20,'#d3cedc','center');}
// zona za rezanje na dnu lista; vraća y gdje počinje
function cutH(n,cols,ph){return 76+Math.ceil(n/cols)*(ph+22)+10;}
function cutZone(ctx,f,labels,pw,ph,cols){const H=cutH(labels.length,cols,ph);const y0=f.bottom-H;
 ctx.save();ctx.setLineDash([16,10]);ctx.lineWidth=3;ctx.strokeStyle='#8a8496';ctx.beginPath();ctx.moveTo(M,y0+8);ctx.lineTo(PW-M,y0+8);ctx.stroke();ctx.restore();
 rbox(ctx,M+20,y0-16,330,48,24,'#fff',null);txt(ctx,'✂ IZREŽI I ZALIJEPI',M+34,y0+18,28,'#6d6878','left',700);
 const gx=(W0()-cols*pw)/(cols+1);labels.forEach((l,i)=>{const c=i%cols,rr=Math.floor(i/cols);const x=M+gx+c*(pw+gx),y=y0+60+rr*(ph+22);
  ctx.save();ctx.setLineDash([10,8]);ctx.lineWidth=3;ctx.strokeStyle='#6d6878';ctx.strokeRect(x,y,pw,ph);ctx.restore();fitTxt(ctx,l,x+pw/2,y+ph*0.5+Math.min(ph*0.44,44)*0.36,Math.min(ph*0.44,44),pw-24,INK,'center');});
 return y0;}
function dayStrip(ctx,top,h){const cw=W0()/7;D7.forEach((d,i)=>{rbox(ctx,M+i*cw+4,top,cw-8,h,18,DB[i]);fitTxt(ctx,d,M+i*cw+cw/2,top+h*0.62,30,cw-20,INK,'center');});return top+h+30;}
function izbor(r,k,bez){const ost=shuffle(r,[0,1,2,3,4,5,6].filter(x=>x!==k&&!(bez||[]).includes(x))).slice(0,2);return shuffle(r,[k,...ost]);}
function primjer(ctx,x,y){rbox(ctx,x,y,150,40,20,'#fff3c4');txt(ctx,'PRIMJER',x+75,y+29,24,'#8a6d00','center',700);}
function setOpts(id,key,opts,def){const g=GENS[id];if(!g)return;const p=(g.params||[]).find(q=>q.key===key);if(p){p.opts=opts;if(def)p.def=def;}}

// ---------- red s izborom: PRIJE/JUČER… – DAN – POSLIJE/SUTRA… (oboji pravi dan)
function redIzbora(ctx,r,x,y,w,h,cols,k,primj,f){const cw=w/cols.length;
 cols.forEach(([lab,d],q)=>{const cx=x+q*cw;fitTxt(ctx,lab,cx+cw/2,y+42,30,cw-20,d===0?INK:'#6d6878','center');
  if(d===0){const bh=Math.min(150,h*0.42);rbox(ctx,cx+10,y+h/2-bh/2+20,cw-20,bh,24,DB[k],INK,3);fitTxt(ctx,D7[k],cx+cw/2,y+h/2+20+16,Math.min(50,bh*0.4),cw-44,INK,'center');}
  else{const ok=(k+d+7)%7;const ch=izbor(r,ok,[k]);const ph=Math.min(96,(h-80)/3-12);ch.forEach((c,j)=>pill(ctx,cx+14,y+66+j*(ph+12),cw-28,ph,D7[c],primj&&c===ok?DB[c]:null));}
  if(q<cols.length-1){ctx.save();ctx.fillStyle='#b9b4c3';ctx.beginPath();const ax=cx+cw,ay=y+h/2+20;ctx.moveTo(ax-8,ay-14);ctx.lineTo(ax+8,ay);ctx.lineTo(ax-8,ay+14);ctx.fill();ctx.restore();}});}

// 1. DANI U TJEDNU – oboji dan prije i poslije
if(GENS.dani){const g=GENS.dani;g.desc='PRIJE – DAN – POSLIJE: dijete oboji dan koji je bio prije i dan koji dolazi poslije (bojom s trake). Bez pisanja.';
 g.draw=function(ctx,o,r,p){const f=frame(ctx,'svijet','Dani u tjednu','Pročitaj ili poslušaj dan u sredini. Lijevo oboji dan koji je bio PRIJE, desno dan koji dolazi POSLIJE. Boje su kao na traci.',p);let top=f.top;if(o.pomoc!=='ne')top=dayStrip(ctx,top,90);
  const n=4,bh=(f.bottom-top)/n;const ks=shuffle(r,[0,1,2,3,4,5,6]);for(let i=0;i<n;i++){const y=top+i*bh;card(ctx,M,y+6,W0(),bh-12,f.col,i%2?'#fff':f.col+'08');if(i===0)primjer(ctx,PW-M-180,y-12);
   redIzbora(ctx,r,M+10,y+6,W0()-20,bh-12,[['PRIJE',-1],['DAN',0],['POSLIJE',1]],ks[i],i===0,f);}};}

// 2. JUČER, DANAS, SUTRA – oboji (lako, srednje) ili izreži i zalijepi (teško)
if(GENS.jucerdanas){const g=GENS.jucerdanas;g.desc='Danas je zadan imenom. Dijete oboji koji je dan bio JUČER, a koji je SUTRA; teže: i PREKJUČER i PREKOSUTRA; najteže: izreži i zalijepi dane. Bez pisanja.';
 setOpts('jucerdanas','tezina',[['lako','Jučer – danas – sutra (oboji)'],['srednje','+ prekjučer i prekosutra (oboji)'],['tesko','Izreži i zalijepi dane']],'lako');
 g.draw=function(ctx,o,r,p){const t=o.tezina||'lako';const f=frame(ctx,'svijet','Jučer, danas, sutra',t==='tesko'?'Pročitaj koji je dan DANAS. Izreži dane s dna lista i zalijepi ih na pravo mjesto.':'Pročitaj ili poslušaj koji je dan DANAS. Oboji dan koji je bio prije i dan koji dolazi poslije.',p);let top=dayStrip(ctx,f.top,90);
  const C5=[['PREKJUČER',-2],['JUČER',-1],['DANAS',0],['SUTRA',1],['PREKOSUTRA',2]];const ks=shuffle(r,[0,1,2,3,4,5,6]);
  if(t==='tesko'){const cw=W0()/5,pw=Math.floor(cw-34),ph=96;const labs=[];const rows=2;const zt=f.bottom-cutH(8,5,ph);const bh=(zt-top-30)/rows;
   for(let i=0;i<rows;i++){const y=top+i*bh,k=ks[i];card(ctx,M,y+6,W0(),bh-12,f.col,i%2?'#fff':f.col+'08');
    C5.forEach(([lab,d],q)=>{const cx=M+q*cw;fitTxt(ctx,lab,cx+cw/2,y+56,28,cw-20,d===0?INK:'#6d6878','center');if(d===0){rbox(ctx,cx+10,y+bh/2-50,cw-20,110,22,DB[k],INK,3);fitTxt(ctx,D7[k],cx+cw/2,y+bh/2+18,40,cw-40,INK,'center');}else{slot(ctx,cx+(cw-pw)/2,y+bh/2-ph/2+6,pw,ph);labs.push(D7[(k+d+7)%7]);}});}
   cutZone(ctx,f,shuffle(r,labs),pw,ph,5);return;}
  const cols=t==='lako'?C5.slice(1,4):C5;const n=t==='lako'?4:3;const bh=(f.bottom-top)/n;
  for(let i=0;i<n;i++){const y=top+i*bh;card(ctx,M,y+6,W0(),bh-12,f.col,i%2?'#fff':f.col+'08');if(i===0)primjer(ctx,PW-M-180,y-12);redIzbora(ctx,r,M+10,y+6,W0()-20,bh-12,cols,ks[i],i===0,f);}};}

// 3. GUSJENICA – oboji kolutiće / oboji dan koji nedostaje / izreži i zalijepi
if(GENS.gusjenica){const g=GENS.gusjenica;g.desc='Gusjenica od 7 kolutića. Lako: oboji kolutiće bojama dana. Srednje: oboji dan koji nedostaje. Teško: izreži i zalijepi dane. Bez pisanja.';
 setOpts('gusjenica','tezina',[['lako','Oboji kolutiće bojama dana'],['srednje','Oboji dan koji nedostaje (3)'],['tesko','Izreži i zalijepi dane']],'srednje');
 g.draw=function(ctx,o,r,p){const t=o.tezina||'srednje';const f=frame(ctx,'svijet','Gusjenica dana u tjednu',t==='lako'?'Pročitaj ili poslušaj imena dana. Oboji svaki kolutić bojom njegova dana s trake.':t==='tesko'?'Glava je PONEDJELJAK. Izreži dane s dna lista i zalijepi ih redom.':'Glava je PONEDJELJAK. Gdje je upitnik, oboji dan koji tu ide.',p);
  let top=f.top;if(t==='lako')top=dayStrip(ctx,top,90);const hide=new Set(t==='lako'?[]:t==='tesko'?[1,2,3,4,5,6]:shuffle(r,[1,2,3,4,5,6]).slice(0,3));
  const pw=Math.floor((W0()-80)/3),ph=96;const bot=t==='tesko'?f.bottom-cutH(6,3,ph)-20:f.bottom;const rh=(bot-top)/7;const R0=Math.min(rh*0.42,95);const xs=M+60+2*R0+80;
  for(let i=0;i<7;i++){const y=top+rh*(i+0.5);const cx=M+60+R0+((i%2)?40:0);circ(ctx,cx,y,R0,t==='lako'||hide.has(i)?'#fff':DB[i],INK,5);
   if(i===0){ctx.save();ctx.fillStyle=INK;ctx.strokeStyle=INK;ctx.lineWidth=4;[[-0.35,-0.15],[0.35,-0.15]].forEach(([u,v])=>{ctx.beginPath();ctx.arc(cx+u*R0,y+v*R0,R0*0.1,0,7);ctx.fill();});ctx.beginPath();ctx.arc(cx,y+R0*0.15,R0*0.35,0.2,Math.PI-0.2);ctx.stroke();[[-0.4,-1.3],[0.4,-1.3]].forEach(([u])=>{ctx.beginPath();ctx.moveTo(cx+u*R0*0.6,y-R0*0.85);ctx.lineTo(cx+u*R0,y-1.3*R0);ctx.stroke();});ctx.restore();}
   else txt(ctx,hide.has(i)&&t==='srednje'?'?':String(i+1),cx,y+R0*0.25,R0*0.7,INK,'center',700);
   const lw=PW-M-xs;if(!hide.has(i)){fitTxt(ctx,D7[i],xs+10,y+22,62,lw-20,INK,'left');}
   else if(t==='tesko')slot(ctx,xs,y-ph/2,pw,ph);
   else{const ch=izbor(r,i,[0]);const w3=(lw-30)/3;ch.forEach((c,j)=>pill(ctx,xs+j*(w3+15),y-Math.min(48,rh*0.3),w3,Math.min(96,rh*0.6),D7[c]));}}
  if(t==='tesko')cutZone(ctx,f,shuffle(r,[1,2,3,4,5,6].map(i=>D7[i])),pw,ph,3);};}

// 4. KOTAČ DANA – oboji kotač / oboji dan koji nedostaje / izreži i zalijepi u kotač
if(GENS.kotacdana){const g=GENS.kotacdana;g.desc='Kotač od 7 dijelova. Lako: oboji svaki dio bojom dana. Srednje: za dio s upitnikom oboji pravi dan. Teško: izreži i zalijepi dane u kotač. Bez pisanja.';
 setOpts('kotacdana','tezina',[['lako','Oboji kotač bojama dana'],['srednje','Oboji dan koji nedostaje (3)'],['tesko','Izreži i zalijepi dane u kotač']],'srednje');
 g.draw=function(ctx,o,r,p){const t=o.tezina||'srednje';const f=frame(ctx,'svijet','Kotač dana u tjednu','Tjedan se vrti u krug: poslije NEDJELJE opet dolazi PONEDJELJAK. '+(t==='lako'?'Oboji svaki dio kotača bojom tog dana s trake.':t==='tesko'?'Izreži dane s dna lista i zalijepi ih u prazne dijelove kotača.':'Za svaki dio s upitnikom oboji dan koji tu ide.'),p);
  let top=f.top;if(t==='lako')top=dayStrip(ctx,top,90);const hide=t==='lako'?[]:t==='tesko'?[1,2,3,4,5,6]:shuffle(r,[1,2,3,4,5,6]).slice(0,3).sort((a,b)=>a-b);const hs=new Set(hide);
  const H=f.bottom-top;let R0,below;if(t==='srednje'){below=3*130+140;}else if(t==='tesko'){below=0;}else below=140;
  let pw=0,ph=0;if(t==='tesko'){R0=Math.min(W0()/2-20,(H-60)/2);for(let k=0;k<6;k++){pw=Math.floor(R0*0.6);ph=Math.floor(R0*0.15);const need=2*R0+60+cutH(6,3,ph)+20;if(need<=H)break;R0-=30;}}else R0=Math.min(W0()/2-20,(H-below)/2-20);
  const cx=PW/2,cy=top+R0+20;
  for(let i=0;i<7;i++){const a0=-Math.PI/2+i*2*Math.PI/7-Math.PI/7,a1=a0+2*Math.PI/7;ctx.save();ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,R0,a0,a1);ctx.closePath();ctx.fillStyle=(t==='lako'||hs.has(i))?'#fff':DB[i]+'cc';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.stroke();ctx.restore();
   const am=(a0+a1)/2;let rot=am;if(Math.cos(am)<-0.01)rot+=Math.PI;if(Math.abs(Math.cos(am))<0.01)rot=-Math.PI/2;
   if(hs.has(i)&&t==='srednje'){circ(ctx,cx+Math.cos(am)*R0*0.6,cy+Math.sin(am)*R0*0.6,R0*0.13,'#fff',INK,4);txt(ctx,'?',cx+Math.cos(am)*R0*0.6,cy+Math.sin(am)*R0*0.6+R0*0.06,R0*0.16,INK,'center',700);}
   else{ctx.save();ctx.translate(cx+Math.cos(am)*R0*0.58,cy+Math.sin(am)*R0*0.58);ctx.rotate(rot);if(hs.has(i))slot(ctx,-pw/2,-ph/2,pw,ph);else{const S=fitSize(ctx,D7[i],R0*0.12,R0*0.62);txt(ctx,D7[i],0,S*0.35,S,INK,'center',700);}ctx.restore();}
   txt(ctx,String(i+1),cx+Math.cos(am)*R0*0.88,cy+Math.sin(am)*R0*0.88+14,36,'#6d6878','center',700);}
  circ(ctx,cx,cy,R0*0.2,'#fff',INK,5);fitTxt(ctx,'TJEDAN',cx,cy+12,36,R0*0.36,INK,'center');
  if(t==='tesko'){cutZone(ctx,f,shuffle(r,hide.map(i=>D7[i])),pw,ph,3);return;}
  let y=cy+R0+40;if(t==='srednje'){hide.forEach(i=>{circ(ctx,M+40,y+55,34,'#fff',INK,4);txt(ctx,String(i+1),M+40,y+68,34,INK,'center',700);const ch=izbor(r,i,[0]);const w3=(W0()-130)/3;ch.forEach((c,j)=>pill(ctx,M+110+j*(w3+10),y+8,w3,94,D7[c]));y+=130;});}
  txt(ctx,'Koliko dana ima tjedan?',M,y+70,40,INK,'left',700);answerBox(ctx,M+520,y+10,90,f.col);};}

// 5. POREDAJ DANE – izreži i zalijepi redom
if(GENS.danipored){const g=GENS.danipored;g.desc='Dani su se ispremiješali: dijete izreže imena dana i zalijepi ih redom, od ponedjeljka do nedjelje. Bez pisanja.';
 g.draw=function(ctx,o,r,p){const f=frame(ctx,'svijet','Dani su se ispremiješali','Izreži dane s dna lista. Zalijepi ih redom: prvi je PONEDJELJAK. Pomaže ti traka s bojama.',p);let top=dayStrip(ctx,f.top,90);
  const pw=Math.floor((W0()-60)/2),ph=116;const zt=f.bottom-cutH(7,2,ph);const rh=Math.min(165,(zt-top-30)/7);const sx=M+(W0()-pw)/2+40;
  for(let i=0;i<7;i++){const y=top+i*rh;circ(ctx,sx-70,y+ph/2,34,DB[i],INK,3);txt(ctx,String(i+1),sx-70,y+ph/2+13,34,INK,'center',700);if(i===0){rbox(ctx,sx,y,pw,ph,14,'#fff',INK,3);fitTxt(ctx,D7[0],sx+pw/2,y+ph/2+16,44,pw-30,INK,'center');}else slot(ctx,sx,y,pw,ph);}
  cutZone(ctx,f,shuffle(r,[1,2,3,4,5,6].map(i=>D7[i])),pw,ph,2);};}

// 6. Slika + ime: izreži i zalijepi (zanimanja, osjećaji)
function slikaIme(ctx,r,f,keys,names,pref,IW){const pw=Math.floor((W0()-80)/3),ph=100;const zt=f.bottom-cutH(keys.length,3,ph)-20;const rh=(zt-f.top)/keys.length;
 keys.forEach((k,i)=>{const y=f.top+i*rh;card(ctx,M,y+6,W0(),rh-12,f.col,i%2?'#fff':f.col+'08');V(ctx,pref+k,M+24,y+16,IW,rh-32);slot(ctx,M+IW+120,y+rh/2-ph/2,pw,ph);});
 cutZone(ctx,f,shuffle(r,keys.map(k=>names[k])),pw,ph,3);}
const ZAN=['VATROGASAC','LIJEČNICA','POLICAJAC','HITNA POMOĆ','ODGOJITELJICA','PEKAR','POLJOPRIVREDNIK','KUHARICA','ZUBAR','FRIZERKA','POŠTAR','GRAĐEVINAR'];
const LICA=['SRETAN','TUŽAN','LJUT','UPLAŠEN','IZNENAĐEN','UMORAN','MIRAN','UZBUĐEN','ZABRINUT','SRAMEŽLJIV','PONOSAN','DOSADNO MI JE'];
[['zanimanja2','Zanimanja','Pogledaj sliku. Reci tko je to i što radi. Izreži imena s dna lista i zalijepi ih uz pravu sliku.',ZAN,'jk_v_zanim_',300],
 ['osjecajilica','Osjećaji','Pogledaj lice. Pokaži taj osjećaj i ti! Izreži imena osjećaja i zalijepi ih uz pravo lice.',LICA,'jk_v_lica_',260]].forEach(([id,tit,ins,N,pref,IW])=>{const g=GENS[id];if(!g)return;const orig=g.draw;
 const pp=(g.params||[]).find(q=>q.key==='vrsta');if(pp)pp.opts=pp.opts.map(([v,l])=>v==='imena'?[v,'Izreži i zalijepi ime']:[v,l]);g.desc=g.desc.replace(/[Oo]crtaj ime[^.]*\./,'Izreži i zalijepi ime uz sliku.');
 g.draw=function(ctx,o,r,p){if(o.vrsta!=='imena')return orig.call(this,ctx,o,r,p);const f=frame(ctx,'svijet',tit,ins,p);slikaIme(ctx,r,f,shuffle(r,[...Array(12).keys()]).slice(0,6),N,pref,IW);};});

// 7. STABLO KROZ GODIŠNJA DOBA – izreži i zalijepi ime
if(GENS.stablodoba){const g=GENS.stablodoba;const orig=g.draw;setOpts('stablodoba','vrsta',[['imena','Izreži i zalijepi ime godišnjeg doba'],['spoji','Spoji stablo i godišnje doba']],'imena');g.desc='Isto stablo u proljeće, ljeto, jesen i zimu. Dijete izreže i zalijepi ime godišnjeg doba ili spaja stablo i doba. Bez pisanja.';
 g.draw=function(ctx,o,r,p){if(o.vrsta==='spoji')return orig.call(this,ctx,o,r,p);const D=['PROLJEĆE','LJETO','JESEN','ZIMA'],C=['#fde7f3','#e2f6e4','#ffe9d6','#e3f2fd'];
  const f=frame(ctx,'svijet','Stablo kroz godišnja doba','Pogledaj kako se stablo mijenja. Izreži imena godišnjih doba i zalijepi ih ispod pravog stabla.',p);const pw=Math.floor((W0()-100)/4),ph=96;const zt=f.bottom-cutH(4,4,ph)-20;const cw=W0()/2,rh=(zt-f.top)/2;
  const mix=shuffle(r,[0,1,2,3]);mix.forEach((s,i)=>{const x=M+(i%2)*cw,y=f.top+Math.floor(i/2)*rh;rbox(ctx,x+10,y+10,cw-20,rh-20,26,'#fff','#cfc9da',3);V(ctx,'jk_v_stabla_'+s,x+30,y+26,cw-60,rh-ph-80);slot(ctx,x+cw/2-pw/2,y+rh-ph-36,pw,ph);});
  cutZone(ctx,f,shuffle(r,D),pw,ph,4);};}

// 8. VJETAR – umjesto pitanja s crtama: oboji što obući
if(GENS.brigazdravlje){const g=GENS.brigazdravlje;const orig=g.draw;
 g.draw=function(ctx,o,r,p){if(o.vrsta!=='vjetar')return orig.call(this,ctx,o,r,p);const f=frame(ctx,'svijet','Puše jak vjetar','Pogledaj obje slike. Tko je dobro obučen za vjetrovit dan? Oboji lice. Dolje oboji što ćeš obući kad puše jak vjetar.',p);const H=(f.bottom-f.top)*0.58;const cw=W0()/2;
  [8,9].forEach((k,i)=>{const x=M+i*cw;card(ctx,x+10,f.top,cw-20,H,f.col,'#fff');V(ctx,'jk_v_zdrav_'+k,x+30,f.top+20,cw-60,H-170);
   [[true,-90],[false,90]].forEach(([h,dx])=>{const X=x+cw/2+dx,Y=f.top+H-80;circ(ctx,X,Y,50,'#fff',INK,4);circ(ctx,X-17,Y-10,5,INK);circ(ctx,X+17,Y-10,5,INK);ctx.save();ctx.beginPath();if(h)ctx.arc(X,Y+2,22,0.2,Math.PI-0.2);else ctx.arc(X,Y+30,20,Math.PI+0.3,-0.3);ctx.lineWidth=4;ctx.strokeStyle=INK;ctx.stroke();ctx.restore();});});
  const it=shuffle(r,['🧥','🧣','🧢','🧤','🩳','👙','🩴','🕶️']);let y=f.top+H+30;txt(ctx,'Što ćeš obući kad puše jak vjetar? Oboji.',M,y+40,38,INK,'left',700);const c4=W0()/4,rh=(f.bottom-y-80)/2;
  it.forEach((e,i)=>{const x=M+(i%4)*c4,yy=y+80+Math.floor(i/4)*rh;card(ctx,x+10,yy,c4-20,rh-16,f.col,'#fff');emoji(ctx,e,x+c4/2,yy+rh/2-8,Math.min(150,rh*0.6));});};}

// 9. KRUG GODIŠNJIH DOBA – „Poslije jeseni dolazi:” zaokruži umjesto crte
if(GENS.krugdoba){const g=GENS.krugdoba;const orig=g.draw;g.draw=function(ctx,o,r,p){const ow=window.wline;window.wline=function(c,x1,x2,y){const L=['PROLJEĆE','LJETO','JESEN','ZIMA'];const w=(PW-M-x1-30)/4;L.forEach((l,i)=>pill(c,x1+i*(w+10),y-60,w,80,l));};try{orig.call(this,ctx,o,r,p);}finally{window.wline=ow;}};}

// 10. MOJA OBITELJ – samo crtanje (imena napiše odrasla osoba)
if(GENS.obitelj){const g=GENS.obitelj;g.desc='Okviri za crtanje članova obitelji. Ispod je ime uloge (mama, tata…), bez pisanja.';
 g.draw=function(ctx,o,r,p){const f=frame(ctx,'svijet','Moja obitelj','Nacrtaj članove svoje obitelji. Ako želiš, odrasla osoba može napisati njihova imena.',p);const L=['MAMA','TATA','JA','BRAT ILI SESTRA','BAKA','DJED'];const cw=W0()/2,rh=(f.bottom-f.top)/3;
  L.forEach((l,i)=>{const x=M+(i%2)*cw,y=f.top+Math.floor(i/2)*rh;card(ctx,x+10,y+10,cw-20,rh-20,f.col,'#fff');rbox(ctx,x+cw/2-170,y+rh-90,340,56,28,f.col+'22');fitTxt(ctx,l,x+cw/2,y+rh-50,30,320,INK,'center');});};}

// 11. MOJ DAN U KRUGU – samo crtanje
if(GENS.lentadana){const g=GENS.lentadana;const orig=g.draw;g.draw=function(ctx,o,r,p){const of=window.frame;window.frame=function(c,cat,t,ins,pp){return of.call(this,c,cat,t,String(ins).replace('Upiši ili nacrtaj','Nacrtaj'),pp);};try{orig.call(this,ctx,o,r,p);}finally{window.frame=of;}};}

})();
