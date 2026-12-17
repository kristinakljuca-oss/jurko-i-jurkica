// ===== Jurko: velika baza riječi i nove vrste listića (slova, brojke, više–manje) =====

// ---------- 1. Proširena baza riječi (sličica + slogovi se računaju sami) ----------
const MORE_WORDS=[['anđeo','😇'],['astronaut','👨‍🚀'],['avokado','🥑'],['baka','👵'],['beba','👶'],['brokula','🥦'],['bubanj','🥁'],['bor','🎄'],['balerina','🩰'],['bočica','🍼'],['bumbar','🐝'],['bilježnica','📓'],['baterija','🔋'],['brada','🧔'],
 ['cvrčak','🦗'],['crkva','⛪'],['cesta','🛣️'],['cigla','🧱'],['čaj','🍵'],['čekić','🔨'],['čamac','🛶'],['čarobnjak','🧙'],['češnjak','🧄'],['čestitka','💌'],
 ['djed','👴'],['duga','🌈'],['dijete','🧒'],['dar','🎁'],['dinja','🍈'],['dlan','🤚'],['duh','👻'],['djevojčica','👧'],['dječak','👦'],['džip','🚙'],['džungla','🌴'],['đak','🧑‍🎓'],['euro','💶'],
 ['flomaster','🖍️'],['fotelja','🛋️'],['film','🎬'],['gol','🥅'],['gusjenica','🐛'],['grad','🏙️'],['gorila','🦍'],['golub','🕊️'],['gusar','🏴‍☠️'],['glazba','🎵'],
 ['hrčak','🐹'],['hokej','🏒'],['hotel','🏨'],['hrast','🌳'],['igla','🪡'],['igračka','🧸'],['jakna','🧥'],['jelen','🦌'],['jednorog','🦄'],['jedrilica','⛵'],['jastog','🦞'],
 ['kamion','🚚'],['kava','☕'],['keks','🍪'],['klokan','🦘'],['koala','🐨'],['kocka','🎲'],['kist','🖌️'],['kosa','💇‍♀️'],['krokodil','🐊'],['kutija','📦'],['kauboj','🤠'],['kraljica','👸'],['kralj','🤴'],['kamen','🪨'],['krafna','🍩'],['kokica','🍿'],['kada','🛁'],['kaktus','🌵'],['kifla','🥐'],['kuka','🪝'],['kobasica','🌭'],
 ['lama','🦙'],['lonac','🍲'],['lutka','🪆'],['lokomotiva','🚂'],['labud','🦢'],['lješnjak','🌰'],['luka','⚓'],['ljestve','🪜'],
 ['mama','👩'],['mak','🌺'],['mlijeko','🥛'],['motor','🏍️'],['mašna','🎀'],['mikrofon','🎤'],['mobitel','📱'],['mač','🗡️'],['muha','🪰'],['mandarina','🍊'],['medalja','🏅'],['most','🌉'],['more','🌊'],['metla','🧹'],
 ['noga','🦵'],['nož','🔪'],['nosorog','🦏'],['novac','💰'],['novine','📰'],['orao','🦅'],['ogledalo','🪞'],['odijelo','👔'],['oluja','⛈️'],['otok','🏝️'],['ogrlica','📿'],
 ['papiga','🦜'],['paun','🦚'],['poklon','🎁'],['princeza','👸'],['pile','🐥'],['pijetao','🐓'],['pero','🪶'],['palma','🌴'],['policajac','👮'],['plaža','🏖️'],['planina','⛰️'],['paprika','🫑'],['palačinka','🥞'],['pomfrit','🍟'],['prst','👆'],['pila','🪚'],['prase','🐷'],
 ['robot','🤖'],['ruka','✋'],['rakun','🦝'],['rođendan','🎂'],['radio','📻'],['ribar','🎣'],
 ['sanjke','🛷'],['sendvič','🥪'],['sapun','🧼'],['svijeća','🕯️'],['semafor','🚦'],['sjekira','🪓'],['skije','🎿'],['stablo','🌳'],['spužva','🧽'],['svemir','🌌'],['sirena','🧜‍♀️'],['sok','🧃'],['sol','🧂'],
 ['šapa','🐾'],['škare','✂️'],['šalica','☕'],['šator','⛺'],['šišmiš','🦇'],['šuma','🌲'],['šampon','🧴'],['škola','🏫'],
 ['tava','🍳'],['truba','🎺'],['tulipan','🌷'],['tanjur','🍽️'],['tata','👨'],['televizor','📺'],['toranj','🗼'],['tuš','🚿'],['tramvaj','🚋'],['tuljan','🦭'],['usta','👄'],
 ['vatra','🔥'],['vještica','🧙‍♀️'],['vila','🧚'],['violina','🎻'],['vjetar','💨'],['vulkan','🌋'],['vaza','🏺'],['vilica','🍴'],['vatrogasac','🧑‍🚒'],['vrabac','🐦'],
 ['zmaj','🐉'],['zmija','🐍'],['zebra','🦓'],['zastava','🚩'],['zvono','🔔'],['zdjela','🥣'],['žlica','🥄'],['žarulja','💡'],['žir','🌰']];
