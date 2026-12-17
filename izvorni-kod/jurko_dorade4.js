// ===================== DORADE 4: hrana, otpad, sluh, STEM, put po kući, redoslijed, procjena, bojanke po temama =====================
(function(){if(typeof GENS==='undefined')return;
const JM=typeof JURKO_MODE!=='undefined'&&JURKO_MODE;const W0=()=>PW-2*M;const PC=GENS.pokusosjet?GENS.pokusosjet.cat:'pid';
function rbox(ctx,x,y,w,h,rad,fill,stroke,lw,dash){ctx.save();rrect(ctx,x,y,w,h,rad);if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.lineWidth=lw||4;if(dash)ctx.setLineDash(dash);ctx.strokeStyle=stroke;ctx.stroke();}ctx.restore();}
function circ(ctx,x,y,rad,fill,stroke,lw,dash){ctx.save();ctx.beginPath();ctx.arc(x,y,rad,0,7);if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.lineWidth=lw||4;if(dash)ctx.setLineDash(dash);ctx.strokeStyle=stroke;ctx.stroke();}ctx.restore();}
function V(ctx,key,x,y,w,h){const im=(typeof jkImg==='function')?jkImg(key):null;if(!im)return;const s=Math.min(w/im.width,h/im.height);ctx.drawImage(im,x+(w-im.width*s)/2,y+(h-im.height*s)/2,im.width*s,im.height*s);}
const ck=e=>'jk_clip_'+[...e.replace(/️/g,'')].map(c=>c.codePointAt(0).toString(16)).join('_');
function kv(ctx,x,y,s,col){rbox(ctx,x,y,s,s,s*0.2,'#fff',col||INK,4);}
function lice(ctx,x,y,s,happy){circ(ctx,x,y,s/2,'#fff',INK,4);circ(ctx,x-s*0.17,y-s*0.1,s*0.05,INK);circ(ctx,x+s*0.17,y-s*0.1,s*0.05,INK);ctx.save();ctx.beginPath();if(happy)ctx.arc(x,y+s*0.02,s*0.22,0.2,Math.PI-0.2);else ctx.arc(x,y+s*0.3,s*0.2,Math.PI+0.3,-0.3);ctx.lineWidth=4;ctx.strokeStyle=INK;ctx.stroke();ctx.restore();}
const SUBZ=GENS.zdravo?GENS.zdravo.sub:'Zdravlje';

