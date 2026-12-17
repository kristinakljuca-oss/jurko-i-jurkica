// ===================== JURKO PRVAŠ 2: grafika, upute sličicama, LMP, problemski i istraživački zadaci =====================
// ---------- 3D sličice (Fluent Emoji, MIT) ----------
var FLUENT=null,FL_IMG={},FL_REDRAW=null;
function flKey(e){return String(e).replace(/\uFE0F/g,'');}
function flImg(e){if(!FLUENT||prvProf().stil==='emoji')return null;const k=flKey(e);if(!FLUENT[k])return null;let im=FL_IMG[k];
  if(!im){im=new Image();im.onload=()=>{if(typeof FL_REDRAW==='function')FL_REDRAW();};im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(FLUENT[k]);FL_IMG[k]=im;}return im.complete&&im.naturalWidth?im:null;}
(function(){const _e=emoji;emoji=function(ctx,ch,x,y,size){if(!REC&&typeof ch==='string'&&!ch.startsWith('img:')){const im=flImg(ch);if(im){const z=size*1.12;ctx.drawImage(im,x-z*0.5,y-z*0.5,z,z);return;}}return _e(ctx,ch,x,y,size);};
  const _o=drawObj;drawObj=function(ctx,o){if(o&&o.t==='emoji'&&!o.hidden&&!o.col&&typeof o.ch==='string'&&!o.ch.startsWith('img:')){const im=flImg(o.ch);if(im){ctx.save();if(o.a!=null&&o.a<1)ctx.globalAlpha=o.a;const z=o.s*1.12;ctx.drawImage(im,o.x-z*0.5,o.y-z*0.5,z,z);ctx.restore();return;}}return _o(ctx,o);};})();

// ---------- dijete još ne čita: upute sličicama ----------
function neCita(){if(typeof JURKO_MODE!=='undefined'&&JURKO_MODE)return true;const p=prvProf();if(p.citac==='da')return false;if(p.citac==='ne')return true;const m=new Date().getMonth()+1;return (m>=9||m<=1)&&razOf()<=4;}
const UPUTE=[[/spoj|povuci crtu|poveži|match/i,'spoji','SPOJI'],[/zaokruž|circle/i,'krug','ZAOKRUŽI'],[/prekriž/i,'kriz','PREKRIŽI'],[/oboji|bojom/i,'🖍️','OBOJI'],[/prebroj|broji/i,'👆','PREBROJI'],[/prati/i,'prati','PRATI'],[/nacrtaj/i,'🎨','NACRTAJ'],[/napiši|upiši|piši|dopuni/i,'✏️','NAPIŠI'],[/poslušaj|roditelj kaže|roditelj čita|izgovori|reci/i,'👂','SLUŠAJ'],[/označi/i,'kvac','OZNAČI'],[/izračunaj|zbroji|oduzmi|računaj/i,'🧮','IZRAČUNAJ'],[/pročitaj|read/i,'👀','ČITAJ']];
function pikto(ctx,k,cx,cy,s,col){ctx.save();ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=s*0.08;
  if(k==='spoji'){[[-0.32,-0.2],[0.32,0.2]].forEach(([a,b])=>{ctx.beginPath();ctx.arc(cx+a*s,cy+b*s,s*0.1,0,7);ctx.fill();});ctx.beginPath();ctx.moveTo(cx-0.32*s,cy-0.2*s);ctx.bezierCurveTo(cx,cy-0.45*s,cx,cy+0.45*s,cx+0.32*s,cy+0.2*s);ctx.stroke();}
  else if(k==='krug'){star5(ctx,cx,cy,s*0.2,'#ffd23a',INK);ctx.strokeStyle=col;ctx.lineWidth=s*0.07;ctx.beginPath();ctx.ellipse(cx,cy,s*0.38,s*0.32,-0.2,0,6.0);ctx.stroke();}
  else if(k==='kriz'){emoji(ctx,'🍎',cx,cy,s*0.55);ctx.strokeStyle='#d33';ctx.lineWidth=s*0.08;ctx.beginPath();ctx.moveTo(cx-s*0.3,cy-s*0.3);ctx.lineTo(cx+s*0.3,cy+s*0.3);ctx.moveTo(cx+s*0.3,cy-s*0.3);ctx.lineTo(cx-s*0.3,cy+s*0.3);ctx.stroke();}
  else if(k==='prati'){ctx.setLineDash([2,s*0.1]);ctx.beginPath();ctx.moveTo(cx-s*0.4,cy+s*0.1);ctx.quadraticCurveTo(cx-s*0.1,cy-s*0.35,cx+s*0.15,cy+s*0.1);ctx.stroke();ctx.setLineDash([]);emoji(ctx,'✏️',cx+s*0.25,cy-s*0.05,s*0.45);}
  else if(k==='kvac'){ctx.strokeStyle='#2e9b57';ctx.lineWidth=s*0.1;ctx.beginPath();ctx.moveTo(cx-s*0.28,cy);ctx.lineTo(cx-s*0.06,cy+s*0.22);ctx.lineTo(cx+s*0.3,cy-s*0.22);ctx.stroke();}
  else emoji(ctx,k,cx,cy,s*0.7);ctx.restore();}
function uputeIkone(instr){const out=[];UPUTE.forEach(([re,k,w])=>{const m=instr.search(re);if(m>=0&&!out.some(x=>x[2]===w))out.push([m,k,w]);});return out.sort((a,b)=>a[0]-b[0]).slice(0,3);}
(function(){const _f=frame;frame=function(ctx,cat,title,instr,prof){if(!neCita()||!instr)return _f(ctx,cat,title,instr,prof);
  const ov=SHEET_OVR||{};if(ov.instr)instr=ov.instr;const ic=uputeIkone(instr);const sv=SHEET_OVR;SHEET_OVR=Object.assign({},sv||{},{instr:''});let f;try{f=_f(ctx,cat,title,'',prof);}finally{SHEET_OVR=sv;}if(!ic.length){wrapText(ctx,instr,M+235,205,PW-2*M-560,32,38,'#4a4458');return f;}
  let x=M+235;ic.forEach(([_,k,w],i)=>{if(i){txt(ctx,'➜',x+6,262,46,'#b9b4c3','left',700);x+=60;}ctx.save();rrect(ctx,x,178,108,108,26);ctx.fillStyle='#fff';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=f.col;ctx.stroke();ctx.restore();pikto(ctx,k,x+54,232,100,f.col);txt(ctx,w,x+122,250,40,f.col,'left',700);ctx.save();ctx.font=`700 40px ${FONT}`;x+=122+ctx.measureText(w).width+20;ctx.restore();});
  ctx.save();ctx.font=`400 22px ${FONT}`;ctx.fillStyle='#8a8496';let s='Za roditelje: '+instr;while(ctx.measureText(s).width>PW-2*M-480&&s.length>20)s=s.slice(0,-2);if(s.length<('Za roditelje: '+instr).length)s=s.slice(0,-1)+'…';ctx.fillText(s,M+235,312);ctx.restore();return f;};})();
// primjer: prvi red riješen (sivo) kad dijete još ne čita
function primjerOznaka(ctx,x,y){ctx.save();rrect(ctx,x,y-30,150,40,20);ctx.fillStyle='#ffd23a';ctx.fill();ctx.restore();txt(ctx,'PRIMJER',x+75,y-2,24,INK,'center',700);}

// ---------- PRETHODNIK I SLJEDBENIK (šareno, puno) ----------
const BOJE=['#ff8a80','#ffd166','#80d8ff','#b9f6ca','#ea80fc','#ffab40','#a7ffeb','#ffcdd2','#c5cae9','#fff59d'];
function bigBox(ctx,x,y,w,h,col,fill){ctx.save();rrect(ctx,x,y,w,h,18);ctx.fillStyle=fill||'#fff';ctx.fill();ctx.lineWidth=5;ctx.setLineDash([14,10]);ctx.strokeStyle=col;ctx.stroke();ctx.restore();}
function numIn(ctx,v,x,y,w,h,col,ghost){txt(ctx,String(v),x+w/2,y+h/2+h*0.24,h*0.62,ghost?'#b9b4c3':col||INK,'center',700);}
function susOX(lay,h,R){const W=PW-2*M;if(lay==='vlak'){const ww=Math.min(330,(W-200)/3-24);return Math.max(0,(W-(170+3*(ww+24)))/2-10);}if(lay==='kucice'){const ww=Math.min(300,W/3-60);return (W-(2*W/3+ww))/2-60;}if(lay==='stonoga'){const segs=R>=3?7:5,d=Math.min(h,(W-160)/segs);return Math.max(0,(W-(segs*d+d))/2-60);}const st=Math.min(240,(W-120)/3);return 0;}
GENS.susjedi={cat:'matematika',sub:'Brojevi',label:'Prethodnik i sljedbenik',desc:'Vlakovi, kućice, stonoge i stepenice: upiši broj ispred i iza. Prvi red je riješen primjer.',params:[{key:'do',label:'Brojevi do',opts:[['','prema razini i mjesecu'],['10','10'],['20','20']],def:''},{key:'raspored',label:'Izgled',opts:[['nasumicno','Svaki put drugi'],['vlak','Vlak'],['kucice','Kućice u ulici'],['stonoga','Stonoga'],['stepenice','Stepenice']],def:'nasumicno'}],
 draw(ctx,o,r,p){const R=o._raz;const max=+o.do||Math.max(10,rangeOf(o));const lay=layoutOf(o,r,['vlak','kucice','stonoga','stepenice']);const n=lay==='stepenice'?6:lay==='stonoga'?8:9;
  const f=frame(ctx,'matematika','Susjedi brojeva',lay==='stonoga'&&R>=3?'Upiši brojeve koji nedostaju na stonozi.':'Upiši broj koji je ispred (prethodnik) i broj koji je iza (sljedbenik).',p);let top=f.top;
  if(R<=3){const W=PW-2*M,st=W/(max+1);for(let k=0;k<=max;k++){const x=M+st*k+st/2;ctx.save();rrect(ctx,x-st*0.42,top,st*0.84,64,14);ctx.fillStyle=BOJE[k%BOJE.length];ctx.fill();ctx.restore();txt(ctx,String(k),x,top+46,Math.min(38,st*0.6),INK,'center',700);}top+=90;}
  const rh=(f.bottom-top)/n;const vals=[];for(let i=0;i<n;i++)vals.push(ri(r,1,max-1));
  for(let i=0;i<n;i++){const y=top+i*rh,v=vals[i],ex=i===0&&(neCita()||R<=2);const col=BOJE[(i*3)%BOJE.length],col2=BOJE[(i*3+4)%BOJE.length];const h=Math.min(150,rh-24);
    ctx.save();ctx.translate(susOX(lay,h,R),0);if(lay==='vlak'){emoji(ctx,'🚂',M+80,y+rh/2,Math.min(130,h*1.1));const ww=Math.min(330,(PW-2*M-200)/3-24);[v-1,v,v+1].forEach((t,k)=>{const x=M+170+k*(ww+24);ctx.save();rrect(ctx,x,y+rh/2-h/2,ww,h*0.85,20);ctx.fillStyle=k===1?col:col2;ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=INK;ctx.stroke();ctx.fillStyle=INK;[0.22,0.78].forEach(q=>{ctx.beginPath();ctx.arc(x+ww*q,y+rh/2+h*0.38,h*0.12,0,7);ctx.fill();});ctx.restore();
      const bx=x+ww*0.2,bw=ww*0.6,bh=h*0.6,by=y+rh/2-h/2+h*0.12;if(k===1)numIn(ctx,t,bx,by,bw,bh);else{bigBox(ctx,bx,by,bw,bh,INK,'#fff');if(ex)numIn(ctx,t,bx,by,bw,bh,null,true);}});}
    else if(lay==='kucice'){const ww=Math.min(300,(PW-2*M)/3-60);[v-1,v,v+1].forEach((t,k)=>{const x=M+60+k*((PW-2*M)/3),hy=y+rh/2-h/2+h*0.32;ctx.save();ctx.beginPath();ctx.moveTo(x-12,hy);ctx.lineTo(x+ww/2,y+rh/2-h/2);ctx.lineTo(x+ww+12,hy);ctx.closePath();ctx.fillStyle=['#e8553a','#2f7fd1','#2e9b57'][k];ctx.fill();ctx.fillStyle=k===1?col:'#fff7e6';ctx.fillRect(x,hy,ww,h*0.66);ctx.lineWidth=4;ctx.strokeStyle=INK;ctx.strokeRect(x,hy,ww,h*0.66);ctx.restore();
      const bx=x+ww*0.22,bw=ww*0.56,bh=h*0.5,by=hy+h*0.08;if(k===1)numIn(ctx,t,bx,by,bw,bh);else{bigBox(ctx,bx,by,bw,bh,INK);if(ex)numIn(ctx,t,bx,by,bw,bh,null,true);}});}
    else if(lay==='stonoga'){const segs=R>=3?7:5,s0=Math.max(0,Math.min(max-segs+1,v-Math.floor(segs/2)));const hide=new Set();if(R>=3){hide.add(ri(r,0,1));hide.add(ri(r,2,4));hide.add(ri(r,5,segs-1));}else{hide.add(1);hide.add(3);}const d=Math.min(h,(PW-2*M-160)/segs);
      for(let k=0;k<segs;k++){const cx=M+60+k*d+d/2,cy=y+rh/2;ctx.save();ctx.beginPath();ctx.arc(cx,cy,d*0.5,0,7);ctx.fillStyle=BOJE[(k+i)%BOJE.length];ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=INK;ctx.stroke();ctx.restore();if(hide.has(k)){ctx.save();ctx.beginPath();ctx.arc(cx,cy,d*0.34,0,7);ctx.fillStyle='#fff';ctx.fill();ctx.setLineDash([8,7]);ctx.lineWidth=4;ctx.stroke();ctx.restore();if(ex)txt(ctx,String(s0+k),cx,cy+d*0.16,d*0.42,'#b9b4c3','center',700);}else txt(ctx,String(s0+k),cx,cy+d*0.16,d*0.44,INK,'center',700);}
      emoji(ctx,'🐛',M+60+segs*d+d*0.5,y+rh/2,d*0.9);}
    else{const st=Math.min(240,(PW-2*M-120)/3);[v-1,v,v+1].forEach((t,k)=>{const x=M+60+k*(st+30),bh=h*(0.45+k*0.27),by=y+rh/2+h/2-bh;ctx.save();rrect(ctx,x,by,st,bh,14);ctx.fillStyle=BOJE[(k+i*2)%BOJE.length];ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=INK;ctx.stroke();ctx.restore();const bb=Math.min(st*0.6,bh*0.8);
      if(k===1){numIn(ctx,t,x+st/2-bb/2,by+bh/2-bb/2,bb,bb);emoji(ctx,pick(r,['🐸','🐰','🐱','🦊']),x+st/2,by-48,90);}else{bigBox(ctx,x+st/2-bb/2,by+bh/2-bb/2,bb,bb,INK);if(ex)numIn(ctx,t,x+st/2-bb/2,by+bh/2-bb/2,bb,bb,null,true);}});
      txt(ctx,'⬅ prije   ·   poslije ➡',PW-M-30,y+rh/2+14,30,'#8a8496','right',700);}ctx.restore();
    if(ex)primjerOznaka(ctx,PW-M-160,y+40);if(R<=1&&lay!=='stonoga')dotsN(ctx,v,PW-M-110,y+rh-40,16,'#7bb3ef');}}};