(function(){const have=new Set(BANK.map(b=>b.w));const FIX={astronaut:'as-tro-naut',kauboj:'kau-boj',pijetao:'pije-tao',euro:'eu-ro',radio:'ra-di-o'};MORE_WORDS.forEach(([w,e])=>{if(have.has(w))return;have.add(w);BANK.push({w,e,syl:FIX[w]?FIX[w].split('-'):syllabify(w),g:glasovi(w)});});})();
// više rima i parova riječi
RHYMES.push(['ica2',[['šalica','☕'],['kobasica','🌭'],['gusjenica','🐛'],['vilica','🍴'],['ogrlica','📿']]],['ak2',[['cvrčak','🦗'],['đak','🧑‍🎓'],['dječak','👦'],['mak','🌺']]],['on2',[['mikrofon','🎤'],['šampon','🧴'],['poklon','🎁']]],['or',[['semafor','🚦'],['motor','🏍️'],['bor','🎄']]],
 ['ija',[['zmija','🐍'],['kutija','📦'],['baterija','🔋']]],['uka',[['ruka','✋'],['kuka','🪝'],['luka','⚓']]],['aj',[['čaj','🍵'],['zmaj','🐉'],['tramvaj','🚋']]],['ir2',[['žir','🌰'],['svemir','🌌'],['sir','🧀']]],['uh',[['duh','👻'],['kruh','🍞']]],['ina2',[['planina','⛰️'],['mandarina','🍊'],['violina','🎻']]],['ila',[['vila','🧚'],['pila','🪚'],['gorila','🦍']]]);
MIN_PAIRS.push([['žir','🌰'],['sir','🧀'],'Ž / S'],[['mač','🗡️'],['mak','🌺'],'Č / K'],[['vila','🧚'],['pila','🪚'],'V / P'],[['nož','🔪'],['nos','👃'],'Ž / S'],[['gol','🥅'],['sol','🧂'],'G / S'],[['šapa','🐾'],['kapa','🧢'],'Š / K'],[['kada','🛁'],['vaza','🏺'],'K / V'],[['tata','👨'],['mama','👩'],'T / M'],[['duh','👻'],['kruh','🍞'],'D / KR']);
MIN_PAIRS.splice(MIN_PAIRS.findIndex(p=>p[2]==='K / V'),1);MIN_PAIRS.splice(MIN_PAIRS.findIndex(p=>p[2]==='D / KR'),1);