// ---------- 1. ZDRAVA HRANA (više listića)
// zdrave: hrana 0–7 + voće/povrće sličice; manje zdrave: hrana 8–11 + slatkiši
const HZ=[...[0,1,2,3,4,5,6,7].map(k=>['v','jk_v_hrana_'+k,1]),...['🍎','🍌','🍐','🍓','🍇','🥕','🥦','🍉'].map(e=>['c',ck(e),1])],HN=[...[8,9,10,11].map(k=>['v','jk_v_hrana_'+k,0]),...['🍬','🍭','🍩','🍫','🧁','🍦'].map(e=>['c',ck(e),0])];
GENS.zdravahrana2={cat:PC,sub:SUBZ,label:'Zdravo ili ne baš? (hrana)',desc:'Puno crtane hrane: kvačica za zdravo, crtica za manje zdravo; „jedem često – ponekad” (spoji s košaricom); složi zdrav tanjur (izreži i zalijepi).',
 params:[{key:'vrsta',label:'Vrsta',opts:[['kvacica','Kvačica ili crtica'],['cesto','Jedem često ili ponekad?'],['tanjur','Složi zdrav tanjur (izreži)']],def:'kvacica'}],
 draw(ctx,o,r,p){const v=o.vrsta||'kvacica';
  if(v==='tanjur'){const f=frame(ctx,PC,'Moj zdrav tanjur','Izreži hranu dolje. Na tanjur zalijepi ono što je zdravo za tebe. Što ćeš staviti?',p);const pr=Math.min(W0()/2-20,(f.bottom-f.top)*0.28);const cx=PW/2,cy=f.top+pr+20;
   circ(ctx,cx,cy,pr,'#fff','#9aa7b8',8);circ(ctx,cx,cy,pr*0.78,null,'#d5dbe4',4);emoji(ctx,'🍴',cx-pr-60,cy,120);
   const items=shuffle(r,[...shuffle(r,HZ).slice(0,8),...shuffle(r,HN).slice(0,4)]);const top=cy+pr+60,cols=4,rows=3,cw=W0()/cols,rh=(f.bottom-top)/rows;
   items.forEach(([t,key],i)=>{const x=M+(i%cols)*cw,y=top+Math.floor(i/cols)*rh;rbox(ctx,x+8,y+8,cw-16,rh-16,20,'#fff','#9a94a8',3,[12,9]);V(ctx,key,x+24,y+20,cw-48,rh-40);});return;}
  if(v==='cesto'){const f=frame(ctx,PC,'Jedem često ili ponekad?','Zdravu hranu jedemo ČESTO, a slatkiše i grickalice samo PONEKAD. Spoji hranu s pravom košarom.',p);const it=shuffle(r,[...shuffle(r,HZ).slice(0,4),...shuffle(r,HN).slice(0,4)]);const rh=(f.bottom-f.top)/8;const s=Math.min(rh-16,220);
   it.forEach(([t,key],i)=>{const y=f.top+i*rh;rbox(ctx,M,y+6,s+40,rh-12,20,'#fff','#d8d2e2',3);V(ctx,key,M+20,y+12,s,rh-24);endDot(ctx,M+s+80,y+rh/2,f.col);});
   [['ČESTO','#43a047','😊'],['PONEKAD','#fb8c00','🙂']].forEach(([l,c,e],j)=>{const y=f.top+j*(f.bottom-f.top)/2+60,h=(f.bottom-f.top)/2-120;rbox(ctx,PW-M-460,y,460,h,40,c+'22',c,6);emoji(ctx,'🧺',PW-M-230,y+h/2-30,220);txt(ctx,l,PW-M-230,y+h-40,54,c,'center',700);endDot(ctx,PW-M-500,y+h/2,f.col);});return;}
  const f=frame(ctx,PC,'Zdravo ili ne baš?','Pogledaj hranu. Ispod zdrave hrane stavi kvačicu ✓, a ispod hrane koju jedemo samo ponekad povuci crticu —.',p);const it=shuffle(r,[...shuffle(r,HZ).slice(0,8),...shuffle(r,HN).slice(0,4)]);const cols=4,rows=3,cw=W0()/cols,rh=(f.bottom-f.top)/rows;
  it.forEach(([t,key,ok],i)=>{const x=M+(i%cols)*cw,y=f.top+Math.floor(i/cols)*rh;card(ctx,x+8,y+8,cw-16,rh-16,f.col,'#fff');V(ctx,key,x+24,y+24,cw-48,rh-170);kv(ctx,x+cw/2-50,y+rh-130,100,f.col);});
  txt(ctx,'Rješenje: '+it.map(x=>x[2]?'✓':'—').join(' '),PW-M,f.bottom+40,18,'#d0cbd9','right',400);}};