// ---------- LINGVOMETODIČKI PREDLOŽAK ----------
const LRX={L:/l(?!j)/gi,N:/n(?!j)/gi,D:/d(?!ž)/gi,LJ:/lj/gi,NJ:/nj/gi,'DŽ':/dž/gi,Z:/z/gi};
function letRe(L){return LRX[L]?new RegExp(LRX[L].source,'gi'):new RegExp(L.toLowerCase(),'gi');}
function richText(ctx,text,x,y,maxW,size,lh,L,hl,align){const re=letRe(L);const words=text.split(/\s+/);const lines=[];let cur=[],w=0;ctx.save();ctx.font=`700 ${size}px ${FONT}`;const sp=ctx.measureText(' ').width;
  words.forEach(t=>{const tw=ctx.measureText(PRV_UPPER?t.toUpperCase():t).width;if(w+tw>maxW&&cur.length){lines.push([cur,w-sp]);cur=[];w=0;}cur.push(t);w+=tw+sp;});if(cur.length)lines.push([cur,w-sp]);
  lines.forEach(([ws,lw],li)=>{let xx=align==='center'?x-lw/2:x;const yy=y+li*lh;ws.forEach(t=>{const s=PRV_UPPER?t.toUpperCase():t;let last=0;re.lastIndex=0;let m;const segs=[];while((m=re.exec(s))){if(m.index>last)segs.push([s.slice(last,m.index),0]);segs.push([m[0],1]);last=m.index+m[0].length;}if(last<s.length)segs.push([s.slice(last),0]);
    segs.forEach(([g,h])=>{ctx.fillStyle=h&&hl?hl:INK;ctx.fillText(g,xx,yy);const gw=ctx.measureText(g).width;if(h&&hl){ctx.fillRect(xx,yy+size*0.12,gw,Math.max(3,size*0.07));}xx+=gw;});xx+=sp;});});ctx.restore();return y+lines.length*lh;}
function lmpLines(ctx,arr,maxW,size,lhK){ctx.save();ctx.font=`700 ${size}px ${FONT}`;let n=0;const sp=ctx.measureText(' ').width;arr.forEach(t=>{if(!t){n+=0.5;return;}let w=0,l=1;t.split(/\s+/).forEach(x=>{const tw=ctx.measureText(x).width;if(w+tw>maxW&&w){l++;w=0;}w+=tw+sp;});n+=l;});ctx.restore();return n*size*lhK;}
const LMP_SLOVA=Object.keys(LMP);
function lmpPodaci(o){const R=o._raz||3;let L=o.slovo;if(!L){const s=naucenaSlova();L=(s.length?s[s.length-1]:'A');if(!LMP[L])L='A';}const D=LMP[L];const ob=o.oblik||'prica';const T=ob==='pjesma'?D.pjesma:ob==='igrokaz'?D.igrokaz:D.prica;
  const zad=o.zadatak&&o.zadatak!=='auto'?o.zadatak:(neCita()?(R<=2?'nacrtaj':'zaokruzi'):(R>=4?'pitanja':'zaokruzi'));const UN=ob==='pjesma'?T.stihovi.filter(Boolean):ob==='igrokaz'?T.replike.map(x=>x[1]):T.recenice;const lwc=L.toLowerCase();
  const brojU=t=>{const c=[0,0,0];t.toLowerCase().split(/[^a-zčćžšđ]+/).filter(Boolean).forEach(w=>{const g=glasovi(w).map(x=>x.toLowerCase());if(g[0]===lwc)c[0]++;if(g.length>2&&g.slice(1,-1).includes(lwc))c[1]++;if(g.length>1&&g[g.length-1]===lwc)c[2]++;});return c;};
  const GN=o.graf&&o.graf!=='auto'?+o.graf:(R<=1?5:R<=3?10:20);const CH=[],CNTS=[];let KU=0;
  if(zad==='zaokruzi'){let st=0;for(let d=0;d<3&&st<UN.length;d++){let k=st+1,best=st+1,bc=brojU(UN[st]);for(;k<=UN.length;k++){const c=brojU(UN.slice(st,k).join(' '));if(Math.max(...c)<=GN){best=k;bc=c;}else break;}CH.push([st,best]);CNTS.push(bc);st=best;}KU=st;}
  let zh=zad==='nacrtaj'?520:zad==='pitanja'?470:zad==='rijeci'?440:680;let zd=zad;if(ob==='igrokaz'&&zad==='zaokruzi'){zd='uloge';zh=640;}return {R,L,D,ob,T,zad:zd,UN,GN,CH:zd==='uloge'?[]:CH,CNTS,KU:zd==='uloge'?0:KU,zh};}
const LMP_DIO=[['žuti','#fff1a8','#e0b400'],['zeleni','#c9f2cc','#2e9b57'],['plavi','#cfe6ff','#2f7fd1']];
function lmpUp(t){return PRV_UPPER?String(t).toUpperCase():t;}
function lmpH(ctx,arr,maxW,size,lhK){ctx.save();ctx.font=`700 ${size}px ${FONT}`;let n=0;const sp=ctx.measureText(' ').width;arr.forEach(t=>{if(!t){n+=0.5;return;}let w=0,l=1;lmpUp(t).split(/\s+/).forEach(x=>{const tw=ctx.measureText(x).width;if(w+tw>maxW&&w){l++;w=0;}w+=tw+sp;});n+=l;});ctx.restore();return n*size*lhK;}
function lmpImeW(ctx,T,size){if(!T.likovi)return 0;ctx.save();ctx.font=`700 ${size*0.78}px ${FONT}`;let w=0;T.replike.forEach(([ime])=>{w=Math.max(w,ctx.measureText(lmpUp(ime+':')).width);});ctx.restore();return w;}
// visina teksta za zadanu veličinu slova
function lmpNeed(ctx,P,size,W){const {ob,T,CH,KU}=P;if(ob==='prica'){let h=size*1.2;if(KU){CH.forEach(([a,b])=>{h+=lmpH(ctx,[T.recenice.slice(a,b).join(' ')],W,size,1.45)+size*0.3;});const rest=T.recenice.slice(KU).join(' ');if(rest)h+=lmpH(ctx,[rest],W,size,1.45);}else h+=lmpH(ctx,T.recenice,W,size,1.45);return h+size*0.5;}
  if(ob==='pjesma'){let h=size*1.2;T.stihovi.forEach(l=>{h+=l?size*1.35:size*0.6;});return h;}
  const iw=lmpImeW(ctx,T,size)+size*2.2;let h=size*1.4+lmpH(ctx,[T.didaskalija],W,size*0.78,1.35)+size*0.6;T.replike.forEach(([,t])=>{h+=Math.max(lmpH(ctx,[t],W-iw,size,1.3),size*1.5)+10;});return h;}
function lmpSize(ctx,P,avail,W,veci){const max=veci?60:(P.ob==='igrokaz'?40:P.ob==='pjesma'?48:50);let size=max;while(size>22&&lmpNeed(ctx,P,size,W)>avail)size-=1;return size;}
const LMP_MIN=40;
function lmpDvije(o){const old=PRV_UPPER;try{PRV_UPPER=!!prvProf().velika;const oo=applyRaz('lmp',o);const P=lmpPodaci(oo);const c=document.createElement('canvas').getContext('2d');const avail=(PH-150)-(360+280)-P.zh-20;return lmpSize(c,P,avail-30,PW-2*M-80)<LMP_MIN;}catch(e){return false;}finally{PRV_UPPER=old;}}
(function(){const _pf=pagesFor;pagesFor=function(id,o,p){if(id==='lmp')return lmpDvije(o)?2:1;return _pf(id,o,p);};})();
GENS.lmp={cat:'hrvatski',sub:'Obrada slova',label:'Lingvometodički predložak',desc:'Tekst zasićen slovom koje se obrađuje: priča, pjesma koja se rimuje ili igrokaz. Slovo je istaknuto bojom, a ispod su zadaci. Ako tekst i zadatak ne stanu, idu na dvije stranice.',
 params:[{key:'slovo',label:'Slovo',opts:[['','Sljedeće slovo prema planu'],...LMP_SLOVA.map(s=>[s,s])],def:''},{key:'oblik',label:'Oblik',opts:[['prica','Priča'],['pjesma','Pjesma'],['igrokaz','Igrokaz']],def:'prica'},{key:'zadatak',label:'Zadatak ispod',opts:[['auto','Prema razini'],['zaokruzi','Zaokruži slovo i nacrtaj graf'],['pitanja','Pitanja o tekstu'],['nacrtaj','Nacrtaj što se dogodilo'],['rijeci','Riječi: početak, sredina, kraj']],def:'auto'},{key:'graf',label:'Graf do',opts:[['auto','Prema broju riječi'],['5','1 – 5'],['10','5 – 10'],['20','10 – 20']],def:'auto'}],
 draw(ctx,o,r,p){const P=lmpPodaci(o);const {R,L,D,ob,T,zad,GN,CH,CNTS,KU}=P;const DIO=LMP_DIO;const pg=o._page||0;const W=PW-2*M-80;
  const dvije=lmpDvije(Object.assign({},o,{_raz:undefined}))||pg===1;const naslov=`Slovo ${L}: ${T.naslov}`;
  if(pg===1)return lmpZadatak(ctx,P,frame(ctx,'hrvatski',naslov+' – zadatak',zad==='zaokruzi'?'Pogledaj tekst na prvoj stranici. Zaokruži slovo '+L+', prebroji riječi i oboji graf.':'Pogledaj tekst na prvoj stranici i riješi zadatak.',p),true);
  const f=frame(ctx,'hrvatski',naslov,ob==='igrokaz'?'Poslušaj igrokaz, pa ga odglumite. Zaokruži slovo '+L+'.':'Poslušaj tekst. Zaokruži svako slovo '+L+' koje vidiš.',p);
  const hl=f.col;let y=f.top;const lw=L.length>1?L[0]+L.slice(1).toLowerCase():L;
  ctx.save();rrect(ctx,M,y,300,250,36);ctx.fillStyle=f.col;ctx.fill();ctx.restore();txt(ctx,lw+' '+L.toLowerCase(),M+150,y+170,L.length>1?100:130,'#fff','center',700);
  ctx.save();rrect(ctx,M+330,y,PW-2*M-330,250,36);const gr=ctx.createLinearGradient(0,y,0,y+250);gr.addColorStop(0,'#e3f4ff');gr.addColorStop(1,'#fff6d8');ctx.fillStyle=gr;ctx.fill();ctx.restore();
  // likovi s imenima
  const lk=(D.igrokaz&&D.igrokaz.likovi)||[];const nk=e=>String(e).replace(/️/g,'');let likovi;if(ob==='igrokaz')likovi=lk.slice(0,4).map(l=>[l.emoji,l.ime]);else likovi=(D.emoji||[]).slice(0,4).map(e=>{const m=lk.find(l=>nk(l.emoji)===nk(e));return [e,m?m.ime:''];});
  likovi.forEach(([e,ime],i)=>{const cx=M+330+(PW-2*M-330)*(i+0.5)/likovi.length;emoji(ctx,e,cx,y+(ime?105:125),ime?140:165);if(ime)fitTxt(ctx,ime,cx,y+230,30,(PW-2*M-330)/likovi.length-20,f.col,'center');});y+=280;
  const avail=dvije?f.bottom-y:f.bottom-y-P.zh-20;const size=lmpSize(ctx,P,avail-30,W,dvije);
  ctx.save();rrect(ctx,M,y,PW-2*M,avail,30);ctx.fillStyle='#fffdf8';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=f.col+'55';ctx.stroke();ctx.restore();
  const dioOf=i=>{for(let d=0;d<CH.length;d++)if(i>=CH[d][0]&&i<CH[d][1])return d;return -1;};
  if(ob==='prica'){let yy=y+size*1.2;
    if(KU){CH.forEach(([a,b],d)=>{const p1=T.recenice.slice(a,b).join(' ');const hh=lmpH(ctx,[p1],W,size,1.45);ctx.save();rrect(ctx,M+22,yy-size*1.05,W+36,hh+size*0.25,18);ctx.fillStyle=DIO[d][1];ctx.fill();ctx.restore();yy=richText(ctx,p1,M+40,yy,W,size,size*1.45,L,hl)+size*0.3;});const p2=T.recenice.slice(KU).join(' ');if(p2)richText(ctx,p2,M+40,yy,W,size,size*1.45,L,hl);}
    else richText(ctx,T.recenice.join(' '),M+40,yy,W,size,size*1.45,L,hl);}
  else if(ob==='pjesma'){let yy=y+size*1.2;let li=0;T.stihovi.forEach(l=>{if(!l){yy+=size*0.6;return;}const dd=dioOf(li);if(dd>=0){ctx.save();rrect(ctx,M+30,yy-size*1.0,W+20,size*1.32,14);ctx.fillStyle=DIO[dd][1];ctx.fill();ctx.restore();}li++;richText(ctx,l,PW/2,yy,W,size,size*1.3,L,hl,'center');yy+=size*1.35;});}
  else{const lik={};T.likovi.forEach(l=>lik[l.ime]=l.emoji);const iw=lmpImeW(ctx,T,size);const tx=M+40+size*1.5+iw+size*0.6;const tw=PW-M-40-tx;
    let yy=y+size*1.2;yy=wrapText(ctx,T.didaskalija,M+40,yy,W,size*0.78,size*1.05,'#7a7488')+size*1.3;
    T.replike.forEach(([ime,t],ri)=>{const e=lik[ime]||'👥';const hh=Math.max(lmpH(ctx,[t],tw,size,1.3),size*1.5);const dd=dioOf(ri);if(dd>=0){ctx.save();rrect(ctx,M+20,yy-size*1.1,W+40,hh+size*0.15,14);ctx.fillStyle=DIO[dd][1];ctx.fill();ctx.restore();}
      emoji(ctx,e,M+40+size*0.7,yy-size*0.35,size*1.35);txt(ctx,ime+':',M+40+size*1.5,yy,size*0.78,hl,'left',700);const ny=richText(ctx,t,tx,yy,tw,size,size*1.3,L,hl);yy=Math.max(ny,yy+size*1.5)+10;});}
  if(!dvije)lmpZadatak(ctx,P,f,false);else txt(ctx,'Zadatak je na sljedećoj stranici ➜',PW-M-30,f.bottom-18,26,'#8a8496','right',700);}};
function lmpBlok(ctx,f,zy,zh,broj,naslov,ik){ctx.save();rrect(ctx,M,zy,PW-2*M,zh-14,26);ctx.fillStyle=f.col+'10';ctx.fill();ctx.restore();if(broj){ctx.save();ctx.beginPath();ctx.arc(M+44,zy+44,30,0,7);ctx.fillStyle=f.col;ctx.fill();ctx.restore();txt(ctx,String(broj),M+44,zy+57,36,'#fff','center',700);}
  if(ik)pikto(ctx,ik,M+(broj?120:60),zy+46,76,f.col);txt(ctx,naslov,M+(broj?170:110)+(ik?0:-60),zy+58,32,INK,'left',700);}