// ---------- 2. Slova: kombinacija velikog i malog slova ----------
(function(){const p=GENS.slova.params.find(q=>q.key==='vel');p.opts=[['velika','Velika tiskana'],['mala','Mala tiskana'],['oboje','Velika i mala (red po red)'],['kombinacija','Kombinacija Aa u istom redu']];})();
const _lettersCase=lettersCase;
lettersCase=function(L,vel){if(vel==='kombinacija'){const l=L.toLowerCase();return [L[0]+L.slice(1).toLowerCase()===L?L+l:L+l];}return _lettersCase(L,vel);};
GENS.slovaspoji={cat:'pisanje',sub:'Slova',label:'Veliko i malo slovo',desc:'Spoji ili oboji istom bojom veliko i malo tiskano slovo. Svaka nova verzija je drugačija.',
 params:[{key:'slova',label:'Slova',type:'text',def:'A, E, I, O, U, M',hint:'npr. A, B, C ili „sva”'},{key:'raspored',label:'Vrsta',opts:[['nasumicno','Svaki put drugi'],['spoji','Spoji crtom'],['baloni','Baloni u paru'],['kucice','Slovo u kućicu']],def:'nasumicno'}],
 draw(ctx,o,r,p){const L=AGE_LEVEL[o.age];let list=shuffle(r,parseLetters(o.slova,p));const n=Math.min(list.length,[4,5,6,6][L]);list=list.slice(0,Math.max(2,n));const lay=layoutOf(o,r,['spoji','baloni','kucice']);
  const cols=['#ff8fb1','#7cc4ff','#ffd166','#8fd694','#c3a6ff','#ffb074'];
  if(lay==='spoji'){const f=frame(ctx,'pisanje','Veliko i malo slovo','Pročitaj veliko slovo i spoji ga crtom s malim slovom.',p);const right=shuffle(r,list);const rh=(f.bottom-f.top)/list.length;
    list.forEach((Ls,i)=>{const y=f.top+i*rh+rh/2;const R0=Math.min(110,rh*0.4);ctx.save();ctx.beginPath();ctx.arc(M+150,y,R0,0,7);ctx.fillStyle=cols[i%6];ctx.fill();ctx.restore();txt(ctx,Ls,M+150,y+R0*0.42,R0*1.2,INK,'center',700);endDot(ctx,M+150+R0+40,y,f.col);
      const ex=exampleWord(right[i],r);ctx.save();ctx.beginPath();ctx.arc(PW-M-150,y,R0,0,7);ctx.fillStyle='#f6f4fa';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#d8d3e2';ctx.stroke();ctx.restore();txt(ctx,right[i].toLowerCase(),PW-M-150,y+R0*0.32,R0*1.2,INK,'center',700);endDot(ctx,PW-M-150-R0-40,y,f.col);});return;}
  if(lay==='kucice'){const f=frame(ctx,'pisanje','Slovo u kućicu','Na krovu je veliko slovo. Napiši njegovo malo slovo u kućicu i nacrtaj nešto što počinje na to slovo.',p);const c=3,rows=Math.ceil(list.length/c);const cw=(PW-2*M)/c,rh=(f.bottom-f.top)/Math.max(2,rows);
    list.forEach((Ls,i)=>{const cx=M+cw*((i%c)+0.5),y=f.top+Math.floor(i/c)*rh+20;const w=cw-80;ctx.save();ctx.beginPath();ctx.moveTo(cx-w/2-20,y+200);ctx.lineTo(cx,y+20);ctx.lineTo(cx+w/2+20,y+200);ctx.closePath();ctx.fillStyle=cols[i%6];ctx.fill();ctx.lineWidth=6;ctx.strokeStyle=INK;ctx.stroke();ctx.beginPath();ctx.rect(cx-w/2,y+200,w,rh-260);ctx.fillStyle='#fff';ctx.fill();ctx.stroke();ctx.restore();
      txt(ctx,Ls,cx,y+175,120,INK,'center',700);const yt=y+250,yb=y+250+Math.min(170,(rh-330)/2);guideLines(ctx,cx-w/2+20,cx+w/2-20,yt,yb);ctx.save();ctx.beginPath();ctx.arc(cx-w/2+40,(yt+yb)/2,8,0,7);ctx.fillStyle='#2a9d3a';ctx.fill();ctx.restore();
      ctx.save();rrect(ctx,cx-w/2+20,yb+25,w-40,rh-330-(yb-yt)-20,16);ctx.setLineDash([10,8]);ctx.lineWidth=3;ctx.strokeStyle='#cfcadb';ctx.stroke();ctx.restore();});return;}
  const f=frame(ctx,'pisanje','Baloni u paru','Pronađi veliko i malo slovo koje idu zajedno i oboji ih istom bojom.',p);
  card(ctx,M,f.top,PW-2*M,f.bottom-f.top-260,f.col,'#f4fbff');const items=shuffle(r,list.flatMap(Ls=>[Ls,Ls.toLowerCase()]));const pts=scatterPts(r,items.length,M+40,f.top+40,PW-2*M-80,f.bottom-f.top-420,230);
  items.forEach((s,i)=>{if(!pts[i])return;const [x,y]=pts[i];ctx.save();ctx.beginPath();ctx.moveTo(x,y+95);ctx.quadraticCurveTo(x+(r()-0.5)*60,y+170,x+(r()-0.5)*30,y+230);ctx.lineWidth=3;ctx.strokeStyle='#9a96a3';ctx.stroke();ctx.beginPath();ctx.ellipse(x,y,82,98,0,0,7);ctx.fillStyle='#fff';ctx.fill();ctx.lineWidth=6;ctx.strokeStyle=INK;ctx.stroke();ctx.beginPath();ctx.moveTo(x-12,y+96);ctx.lineTo(x+12,y+96);ctx.lineTo(x,y+112);ctx.closePath();ctx.stroke();ctx.restore();txt(ctx,s,x,y+34,96,INK,'center',700);});
  const ky=f.bottom-170;txt(ctx,'Boje:',M,ky+20,34,INK,'left',700);list.forEach((Ls,i)=>{const x=M+160+i*((PW-2*M-160)/list.length);ctx.save();ctx.beginPath();ctx.arc(x+30,ky+8,30,0,7);ctx.fillStyle=cols[i%6];ctx.fill();ctx.restore();txt(ctx,Ls+' '+Ls.toLowerCase(),x+75,ky+22,40,INK,'left',700);});}};

// ---------- 3. Brojke: „sve i svašta” sa slučajnim zadacima ----------
function tenFrame(ctx,x,y,cell,col){for(let k=0;k<10;k++){ctx.save();rrect(ctx,x+(k%5)*cell,y+Math.floor(k/5)*cell,cell-6,cell-6,10);ctx.lineWidth=4;ctx.strokeStyle=col;ctx.stroke();ctx.restore();}}
const NUM_SECTIONS={
 skupine:{h:360,draw(ctx,f,y,h,n,ics,r){sectionTitle(ctx,`Zaokruži skupinu u kojoj je ${n}`,M,y+34,f.col);const opts=shuffle(r,[n,...shuffle(r,[...Array(10)].map((_,k)=>k+1).filter(v=>v!==n)).slice(0,2)]);const cw=(PW-2*M)/3;
   opts.forEach((v,i)=>{card(ctx,M+i*cw+10,y+60,cw-20,h-80,f.col);const pts=scatterPts(r,v,M+i*cw+30,y+80,cw-60,h-120,v>6?80:105);pts.forEach(([px,py])=>emoji(ctx,ics[i%ics.length],px,py,v>6?62:84));});}},
 pronadi:{h:330,draw(ctx,f,y,h,n,ics,r){sectionTitle(ctx,`Pronađi i zaokruži sve brojke ${n}`,M,y+34,f.col);const digs=[];const cnt=6+ri(r,0,3);for(let i=0;i<22;i++)digs.push(i<cnt?n:pick(r,[...Array(10)].map((_,k)=>k).filter(v=>v!==n)));
   shuffle(r,digs).forEach((d,i)=>{const c=i%11,rw=Math.floor(i/11);const cx=M+60+c*(PW-2*M-120)/10,cy=y+120+rw*120+(c%2)*16;ctx.save();ctx.beginPath();ctx.arc(cx,cy,50,0,7);ctx.fillStyle=['#fff3d6','#e7f3ff','#ffe8ec','#e8f7ee'][i%4];ctx.fill();ctx.restore();txt(ctx,String(d),cx,cy+25,70,INK,'center',700);});}},
 zvjezdice:{h:250,draw(ctx,f,y,h,n,ics,r){const shapes=['zvjezdica','srca','krugova'];const k=pick(r,[0,2]);sectionTitle(ctx,`Oboji ${n} ${k===0?(n===1?'zvjezdicu':n<5?'zvjezdice':'zvjezdica'):(n===1?'krug':n<5?'kruga':'krugova')}`,M,y+34,f.col);
   const tot=10;const step=(PW-2*M)/tot;for(let q=0;q<tot;q++){const cx=M+step*(q+0.5),cy=y+150;if(k===0)star5(ctx,cx,cy,Math.min(62,step*0.45),null,INK);else{ctx.beginPath();ctx.arc(cx,cy,Math.min(55,step*0.4),0,7);ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.stroke();}}}},
 nacrtaj:{h:300,draw(ctx,f,y,h,n,ics,r){const what=pick(r,[['krug','kruga','krugova'],['cvijet','cvijeta','cvjetova'],['balon','balona','balona'],['sunce','sunca','sunaca']]);sectionTitle(ctx,`Nacrtaj ${n} ${n===1?what[0]:n<5?what[1]:what[2]}`,M,y+34,f.col);
   ctx.save();rrect(ctx,M,y+60,PW-2*M,h-80,30);ctx.setLineDash([16,12]);ctx.lineWidth=4;ctx.strokeStyle=f.col+'99';ctx.stroke();ctx.restore();}},
 dopuni:{h:280,draw(ctx,f,y,h,n,ics,r){if(n<2)return NUM_SECTIONS.zvjezdice.draw(ctx,f,y,h,n,ics,r);const k=ri(r,1,n-1);const ic=pick(r,ics);sectionTitle(ctx,`Nacrtaj još toliko da ih bude ${n}`,M,y+34,f.col);const step=Math.min(140,(PW-2*M)/Math.max(n,6));
   for(let q=0;q<n;q++){const cx=M+step*(q+0.5),cy=y+165;if(q<k)emoji(ctx,ic,cx,cy,step*0.75);else{ctx.save();rrect(ctx,cx-step*0.42,cy-step*0.42,step*0.84,step*0.84,16);ctx.setLineDash([10,8]);ctx.lineWidth=4;ctx.strokeStyle=f.col;ctx.stroke();ctx.restore();}}}},
 kockica:{h:280,draw(ctx,f,y,h,n,ics,r){if(n>6||n<1)return NUM_SECTIONS.okvir.draw(ctx,f,y,h,n,ics,r);sectionTitle(ctx,`Zaokruži kockicu s ${n} ${n===1?'točkicom':'točkica'}`,M,y+34,f.col);const opts=shuffle(r,[n,...shuffle(r,[1,2,3,4,5,6].filter(v=>v!==n)).slice(0,3)]);
   opts.forEach((v,i)=>diceFace(ctx,v,M+(PW-2*M)*(i+0.5)/4,y+165,170,f.col));}},
 okvir:{h:300,draw(ctx,f,y,h,n,ics,r){const nn=Math.min(n,10);sectionTitle(ctx,`Oboji ${nn} ${nn===1?'kućicu':nn<5?'kućice':'kućica'} u okviru`,M,y+34,f.col);tenFrame(ctx,M+40,y+70,110,f.col);emoji(ctx,pick(r,ics),M+760,y+180,140);txt(ctx,'= '+nn,M+870,y+215,100,f.col,'left',700);}},
 crta:{h:250,draw(ctx,f,y,h,n,ics,r){sectionTitle(ctx,`Gdje je ${n}? Zaokruži na crti`,M,y+34,f.col);const top=n>10?20:10;const yy=y+150;ctx.save();ctx.lineWidth=6;ctx.strokeStyle=INK;ctx.beginPath();ctx.moveTo(M,yy);ctx.lineTo(PW-M,yy);ctx.stroke();ctx.restore();
   const st=Math.max(0,Math.min(n-ri(r,2,6),top-10));const step=(PW-2*M-40)/11;for(let k=0;k<=10;k++){const x=M+20+step*(k+0.5);ctx.beginPath();ctx.moveTo(x,yy-18);ctx.lineTo(x,yy+18);ctx.lineWidth=6;ctx.strokeStyle=INK;ctx.stroke();txt(ctx,String(st+k),x,yy+78,52,INK,'center',700);}
   emoji(ctx,pick(r,ics),M+20+step*0.5,yy-60,70);}},
 susjedi:{h:260,draw(ctx,f,y,h,n,ics,r){sectionTitle(ctx,`Koji broj je prije, a koji poslije ${n}?`,M,y+34,f.col);const cx=PW/2,cy=y+165;['🏠','🏠','🏠'].forEach((e,i)=>{const x=cx+(i-1)*330;ctx.save();ctx.beginPath();ctx.moveTo(x-140,cy-40);ctx.lineTo(x,cy-130);ctx.lineTo(x+140,cy-40);ctx.closePath();ctx.fillStyle=['#a7d8ff','#ffe08a','#ffb3c1'][i];ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.stroke();ctx.beginPath();ctx.rect(x-120,cy-40,240,130);ctx.fillStyle='#fff';ctx.fill();ctx.stroke();ctx.restore();
   if(i===1)txt(ctx,String(n),x,cy+65,100,f.col,'center',700);else answerBox(ctx,x-55,cy-30,110,f.col);});}}
};
(function(){const old=GENS.brojke.draw;const vp=GENS.brojke.params.find(q=>q.key==='vrsta');vp.opts=[['redovi','Redovi za pisanje'],['svasta','Sve i svašta (1 brojka, svaki put drugi zadaci)'],['niz','Dopuni niz brojeva']];
 GENS.brojke.draw=function(ctx,o,r,p){if(o.vrsta!=='svasta')return old.call(this,ctx,o,r,p);const nums=brojkeList(o);const page=o._page||0;const L=AGE_LEVEL[o.age];const ics=shuffle(r,iconsOf(o));const n=nums[page]??nums[0];
  const f=frame(ctx,'pisanje',`Brojka ${n}`,pick(r,[`Upoznaj brojku ${n}! Riješi zadatke i piši.`,`Igrajmo se s brojkom ${n}!`,`Brojka ${n} je danas tvoja prijateljica.`]),p);let y=f.top+10;
  // gornji dio: brojka za bojanje + sličice
  const big=r()<0.5;card(ctx,M,y,big?520:440,560,f.col,f.col+'0d');hollowText(ctx,String(n),M+(big?260:220),y+440,470,f.col,big?440:380);txt(ctx,'Oboji me!',M+(big?260:220),y+530,30,'#8a8496','center',700);
  const rx=M+(big?560:480),rw=PW-M-rx;const ic=pick(r,ics);sectionTitle(ctx,pick(r,[`${n} kao…`,`Prebroji: ${n}`,`Ovo je ${n}`]),rx,y+40,f.col);
  if(n>0){const isz=n===1?230:n<=3?170:n<=6?130:100;const pts=scatterPts(r,n,rx+20,y+70,rw-40,330,isz*1.12);pts.forEach(([px,py])=>emoji(ctx,ic,px,py,isz));}else txt(ctx,'nula – ništa!',rx+rw/2,y+240,60,GREY,'center',700);
  const words=['nula','jedan','dva','tri','četiri','pet','šest','sedam','osam','devet','deset'];if(n<=10){const W=words[n].toUpperCase();let hh=96;let ww=sfWidth(W,hh,0.22);if(ww>rw-60){hh*=(rw-60)/ww;ww=rw-60;}const yb=y+540,yt=yb-hh;guideLines(ctx,rx+20,PW-M,yt,yb);sfTrace(ctx,W,rx+rw/2-ww/2,yb,hh,null,0.22);}
  y+=600;
  // nasumični zadaci
  const pool=shuffle(r,Object.keys(NUM_SECTIONS).filter(k=>!(L<2&&k==='susjedi')&&!(n===0&&['skupine','dopuni','prsti','kockica'].includes(k))));const PR=Math.max(2,Math.min(6,+o.pisiRedova||4));const rowsH=PR*235+70;let avail=f.bottom-y-rowsH;
  for(const k of pool){const s=NUM_SECTIONS[k];if(s.h<=avail){s.draw(ctx,f,y,s.h,n,ics,r);y+=s.h+10;avail-=s.h+10;}if(avail<240)break;}y+=Math.max(0,(avail-10)*0.0);
  sectionTitle(ctx,`Piši brojku ${n}`,M,y+30,f.col);const rows=PR;const rh=(f.bottom-y-60)/rows;const lvl=slozenostOf(o);
  for(let i=0;i<rows;i++){const yt=y+60+i*rh+rh*0.18,yb=y+60+(i+1)*rh-rh*0.12;letterRow(ctx,String(n),M+150,PW-M,yt,yb,f.col,i===0?1:0,99,ics[i%ics.length],'',rowPattern(lvl,i));}};
 GENS.brojke.params.find(q=>q.key==='vrsta').def='svasta';
 const vi=GENS.brojke.params.findIndex(q=>q.key==='vrsta');GENS.brojke.params.splice(vi+1,0,{key:'pisiRedova',label:'Redovi za pisanje (sve i svašta)',opts:[2,3,4,5,6].map(n=>[String(n),String(n)]),def:'4'},{key:'slozenost',label:'Složenost pisanja',opts:[['dob','Prema dobi'],['lako','Lako: sve po točkicama'],['srednje','Srednje: točkice nestaju'],['tesko','Teže: samo početak, dalje samo']],def:'dob'});})();

// ---------- 4. Više – manje: puno novih vrsta ----------
(function(){const old=GENS.usporedi.draw;const rp=GENS.usporedi.params.find(q=>q.key==='raspored');
 rp.opts=[['nasumicno','Svaki put drugi'],['parovi','Dvije skupine'],['tornjevi','Tornjevi od kockica'],['kartice','Kartice više/manje'],['najvise','Najviše i najmanje'],['nacrtaj','Nacrtaj više, manje, jednako'],['brojevi','Koji je broj veći?'],['velicina','Veće i manje'],['duljina','Duže i kraće'],['vaga','Vaga: teže i lakše']];
 GENS.usporedi.desc='Puno vrsta: skupine, tornjevi, najviše/najmanje, nacrtaj, brojevi, veće–manje, duže–kraće, vaga.';
 GENS.usporedi.draw=function(ctx,o,r,p){const L=AGE_LEVEL[o.age];const all=['parovi','tornjevi','kartice','najvise','nacrtaj','velicina','duljina','vaga',...(L>=1?['brojevi']:[])];const lay=layoutOf(o,r,all);
  if(['parovi','tornjevi','kartice'].includes(lay))return old.call(this,ctx,Object.assign({},o,{raspored:lay}),r,p);
  const max=rangeFor(o);const ic=shuffle(r,iconsOf(o));
  if(lay==='najvise'){const f=frame(ctx,'racunanje','Najviše ili najmanje?','Pročitaj oznaku u redu i zaokruži skupinu u kojoj ima NAJVIŠE ili NAJMANJE.',p);const n=5,rh=(f.bottom-f.top)/n;
    for(let i=0;i<n;i++){const y=f.top+i*rh;const most=r()<0.5;chip(ctx,most?'NAJVIŠE':'NAJMANJE',M,y+50,most?'#e8553a':'#2f7fd1',28);const vals=shuffle(r,[...Array(max)].map((_,k)=>k+1)).slice(0,3);const cw=(PW-2*M)/3;
      vals.forEach((v,k)=>{card(ctx,M+k*cw+8,y+70,cw-16,rh-90,f.col,k%2?'#fff':f.col+'08');const pts=scatterPts(r,v,M+k*cw+24,y+82,cw-48,rh-114,max>5?82:100);pts.forEach(([px,py])=>emoji(ctx,ic[i%ic.length],px,py,max>5?66:84));});}return;}
  if(lay==='nacrtaj'){const f=frame(ctx,'racunanje','Nacrtaj!','Pogledaj sličice. Nacrtaj u praznu kućicu koliko piše: jedan više, jedan manje ili jednako.',p);const n=5,rh=(f.bottom-f.top)/n;
    for(let i=0;i<n;i++){const y=f.top+i*rh;const v=ri(r,2,Math.min(max,6));const task=pick(r,L<1?['jednako','više']:['jednako','više','manje']);const lab={jednako:'JEDNAKO',više:'JEDAN VIŠE',manje:'JEDAN MANJE'}[task];
      card(ctx,M,y+10,620,rh-20,f.col,f.col+'08');iconGroup(ctx,ic[i%ic.length],v,M+310,y+rh/2,560,rh*0.7,v>5?80:100);chip(ctx,lab,M+650,y+rh/2+12,{jednako:'#2e9b57',više:'#e8553a',manje:'#2f7fd1'}[task],28);
      ctx.save();rrect(ctx,PW-M-480,y+16,480,rh-32,24);ctx.setLineDash([14,10]);ctx.lineWidth=4;ctx.strokeStyle=f.col;ctx.stroke();ctx.restore();}return;}
  if(lay==='brojevi'){const f=frame(ctx,'racunanje',L>=3?'Veće, manje, jednako':'Koji je broj veći?',L>=3?'Upiši znak <, > ili = između brojeva.':'Zaokruži veći broj u svakom paru. Pomozi si brojevnom crtom.',p);
    const top=Math.max(10,max);const yy=f.top+70;ctx.save();ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.beginPath();ctx.moveTo(M,yy);ctx.lineTo(PW-M,yy);ctx.stroke();ctx.restore();for(let k=0;k<=10;k++){const x=M+20+(PW-2*M-40)*k/10;txt(ctx,String(Math.round(k*top/10)),x,yy+60,40,INK,'center',700);ctx.beginPath();ctx.moveTo(x,yy-14);ctx.lineTo(x,yy+14);ctx.lineWidth=5;ctx.stroke();}
    const cols=2,rows=5,cw=(PW-2*M)/cols,rh=(f.bottom-f.top-170)/rows;for(let i=0;i<10;i++){const x=M+(i%cols)*cw,y=f.top+170+Math.floor(i/cols)*rh;let a=ri(r,0,top),b=ri(r,0,top);if(L<3)while(a===b)b=ri(r,0,top);card(ctx,x+10,y+10,cw-20,rh-20,f.col,(i%4<2)?'#fff':f.col+'08');
      [a,b].forEach((v,k)=>{const cx=x+cw*(k?0.78:0.22);ctx.save();ctx.beginPath();ctx.arc(cx,y+rh/2,Math.min(80,rh*0.36),0,7);ctx.fillStyle=['#ffe8ec','#e7f3ff'][k];ctx.fill();ctx.restore();txt(ctx,String(v),cx,y+rh/2+34,96,INK,'center',700);});
      if(L>=3)answerBox(ctx,x+cw/2-50,y+rh/2-50,100,f.col);else emoji(ctx,'🐊',x+cw/2,y+rh/2,80);}return;}
  if(lay==='velicina'){const f=frame(ctx,'racunanje','Veće i manje','Pročitaj oznaku: zaokruži NAJVEĆU ili NAJMANJU sličicu u redu.',p);const n=6,rh=(f.bottom-f.top)/n;
    for(let i=0;i<n;i++){const y=f.top+i*rh;const big=r()<0.5;chip(ctx,big?'NAJVEĆI':'NAJMANJI',M,y+48,big?'#e8553a':'#2f7fd1',26);const k=L<1?3:4;const sizes=shuffle(r,[0.35,0.55,0.75,1].slice(4-k));const cw=(PW-2*M)/k;const e=ic[i%ic.length];
      sizes.forEach((s,q)=>emoji(ctx,e,M+cw*(q+0.5),y+rh*0.58,rh*0.62*s));}return;}
  if(lay==='duljina'){const f=frame(ctx,'racunanje','Duže i kraće','Pročitaj oznaku: oboji NAJDUŽU ili NAJKRAĆU olovku (vrpcu, vlak).',p);const n=4,rh=(f.bottom-f.top)/n;
    for(let i=0;i<n;i++){const y=f.top+i*rh;const long=r()<0.5;chip(ctx,long?'NAJDUŽA':'NAJKRAĆA',M,y+50,long?'#e8553a':'#2f7fd1',26);const lens=shuffle(r,[0.35,0.55,0.75,1]).slice(0,L<1?3:4);const kind=pick(r,['olovka','vrpca','vlak']);
      lens.forEach((ln,q)=>{const yy=y+100+q*((rh-120)/lens.length);const x0=M+40,w=(PW-2*M-80)*ln;const hh=Math.min(56,(rh-140)/lens.length*0.7);ctx.save();ctx.lineWidth=5;ctx.strokeStyle=INK;
        if(kind==='olovka'){ctx.beginPath();ctx.rect(x0,yy,w-hh,hh);ctx.fillStyle='#fff';ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(x0+w-hh,yy);ctx.lineTo(x0+w,yy+hh/2);ctx.lineTo(x0+w-hh,yy+hh);ctx.closePath();ctx.fillStyle='#f6dfb8';ctx.fill();ctx.stroke();}
        else if(kind==='vrpca'){ctx.beginPath();ctx.moveTo(x0,yy+hh/2);for(let x=0;x<=w;x+=10)ctx.lineTo(x0+x,yy+hh/2+Math.sin(x/40)*hh*0.35);ctx.lineWidth=hh*0.45;ctx.lineCap='round';ctx.strokeStyle='#d8d3e2';ctx.stroke();ctx.lineWidth=4;ctx.strokeStyle=INK;ctx.stroke();}
        else{const wc=Math.max(1,Math.round(ln*6));for(let k=0;k<wc;k++){const wx=x0+k*(hh*2.2);ctx.beginPath();rrect(ctx,wx,yy,hh*2,hh,8);ctx.fillStyle='#fff';ctx.fill();ctx.stroke();}}
        ctx.restore();});}return;}
  // vaga
  const f=frame(ctx,'racunanje','Vaga','Vaga se spušta na težu stranu. Zaokruži ono što je TEŽE.',p);const pairs=[['🐘','🐭'],['🍉','🍒'],['🚗','🚲'],['🐻','🐦'],['🎃','🍓'],['📦','🎈'],['🐄','🐱'],['🪨','🪶'],['🍍','🥜'],['🦁','🐞'],['🚂','🧸'],['🐋','🐟']];
  const cols=2,rows=3,cw=(PW-2*M)/cols,rh=(f.bottom-f.top)/rows;
  shuffle(r,pairs).slice(0,cols*rows).forEach(([hv,lt],i)=>{const x=M+(i%cols)*cw,y=f.top+Math.floor(i/cols)*rh;card(ctx,x+10,y+10,cw-20,rh-20,f.col,(i%3)?'#fff':f.col+'08');
    const left=r()<0.5;const a=left?0.2:-0.2;const cx=x+cw/2,py=y+rh*0.42,Lb=cw*0.34;const ends=[[cx-Lb*Math.cos(a),py+Lb*Math.sin(a),left?hv:lt],[cx+Lb*Math.cos(a),py-Lb*Math.sin(a),left?lt:hv]];
    ctx.save();ctx.lineWidth=8;ctx.lineCap='round';ctx.strokeStyle=INK;ctx.beginPath();ctx.moveTo(cx,py);ctx.lineTo(cx,y+rh-60);ctx.moveTo(cx-90,y+rh-60);ctx.lineTo(cx+90,y+rh-60);ctx.stroke();
    ctx.beginPath();ctx.moveTo(ends[0][0],ends[0][1]);ctx.lineTo(ends[1][0],ends[1][1]);ctx.stroke();ctx.beginPath();ctx.arc(cx,py,12,0,7);ctx.fillStyle=INK;ctx.fill();
    ends.forEach(([ex,ey,e])=>{ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(ex,ey);ctx.lineTo(ex-70,ey+100);ctx.moveTo(ex,ey);ctx.lineTo(ex+70,ey+100);ctx.stroke();ctx.beginPath();ctx.ellipse(ex,ey+102,85,16,0,0,7);ctx.fillStyle='#fff';ctx.fill();ctx.lineWidth=6;ctx.stroke();emoji(ctx,e,ex,ey+40,110);});
    ctx.restore();});};})();

// redoslijed: nova vrsta „Veliko i malo slovo” odmah iza tiskanih slova
(function(){const all=Object.assign({},GENS);const keys=Object.keys(all).filter(k=>k!=='slovaspoji');const i=keys.indexOf('slova');keys.splice(i+1,0,'slovaspoji');Object.keys(GENS).forEach(k=>delete GENS[k]);keys.forEach(k=>GENS[k]=all[k]);})();