// ---------- 2. RAZVRSTAJ OTPAD (crtani otpad, 4 kante)
const KANTE=[['PAPIR','#1e88e5'],['PLASTIKA I METAL','#fdd835'],['STAKLO','#43a047'],['BIOOTPAD','#8d6e63']];const OTP=[0,0,1,1,2,2,3,3,3,1,1,1];
function kanta(ctx,x,y,w,h,col,lab){ctx.save();ctx.beginPath();ctx.moveTo(x+w*0.08,y+h*0.18);ctx.lineTo(x+w*0.92,y+h*0.18);ctx.lineTo(x+w*0.82,y+h);ctx.lineTo(x+w*0.18,y+h);ctx.closePath();ctx.fillStyle=col;ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.stroke();rrect(ctx,x,y+h*0.06,w,h*0.14,10);ctx.fill();ctx.stroke();ctx.restore();emoji(ctx,'♻️',x+w/2,y+h*0.52,w*0.35);if(lab)fitTxt(ctx,lab,x+w/2,y+h+40,30,w+40,INK,'center');}
GENS.otpad2={cat:PC,sub:GENS.otpad?GENS.otpad.sub:'Okoliš',label:'Razvrstaj otpad (kante)',desc:'Crtani otpad i četiri kante: plava za papir, žuta za plastiku i metal, zelena za staklo, smeđa za biootpad. Oboji krug, spoji s kantom ili izreži i zalijepi.',
 params:[{key:'vrsta',label:'Vrsta',opts:[['oboji','Oboji krug bojom kante'],['spoji','Spoji s kantom'],['izrezi','Izreži i zalijepi u kantu']],def:'oboji'}],
 draw(ctx,o,r,p){const v=o.vrsta||'oboji';
  if(v==='izrezi'){const f=frame(ctx,PC,'Što ide u koju kantu?','Izreži otpad dolje i zalijepi ga na kantu u koju pripada.',p);const kw=W0()/4;KANTE.forEach(([l,c],i)=>kanta(ctx,M+i*kw+20,f.top,kw-40,560,c,l));const it=shuffle(r,[...Array(12).keys()]);const top=f.top+680,cw=W0()/4,rh=(f.bottom-top)/3;
   it.forEach((k,i)=>{const x=M+(i%4)*cw,y=top+Math.floor(i/4)*rh;rbox(ctx,x+8,y+8,cw-16,rh-16,20,'#fff','#9a94a8',3,[12,9]);V(ctx,'jk_v_otpad_'+k,x+24,y+20,cw-48,rh-40);});return;}
  if(v==='spoji'){const f=frame(ctx,PC,'Spoji otpad s kantom','Povuci crtu od svakog otpada do kante u koju ga bacamo.',p);const it=shuffle(r,[...Array(12).keys()]).slice(0,8);const rh=(f.bottom-f.top)/8,s=Math.min(rh-16,200);
   it.forEach((k,i)=>{const y=f.top+i*rh;V(ctx,'jk_v_otpad_'+k,M,y+8,s*1.2,rh-16);endDot(ctx,M+s*1.2+40,y+rh/2,f.col);});const kh=(f.bottom-f.top)/4;KANTE.forEach(([l,c],i)=>{kanta(ctx,PW-M-300,f.top+i*kh+20,260,kh-110,c,l);endDot(ctx,PW-M-340,f.top+i*kh+kh/2-20,f.col);});
   txt(ctx,'Rješenje: '+it.map(k=>KANTE[OTP[k]][0]).join(', '),PW-M,f.bottom+40,16,'#d0cbd9','right',400);return;}
  const f=frame(ctx,PC,'Razvrstaj otpad','Ispod svakog otpada oboji krug bojom kante u koju ga bacamo.',p);const kw=W0()/4;KANTE.forEach(([l,c],i)=>{kanta(ctx,M+i*kw+kw*0.3,f.top,kw*0.4,170,c);fitTxt(ctx,l,M+i*kw+kw/2,f.top+214,26,kw-10,INK,'center');});
  const it=shuffle(r,[...Array(12).keys()]);const top=f.top+250,cols=4,cw=W0()/cols,rh=(f.bottom-top)/3;it.forEach((k,i)=>{const x=M+(i%cols)*cw,y=top+Math.floor(i/cols)*rh;card(ctx,x+8,y+8,cw-16,rh-16,f.col,'#fff');V(ctx,'jk_v_otpad_'+k,x+24,y+20,cw-48,rh-140);circ(ctx,x+cw/2,y+rh-70,48,'#fff',INK,5);});
  txt(ctx,'Rješenje: '+it.map(k=>KANTE[OTP[k]][0]).join(', '),PW-M,f.bottom+40,16,'#d0cbd9','right',400);}};