function lmpGraf(ctx,P,f,zy,zh,broj){const {L,GN,CH,CNTS}=P;const DIO=LMP_DIO;const N=GN;lmpBlok(ctx,f,zy,zh,broj,`Zaokruži slovo ${L}. Prebroji riječi i oboji graf.`,'krug');
  let tx=M+170;const t1='Svaki obojeni dio teksta ima svoj graf:';txt(ctx,t1,tx,zy+98,24,'#6d6878','left',700);ctx.save();ctx.font=`700 24px ${FONT}`;tx+=ctx.measureText(lmpUp(t1)).width+12;ctx.restore();CH.forEach((_,d)=>{ctx.save();rrect(ctx,tx,zy+78,40,24,7);ctx.fillStyle=DIO[d][1];ctx.fill();ctx.strokeStyle=DIO[d][2];ctx.lineWidth=2;ctx.stroke();ctx.restore();tx+=50;});
  const G=Math.max(1,CH.length),gap=40,gw=(PW-2*M-60-gap*(G-1))/G,gy=zy+140,gh=zh-300,ch=gh/N;
  CH.forEach((_,d)=>{const gx=M+50+d*(gw+gap);ctx.save();rrect(ctx,gx-36,gy-22,gw+50,gh+140,18);ctx.fillStyle=DIO[d][1]+'88';ctx.fill();ctx.restore();
    for(let k=0;k<=N;k++){if(N>10&&k%2)continue;if(N>5&&ch<22&&k%2)continue;const yy=gy+gh-k*ch;txt(ctx,String(k),gx-8,yy+8,20,'#8a8496','right',700);}
    const bw=(gw-20)/3;['na početku','u sredini','na kraju'].forEach((t,b)=>{const x=gx+8+b*bw+bw*0.15,w=bw*0.7;for(let k=0;k<N;k++){ctx.save();ctx.fillStyle='#fff';ctx.strokeStyle=DIO[d][2];ctx.lineWidth=2.5;ctx.fillRect(x,gy+gh-(k+1)*ch,w,ch);ctx.strokeRect(x,gy+gh-(k+1)*ch,w,ch);ctx.restore();}
      fitTxt(ctx,t,x+w/2,gy+gh+32,22,bw-4,INK,'center');fitTxt(ctx,b===0?L+'__':b===1?'_'+L.toLowerCase()+'_':'__'+L.toLowerCase(),x+w/2,gy+gh+58,22,bw-4,f.col,'center');answerBox(ctx,x+w/2-24,gy+gh+70,48,DIO[d][2]);});
    ctx.save();ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(gx,gy-6);ctx.lineTo(gx,gy+gh);ctx.lineTo(gx+gw-6,gy+gh);ctx.stroke();ctx.restore();});
  txt(ctx,'Rješenje: '+CNTS.map((c,d)=>`${DIO[d][0]} ${c.join('-')}`).join(' · '),PW-M-24,zy+zh-20,16,'#b9b4c3','right',400);}
function lmpPit(P){const {D,ob}=P;return ob==='igrokaz'?['Koji likovi se pojavljuju u igrokazu?','Gdje se događa igrokaz?','Kako je igrokaz završio?','Koji ti se lik najviše sviđa i zašto?']:ob==='pjesma'?['O kome ili o čemu govori pjesma?','Koji ti je stih najdraži?','Što bi ti dodao ili dodala u pjesmu?','Koja ti je riječ u pjesmi smiješna?']:D.pitanja;}
function lmpPitanja(ctx,P,f,zy,zh,broj,n){const Q=lmpPit(P).slice(0,n||4);lmpBlok(ctx,f,zy,zh,broj,'Odgovori na pitanja.','✏️');const rq=(zh-100)/Q.length;Q.forEach((q,i)=>{const qy=zy+90+i*rq;txt(ctx,`${i+1}. ${q}`,M+40,qy+36,30,INK,'left',700);wline(ctx,M+40,PW-M-40,qy+rq-16);if(rq>190)wline(ctx,M+40,PW-M-40,qy+rq-80);});}
function lmpNacrtaj(ctx,P,f,zy,zh,broj,t){lmpBlok(ctx,f,zy,zh,broj,t||'Nacrtaj što se dogodilo u priči.','🎨');ctx.save();rrect(ctx,M+30,zy+90,PW-2*M-60,zh-120,20);ctx.setLineDash([16,12]);ctx.lineWidth=4;ctx.strokeStyle=f.col;ctx.stroke();ctx.restore();}
function lmpRijeci(ctx,P,f,zy,zh,broj){const {L,D}=P;lmpBlok(ctx,f,zy,zh,broj,`Oboji slovo ${L}. Gdje se nalazi?`,'🖍️');const cols=[['na početku',D.rijeci.pocetak],['u sredini',D.rijeci.sredina],['na kraju',D.rijeci.kraj]].filter(c=>c[1]&&c[1].length);const cw=(PW-2*M)/cols.length;const n=Math.max(2,Math.floor((zh-170)/46));
  cols.forEach(([t,ws],k)=>{const x=M+k*cw;txt(ctx,t,x+cw/2,zy+120,28,'#6d6878','center',700);ws.slice(0,n).forEach((w_,j)=>txt(ctx,w_.toUpperCase(),x+cw/2,zy+170+j*46,34,INK,'center',700));});}
function lmpNapisi(ctx,P,f,zy,zh,broj){const {L}=P;lmpBlok(ctx,f,zy,zh,broj,`Napiši tri riječi u kojima se čuje glas ${L}.`,'✏️');const n=3,rh=(zh-100)/n;for(let i=0;i<n;i++){const yb=zy+90+(i+1)*rh-14,yt=yb-Math.min(70,rh*0.55);guideLines(ctx,M+40,PW-M-40,yt,yb);}}
function lmpRime(ctx,P,f,zy,zh,broj){const {T}=P;lmpBlok(ctx,f,zy,zh,broj,'Spoji riječi koje se rimuju.','spoji');const kraj=l=>(l.match(/[A-Za-zČĆŽŠĐčćžšđ]+(?=[^A-Za-zČĆŽŠĐčćžšđ]*$)/)||[''])[0];const pairs=[];let blk=[];T.stihovi.concat(['']).forEach(l=>{if(l)blk.push(l);else{for(let k=0;k+1<blk.length;k+=2)pairs.push([kraj(blk[k]),kraj(blk[k+1])]);blk=[];}});
  const pr=pairs.filter(p=>p[0]&&p[1]&&p[0].toLowerCase()!==p[1].toLowerCase()).slice(0,4);const R2=[...pr].sort(()=>Math.random()-0.5);const rh=(zh-110)/Math.max(1,pr.length);
  pr.forEach((p,i)=>{const y=zy+100+i*rh+rh/2;card(ctx,M+120,y-rh*0.38,420,rh*0.76,f.col,'#fff');txt(ctx,p[0],M+330,y+12,34,INK,'center',700);dotC(ctx,M+580,y,f.col);dotC(ctx,PW-M-580,y,f.col);card(ctx,PW-M-540,y-rh*0.38,420,rh*0.76,f.col,'#fff');txt(ctx,R2[i][1],PW-M-330,y+12,34,INK,'center',700);});}
function lmpUloge(ctx,P,f,zy,zh,broj){const {T}=P;const lik={};T.likovi.forEach(l=>lik[l.ime]=l.emoji);const imena=T.likovi.map(l=>l.ime);const cnt=imena.map(n=>T.replike.filter(r=>r[0]===n).length);
  const lw=(PW-2*M)*0.62;lmpBlok(ctx,f,zy,zh,broj,'Tko je to rekao? Spoji lik i rečenicu.','spoji');
  const kr=[];imena.forEach(n=>{const r=T.replike.filter(x=>x[0]===n).sort((a,b)=>a[1].length-b[1].length)[0];if(r)kr.push(r);});const sel=kr.slice(0,4);const mix=[...sel].sort(()=>Math.random()-0.5);const rh=(zh-110)/Math.max(1,sel.length);
  sel.forEach((r,i)=>{const y=zy+100+i*rh+rh/2;const nm=imena[i]===undefined?'':sel[i][0];emoji(ctx,lik[nm]||'👥',M+80,y-12,Math.min(90,rh*0.6));fitTxt(ctx,nm,M+80,y+rh*0.38,22,150,f.col,'center');dotC(ctx,M+175,y,f.col);
    const t=mix[i][1];dotC(ctx,M+340,y,f.col);card(ctx,M+365,y-rh*0.4,lw-380,rh*0.8,f.col,'#fff');wrapText(ctx,t.length>70?t.slice(0,68)+'…':t,M+385,y-rh*0.12,lw-420,Math.min(28,rh*0.16),Math.min(34,rh*0.2),INK);});
  // koliko puta govori koji lik
  const gx=M+lw+40,gw=PW-M-30-gx,mx=Math.max(...cnt,1);const N=mx<=5?5:10;const top=zy+110,gh=zh-230,ch=gh/N,bw=gw/imena.length;txt(ctx,'Koliko puta govori?',gx+gw/2,zy+100,24,'#6d6878','center',700);
  imena.forEach((n,k)=>{const x=gx+k*bw+bw*0.2,w=bw*0.6;for(let q=0;q<N;q++){ctx.save();ctx.fillStyle='#fff';ctx.strokeStyle=f.col;ctx.lineWidth=2;ctx.fillRect(x,top+gh-(q+1)*ch,w,ch);ctx.strokeRect(x,top+gh-(q+1)*ch,w,ch);ctx.restore();}emoji(ctx,lik[n],x+w/2,top+gh+42,Math.min(60,bw*0.6));});
  txt(ctx,'Rješenje: '+imena.map((n,k)=>n.split(' ').pop()+' '+cnt[k]).join(', '),PW-M-24,zy+zh-20,16,'#b9b4c3','right',400);}
function lmpZadatak(ctx,P,f,puna){const {zad,ob}=P;
  if(!puna){const zh=P.zh,zy=f.bottom-zh;if(zad==='uloge')return lmpUloge(ctx,P,f,zy,zh,0);if(zad==='zaokruzi')return lmpGraf(ctx,P,f,zy,zh,0);if(zad==='pitanja')return lmpPitanja(ctx,P,f,zy,zh,0);if(zad==='nacrtaj')return lmpNacrtaj(ctx,P,f,zy,zh,0);return lmpRijeci(ctx,P,f,zy,zh,0);}
  const H=f.bottom-f.top-10;let y=f.top+10;const blk=[];
  if(ob==='igrokaz')blk.push([lmpUloge,0.46],[lmpPitanja,0.3,2],[lmpNacrtaj,0.24,'Nacrtaj sebe kao lik iz igrokaza.']);
  else{const druga=ob==='pjesma'?lmpRime:lmpNapisi;if(zad==='zaokruzi')blk.push([lmpGraf,0.5],[druga,0.26],[lmpPitanja,0.24,2]);else if(zad==='pitanja')blk.push([lmpPitanja,0.5,4],[druga,0.28],[lmpNacrtaj,0.22]);else if(zad==='nacrtaj')blk.push([lmpNacrtaj,0.45],[lmpPitanja,0.3,2],[druga,0.25]);else blk.push([lmpRijeci,0.45],[druga,0.3],[lmpPitanja,0.25,2]);}
  blk.forEach(([fn,k,x],i)=>{const h=H*k;fn(ctx,P,f,y,h,i+1,x);y+=h;});}

// ---------- MATEMATIKA: problemski zadaci ----------
const PROB='Problemski zadaci';
GENS.nacini={cat:'matematika',sub:PROB,label:'Na koliko načina?',desc:'Rastavi broj na dva dijela na sve načine (jabuke na stolu i u košari).',params:[],
 draw(ctx,o,r,p){const R=o._raz;const n=R<=1?4:R<=2?5:R<=3?ri(r,6,8):ri(r,8,10);const e=pick(r,['🍎','🍐','🍓','⚽','🧸','🌷']);const f=frame(ctx,'matematika','Na koliko načina?',`Imaš ${n} sličica. Podijeli ih na stol i u košaru na sve načine. Upiši brojeve.`,p);
  for(let k=0;k<n;k++)emoji(ctx,e,PW/2-(n-1)*55+k*110,f.top+60,95);const top=f.top+140;emoji(ctx,'🍽️',M+250,top+40,90);emoji(ctx,'🧺',M+700,top+40,90);if(R>=4)txt(ctx,'Ukupno',M+1150,top+55,40,'#6d6878','center',700);
  const rows=n+1,rh=Math.min(130,(f.bottom-top-110-(R>=4?100:0))/rows);for(let i=0;i<rows;i++){const y=top+100+i*rh;ctx.save();ctx.fillStyle=i%2?'#fff':BOJE[i%BOJE.length]+'55';ctx.fillRect(M,y,PW-2*M,rh);ctx.restore();const bs=rh*0.75;const ex=i===0;
    bigBox(ctx,M+250-bs/2,y+(rh-bs)/2,bs,bs,f.col);txt(ctx,'+',M+475,y+rh*0.7,rh*0.6,INK,'center',700);bigBox(ctx,M+700-bs/2,y+(rh-bs)/2,bs,bs,f.col);txt(ctx,'=',M+925,y+rh*0.7,rh*0.6,INK,'center',700);txt(ctx,String(n),M+1150,y+rh*0.72,rh*0.62,INK,'center',700);
    if(ex){numIn(ctx,n,M+250-bs/2,y+(rh-bs)/2,bs,bs,null,true);numIn(ctx,0,M+700-bs/2,y+(rh-bs)/2,bs,bs,null,true);primjerOznaka(ctx,PW-M-170,y+rh/2+14);}}
  if(R>=4)txt(ctx,'Koliko je načina? ____   Što primjećuješ?',M,f.bottom-30,38,f.col,'left',700);}};
function vaga(ctx,cx,cy,w,L,Rt,col,hMax){const im=(typeof jkImg==='function')?jkImg('jk_vaga'):null;if(im){let W=w/0.603,H=W*im.height/im.width;if(hMax&&H>hMax){H=hMax;W=H*im.width/im.height;}const x0=cx-W/2,y0=cy-H*0.03;ctx.drawImage(im,x0,y0,W,H);
   [[x0+W*0.197,L],[x0+W*0.80,Rt]].forEach(([px,items])=>{const cw=Math.min(W*0.36,360);ctx.save();rrect(ctx,px-cw/2,cy-140,cw,124,24);ctx.fillStyle='#fff';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=col;ctx.stroke();ctx.restore();items(px,cy-40);});return;}
  return vagaStara(ctx,cx,cy,w,L,Rt,col);}
function vagaStara(ctx,cx,cy,w,L,Rt,col){ctx.save();ctx.strokeStyle=INK;ctx.lineWidth=6;ctx.fillStyle='#8d6e63';ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx-40,cy+110);ctx.lineTo(cx+40,cy+110);ctx.closePath();ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(cx-w/2,cy);ctx.lineTo(cx+w/2,cy);ctx.stroke();
  [[-1,L],[1,Rt]].forEach(([s,items])=>{const px=cx+s*w/2;ctx.beginPath();ctx.moveTo(px,cy);ctx.lineTo(px-w*0.18,cy+60);ctx.moveTo(px,cy);ctx.lineTo(px+w*0.18,cy+60);ctx.stroke();ctx.beginPath();ctx.ellipse(px,cy+64,w*0.22,16,0,0,7);ctx.fillStyle=col;ctx.fill();ctx.stroke();ctx.save();rrect(ctx,px-w*0.24,cy-150,w*0.48,128,24);ctx.fillStyle='#fff';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=col;ctx.stroke();ctx.restore();items(px,cy-40);});ctx.restore();}