// ---------- 3. SLUŠAM (osjetilo sluha, pogodi zatvorenih očiju)
const ZV=['zvono','bubanj','pas laje','pijetao kukuriče','auto','kiša','telefon zvoni','gitara','zviždaljka','budilica','beba plače','voda teče'];
GENS.slusam={cat:PC,sub:GENS.osjetila?GENS.osjetila.sub:'Osjetila i zdravlje',label:'Što čujem? (sluh)',desc:'Igra zatvorenih očiju: odrasla osoba oponaša ili pusti zvuk, dijete zaokruži što čuje. Druga vrsta: glasno ili tiho. Treća: tablica „pogodio sam”.',
 params:[{key:'vrsta',label:'Vrsta',opts:[['zaokruzi','Zatvori oči i slušaj (zaokruži)'],['glasno','Glasno ili tiho?'],['tablica','Pokus: pogodi zvuk (tablica)']],def:'zaokruzi'}],
 draw(ctx,o,r,p){const v=o.vrsta||'zaokruzi';
  if(v==='glasno'){const f=frame(ctx,PC,'Glasno ili tiho?','Što je glasno, a što tiho? Oboji veliki zvučnik ako je glasno, a mali ako je tiho.',p);const it=shuffle(r,[...Array(12).keys()]).slice(0,6);const rh=(f.bottom-f.top)/6;
   it.forEach((k,i)=>{const y=f.top+i*rh;card(ctx,M,y+6,W0(),rh-12,f.col,i%2?'#fff':f.col+'08');V(ctx,'jk_v_zvuk_'+k,M+20,y+16,rh*1.3,rh-32);fitTxt(ctx,ZV[k],M+rh*1.3+200,y+rh/2+14,36,340,INK,'center');emoji(ctx,'🔊',PW-M-300,y+rh/2,Math.min(150,rh*0.7));emoji(ctx,'🔈',PW-M-110,y+rh/2,Math.min(80,rh*0.4));});return;}
  if(v==='tablica'){const f=frame(ctx,PC,'Pokus: pogodi zvuk','Zatvori oči. Odrasla osoba napravi zvuk. Što misliš da je? Ako si pogodio, oboji nasmiješeno lice.',p);const it=shuffle(r,[...Array(12).keys()]).slice(0,6);const rh=(f.bottom-f.top-90)/6;
   txt(ctx,'ZVUK',M+150,f.top+56,34,f.col,'center',700);txt(ctx,'MISLIM DA JE…',M+640,f.top+56,34,f.col,'center',700);txt(ctx,'POGODIO?',PW-M-170,f.top+56,34,f.col,'center',700);
   it.forEach((k,i)=>{const y=f.top+90+i*rh;card(ctx,M,y+6,W0(),rh-12,f.col,i%2?'#fff':f.col+'08');V(ctx,'jk_v_zvuk_'+k,M+30,y+16,240,rh-32);rbox(ctx,M+340,y+22,600,rh-44,16,'#fff','#c9c4d3',3,[10,8]);lice(ctx,PW-M-240,y+rh/2,Math.min(100,rh*0.5),true);lice(ctx,PW-M-100,y+rh/2,Math.min(100,rh*0.5),false);});return;}
  const f=frame(ctx,PC,'Zatvori oči i slušaj','Odrasla osoba oponaša ili pusti zvuk. Zatvori oči i slušaj. Zatim otvori oči i zaokruži što si čuo.',p);const cols=3,rows=4,cw=W0()/cols,rh=(f.bottom-f.top)/rows;
  shuffle(r,[...Array(12).keys()]).forEach((k,i)=>{const x=M+(i%cols)*cw,y=f.top+Math.floor(i/cols)*rh;card(ctx,x+8,y+8,cw-16,rh-16,f.col,'#fff');V(ctx,'jk_v_zvuk_'+k,x+24,y+20,cw-48,rh-100);fitTxt(ctx,ZV[k],x+cw/2,y+rh-40,30,cw-40,'#6d6878','center');});}};