GENS.vaga={cat:'matematika',sub:PROB,label:'Vaga u ravnoteži',desc:'Što stavljamo na vagu da bude u ravnoteži? Daroviti: zamjene (🍎 = 🍐🍐).',params:[],
 draw(ctx,o,r,p){const R=o._raz;const max=R<=1?5:R<=3?10:20;const f=frame(ctx,'matematika','Vaga u ravnoteži','Vaga je u ravnoteži: lijevo i desno je jednako. Upiši broj koji nedostaje.',p);const n=R>=5?4:5,rh=(f.bottom-f.top)/n;
  for(let i=0;i<n;i++){const y=f.top+i*rh;card(ctx,M,y+8,PW-2*M,rh-16,f.col,i%2?'#fff':f.col+'08');let a=ri(r,1,max-2),b=ri(r,1,Math.max(1,max-a)),c=ri(r,0,a+b-1);const box=(px,py,v,known)=>{if(known)txt(ctx,String(v),px,py+10,64,INK,'center',700);else{bigBox(ctx,px-50,py-95,100,100,f.col);if(i===0&&neCita())numIn(ctx,v,px-50,py-95,100,100,null,true);}};
    if(R>=5&&i===n-1){const A=ri(r,2,4);vaga(ctx,PW/2-300,y+rh*0.45,380,(px,py)=>emoji(ctx,'🍎',px,py-25,80),(px,py)=>{for(let k=0;k<A;k++)emoji(ctx,'🍐',px-60+k*42,py-25,60);},'#ffe0b2',rh*0.5);txt(ctx,`Koliko je 🍐 jedna 🍎?`,PW/2+40,y+rh*0.6,44,INK,'left',700);answerBox(ctx,PW-M-160,y+rh*0.45,110,f.col);continue;}
    vaga(ctx,PW/2,y+rh*0.42,PW*0.5,(px,py)=>{txt(ctx,`${a} + ${b}`,px,py+10,64,INK,'center',700);},(px,py)=>{txt(ctx,`${c} +`,px-60,py+10,64,INK,'center',700);box(px+70,py,a+b-c,false);},BOJE[i%BOJE.length],rh*0.55);
    if(i===0&&neCita())primjerOznaka(ctx,M+30,y+60);}}};
GENS.kucice={cat:'matematika',sub:PROB,label:'Brojevne kućice',desc:'Na krovu je broj, a na katovima parovi koji ga zajedno čine. Upiši što nedostaje.',params:[],
 draw(ctx,o,r,p){const R=o._raz;const max=R<=1?5:R<=2?7:R<=3?10:R<=4?15:20;const f=frame(ctx,'matematika','Brojevne kućice','Na svakom katu dva broja zajedno daju broj na krovu. Upiši broj koji nedostaje.',p);const nh=3,cw=(PW-2*M)/nh;
  for(let h=0;h<nh;h++){const N=ri(r,Math.max(4,max-4),max);const fl=Math.min(R<=2?4:6,N+1);const x=M+h*cw+30,w=cw-60,roof=180,y0=f.top+10;const fh=(f.bottom-y0-roof-20)/fl;const col=['#e8553a','#2f7fd1','#2e9b57'][h];
    ctx.save();ctx.beginPath();ctx.moveTo(x-10,y0+roof);ctx.lineTo(x+w/2,y0);ctx.lineTo(x+w+10,y0+roof);ctx.closePath();ctx.fillStyle=col;ctx.fill();ctx.restore();txt(ctx,String(N),x+w/2,y0+roof-36,96,'#fff','center',700);
    const used=shuffle(r,[...Array(N+1).keys()]).slice(0,fl);used.forEach((a,k)=>{const y=y0+roof+k*fh;ctx.save();ctx.fillStyle=k%2?'#fff':'#fff7e6';ctx.fillRect(x,y,w,fh);ctx.strokeStyle=INK;ctx.lineWidth=4;ctx.strokeRect(x,y,w,fh);ctx.beginPath();ctx.moveTo(x+w/2,y);ctx.lineTo(x+w/2,y+fh);ctx.stroke();ctx.restore();
      const hideL=r()<0.5,bs=Math.min(fh*0.7,w*0.32);[[a,hideL],[N-a,!hideL]].forEach(([v,hd],s)=>{const bx=x+(s?w*0.75:w*0.25)-bs/2,by=y+(fh-bs)/2;if(hd&&!(k===0&&h===0&&neCita()))bigBox(ctx,bx,by,bs,bs,col);else numIn(ctx,v,bx,by,bs,bs,null,hd);});});}}};
GENS.magicni={cat:'matematika',sub:PROB,label:'Čarobni trokut',desc:'Upiši brojeve 1–6 u krugove tako da je zbroj na svakoj stranici isti.',params:[],
 draw(ctx,o,r,p){const R=o._raz;const f=frame(ctx,'matematika','Čarobni trokut','Upiši brojeve od 1 do 6 u prazne krugove. Na svakoj strani trokuta zbroj mora biti isti.',p);
  const SOL={9:[1,5,3,4,2,6],10:[1,6,3,2,5,4],11:[4,2,5,3,1,6],12:[4,3,5,1,6,2]};const sums=shuffle(r,Object.keys(SOL)).slice(0,2);
  sums.forEach((S,q)=>{const sol=SOL[S];const cx=PW/2,cy=f.top+340+q*((f.bottom-f.top)/2),Rr=Math.min(380,(f.bottom-f.top)/4.3);const A=[cx,cy-Rr],B=[cx-Rr*1.1,cy+Rr*0.75],C=[cx+Rr*1.1,cy+Rr*0.75];
    const pts=[A,[(A[0]+B[0])/2,(A[1]+B[1])/2],B,[(B[0]+C[0])/2,(B[1]+C[1])/2],C,[(C[0]+A[0])/2,(C[1]+A[1])/2]];ctx.save();ctx.beginPath();ctx.moveTo(...A);ctx.lineTo(...B);ctx.lineTo(...C);ctx.closePath();ctx.fillStyle=BOJE[q*3]+'66';ctx.fill();ctx.lineWidth=6;ctx.strokeStyle=f.col;ctx.stroke();ctx.restore();
    const show=new Set(R<=2?[0,2,4,1]:R<=3?[0,2,4]:R<=4?[0,3]:[1]);pts.forEach((pt,k)=>{ctx.save();ctx.beginPath();ctx.arc(pt[0],pt[1],62,0,7);ctx.fillStyle='#fff';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=INK;if(!show.has(k))ctx.setLineDash([10,8]);ctx.stroke();ctx.restore();if(show.has(k))txt(ctx,String(sol[k]),pt[0],pt[1]+24,70,INK,'center',700);});
    txt(ctx,`Zbroj na svakoj strani: ${S}`,cx,cy+Rr*0.75+120,44,f.col,'center',700);});}};
GENS.greska={cat:'matematika',sub:PROB,label:'Pronađi grešku',desc:'Jurko je riješio račune, ali neki su netočni. Označi i ispravi.',params:[],
 draw(ctx,o,r,p){const R=o._raz;const max=R<=1?5:R<=2?10:R<=3?planDo():20;const n=nOf(o,[0,5,6,8,10,10]);const f=frame(ctx,'matematika','Pronađi grešku','Sova Jurko je riješila račune. Provjeri: ako je točno, oboji zeleni krug, a ako nije, crveni i napiši točan broj.',p);
  const rh=(f.bottom-f.top-60)/n;emoji(ctx,'🦉',PW-M-70,f.top+20,80);const wrong=new Set(shuffle(r,[...Array(n).keys()]).slice(0,Math.max(2,Math.round(n/3))));
  for(let i=0;i<n;i++){const y=f.top+60+i*rh;card(ctx,M,y+6,PW-2*M,rh-12,f.col,i%2?'#fff':BOJE[i%BOJE.length]+'33');const plus=r()<0.5;let a=ri(r,0,max),b=plus?ri(r,0,max-a):ri(r,0,a);let c=plus?a+b:a-b;if(wrong.has(i))c=Math.max(0,c+pick(r,[-1,1,2]))===c?c+1:Math.max(0,c+pick(r,[-1,1,2]));
    const sz=Math.min(80,rh*0.5);txt(ctx,`${a} ${plus?'+':'−'} ${b} = ${c}`,M+60,y+rh/2+sz*0.35,sz,INK,'left',700);ring(ctx,PW-M-460,y+rh/2,Math.min(44,rh*0.3),'#2e9b57');ring(ctx,PW-M-350,y+rh/2,Math.min(44,rh*0.3),'#d33');answerBox(ctx,PW-M-240,y+rh/2-Math.min(55,rh*0.35),Math.min(110,rh*0.7),f.col);}}};
GENS.znak={cat:'matematika',sub:PROB,label:'Koji znak? Koji broj?',desc:'Upiši + ili −, ili broj koji se skriva.',params:[],
 draw(ctx,o,r,p){const R=o._raz;const max=R<=1?5:R<=2?10:R<=3?planDo():20;const n=nOf(o,[0,6,8,10,12,12]);const f=frame(ctx,'matematika','Koji znak? Koji broj?','Upiši u kućicu znak + ili −, ili broj koji nedostaje.',p);const cols=2,rows=Math.ceil(n/cols),cw=(PW-2*M)/cols,rh=(f.bottom-f.top)/rows;
  for(let i=0;i<n;i++){const x=M+(i%cols)*cw,y=f.top+Math.floor(i/cols)*rh;card(ctx,x+8,y+8,cw-16,rh-16,f.col,BOJE[i%BOJE.length]+'33');const plus=r()<0.5;let a=ri(r,0,max),b=plus?ri(r,0,max-a):ri(r,0,a);const c=plus?a+b:a-b;const hide=R<=1?'op':pick(r,['op','a','b']);
    const parts=[String(a),plus?'+':'−',String(b),'=',String(c)];const hi=hide==='op'?1:hide==='a'?0:2;const sz=Math.min(72,rh*0.42),bs=sz*1.25;let xx=x+40;parts.forEach((t,k)=>{if(k===hi){bigBox(ctx,xx,y+rh/2-bs/2,bs,bs,f.col);if(i===0&&neCita())numIn(ctx,t,xx,y+rh/2-bs/2,bs,bs,null,true);xx+=bs+18;}else{txt(ctx,t,xx+sz*0.4,y+rh/2+sz*0.35,sz,INK,'center',700);xx+=sz*(t.length>1?1.2:0.95)+10;}});}}};
GENS.dizalo={cat:'matematika',sub:PROB,label:'Dizalo',desc:'Dizalo se penje i spušta. Na kojem je katu?',params:[],
 draw(ctx,o,r,p){const R=o._raz;const top_=R<=2?10:20;const f=frame(ctx,'matematika','Dizalo','Kreni s označenog kata. Prati strelice gore i dolje. Na kojem si katu na kraju?',p);const bw=300,bx=M+30,fh=(f.bottom-f.top-40)/(top_+1);
  const fhh=(f.bottom-f.top-150)/(top_+1);const yb=f.bottom-10;const yt=yb-(top_+1)*fhh;ctx.save();
  // krov, antena i zastavica
  ctx.fillStyle='#78909c';ctx.fillRect(bx-10,yt-34,bw+20,34);ctx.strokeStyle=INK;ctx.lineWidth=4;ctx.strokeRect(bx-10,yt-34,bw+20,34);ctx.beginPath();ctx.moveTo(bx+bw*0.75,yt-34);ctx.lineTo(bx+bw*0.75,yt-120);ctx.stroke();ctx.beginPath();ctx.moveTo(bx+bw*0.75,yt-120);ctx.lineTo(bx+bw*0.75+46,yt-106);ctx.lineTo(bx+bw*0.75,yt-92);ctx.closePath();ctx.fillStyle='#e8553a';ctx.fill();ctx.stroke();
  // pročelje
  ctx.fillStyle='#ffe0b2';ctx.fillRect(bx,yt,bw,yb-yt);const sx=bx+bw/2-34,sw=68;ctx.fillStyle='#b0bec5';ctx.fillRect(sx,yt,sw,yb-yt);
  for(let k=0;k<=top_;k++){const y=yb-(k+1)*fhh;ctx.strokeStyle='#d7a86e';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(bx,y);ctx.lineTo(bx+bw,y);ctx.stroke();const wh=fhh*0.6,ww=Math.min(36,wh*1.2);[bx+70,bx+bw-70-ww].forEach(wx=>{ctx.fillStyle=k===0?'#8d6e63':'#bbdefb';if(k===0&&wx>bx+bw/2){}ctx.fillRect(wx,y+fhh*0.2,ww,wh);ctx.strokeStyle=INK;ctx.lineWidth=2;ctx.strokeRect(wx,y+fhh*0.2,ww,wh);});
   ctx.beginPath();ctx.arc(bx-34,y+fhh/2,Math.min(26,fhh*0.48),0,7);ctx.fillStyle='#fff';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=INK;ctx.stroke();txt(ctx,String(k),bx-34,y+fhh/2+Math.min(26,fhh*0.48)*0.4,Math.min(30,fhh*0.7),INK,'center',700);}
  const ck=Math.floor(top_/2);const cy=yb-(ck+1)*fhh;ctx.fillStyle='#ffd166';ctx.fillRect(sx+6,cy+3,sw-12,fhh-6);ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.strokeRect(sx+6,cy+3,sw-12,fhh-6);ctx.beginPath();ctx.moveTo(sx+sw/2,cy+3);ctx.lineTo(sx+sw/2,cy+fhh-3);ctx.stroke();
  ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.strokeRect(bx,yt,bw,yb-yt);ctx.restore();emoji(ctx,'🛗',bx+bw/2,yt-70,60);
  const n=6,rh=(f.bottom-f.top)/n;for(let i=0;i<n;i++){const y=f.top+i*rh,x=bx+bw+60;card(ctx,x,y+10,PW-M-x,rh-20,f.col,BOJE[i%BOJE.length]+'33');let pos=ri(r,0,top_);const steps=[];const ns=R<=1?1:R<=3?2:3;for(let s=0;s<ns;s++){let d;do{d=ri(r,-5,5);}while(d===0||pos+d<0||pos+d>top_);steps.push(d);pos+=d;}const start=pos-steps.reduce((a,b)=>a+b,0);
    emoji(ctx,'🧒',x+60,y+rh/2,80);txt(ctx,String(start),x+130,y+rh/2+28,72,INK,'left',700);let xx=x+240;steps.forEach(d=>{txt(ctx,(d>0?'⬆ +':'⬇ −')+Math.abs(d),xx,y+rh/2+20,56,d>0?'#2e9b57':'#e8553a','left',700);xx+=200;});txt(ctx,'=',xx,y+rh/2+24,64,INK,'left',700);bigBox(ctx,xx+60,y+rh/2-55,110,110,f.col);if(i===0&&neCita())numIn(ctx,pos,xx+60,y+rh/2-55,110,110,null,true);}}};
GENS.putmreza={cat:'matematika',sub:PROB,label:'Put s točnim zbrojem',desc:'Od zvjezdice do cilja, samo desno i dolje: nađi put čiji je zbroj točno zadani broj.',params:[],
 draw(ctx,o,r,p){const R=o._raz;const N=R<=2?3:4;const f=frame(ctx,'matematika','Put s točnim zbrojem','Kreni od ⭐ do 🏁. Smiješ ići samo desno ➡ i dolje ⬇. Zbroji brojeve na putu. Nađi put sa zadanim zbrojem i oboji ga.',p);
  [0,1].forEach(q=>{const g=[...Array(N)].map(()=>[...Array(N)].map(()=>ri(r,0,R<=2?3:5)));let i=0,j=0,s=g[0][0];while(i<N-1||j<N-1){if(i===N-1||(j<N-1&&r()<0.5))j++;else i++;s+=g[i][j];}
    const S=Math.min(f.bottom-f.top-200,1500)/2-40,cs=S/N,x0=PW/2-S/2,y0=f.top+60+q*(S+130);txt(ctx,`Zbroj na putu: ${s}`,PW/2,y0-14,44,f.col,'center',700);
    for(let a=0;a<N;a++)for(let b=0;b<N;b++){const x=x0+b*cs,y=y0+a*cs;ctx.save();ctx.fillStyle=BOJE[(a+b)%BOJE.length]+'66';ctx.fillRect(x,y,cs,cs);ctx.strokeStyle=INK;ctx.lineWidth=4;ctx.strokeRect(x,y,cs,cs);ctx.restore();txt(ctx,String(g[a][b]),x+cs/2,y+cs*0.66,cs*0.45,INK,'center',700);}
    emoji(ctx,'⭐',x0-50,y0+cs/2,70);emoji(ctx,'🏁',x0+S+50,y0+S-cs/2,70);});}};