// ---------- 4. STEM POKUSI (jedan pokus na listu, krupno)
const ST=[['Balon-raketa','Saznati kako zrak gura balon.',[['🎈','balon'],['🧵','špaga'],['🥤','slamka'],['🩹','selotejp']],['Provuci špagu kroz slamku i zaveži je između dvije stolice.','Napuši balon i ne puštaj ga.','Selotejpom zalijepi balon na slamku.','Pusti balon! Kamo putuje?'],['daleko','blizu']],
 ['Led na suncu i u sjeni','Saznati gdje se led brže topi.',[['🧊','2 kockice leda'],['🍽️','2 tanjurića'],['☀️','sunce']],['Stavi po jednu kockicu leda na tanjurić.','Jedan tanjurić stavi na sunce, drugi u sjenu.','Pričekaj 10 minuta.','Pogledaj: koji se led više otopio?'],['na suncu','u sjeni']],
 ['Duga u sobi','Napraviti dugu pomoću vode i sunca.',[['🥛','čaša vode'],['📄','bijeli papir'],['☀️','sunce']],['Napuni čašu vodom.','Stavi čašu na prozor gdje sija sunce.','Ispod stavi bijeli papir.','Pomiči papir dok ne vidiš dugu!'],['vidim dugu','ne vidim']],
 ['Ribolov magnetom','Saznati što privlači magnet.',[['🧲','magnet na štapu'],['📎','spajalice'],['✂️','ribe od papira']],['Izreži ribe od papira.','Na svaku ribu stavi spajalicu.','Pecaj ribe magnetom.','Koliko si riba upecao?'],['privlači','ne privlači']],
 ['Brodić od papira','Saznati pluta li brodić i koliko tereta nosi.',[['📄','papir'],['🥣','zdjela vode'],['🪙','kovanice']],['Presavij brodić od papira.','Stavi ga u zdjelu vode.','Polako stavljaj kovanice u brodić.','Koliko kovanica nosi prije nego potone?'],['pluta','tone']],
 ['Sjene na zidu','Saznati kako nastaje sjena.',[['🔦','svjetiljka'],['✋','ruke'],['🧱','zid']],['Zamrači sobu.','Upali svjetiljku i usmjeri je na zid.','Ruke stavi između svjetiljke i zida.','Napravi sjenu psa, ptice, zeca!'],['velika sjena','mala sjena']],
 ['Vulkan','Vidjeti što se dogodi kad pomiješamo sodu i ocat.',[['🫙','čaša'],['🧂','soda bikarbona'],['🍶','ocat'],['🎨','boja za hranu']],['Stavi žličicu sode u čašu.','Dodaj kap boje.','Polako ulij malo octa (uz odraslu osobu!).','Što se događa? Čuješ li šuštanje?'],['pjeni se','ništa']],
 ['Celer pije vodu','Saznati kako biljka pije vodu.',[['🥬','celer ili bijeli cvijet'],['🥛','čaša vode'],['🎨','boja za hranu']],['U čašu vode dodaj boju.','Stavi celer u čašu.','Pričekaj do sutra.','Pogledaj listove: jesu li promijenili boju?'],['promijenio boju','nije']]];
GENS.stempokus={cat:PC,sub:GENS.p0_boje?GENS.p0_boje.sub:'Pokusi i STEM izazovi',label:'Mali STEM pokusi (8 pokusa)',desc:'Balon-raketa, led na suncu, duga u sobi, ribolov magnetom, brodić od papira, sjene, vulkan, celer pije vodu. Krupna slika, materijal, koraci, predviđam i vidim.',
 params:[{key:'koji',label:'Pokus',opts:[['nasumicno','Svaki put drugi'],...ST.map((x,i)=>[String(i),x[0]])],def:'nasumicno'}],
 draw(ctx,o,r,p){const i=o.koji&&o.koji!=='nasumicno'?+o.koji:ri(r,0,ST.length-1);const [t,c,mat,k,pv]=ST[i];const f=frame(ctx,PC,t+' (pokus)','Odrasla osoba pročita korake. Prvo predvidi što će se dogoditi, pa napravi pokus i nacrtaj što si vidio.',p);let y=f.top;
  rbox(ctx,M,y,W0(),420,24,'#fff8e1','#ffb300',4);V(ctx,'jk_v_stem_'+i,PW-M-620,y+12,600,396);wrapText(ctx,'🎯 '+c,M+30,y+70,W0()-700,42,54,INK);const mw=(W0()-660)/Math.max(2,mat.length);mat.forEach(([e,n],j)=>{emoji(ctx,e,M+30+mw*(j+0.5),y+260,90);fitTxt(ctx,n,M+30+mw*(j+0.5),y+350,26,mw-10,INK,'center');});y+=450;
  const kh=110;k.forEach((s,j)=>{circ(ctx,M+40,y+kh/2,34,f.col);txt(ctx,String(j+1),M+40,y+kh/2+14,40,'#fff','center',700);wrapText(ctx,s,M+100,y+kh/2+10,W0()-110,36,44,INK);y+=kh;});y+=20;
  txt(ctx,'🤔 Mislim da će:',M,y+40,38,f.col,'left',700);pv.forEach((q,j)=>{const x=M+420+j*440;rbox(ctx,x,y,400,80,40,'#fff',f.col,4);txt(ctx,q,x+200,y+54,36,INK,'center',700);});y+=120;
  rbox(ctx,M,y,W0(),f.bottom-y,24,'#fff','#b9b4c3',4,[12,10]);txt(ctx,'👀 Što sam vidio? Nacrtaj.',M+30,y+50,34,'#6d6878','left',700);}};