GENS.procjena={cat:'matematika',sub:PROB,label:'Procijeni pa prebroji',desc:'Najprije pogodi koliko ih ima, a onda prebroji. Jesi li bio blizu?',params:[{key:'motiv',label:'Motiv',opts:MOTIF_OPTS,def:'auto'}],
 draw(ctx,o,r,p){const R=o._raz;const f=frame(ctx,'matematika','Procijeni pa prebroji','Pogledaj sliku samo malo. Napiši koliko misliš da ih ima. Onda prebroji i napiši točno.',p);const ic=(MOTIFS[o.motiv]&&MOTIFS[o.motiv].ikone)||COUNT_ICONS;
  [0,1].forEach(q=>{const N=ri(r,R<=1?5:8,R<=2?10:R<=3?15:20);const e=pick(r,ic);const ah=(f.bottom-f.top)/2-20,y0=f.top+q*(ah+20);card(ctx,M,y0,PW-2*M,ah,f.col,BOJE[q*4]+'33');const pts=[];
    for(let k=0;k<N;k++){let x,y,t=0;do{x=ri(r,M+70,PW-M-560);y=ri(r,y0+70,y0+ah-70);t++;}while(t<300&&pts.some(z=>Math.hypot(z[0]-x,z[1]-y)<110));pts.push([x,y]);emoji(ctx,e,x,y,90);}
    const bx=PW-M-460;emoji(ctx,'🤔',bx+60,y0+ah*0.3,90);txt(ctx,'mislim',bx+120,y0+ah*0.3+15,40,INK,'left',700);bigBox(ctx,bx+300,y0+ah*0.3-60,120,120,f.col);emoji(ctx,'👆',bx+60,y0+ah*0.7,90);txt(ctx,'točno',bx+120,y0+ah*0.7+15,40,INK,'left',700);bigBox(ctx,bx+300,y0+ah*0.7-60,120,120,f.col);});}};

// ---------- PRIRODA I DRUŠTVO: istraživanje i grafovi ----------
const ISTR='Istraživanje i grafovi';
function barGrid(ctx,x,y,w,h,cats,max,col,fill){const cw=w/cats.length,ch=h/max;cats.forEach((c,i)=>{for(let k=0;k<max;k++){ctx.save();ctx.strokeStyle='#b9b4c3';ctx.lineWidth=2;ctx.strokeRect(x+i*cw+cw*0.2,y+h-(k+1)*ch,cw*0.6,ch);if(fill&&k<fill[i]){ctx.fillStyle=BOJE[i%BOJE.length];ctx.fillRect(x+i*cw+cw*0.2+2,y+h-(k+1)*ch+2,cw*0.6-4,ch-4);}ctx.restore();}emoji(ctx,c,x+i*cw+cw/2,y+h+60,90);});
  for(let k=0;k<=max;k++)txt(ctx,String(k),x-20,y+h-k*ch+12,28,'#8a8496','right',700);ctx.save();ctx.strokeStyle=INK;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y+h);ctx.lineTo(x+w,y+h);ctx.stroke();ctx.restore();}
const DANI_K=['PON','UTO','SRI','ČET','PET','SUB','NED'];
GENS.vrijeme={cat:'pid',sub:ISTR,label:'Vrijeme kroz tjedan',desc:'Piktogram vremena za 7 dana: prebroji, upiši u tablicu i oboji stupce.',params:[],
 draw(ctx,o,r,p){const R=o._raz;const s=currentSeason();const W=s==='zima'?['☀️','☁️','🌧️','❄️']:s==='ljeto'?['☀️','⛅','🌧️']:['☀️','☁️','🌧️','⛅'];const days=DANI_K.map(()=>pick(r,W));const f=frame(ctx,'pid','Kakvo je bilo vrijeme?','Pogledaj vrijeme za svaki dan u tjednu. Prebroji i upiši koliko je kojih dana. Oboji stupce.',p);
  const cw=(PW-2*M)/7;days.forEach((d,i)=>{ctx.save();rrect(ctx,M+i*cw+6,f.top,cw-12,230,24);ctx.fillStyle=BOJE[i%BOJE.length]+'88';ctx.fill();ctx.restore();txt(ctx,DANI_K[i],M+i*cw+cw/2,f.top+56,34,INK,'center',700);emoji(ctx,d,M+i*cw+cw/2,f.top+150,110);});
  const ty=f.top+290,tw=(PW-2*M)/W.length;W.forEach((w,i)=>{card(ctx,M+i*tw+10,ty,tw-20,170,f.col,'#fff');emoji(ctx,w,M+i*tw+tw*0.3,ty+85,90);bigBox(ctx,M+i*tw+tw*0.55,ty+30,110,110,f.col);});
  barGrid(ctx,M+60,ty+230,PW-2*M-80,f.bottom-ty-420,W,7,f.col);
  if(R>=3)txt(ctx,R>=4?'Kojih je dana bilo najviše? Za koliko više nego kišnih?':'Zaokruži vrijeme kojeg je bilo najviše.',M,f.bottom-10,34,f.col,'left',700);}};
GENS.vocegraf={cat:'pid',sub:ISTR,label:'Omiljeno voće u razredu',desc:'Djeca su glasala za voće: prebroji glasove i oboji stupčasti graf.',params:[],
 draw(ctx,o,r,p){const R=o._raz;const F=shuffle(r,['🍎','🍌','🍓','🍐','🍊','🍇']).slice(0,R<=1?3:4);const max=R<=1?5:8;const cnt=F.map(()=>ri(r,1,max));const f=frame(ctx,'pid','Omiljeno voće','Svako dijete je izabralo jedno voće. Prebroji koliko je djece izabralo koje voće i oboji toliko kvadratića.',p);
  const kids=['🧒','👧','👦','🧑'];const votes=[];F.forEach((e,i)=>{for(let k=0;k<cnt[i];k++)votes.push(e);});const sv=shuffle(r,votes);const per=Math.ceil(sv.length/2),vw=(PW-2*M)/per;
  sv.forEach((e,k)=>{const x=M+(k%per)*vw+vw/2,y=f.top+60+Math.floor(k/per)*170;emoji(ctx,kids[k%4],x,y,Math.min(90,vw*0.8));emoji(ctx,e,x,y+75,Math.min(60,vw*0.55));});
  const gy=f.top+400;barGrid(ctx,M+60,gy,PW-2*M-80,f.bottom-gy-(R>=3?220:150),F,max,f.col);
  if(R>=3){const qy=f.bottom-90;txt(ctx,'Koliko je djece ukupno glasalo?',M,qy,36,INK,'left',700);answerBox(ctx,M+620,qy-70,100,f.col);if(R>=4){txt(ctx,'Koje voće je pobijedilo?',M+800,qy,36,INK,'left',700);}}}};
GENS.biljka={cat:'pid',sub:ISTR,label:'Dnevnik rasta biljke',desc:'Biljka raste: izmjeri kvadratićima, oboji stupce i predvidi koliko će narasti.',params:[],
 draw(ctx,o,r,p){const R=o._raz;const n=6;const h=[];let v=ri(r,0,1);for(let i=0;i<n;i++){v+=ri(r,0,2);h.push(Math.min(10,Math.max(1,v)));}const f=frame(ctx,'pid','Kako raste grah?','Svaki dan smo nacrtali biljku. Prebroji koliko je kvadratića visoka i upiši. Što misliš, koliko će biti visoka sedmi dan?',p);
  const cw=(PW-2*M)/(n+1),cell=Math.min(70,(f.bottom-f.top-420)/10);const by=f.top+10*cell+40;
  for(let i=0;i<=n;i++){const x=M+i*cw+cw/2;for(let k=0;k<10;k++){ctx.save();ctx.strokeStyle='#d7e9f5';ctx.lineWidth=2;ctx.strokeRect(x-cell/2,by-(k+1)*cell,cell,cell);ctx.restore();}
    if(i<n){ctx.save();ctx.strokeStyle='#2e9b57';ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(x,by);ctx.lineTo(x,by-h[i]*cell);ctx.stroke();ctx.restore();emoji(ctx,'🌱',x,by-h[i]*cell-10,Math.min(80,cw*0.7));}else txt(ctx,'?',x,by-4*cell,120,f.col,'center',700);
    emoji(ctx,'🪴',x,by+40,70);txt(ctx,`${i+1}. dan`,x,by+120,30,INK,'center',700);bigBox(ctx,x-50,by+150,100,100,f.col);}
  txt(ctx,'Što je biljci potrebno? Zaokruži:',M,f.bottom-60,36,INK,'left',700);['💧','☀️','🍬','🌍','📺'].forEach((e,k)=>emoji(ctx,e,M+760+k*130,f.bottom-70,90));}};
function termo(ctx,cx,y,h,t,col){ctx.save();rrect(ctx,cx-26,y,52,h,26);ctx.fillStyle='#fff';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.stroke();ctx.beginPath();ctx.arc(cx,y+h+20,46,0,7);ctx.fillStyle='#e53935';ctx.fill();ctx.stroke();const lv=(t+10)/45;ctx.fillStyle='#e53935';ctx.fillRect(cx-14,y+h-h*lv,28,h*lv+10);
  for(let k=-10;k<=35;k+=5){const yy=y+h-h*(k+10)/45;ctx.fillStyle=INK;ctx.fillRect(cx+26,yy,16,3);ctx.font=`700 22px ${FONT}`;ctx.fillText(String(k),cx+48,yy+8);}ctx.restore();}
GENS.termometar={cat:'pid',sub:ISTR,label:'Termometar i godišnja doba',desc:'Očitaj temperaturu, spoji s godišnjim dobom i odjećom.',params:[],
 draw(ctx,o,r,p){const R=o._raz;const D=shuffle(r,[['⛄',-5,'🧤'],['🌷',15,'🧥'],['☀️',30,'🩴'],['🍂',10,'☂️']]);const f=frame(ctx,'pid','Toplo ili hladno?','Pogledaj termometre. Spoji svaki termometar s godišnjim dobom i s odjećom koja nam tada treba.',p);const cw=(PW-2*M)/4,th=(f.bottom-f.top)*0.38;
  D.forEach((d,i)=>{const cx=M+i*cw+cw/2-30;termo(ctx,cx,f.top+20,th,d[1],f.col);if(R>=3){bigBox(ctx,cx-55,f.top+th+90,110,90,f.col);txt(ctx,'°C',cx+75,f.top+th+150,32,INK,'left',700);}dotC(ctx,cx,f.top+th+(R>=3?210:110),f.col);});
  const s1=shuffle(r,D),s2=shuffle(r,D);const y1=f.top+th+320,y2=f.bottom-120;s1.forEach((d,i)=>{const cx=M+i*cw+cw/2;dotC(ctx,cx,y1-80,f.col);emoji(ctx,d[0],cx,y1,130);});s2.forEach((d,i)=>{const cx=M+i*cw+cw/2;dotC(ctx,cx,y2-80,f.col);emoji(ctx,d[2],cx,y2,120);});}};
GENS.lentadana={cat:'pid',sub:ISTR,label:'Lenta vremena: moj dan',desc:'Poveži sličice s dijelom dana na lenti vremena.',params:[],
 draw(ctx,o,r,p){const R=o._raz;const S=[['🌅','jutro','#ffe082'],['☀️','podne','#fff59d'],['🌇','večer','#ffab91'],['🌙','noć','#9fa8da']];const A=[['⏰',0],['🥣',0],['🏫',0],['🍝',1],['🛝',1],['🍽️',2],['🛁',2],['📖',2],['😴',3]];const it=shuffle(r,A).slice(0,R<=1?4:R<=3?6:8);
  const f=frame(ctx,'pid','Moj dan','Kada to radiš? Spoji svaku sličicu s dijelom dana na lenti. Nacrtaj na kraju što ti najviše voliš raditi.',p);const lw=(PW-2*M)/4,ly=f.top+40;
  S.forEach(([e,t,c],i)=>{ctx.save();ctx.fillStyle=c;ctx.beginPath();const x=M+i*lw;ctx.moveTo(x,ly);ctx.lineTo(x+lw-20,ly);ctx.lineTo(x+lw+20,ly+110);ctx.lineTo(x+lw-20,ly+220);ctx.lineTo(x,ly+220);ctx.lineTo(x+40,ly+110);ctx.closePath();ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=4;ctx.stroke();ctx.restore();emoji(ctx,e,x+lw/2,ly+90,100);txt(ctx,t,x+lw/2,ly+190,36,INK,'center',700);dotC(ctx,x+lw/2,ly+250,f.col);});
  const cols=4,rh=200,cw=(PW-2*M)/cols;it.forEach(([e],k)=>{const x=M+(k%cols)*cw+cw/2,y=ly+470+Math.floor(k/cols)*300;dotC(ctx,x,y-110,f.col);emoji(ctx,e,x,y,140);});
  const dy=f.bottom-380;ctx.save();rrect(ctx,M,dy,PW-2*M,360,24);ctx.setLineDash([16,12]);ctx.lineWidth=4;ctx.strokeStyle=f.col;ctx.stroke();ctx.restore();pikto(ctx,'🎨',M+70,dy+60,90,f.col);}};
GENS.putdoskole={cat:'pid',sub:ISTR,label:'Put do škole (mreža)',desc:'Ucrtaj siguran put od kuće do škole preko pješačkog prijelaza i prebroji korake.',params:[],
 draw(ctx,o,r,p){const R=o._raz;const N=R<=2?5:6;const f=frame(ctx,'pid','Siguran put do škole','Nacrtaj put od 🏠 do 🏫. Idi samo po poljima, ne preko drveća. Cestu prijeđi samo na pješačkom prijelazu 🚸. Prebroji korake.',p);
  const S=Math.min(PW-2*M-100,f.bottom-f.top-260),cs=S/N,x0=PW/2-S/2,y0=f.top+20;const road=ri(r,2,N-3);const cross=ri(r,0,N-1);const trees=new Set();for(let k=0;k<N+1;k++){const a=ri(r,0,N-1),b=ri(r,0,N-1);if(a!==road&&!(a===0&&b===0)&&!(a===N-1&&b===N-1))trees.add(a+','+b);}
  for(let a=0;a<N;a++)for(let b=0;b<N;b++){const x=x0+b*cs,y=y0+a*cs;ctx.save();ctx.fillStyle=a===road?'#90a4ae':'#c8e6c9';ctx.fillRect(x,y,cs,cs);ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.strokeRect(x,y,cs,cs);ctx.restore();
    if(a===road&&b===cross){ctx.save();ctx.fillStyle='#fff';for(let k=0;k<5;k++)ctx.fillRect(x+cs*0.1+k*cs*0.17,y+cs*0.1,cs*0.1,cs*0.8);ctx.restore();}
    if(trees.has(a+','+b))emoji(ctx,'🌳',x+cs/2,y+cs/2,cs*0.75);}
  emoji(ctx,'🏠',x0+cs/2,y0+cs/2,cs*0.8);emoji(ctx,'🏫',x0+S-cs/2,y0+S-cs/2,cs*0.8);emoji(ctx,'🚗',x0+((cross+2)%N)*cs+cs/2,y0+road*cs+cs/2,cs*0.7);
  const qy=y0+S+70;txt(ctx,'Koliko koraka?',M,qy+40,40,INK,'left',700);answerBox(ctx,M+340,qy-20,100,f.col);if(R>=4)txt(ctx,'Postoji li kraći siguran put? Nacrtaj ga drugom bojom.',M,qy+130,36,f.col,'left',700);}};