// ---------- 5. PUT PO KUĆI i GDJE TO RADIMO
const SOBE=['DNEVNI BORAVAK','KUHINJA','KUPAONICA','SPAVAĆA SOBA','DJEČJA SOBA','HODNIK','VRT','GARAŽA'];
GENS.putkuca={cat:PC,sub:GENS.dom?GENS.dom.sub:'Ja i drugi',label:'Moja kuća: put i prostorije',desc:'Plan kuće od 8 prostorija. Dijete bojicama crta put (npr. od dječje sobe do kupaonice), ili spaja predmet s prostorijom u kojoj ga koristimo.',
 params:[{key:'vrsta',label:'Vrsta',opts:[['put','Nacrtaj put po kući'],['gdje','Gdje to koristimo? (spoji)']],def:'put'}],
 draw(ctx,o,r,p){const v=o.vrsta||'put';
  if(v==='gdje'){const P=[['🛁',2],['🛏',3],['🧸',4],['🍽',1],['📺',0],['🚲',7],['🌷',6],['🪥',2]];const f=frame(ctx,PC,'Gdje to koristimo?','Spoji predmet s prostorijom u kojoj ga najčešće koristimo.',p);const sel=shuffle(r,P).slice(0,5);const rooms=shuffle(r,[...new Set(sel.map(x=>x[1]))]);const rh=(f.bottom-f.top)/5,rh2=(f.bottom-f.top)/rooms.length;
   sel.forEach(([e,k],i)=>{const y=f.top+i*rh;circ(ctx,M+110,y+rh/2,Math.min(100,rh*0.42),'#f6f4fa');emoji(ctx,e,M+110,y+rh/2,Math.min(150,rh*0.6));endDot(ctx,M+250,y+rh/2,f.col);});
   rooms.forEach((k,i)=>{const y=f.top+i*rh2;rbox(ctx,PW-M-560,y+10,560,rh2-20,20,'#fff','#d8d2e2',3);V(ctx,'jk_v_sobe_'+k,PW-M-550,y+20,540,rh2-90);fitTxt(ctx,SOBE[k],PW-M-280,y+rh2-30,32,520,INK,'center');endDot(ctx,PW-M-600,y+rh2/2,f.col);});return;}
  const f=frame(ctx,PC,'Put po mojoj kući','Pogledaj plan kuće. Svaki put nacrtaj drugom bojom: kako ideš iz jedne prostorije u drugu?',p);const ord=[5,0,1,2,3,4,6,7];const cols=4,rows=2,cw=W0()/cols,ch=Math.min(560,(f.bottom-f.top)*0.52)/rows;
  ord.forEach((k,i)=>{const x=M+(i%cols)*cw,y=f.top+Math.floor(i/cols)*ch;rbox(ctx,x+6,y+6,cw-12,ch-12,14,'#fff',INK,5);V(ctx,'jk_v_sobe_'+k,x+16,y+14,cw-32,ch-74);fitTxt(ctx,SOBE[k],x+cw/2,y+ch-24,24,cw-30,INK,'center');if(i%cols<cols-1){rbox(ctx,x+cw-16,y+ch/2-40,32,80,6,'#c58b52',INK,3);}if(i<cols){rbox(ctx,x+cw/2-40,y+ch-16,80,32,6,'#c58b52',INK,3);}});
  const T=shuffle(r,[[4,2],[3,1],[0,6],[5,4],[1,7],[2,0]]).slice(0,4);const BC=['#e53935','#1e88e5','#43a047','#fb8c00'];let y=f.top+rows*ch+40;const th=(f.bottom-y)/4;
  T.forEach(([a,b],i)=>{const yy=y+i*th;circ(ctx,M+30,yy+th/2,26,BC[i]);txt(ctx,'Od:',M+80,yy+th/2+14,34,INK,'left',700);V(ctx,'jk_v_sobe_'+a,M+150,yy+10,200,th-20);txt(ctx,SOBE[a]+'  →  '+SOBE[b],M+380,yy+th/2+14,32,INK,'left',700);V(ctx,'jk_v_sobe_'+b,PW-M-200,yy+10,200,th-20);});}};