GENS.krugdoba={cat:'pid',sub:ISTR,label:'Krug godišnjih doba',desc:'Krug s četiri doba: spoji sličice s pravim dijelom kruga i nastavi redoslijed.',params:[],
 draw(ctx,o,r,p){const R=o._raz;const S=[['🌷','proljeće','#c5e1a5'],['☀️','ljeto','#fff59d'],['🍂','jesen','#ffcc80'],['⛄','zima','#b3e5fc']];const I=[['🐣',0],['🦋',0],['🍉',1],['🏖️',1],['🎃',2],['🌰',2],['🛷',3],['🧤',3]];const it=shuffle(r,I).slice(0,R<=1?4:8);
  const f=frame(ctx,'pid','Godišnja doba u krugu','Spoji svaku sličicu s pravim godišnjim dobom u krugu. Što dolazi poslije jeseni?',p);const cx=PW/2,cy=f.top+560,Rr=430;
  S.forEach(([e,t,c],i)=>{const a0=-Math.PI/2+i*Math.PI/2;ctx.save();ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,Rr,a0,a0+Math.PI/2);ctx.closePath();ctx.fillStyle=c;ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.stroke();ctx.restore();const am=a0+Math.PI/4;emoji(ctx,e,cx+Math.cos(am)*Rr*0.55,cy+Math.sin(am)*Rr*0.55-20,120);txt(ctx,t,cx+Math.cos(am)*Rr*0.55,cy+Math.sin(am)*Rr*0.55+80,36,INK,'center',700);});
  ctx.save();ctx.strokeStyle=f.col;ctx.lineWidth=8;ctx.beginPath();ctx.arc(cx,cy,Rr+40,-Math.PI/2+0.2,Math.PI*1.3);ctx.stroke();ctx.restore();
  const ly=cy+Rr+170;const cw=(PW-2*M)/Math.min(4,it.length);it.forEach(([e],k)=>{const x=M+(k%4)*cw+cw/2,y=ly+Math.floor(k/4)*190;dotC(ctx,x,y-80,f.col);emoji(ctx,e,x,y,120);});
  if(R>=3)txt(ctx,'Poslije jeseni dolazi:',M,f.bottom-30,40,INK,'left',700),wline(ctx,M+420,M+900,f.bottom-30);}};
GENS.venn={cat:'pid',sub:ISTR,label:'Dom, škola ili oboje? (Vennov dijagram)',desc:'Dva kruga: što pripada domu, što školi, a što i jednom i drugom.',params:[],
 draw(ctx,o,r,p){const R=o._raz;const I=[['🛏️',0],['🛁',0],['🧸',0],['🍳',0],['👩‍🏫',1],['🏫',1],['🔔',1],['📕',2],['🖍️',2],['🪑',2],['🍽️',2],['🎒',1]];const it=shuffle(r,I).slice(0,R<=1?6:R<=3?8:10);
  const f=frame(ctx,'pid','Dom, škola ili oboje?','Povuci crtu od sličice do pravog dijela. Ako pripada i domu i školi, ide u sredinu.',p);const cy=f.top+430,Rr=380;
  [[PW/2-240,'#ffccbc','🏠','dom'],[PW/2+240,'#bbdefb','🏫','škola']].forEach(([x,c,e,t])=>{ctx.save();ctx.globalAlpha=0.75;ctx.beginPath();ctx.arc(x,cy,Rr,0,7);ctx.fillStyle=c;ctx.fill();ctx.globalAlpha=1;ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.stroke();ctx.restore();emoji(ctx,e,x+(x<PW/2?-200:200),cy-200,110);txt(ctx,t,x+(x<PW/2?-200:200),cy-100,40,INK,'center',700);});
  txt(ctx,'oboje',PW/2,cy-240,36,INK,'center',700);const ly=cy+Rr+170,cols=Math.min(5,it.length),cw=(PW-2*M)/cols;it.forEach(([e],k)=>{const x=M+(k%cols)*cw+cw/2,y=ly+Math.floor(k/cols)*200;dotC(ctx,x,y-80,f.col);emoji(ctx,e,x,y,120);});}};
// ---------- PONAVLJANJE PRIJE ISPITA ----------
const ISPIT={skola:{n:'Škola',tn:[['Učiteljica nam pomaže učiti.',1],['U razredu trčimo i vičemo.',0],['Kad želim nešto reći, dignem ruku.',1],['Školsku torbu pospremim sama ili sam.',1],['Na odmoru jedemo užinu.',1],['Knjige smijemo trgati.',0]],sp:[['🎒','torba'],['✏️','olovka'],['📕','knjiga'],['🔔','zvono'],['🪑','stolac']],ul:[['✏️','🖍️','📕','✂️','🍕'],['👩‍🏫','🧑‍🎓','🧒','👧','🐟']],dop:[['Kad uđem u razred, ___ učiteljicu.','pozdravim'],['Knjige nosim u ___.','torbi']],bank:['pozdravim','torbi','klupi']},
 obitelj:{n:'Obitelj i dom',tn:[['Mama i tata su moji roditelji.',1],['Baka je mamina ili tatina mama.',1],['U kupaonici kuhamo ručak.',0],['Kod kuće pomažem pospremati.',1],['Brat i sestra su djeca istih roditelja.',1],['Krevet je u kuhinji.',0]],sp:[['🛏️','spavaća soba'],['🛁','kupaonica'],['🍳','kuhinja'],['🛋️','dnevni boravak']],ul:[['👩','👨','👵','👴','🚗'],['🛏️','🛋️','🪑','🚪','🐘']],dop:[['Mamina mama je moja ___.','baka'],['Spavam u ___ sobi.','spavaćoj']],bank:['baka','spavaćoj','djed']},
 doba:{n:'Godišnja doba',tn:[['Zimi pada snijeg.',1],['Ljeti nosimo kapu i rukavice.',0],['U jesen lišće pada sa stabala.',1],['U proljeće cvjeta cvijeće.',1],['Poslije zime dolazi jesen.',0],['Godina ima četiri godišnja doba.',1]],sp:[['⛄','zima'],['🌷','proljeće'],['🏖️','ljeto'],['🍂','jesen']],ul:[['⛄','🛷','🧤','❄️','🍉'],['🍂','🌰','🎃','🍄','🐣']],dop:[['Poslije zime dolazi ___.','proljeće'],['U jesen lišće ___ sa stabala.','pada']],bank:['proljeće','pada','ljeto']},
 promet:{n:'Promet',tn:[['Ulicu prelazim na pješačkom prijelazu.',1],['Na crveno svjetlo pješak ide.',0],['U autu se vežem pojasom.',1],['Igram se loptom na cesti.',0],['Na biciklu nosim kacigu.',1],['Prije prelaska ceste gledam lijevo i desno.',1]],sp:[['🚦','semafor'],['🚸','pješački prijelaz'],['🚌','autobus'],['🚲','bicikl']],ul:[['🚗','🚌','🚲','🚂','🌳'],['🚦','🚸','🛑','⛔','🍦']],dop:[['Na ___ svjetlo stojim i čekam.','crveno'],['Cestu prelazim na pješačkom ___.','prijelazu']],bank:['crveno','prijelazu','zeleno']},
 zdravlje:{n:'Moje zdravlje',tn:[['Prije jela operem ruke.',1],['Zube peremo ujutro i navečer.',1],['Svaki dan jedem samo slatkiše.',0],['Voće i povrće su zdravi.',1],['Dovoljno spavanja je važno.',1],['Kad kišem, ne trebam pokriti usta.',0]],sp:[['🪥','četkica za zube'],['🧼','sapun'],['🍎','voće'],['🛏️','spavanje']],ul:[['🍎','🥕','🥦','🍐','🍭'],['🪥','🧼','🧴','🧽','⚽']],dop:[['Zube perem ___ puta na dan.','dva'],['Prije jela perem ___.','ruke']],bank:['dva','ruke','noge']},
 vrijeme:{n:'Dani i dijelovi dana',tn:[['Tjedan ima sedam dana.',1],['Poslije ponedjeljka dolazi srijeda.',0],['Noću spavamo.',1],['Subota i nedjelja su vikend.',1],['Ujutro jedemo večeru.',0],['Danas je dan između jučer i sutra.',1]],sp:[['🌅','jutro'],['☀️','podne'],['🌇','večer'],['🌙','noć']],ul:[['🌅','☀️','🌇','🌙','🍕'],['⏰','🥣','🏫','🪥','🐘']],dop:[['Poslije utorka dolazi ___.','srijeda'],['Tjedan ima ___ dana.','sedam']],bank:['srijeda','sedam','petak']},
 priroda:{n:'Biljke i životinje',tn:[['Biljci trebaju voda i svjetlost.',1],['Pas je domaća životinja.',1],['Mače je mladunče psa.',0],['Medvjed živi u šumi.',1],['Kamen je živ.',0],['Pile se izleže iz jajeta.',1]],sp:[['🐄','tele'],['🐔','pile'],['🐑','janje'],['🐕','štene']],ul:[['🐄','🐖','🐑','🐔','🦁'],['🌳','🌷','🌵','🍀','🪨']],dop:[['Biljci trebaju voda i ___.','svjetlost'],['Mladunče mačke je ___.','mače']],bank:['svjetlost','mače','tele']},
 okolis:{n:'Otpad i okoliš',tn:[['Papir bacamo u plavu kantu.',1],['Smeće bacamo u šumu.',0],['Kad izlazim iz sobe, ugasim svjetlo.',1],['Dok perem zube, zatvorim vodu.',1],['Staklene boce idu u zelenu kantu.',1],['Plastika ide u smeđu kantu.',0]],sp:[['📰','plava kanta'],['🧴','žuta kanta'],['🍾','zelena kanta'],['🍌','smeđa kanta']],ul:[['📰','📦','📄','📕','🍌'],['🍾','🫙','🥛','🥤','🧸']],dop:[['Papir bacamo u ___ kantu.','plavu'],['Dok perem zube, ___ vodu.','zatvorim']],bank:['plavu','zatvorim','žutu']}};
GENS.ispit={cat:'pid',sub:'Ponavljanje prije ispita',label:'Ponavljanje prije ispita',desc:'Četiri dijela: točno ili netočno, spoji, prekriži uljeza i dopuni. Teme prirode i društva za 1. razred.',params:[{key:'tema',label:'Tema',opts:Object.entries(ISPIT).map(([k,v])=>[k,v.n]),def:'doba'}],
 draw(ctx,o,r,p){const R=o._raz;const T=ISPIT[o.tema]||ISPIT.doba;const f=frame(ctx,'pid','Ponavljam: '+T.n,'Riješi sva četiri zadatka. Za točno oboji zeleni krug, za netočno crveni.',p);const H=f.bottom-f.top;let y=f.top;
  const blk=(t,h,ic)=>{ctx.save();rrect(ctx,M,y,PW-2*M,h-16,26);ctx.fillStyle=f.col+'10';ctx.fill();ctx.restore();ctx.save();ctx.beginPath();ctx.arc(M+50,y+50,34,0,7);ctx.fillStyle=f.col;ctx.fill();ctx.restore();txt(ctx,t,M+50,y+64,40,'#fff','center',700);pikto(ctx,ic,M+140,y+50,80,f.col);};
  const tn=shuffle(r,T.tn).slice(0,R<=2?3:4);let h=H*0.34;blk('1',h,'kvac');const rh=(h-110)/tn.length;tn.forEach(([s],i)=>{const yy=y+100+i*rh;txt(ctx,s,M+60,yy+rh*0.6,Math.min(36,rh*0.5),INK,'left',700);ring(ctx,PW-M-180,yy+rh/2,Math.min(32,rh*0.4),'#2e9b57');ring(ctx,PW-M-80,yy+rh/2,Math.min(32,rh*0.4),'#d33');});txt(ctx,'da',PW-M-180,y+70,26,'#2e9b57','center',700);txt(ctx,'ne',PW-M-80,y+70,26,'#d33','center',700);y+=h;
  h=H*0.24;blk('2',h,'spoji');const sp=shuffle(r,T.sp).slice(0,4),sw=shuffle(r,sp),cw=(PW-2*M-200)/sp.length;sp.forEach(([e],i)=>{const x=M+200+i*cw+cw/2;emoji(ctx,e,x,y+90,100);dotC(ctx,x,y+160,f.col);});sw.forEach(([_,w],i)=>{const x=M+200+i*cw+cw/2;dotC(ctx,x,y+h-100,f.col);fitTxt(ctx,w,x,y+h-45,32,cw-20,INK,'center');});y+=h;
  h=H*0.18;blk('3',h,'kriz');const ul=T.ul.map(row=>shuffle(r,row));ul.forEach((row,j)=>{const yy=y+(j?h*0.68:h*0.32);row.forEach((e,k)=>emoji(ctx,e,M+300+k*230,yy,Math.min(90,h*0.33)));});y+=h;
  h=f.bottom-y;blk('4',h,'✏️');const bank=shuffle(r,T.bank);txt(ctx,'Riječi: '+bank.join(' · '),M+220,y+60,32,'#6d6878','left',700);T.dop.forEach(([s],i)=>txt(ctx,s,M+60,y+130+i*Math.min(90,(h-150)/2),Math.min(38,h*0.1),INK,'left',700));}};

// ---------- PLAN SATA (vrste sati po predmetima) ----------
const MAT_TEME=[['geom','Usporedba, tijela i likovi',5],['do5','Brojevi do 5',5],['zo5','Zbrajanje i oduzimanje do 5',5],['do10','Brojevi do 10',10],['zo10','Zbrajanje i oduzimanje do 10',10],['do20','Brojevi do 20',20],['zo20','Zbrajanje i oduzimanje do 20',20],['novac','Novac (euri)',20],['podatci','Podatci i redni brojevi',10]];
const SUPER_LEKCIJE=[['geom','Lekcije 1–25: uspoređivanje, tijela, likovi, crte'],['do5','Lekcije 26–41: brojevi 1–5, brojevna crta'],['zo5','Lekcije 42–53: zbrajanje i oduzimanje do 5'],['do10','Lekcije 54–63: broj 0, brojevi 6–10'],['zo10','Zbrajanje i oduzimanje do 10'],['do20','Brojevi do 20 (desetice i jedinice)'],['podatci','Redni brojevi'],['novac','Novac'],['zo20','Zbrajanje i oduzimanje do 20']];
const PID_TEME=[['skola','Škola, prijatelji i ja',['ponasanje','venn'],['venn','lentadana'],'skola'],['svijet','Istražujem svijet',['zivo','osjetila'],['venn','biljka'],'priroda'],['jesen','Jesen u zavičaju',['dobagodine','zivo'],['vrijeme','termometar','krugdoba'],'doba'],['obitelj','Obitelj i blagdani',['obitelj','dom'],['venn','lentadana'],'obitelj'],['zima','Zima i dom',['dom','dobagodine'],['termometar','vrijeme','krugdoba'],'doba'],['dan','Dan po dan',['dani','dijelovidana'],['lentadana','vrijeme'],'vrijeme'],['promet','Promet i pješak',['promet','ponasanje'],['putdoskole'],'promet'],['okolis','Mislim na okoliš',['otpad','zivo'],['biljka','vocegraf'],'okolis'],['zdravlje','Moje zdravlje',['zdravo','osjetila'],['vocegraf','lentadana'],'zdravlje'],['ljeto','Ljetne radosti',['dobagodine','promet'],['vrijeme','termometar','krugdoba'],'doba']];
const VRSTE_SATI={hrvatski:[['obrada','Obrada slova'],['vjezbanje','Vježbanje'],['citanje','Ponavljanje čitanja'],['pisanje','Ponavljanje pisanja']],
 matematika:[['obrada','Obrada'],['vjezbanje','Vježbanje'],['racunanje','Ponavljanje računanja'],['zadaci','Ponavljanje računanja sa zadacima'],['problemski','Problemski zadaci']],
 pid:[['obrada','Obrada'],['vjezbanje','Vježbanje'],['istrazivanje','Istraživački i problemski zadaci'],['ispit','Ponavljanje prije ispita']],
 tzk:[['igre','Igre i vježbe'],['MAT','Povezano s matematikom'],['HJ','Povezano s hrvatskim'],['PID','Povezano s prirodom']],
 lk:[['priprema','Gotova priprema s 3 primjera']],
 gk:[['sat','Slušanje, pjevanje i igra']]};