// ---------- 6. ŠTO JE PRVO? (priče u slikama)
const PRICE=[['slijed1',0,'Grah raste'],['slijed1',4,'Pile se izleže'],['slijed1',8,'Gradim snjegovića'],['slijed2',0,'Perem ruke']];
GENS.pricaslijed={cat:PC,sub:GENS.redoslijed?GENS.redoslijed.sub:'Osjetila i zdravlje',label:'Što je prvo? (priče u slikama)',desc:'Kratke priče u 4 slike: grah raste, pile se izleže, gradim snjegovića, perem ruke. Upiši 1–4 ili izreži i složi.',
 params:[{key:'vrsta',label:'Vrsta',opts:[['upisi','Upiši 1, 2, 3, 4'],['izrezi','Izreži i složi']],def:'upisi'}],
 draw(ctx,o,r,p){const cut=o.vrsta==='izrezi';const f=frame(ctx,PC,'Što je prvo?',cut?'Izreži sličice i zalijepi ih redom na papir: što je prvo, a što poslije?':'Pogledaj sličice. Što je bilo prvo? Upiši 1, 2, 3, 4 u kućice.',p);const sel=shuffle(r,PRICE).slice(0,3);const rh=(f.bottom-f.top)/3;let sol=[];
  sel.forEach(([s,o0,t],i)=>{const y=f.top+i*rh;txt(ctx,t,M,y+40,36,f.col,'left',700);const mix=shuffle(r,[0,1,2,3]);sol.push(mix.map(q=>q+1).join(''));const cw=W0()/4;mix.forEach((q,j)=>{const x=M+j*cw;if(cut)rbox(ctx,x+8,y+56,cw-16,rh-70,18,'#fff','#9a94a8',3,[12,9]);else card(ctx,x+8,y+56,cw-16,rh-70,f.col,'#fff');V(ctx,'jk_v_'+s+'_'+(o0+q),x+20,y+66,cw-40,rh-(cut?90:200));if(!cut)rbox(ctx,x+cw/2-50,y+rh-124,100,100,20,'#fff',f.col,5,[10,8]);});});
  txt(ctx,'Rješenje: '+sol.join(' / '),PW-M,f.bottom+40,18,'#d0cbd9','right',400);}};

// ---------- 7. PROCIJENI PA PREBROJI (staklenke)
if(GENS.procjena){GENS.procjena.draw=function(ctx,o,r,p){const f=frame(ctx,GENS.procjena.cat,'Procijeni pa prebroji','Pogledaj staklenku. Koliko misliš da ima sličica? Upiši pod MISLIM. Zatim prebroji i upiši pod TOČNO.',p);const E=['🍓','🍎','🐞','🐟','⭐','🍬','🎈','🌰','🍇','🐝'];const H=(f.bottom-f.top)/2;
  for(let i=0;i<2;i++){const y=f.top+i*H;const e=pick(r,E);const n=ri(r,8,20);const jw=W0()*0.55,jh=H-60,jx=M+20,jy=y+20;
   ctx.save();ctx.beginPath();ctx.moveTo(jx+jw*0.2,jy+60);ctx.lineTo(jx+jw*0.2,jy+100);ctx.quadraticCurveTo(jx,jy+130,jx,jy+220);ctx.lineTo(jx,jy+jh-40);ctx.quadraticCurveTo(jx,jy+jh,jx+40,jy+jh);ctx.lineTo(jx+jw-40,jy+jh);ctx.quadraticCurveTo(jx+jw,jy+jh,jx+jw,jy+jh-40);ctx.lineTo(jx+jw,jy+220);ctx.quadraticCurveTo(jx+jw,jy+130,jx+jw*0.8,jy+100);ctx.lineTo(jx+jw*0.8,jy+60);ctx.closePath();ctx.fillStyle='#eef7ff';ctx.fill();ctx.lineWidth=6;ctx.strokeStyle='#7aa7cf';ctx.stroke();ctx.restore();
   rbox(ctx,jx+jw*0.16,jy,jw*0.68,70,16,['#e8553a','#2f7fd1'][i],INK,4);
   const pts=scatterPts(r,n,jx+40,jy+240,jw-80,jh-290,Math.min(120,Math.sqrt((jw-80)*(jh-290)/n)*0.9));pts.forEach(([px,py])=>emoji(ctx,e,px,py,Math.min(96,Math.sqrt((jw-80)*(jh-290)/n)*0.8)));
   const bx=PW-M-460;[['🤔','MISLIM'],['👆','TOČNO']].forEach(([em,l],j)=>{const yy=y+90+j*(H-120)/2;emoji(ctx,em,bx+40,yy+70,80);txt(ctx,l,bx+100,yy+86,44,INK,'left',700);answerBox(ctx,bx+300,yy+10,140,f.col);});
   txt(ctx,String(n),PW-M,y+H-10,18,'#e3dfea','right',400);}};}