function slovaDo(L){const p=prvProf();const ord=(POCETNICE[p.poc]||POCETNICE.pcelica).o;const i=ord.indexOf(L);return (i>=0?ord.slice(0,i+1):[L]).join(' ');}
function satPaket(pred,vrsta,tema){const R=razOf();const it=[];const add=(id,o)=>{if(GENS[id])it.push({id,o:o||{}});};
  if(pred==='tzk'){add('tzksat',{vez:['MAT','HJ','PID'].includes(vrsta)?vrsta:''});return it;}if(pred==='lk'){add('lksat',{problem:tema||'nasumicno'});return it;}if(pred==='gk'){add('gksat',{});return it;}
  if(pred==='hrvatski'){const L=tema||'A',nau=slovaDo(L);const lo=LEARN_ORDER.includes(L)?L:'';
    if(vrsta==='obrada'){add('lmp',{slovo:L,oblik:'prica'});add('lmp',{slovo:L,oblik:'pjesma'});add('lmp',{slovo:L,oblik:'igrokaz',zadatak:'nacrtaj'});add('slova',{slova:L,vel:'oboje'});add('prviglas',{doslova:lo,naucena:nau});}
    if(vrsta==='vjezbanje'){add('lmp',{slovo:L,oblik:'pjesma',zadatak:'rijeci'});add('rijeci',{naucena:nau});add('dopunislovo',{naucena:nau});add('citajspoji',{naucena:nau});add('sinteza',{naucena:nau});}
    if(vrsta==='citanje'){add('citajspoji',{naucena:nau});add('recenica',{naucena:nau});add('lmp',{slovo:L,oblik:'prica',zadatak:R>=3?'pitanja':'zaokruzi'});add('slagalica',{naucena:nau});}
    if(vrsta==='pisanje'){add('rijecslika',{naucena:nau});add('rijeci',{naucena:nau});add('slova',{slova:nau,vel:'velika'});add('dopunislovo',{naucena:nau});}}
  if(pred==='matematika'){const t=MAT_TEME.find(x=>x[0]===tema)||MAT_TEME[1];const d=String(t[2]);const o={do:d};
    const ob={geom:['usporedi','tijela','oblici','nizovi'],do5:['brojke','brojanje','kolicina','susjedi'],zo5:['zbrajanje','oduzimanje','brojevna','racunam'],do10:['brojke','brojanje','usporedibr','susjedi'],zo10:['zbrajanje','oduzimanje','racunam','brojevna'],do20:['desetice','brojke','susjedi','usporedibr'],zo20:['racunam','brojevna','desetice','zadaci'],novac:['novac','zadaci','usporedibr'],podatci:['piktogram','redni','nizovi']}[t[0]];
    if(vrsta==='obrada')ob.slice(0,3).forEach(id=>add(id,id==='brojke'?{od:t[2]===10?'6':t[2]===20?'11':'1',do:d}:o));
    if(vrsta==='vjezbanje')ob.forEach(id=>add(id,id==='brojke'?{od:'0',do:d}:o));
    if(vrsta==='racunanje'){['racunam','zbrajanje','oduzimanje','susjedi','usporedibr'].forEach(id=>add(id,o));}
    if(vrsta==='zadaci'){add('zadaci',o);add('zadaci',o);add('piktogram',{});add('racunam',o);}
    if(vrsta==='problemski'){(R<=2?['nacini','kucice','vaga','procjena']:R<=3?['nacini','vaga','kucice','znak','greska','dizalo']:['vaga','magicni','putmreza','greska','dizalo','znak']).forEach(id=>add(id,o));}}
  if(pred==='pid'){const t=PID_TEME.find(x=>x[0]===tema)||PID_TEME[0];
    if(vrsta==='obrada')t[2].forEach(id=>add(id));if(vrsta==='vjezbanje'){t[2].forEach(id=>add(id));add('uljez');}if(vrsta==='istrazivanje')t[3].forEach(id=>add(id));if(vrsta==='ispit'){add('ispit',{tema:t[4]});add('ispit',{tema:t[4]});}}
  return it;}
// engleski se uklanja
['engspoji','engslusaj'].forEach(k=>delete GENS[k]);(function(){const i=CATS.findIndex(c=>c[0]==='engleski');if(i>=0)CATS.splice(i,1);})();
// redoslijed: nove kartice uz srodne
if(typeof JURKO_MODE!=='undefined'&&JURKO_MODE){['lmp','ispit'].forEach(k=>delete GENS[k]);Object.keys(GENS).forEach(k=>{if(GENS[k].cat==='pid')GENS[k].cat='svijet';if(GENS[k].cat==='matematika')GENS[k].cat='racunanje';});}
else (function(){const pos={lmp:'citajspoji'};const all=Object.assign({},GENS);const keys=Object.keys(all).filter(k=>k!=='lmp');keys.splice(Math.max(0,keys.indexOf('slova')),0,'lmp');Object.keys(GENS).forEach(k=>delete GENS[k]);keys.forEach(k=>GENS[k]=all[k]);})();
wrapAllGens();

// ---------- TJEDNI PLAN SATI (Prvaš) ----------
const PRED_N={hrvatski:['HJ','Hrvatski jezik','#e8553a'],matematika:['MAT','Matematika','#2f7fd1'],pid:['PID','Priroda i društvo','#14a37f'],tzk:['TZK','Tjelesna i zdr. kultura','#e09a00'],lk:['LK','Likovna kultura','#9c4dcc'],gk:['GK','Glazbena kultura','#e5468a'],ej:['EJ','Strani jezik','#14a3a3'],kv:['KV','Vjeronauk (izborni)','#a0522d'],sr:['SR','Sat razrednika','#8a8496'],ina:['INA','Izvannastavna','#6d6878'],'':['—','Slobodno','#c9c4d3']};
const TP_RASPORED=[['hrvatski','matematika','tzk','pid','sr'],['hrvatski','matematika','gk','tzk'],['hrvatski','matematika','pid','lk'],['hrvatski','matematika','tzk','ej'],['hrvatski','ej','kv']];
const TP_MAT={9:'geom',10:'do5',11:'zo5',12:'do10',1:'zo10',2:'do20',3:'zo20',4:'zo20',5:'novac',6:'podatci'},TP_PID={9:'skola',10:'svijet',11:'jesen',12:'obitelj',1:'zima',2:'dan',3:'promet',4:'okolis',5:'zdravlje',6:'ljeto'};
const DANI_IME=['Ponedjeljak','Utorak','Srijeda','Četvrtak','Petak'];
function tpPonedjeljak(tj){const d=new Date(SKOLA_START);d.setDate(d.getDate()+(tj-1)*7);return d;}
function generirajTjedan(p,tj){p=p||prvProf();tj=tj||skolskiTjedan();const pon=tpPonedjeljak(tj);let m=pon.getMonth()+1;if(m===7||m===8)m=6;
  const ord=(POCETNICE[p.poc]||POCETNICE.pcelica).o;const nauc=Math.max(0,Math.min(30,Math.round((tj-3)*1.5)));const L1=ord[Math.min(29,nauc)],L2=ord[Math.min(29,nauc+1)];const pred=tj<4;
  const hjV=[['obrada',L1],['vjezbanje',L1],['obrada',L2],['citanje',L2],['pisanje',L2]];const matK=TP_MAT[m]||'do10',pidK=TP_PID[m]||'skola';const matV=['obrada','vjezbanje','racunanje',razOf()>=4?'problemski':'zadaci'];
  const zadnji=new Date(pon.getTime()+7*864e5).getMonth()!==pon.getMonth();const pidV=['obrada',zadnji?'ispit':'istrazivanje'];let ih=0,im=0,ip=0;
  const dani=TP_RASPORED.map(dan=>dan.map(pr=>{if(pr==='hrvatski'){const [v,L]=pred?['vjezbanje','_pred']:hjV[ih++%5];return {p:pr,v,k:L,t:pred?'Predvježbe čitanja i pisanja':`Slovo ${L}`};}
    if(pr==='matematika'){const v=matV[im++%4];const t=(MAT_TEME.find(x=>x[0]===matK)||['','Brojevi'])[1];return {p:pr,v,k:matK,t};}
    if(pr==='pid'){const v=pidV[ip++%2];const t=(PID_TEME.find(x=>x[0]===pidK)||['',''])[1];return {p:pr,v,k:pidK,t};}
    return {p:pr,v:'',k:'',t:''};}));
  return {tj,dani};}
function tpPaket(c){if(!c||!c.p)return [];if(c.p==='hrvatski'&&c.k==='_pred')return [{id:'crte',o:{}},{id:'slogovi',o:{}},{id:'prviglas',o:{}}];if(['hrvatski','matematika','pid','tzk','lk','gk'].includes(c.p))return satPaket(c.p,c.v||'obrada',c.k);return [];}
GENS.tjedniplan={cat:'plan',sub:'Plan',label:'Tjedni plan sati',desc:'Raspored sati za tjedan s vrstom sata i temom. Uređuje se u „Razina i školski plan”.',params:[],
 draw(ctx,o,r,p){const pr=prvProf();const T=pr.tjedni||generirajTjedan(pr);const pon=tpPonedjeljak(T.tj);const f=frame(ctx,'hrvatski',`Tjedni plan sati · ${T.tj}. tjedan`,`Od ${pon.getDate()}. ${pon.getMonth()+1}. do ${new Date(pon.getTime()+4*864e5).getDate()}. ${new Date(pon.getTime()+4*864e5).getMonth()+1}. ${pon.getFullYear()}.`,p);
  const maxS=Math.max(...T.dani.map(d=>d.length),5);const lw=90,cw=(PW-2*M-lw)/5,hh=90,rh=(f.bottom-f.top-hh)/maxS;
  DANI_IME.forEach((d,i)=>{const x=M+lw+i*cw;ctx.save();rrect(ctx,x+4,f.top,cw-8,hh-12,16);ctx.fillStyle=f.col;ctx.fill();ctx.restore();fitTxt(ctx,d,x+cw/2,f.top+52,32,cw-20,'#fff','center');});
  for(let s=0;s<maxS;s++){const y=f.top+hh+s*rh;txt(ctx,`${s+1}.`,M+lw/2,y+rh/2+14,40,'#8a8496','center',700);
    T.dani.forEach((dan,i)=>{const c=dan[s];const x=M+lw+i*cw;if(!c||!c.p){ctx.save();rrect(ctx,x+6,y+6,cw-12,rh-12,16);ctx.strokeStyle='#e4dff0';ctx.lineWidth=3;ctx.setLineDash([8,8]);ctx.stroke();ctx.restore();return;}const [ab,nm,col]=PRED_N[c.p]||PRED_N[''];
      ctx.save();rrect(ctx,x+6,y+6,cw-12,rh-12,16);ctx.fillStyle=col+'1c';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=col;ctx.stroke();ctx.fillStyle=col;ctx.fillRect(x+6,y+20,10,rh-40);ctx.restore();
      txt(ctx,ab,x+30,y+52,36,col,'left',700);const vl=((VRSTE_SATI[c.p]||[]).find(v=>v[0]===c.v)||['',''])[1];if(vl)wrapText(ctx,vl,x+30,y+92,cw-50,24,28,INK);if(c.t)wrapText(ctx,c.t,x+30,y+(vl?160:92),cw-50,24,28,'#6d6878');});}}};

// ===== Desetice i jedinice: ujednačeni okviri, veliki štapići i kocke =====
function dsStap(ctx,x,y,w,s){ctx.save();for(let k=0;k<10;k++){rrect(ctx,x,y+k*s,w,s,6);ctx.fillStyle='#4f9be8';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='#1f5fa8';ctx.stroke();}ctx.restore();}
function dsKocka(ctx,x,y,s){ctx.save();rrect(ctx,x,y,s,s,6);ctx.fillStyle='#ffb84d';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='#c77700';ctx.stroke();ctx.restore();}
if(GENS.desetice){GENS.desetice.desc='Veliki štapići (10) i kockice (1) u jednakim okvirima: upiši desetice, jedinice i broj.';
 GENS.desetice.draw=function(ctx,o,r,p){const max=+o.do||20;const f=frame(ctx,'racunanje','Desetice i jedinice','Prebroji plave štapiće (svaki ima 10) i narančaste kockice (svaka je 1). Upiši D, J i broj.',p);
  const n=4,rh=(f.bottom-f.top)/n,Dmax=Math.max(2,Math.floor((max-1)/10));const ex=neCita();
  const s=Math.min(36,(rh-110)/10);const cs=s*1.25;const bs=118;const aW=3*bs+2*70;const jW=5*(cs+12)+36;const avD=PW-2*M-60-jW-aW-80;let rw=s*1.25,gap=Math.min(22,s*0.6);const need=Dmax*(rw+gap)+gap+20;if(need>avD){const k=avD/need;rw*=k;gap*=k;}
  const dW=Dmax*(rw+gap)+gap+20;
  const free=PW-2*M-40-dW-jW-aW;const sp=Math.max(20,free/3);const x0=M+20+sp*0.5;const xd=x0,xj=xd+dW+sp,xa=xj+jW+sp;
  let used=new Set();
  for(let i=0;i<n;i++){const y=f.top+i*rh;let N;for(let t=0;t<20;t++){N=ri(r,11,max);if(N%10&&!used.has(N))break;}used.add(N);const D=Math.floor(N/10),J=N%10;
   card(ctx,M,y+8,PW-2*M,rh-16,f.col,i===0&&ex?'#f4f2f8':'#fff');
   const top=y+48,h=10*s;
   // okvir desetice
   ctx.save();rrect(ctx,xd,top-28,dW,h+56,20);ctx.fillStyle='#eaf3fd';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle='#4f9be8';ctx.stroke();ctx.restore();
   txt(ctx,'D',xd+22,top-4,30,'#1f5fa8','left',700);
   const dStart=xd+(dW-(D*(rw+gap)-gap))/2;for(let d=0;d<D;d++)dsStap(ctx,dStart+d*(rw+gap),top,rw,s);
   // okvir jedinice
   ctx.save();rrect(ctx,xj,top-28,jW,h+56,20);ctx.fillStyle='#fff4e3';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle='#ffb84d';ctx.stroke();ctx.restore();
   txt(ctx,'J',xj+22,top-4,30,'#c77700','left',700);
   const jx0=xj+18,jy0=top+h-2*(cs+12)+6;for(let k=0;k<J;k++)dsKocka(ctx,jx0+(k%5)*(cs+12),jy0+Math.floor(k/5)*(cs+12),cs);
   // odgovori: jednake kućice
   const by=y+rh/2-bs/2+6;[[D,'D','#4f9be8'],[J,'J','#ffb84d'],[N,'',f.col]].forEach(([v,l,c],k)=>{const bx=xa+k*(bs+70);
     if(k===2)txt(ctx,'=',bx-35,by+bs*0.68,64,INK,'center',700);
     ctx.save();rrect(ctx,bx,by,bs,bs,18);ctx.fillStyle='#fff';ctx.fill();ctx.lineWidth=6;ctx.strokeStyle=c;ctx.stroke();ctx.restore();
     if(l)txt(ctx,l,bx+bs/2,by+bs+44,34,c==='#ffb84d'?'#c77700':'#1f5fa8','center',700);
     if(i===0&&ex)numIn(ctx,v,bx,by,bs,bs,null,true);});
   if(i===0&&ex)primjerOznaka(ctx,M+24,y+50);}};}

// ===== Geometrijski likovi =====
const LIK_PRED={krug:['🍪','⏰','🍩','🛞','🍊'],trokut:['🍕','📐','🔺','⛰️'],kvadrat:['🧇','🖼️','🔲','🧀'],pravokutnik:['🚪','📱','🍫','📗','🖥️']};
const LIK_IME={krug:'krug',trokut:'trokut',kvadrat:'kvadrat',pravokutnik:'pravokutnik'};
const LIKOVI=['krug','trokut','kvadrat','pravokutnik'];
GENS.likovi={cat:'matematika',sub:'Geometrija',label:'Geometrijski likovi',desc:'Krug, trokut, kvadrat i pravokutnik: spoji lik s predmetom, prebroji likove ili ocrtaj i nacrtaj.',
 params:[{key:'zad',label:'Zadatak',opts:[['spoji','Spoji lik i predmet'],['prebroji','Prebroji likove'],['ocrtaj','Ocrtaj i nacrtaj']],def:'spoji'}],
 draw(ctx,o,r,p){const R=o._raz||3;const z=o.zad||'spoji';
  if(z==='spoji'){const f=frame(ctx,'matematika','Geometrijski likovi',R>=4?'Spoji lik i predmet istog oblika. Napiši ime lika.':'Spoji lik i predmet istog oblika.',p);
   const T=shuffle(r,LIKOVI).map(t=>[t,pick(r,LIK_PRED[t]),SHAPES[t]]);
   matchSheet(ctx,f,T,shuffle(r,T),(t,x,y,w,h)=>{const ss=Math.min(h*0.6,w*0.3,170);shapeWH(ctx,t[0],x+w*0.28,y+h/2,t[0]==='pravokutnik'?ss*1.45:ss,t[0]==='pravokutnik'?ss*0.75:ss,0,t[2],7);if(R>=4)wline(ctx,x+w*0.55,x+w-30,y+h*0.7);else fitTxt(ctx,LIK_IME[t[0]],x+w*0.74,y+h*0.6,34,w*0.42,'#6d6878','center');},(t,x,y,w,h)=>emoji(ctx,t[1],x+w/2,y+h/2,Math.min(w,h)*0.6));return;}
  if(z==='ocrtaj'){const f=frame(ctx,'matematika','Geometrijski likovi','Ocrtaj lik po iscrtkanoj crti. Zatim ga sam nacrtaj u praznom okviru.',p);const rh=(f.bottom-f.top)/4;
   LIKOVI.forEach((t,i)=>{const y=f.top+i*rh;card(ctx,M,y+8,PW-2*M,rh-16,f.col,'#fff');const ss=Math.min(rh*0.6,260);const w=t==='pravokutnik'?ss*1.5:ss,h=t==='pravokutnik'?ss*0.75:ss;
    shapeWH(ctx,t,M+60+ss*0.8,y+rh/2,w,h,0,SHAPES[t]+'55',6);
    ctx.save();ctx.setLineDash([16,12]);shapeWH(ctx,t,M+140+ss*2.2,y+rh/2,w,h,0,null,5);ctx.restore();
    ctx.save();rrect(ctx,PW-M-ss*1.9,y+30,ss*1.7,rh-60,20);ctx.setLineDash([12,10]);ctx.lineWidth=4;ctx.strokeStyle=f.col+'99';ctx.stroke();ctx.restore();
    if(!neCita()||R>=3)txt(ctx,LIK_IME[t],M+60+ss*0.8,y+rh-34,30,'#6d6878','center',700);});return;}
  // prebroji
  const f=frame(ctx,'matematika','Geometrijski likovi','Oboji svaki lik bojom iz ključa. Prebroji ih i upiši broj.',p);
  const kw=(PW-2*M)/4,ky=f.bottom-150;const area={x:M+20,y:f.top+10,w:PW-2*M-40,h:ky-f.top-50};
  const cnt={krug:0,trokut:0,kvadrat:0,pravokutnik:0};const N=R<=1?10:R<=2?14:R<=3?18:24;const cols=R<=2?5:6,rows=Math.ceil(N/cols);const cw=area.w/cols,ch=area.h/rows;
  ctx.save();rrect(ctx,M,f.top,PW-2*M,ky-f.top-30,24);ctx.lineWidth=4;ctx.strokeStyle=f.col+'66';ctx.stroke();ctx.restore();
  for(let k=0;k<N;k++){const t=pick(r,LIKOVI);cnt[t]++;const cx=area.x+(k%cols+0.5)*cw+ri(r,-20,20),cy=area.y+(Math.floor(k/cols)+0.5)*ch+ri(r,-15,15);const ss=Math.min(cw,ch)*(0.4+r()*0.3);
   const rot=R>=4&&t!=='krug'?(r()-0.5)*1.2:0;shapeWH(ctx,t,cx,cy,t==='pravokutnik'?ss*1.4:ss,t==='pravokutnik'?ss*0.7:ss,rot,null,6);}
  LIKOVI.forEach((t,i)=>{const x=M+i*kw;shapeWH(ctx,t,x+70,ky+50,t==='pravokutnik'?90:64,t==='pravokutnik'?46:64,0,SHAPES[t],5);answerBox(ctx,x+140,ky,100,f.col);});
  txt(ctx,'Rješenje: '+LIKOVI.map(t=>cnt[t]).join(' · '),PW-M-10,f.bottom+40,18,'#c9c4d3','right',400);}};

// ===== Geometrijska tijela: koji lik nastaje (otisak / ocrtavanje) =====
const TIJELO_LIK={kocka:['kvadrat'],kvadar:['pravokutnik'],valjak:['krug'],stozac:['krug'],piramida:['kvadrat','trokut']};
function tijeloLik(ctx,o,r,p){const R=o._raz||3;const f=frame(ctx,'matematika','Tijelo i lik',R>=4?'Kad tijelo ocrtaš na papiru, nastane lik. Zaokruži sve likove koje možeš dobiti i napiši ime lika.':'Kad tijelo ocrtaš olovkom na papiru, nastane lik. Zaokruži lik koji dobiješ.',p);
  let T=shuffle(r,['kocka','kvadar','valjak','stozac']);if(R>=4)T=[...T,'piramida'];const n=T.length,rh=(f.bottom-f.top)/n;const col=Object.fromEntries(TIJELA.map(t=>[t[0],t[2]]));
  T.forEach((t,i)=>{const y=f.top+i*rh;const ex=i===0&&neCita();card(ctx,M,y+8,PW-2*M,rh-16,f.col,ex?'#f4f2f8':'#fff');const ss=Math.min(rh*0.62,230);
    solid(ctx,t,M+40+ss*0.75,y+rh/2-10,ss,col[t]);txt(ctx,t==='stozac'?'stožac':t,M+40+ss*0.75,y+rh-30,28,'#6d6878','center',700);
    emoji(ctx,'✏️',M+80+ss*1.6,y+rh/2-20,70);txt(ctx,'➜',M+80+ss*1.6,y+rh/2+50,60,f.col,'center',700);
    const opts=t==='kvadar'?['krug','trokut','pravokutnik']:t==='piramida'?['krug','trokut','kvadrat']:shuffle(r,LIKOVI.filter(l=>l!=='pravokutnik'||t==='kocka')).slice(0,3);
    if(!opts.some(l=>TIJELO_LIK[t].includes(l)))opts[0]=TIJELO_LIK[t][0];const op=shuffle(r,opts);
    const ox=M+140+ss*1.9,ow=(PW-M-40-ox)/3,s2=Math.min(rh*0.45,ow*0.6,170);
    op.forEach((l,k)=>{const cx=ox+ow*(k+0.5),cy=y+rh/2-(R>=4?20:0);shapeWH(ctx,l,cx,cy,l==='pravokutnik'?s2*1.4:s2,l==='pravokutnik'?s2*0.7:s2,0,SHAPES[l]+'88',6);
      if(ex&&TIJELO_LIK[t].includes(l)){ctx.save();ctx.beginPath();ctx.ellipse(cx,cy,s2*0.95,s2*0.8,0,0,7);ctx.lineWidth=5;ctx.strokeStyle='#b9b4c3';ctx.stroke();ctx.restore();}});
    if(R>=4)wline(ctx,ox+20,PW-M-40,y+rh-34);
    if(ex)primjerOznaka(ctx,M+24,y+50);});}
if(GENS.tijela){const d0=GENS.tijela.draw;GENS.tijela.params=[{key:'zad',label:'Zadatak',opts:[['spoji','Spoji tijelo i predmet'],['lik','Koji lik nastaje od tijela']],def:'spoji'}];
 GENS.tijela.desc='Spoji tijelo s predmetom iz svakodnevice ili otkrij koji lik nastaje kad tijelo ocrtaš (kocka → kvadrat, valjak → krug…).';
 GENS.tijela.draw=function(ctx,o,r,p){if(o.zad==='lik')return tijeloLik(ctx,o,r,p);return d0.call(this,ctx,o,r,p);};}

// ===== Čarobni likovi: od jednostavnih do složenih =====
const CAR_OBL={
 kriz:{ime:'Čarobni križ',n:5,pts:[[.5,0],[0,.5],[.5,.5],[1,.5],[.5,1]],L:[[1,2,3],[0,2,4]],poly:null,w:1,h:1},
 trokut:{ime:'Čarobni trokut',n:6,pts:[[.5,0],[.25,.5],[0,1],[.5,1],[1,1],[.75,.5]],L:[[0,1,2],[2,3,4],[4,5,0]],poly:[0,2,4],w:1.2,h:1},
 kvadrat:{ime:'Čarobni kvadrat',n:8,pts:[[0,0],[.5,0],[1,0],[1,.5],[1,1],[.5,1],[0,1],[0,.5]],L:[[0,1,2],[2,3,4],[4,5,6],[6,7,0]],poly:[0,2,4,6],w:1,h:1},
 h:{ime:'Čarobno slovo H',n:7,pts:[[0,0],[0,.5],[0,1],[.5,.5],[1,0],[1,.5],[1,1]],L:[[0,1,2],[1,3,5],[4,5,6]],poly:null,w:1,h:1},
 velikitrokut:{ime:'Veliki čarobni trokut',n:9,pts:[[.5,0],[1/3,1/3],[1/6,2/3],[0,1],[1/3,1],[2/3,1],[1,1],[5/6,2/3],[2/3,1/3]],L:[[0,1,2,3],[3,4,5,6],[6,7,8,0]],poly:[0,3,6],w:1.2,h:1}};
const CAR_SOL={};
function carSol(id){if(CAR_SOL[id])return CAR_SOL[id];const S=CAR_OBL[id];const out={};const a=[],u=new Array(S.n+1).fill(false);let cnt=0;
  (function rec(){if(cnt>4000)return;if(a.length===S.n){const s0=S.L[0].reduce((q,k)=>q+a[k],0);if(S.L.every(l=>l.reduce((q,k)=>q+a[k],0)===s0)){(out[s0]=out[s0]||[]).push(a.slice());cnt++;}return;}
   for(let v=1;v<=S.n;v++)if(!u[v]){u[v]=true;a.push(v);rec();a.pop();u[v]=false;}})();
  return CAR_SOL[id]=out;}
if(GENS.magicni){GENS.magicni.label='Čarobni likovi';GENS.magicni.desc='Križ, trokut, slovo H, kvadrat i veliki trokut: upiši brojeve tako da je zbroj na svakoj crti isti. Od jednostavnih do složenih.';
 GENS.magicni.params=[{key:'oblik',label:'Lik',opts:[['auto','Prema razini'],['kriz','Križ (1–5)'],['trokut','Trokut (1–6)'],['h','Slovo H (1–7)'],['kvadrat','Kvadrat (1–8)'],['velikitrokut','Veliki trokut (1–9)'],['mix','Dva različita']],def:'auto'}];
 GENS.magicni.draw=function(ctx,o,r,p){const R=o._raz||3;const lvl=['kriz','kriz','trokut','kvadrat','velikitrokut'][Math.min(4,Math.max(0,R-1))];
  let ids;const ob=o.oblik||'auto';if(ob==='auto')ids=[lvl,lvl];else if(ob==='mix'){const all=Object.keys(CAR_OBL);const k=Math.max(0,all.indexOf(lvl)-1);ids=[all[k],all[Math.min(all.length-1,k+1)]];}else ids=[ob,ob];
  const S0=CAR_OBL[ids[0]];const f=frame(ctx,'matematika',ids[0]===ids[1]?S0.ime:'Čarobni likovi',`Upiši brojeve od 1 do ${S0.n}${ids[0]!==ids[1]?' (ili do '+CAR_OBL[ids[1]].n+')':''} u prazne krugove. Na svakoj crti zbroj mora biti isti.`,p);
  const hh=(f.bottom-f.top)/2;const usedS=[];
  ids.forEach((id,q)=>{const S=CAR_OBL[id];const sol=carSol(id);let keys=Object.keys(sol).filter(k=>!usedS.includes(id+k));if(!keys.length)keys=Object.keys(sol);const key=pick(r,keys);usedS.push(id+key);const A=pick(r,sol[key]);
   const rad=S.n>=8?54:62;const boxH=hh-200,boxW=Math.min(PW-2*M-200,boxH*S.w);const sc=Math.min(boxW/S.w,boxH/S.h);const W=sc*S.w,H=sc*S.h;const x0=PW/2-W/2,y0=f.top+q*hh+rad+20;
   const P=S.pts.map(([u,v])=>[x0+u*W,y0+v*(H-rad*1.4)]);
   ctx.save();if(S.poly){ctx.beginPath();S.poly.forEach((k,j)=>j?ctx.lineTo(...P[k]):ctx.moveTo(...P[k]));ctx.closePath();ctx.fillStyle=BOJE[(q*3+ids.indexOf(id))%BOJE.length]+'66';ctx.fill();}
   S.L.forEach((l,j)=>{ctx.beginPath();ctx.moveTo(...P[l[0]]);ctx.lineTo(...P[l[l.length-1]]);ctx.lineWidth=S.poly?6:24;ctx.lineCap='round';ctx.strokeStyle=S.poly?f.col:BOJE[(j+q*2)%BOJE.length];ctx.stroke();});ctx.restore();
   const frac=[0.6,0.5,0.45,0.35,0.2][Math.min(4,Math.max(0,R-1))];const nShow=Math.max(1,Math.round(S.n*frac));const show=new Set(shuffle(r,[...Array(S.n).keys()]).slice(0,nShow));
   P.forEach((pt,k)=>{ctx.save();ctx.beginPath();ctx.arc(pt[0],pt[1],rad,0,7);ctx.fillStyle='#fff';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=INK;if(!show.has(k))ctx.setLineDash([10,8]);ctx.stroke();ctx.restore();if(show.has(k))txt(ctx,String(A[k]),pt[0],pt[1]+rad*0.38,rad*1.1,INK,'center',700);});
   txt(ctx,`Zbroj na svakoj crti: ${key}`,PW/2,f.top+q*hh+hh-40,44,f.col,'center',700);});}};
['likovi'].forEach(k=>{if(typeof JURKO_MODE!=='undefined'&&JURKO_MODE&&GENS[k]){GENS[k].cat='racunanje';GENS[k].sub='Nizovi i oblici';}});


// ===== Brojevna traka u kućicama (umjesto zaokruživanja): oboji onoliko kućica koliko ima =====
function numStrip(ctx,max,cx,y,col,size){size=size||56;const n=Math.min(max,10);const bs=size*1.4,step=bs*1.08;for(let k=1;k<=n;k++){const x=cx-(n-1)*step/2+(k-1)*step;ctx.save();rrect(ctx,x-bs/2,y-bs/2,bs,bs,10);ctx.fillStyle='#fff';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=col||INK;ctx.stroke();ctx.restore();txt(ctx,String(k),x,y+bs*0.2,bs*0.5,'#a49eb2','center',700);}}

wrapAllGens();