// ---------- 8. BOJANKE PO TEMAMA (dodaj u likove iz priča)
const TEME=[['t0','Jež u lišću','jesen'],['t1','Bundeva i miš','jesen'],['t2','Dijete na kiši','jesen'],['t3','Košara gljiva','jesen'],['t4','Snjegović','zima'],['t5','Djeca na sanjkama','zima'],['t6','Božićno drvce','zima'],['t7','Rukavica i kapa','zima'],['t8','Zeko i pisanica','proljece'],['t9','Tulipani i leptir','proljece'],['t10','Ptičje gnijezdo','proljece'],['t11','Košara pisanica','proljece'],['t12','Dvorac od pijeska','ljeto'],['t13','Sladoled','ljeto'],['t14','Sunce i more','ljeto'],['t15','Rak i zvjezdača','ljeto'],['t16','Rođendanska torta','razno'],['t17','Vatrogasno vozilo','razno'],['t18','Raketa','razno'],['t19','Dinosaur','razno']];
if(GENS.bojankalik){const g=GENS.bojankalik;const od=g.draw;const sk=g.params.find(q=>q.key==='skup');[['jesen','Jesen'],['zima','Zima i Božić'],['proljece','Proljeće i Uskrs'],['ljeto','Ljeto'],['razno','Rođendan, vozila, svemir']].forEach(x=>sk.opts.push(x));const lk=g.params.find(q=>q.key==='lik');TEME.forEach(([id,n])=>lk.opts.push(['t_'+id.slice(1),n]));
 g.draw=function(ctx,o,r,p){const tema=['jesen','zima','proljece','ljeto','razno'].includes(o.skup);const isT=o.lik&&o.lik.startsWith('t_');if(!tema&&!isT)return od.call(this,ctx,o,r,p);
  const L=isT?TEME.filter(x=>'t_'+x[0].slice(1)===o.lik):TEME.filter(x=>x[2]===o.skup);const ras=o.raspored||'jedan';const f=frame(ctx,'bojanje','Bojanka','Oboji sliku bojama koje voliš. Pazi da ne izađeš iz crta!',p);const H=f.bottom-f.top;
  if(ras==='jedan'||isT){const X=pick(r,L);V(ctx,'jk_bw_'+X[0],M,f.top,W0(),H-80);txt(ctx,X[1],PW/2,f.bottom-20,44,'#b9b4c3','center',700);return;}
  const n=ras==='dva'?2:4;const ids=shuffle(r,L).slice(0,n);const cols=n===2?1:2,cw=W0()/cols,rh=H/2;ids.forEach((X,i)=>{const x=M+(i%cols)*cw,y=f.top+Math.floor(i/cols)*rh;rbox(ctx,x+8,y+8,cw-16,rh-16,30,null,f.col+'55',4);V(ctx,'jk_bw_'+X[0],x+30,y+30,cw-60,rh-110);txt(ctx,X[1],x+cw/2,y+rh-36,32,'#b9b4c3','center',700);});};}

if(typeof wrapAllGens==='function')wrapAllGens();
})();
// ---------- 9. PREDŠKOLA: bez dijela „Za odgojitelje” (to ostaje za učitelje u 1. razredu)
(function(){if(typeof GENS==='undefined')return;const JM=typeof JURKO_MODE!=='undefined'&&JURKO_MODE;
 if(JM){['p0_dlan','p0_snijeg'].forEach(id=>{if(GENS[id]){GENS[id].cat='bojanje';GENS[id].sub='Likovne radionice';}});
  Object.keys(GENS).forEach(id=>{if(GENS[id].cat==='nastava')delete GENS[id];});
  try{const i=CATS.findIndex(c=>c[0]==='nastava');if(i>=0)CATS.splice(i,1);window.dodajNastavu=function(){};}catch(e){}
  try{const G=window.GRUPE;if(G)Object.values(G).forEach(arr=>{if(Array.isArray(arr))arr.forEach(c=>{if(Array.isArray(c)&&Array.isArray(c[1]))c[1]=c[1].filter(id=>GENS[id]);});});}catch(e){}}
 else{['lik','tzk','glazba'].forEach(k=>{const g=GENS['radionica_'+k];if(g){g.sub='Radionice za učitelje';g.desc='Gotova radionica za razred: cilj, materijal, koraci i ideja kako je produžiti.';}});}
})();
