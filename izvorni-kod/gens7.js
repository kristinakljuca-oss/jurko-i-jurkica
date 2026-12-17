// ===== Jurko: elementi listića koji se mogu uređivati (sličice, kućice, oznake) =====
const TINTS=[['','Izvorna'],['#e53935','Crvena'],['#43a047','Zelena'],['#fdd835','Žuta'],['#1e88e5','Plava'],['#8e24aa','Ljubičasta'],['#fb8c00','Narančasta'],['#ec407a','Roza'],['#8d6e63','Smeđa'],['#2b2236','Crna']];
const BOX_KINDS=[['kucica','Kućica'],['krug','Krug'],['crta','Crta za pisanje'],['zvjezdica','Zvjezdica'],['srce','Srce'],['tockice','Točkice'],['prazno','Ništa']];
const _tintCache={};
function tintedEmoji(ch,size,col){const key=ch+'|'+Math.round(size)+'|'+col;if(_tintCache[key])return _tintCache[key];const S=Math.ceil(size*1.3);const c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d');
  x.font=`${size}px ${EMOJI}`;x.textAlign='center';x.textBaseline='middle';x.fillText(ch,S/2,S/2+size*0.04);
  const base=document.createElement('canvas');base.width=base.height=S;base.getContext('2d').drawImage(c,0,0);
  x.globalCompositeOperation='color';x.fillStyle=col;x.fillRect(0,0,S,S);x.globalCompositeOperation='destination-in';x.drawImage(base,0,0);
  if(Object.keys(_tintCache).length>400)for(const k in _tintCache)delete _tintCache[k];return _tintCache[key]=c;}
function heartPath(ctx,cx,cy,s){ctx.beginPath();ctx.moveTo(cx,cy+s*0.38);ctx.bezierCurveTo(cx-s*0.6,cy,cx-s*0.45,cy-s*0.45,cx,cy-s*0.18);ctx.bezierCurveTo(cx+s*0.45,cy-s*0.45,cx+s*0.6,cy,cx,cy+s*0.38);ctx.closePath();}
function drawObj(ctx,o){if(o.hidden)return;const s=o.s;ctx.save();if(o.a!=null&&o.a<1)ctx.globalAlpha=o.a;
  if(o.t==='emoji'){if(o.col){const c=tintedEmoji(o.ch,s,o.col);ctx.drawImage(c,o.x-c.width/2,o.y-c.height/2);}else{ctx.font=`${s}px ${EMOJI}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(o.ch,o.x,o.y+s*0.04);}}
  else if(o.t==='kriz'){ctx.strokeStyle=o.col||'#d33';ctx.lineWidth=Math.max(5,s*0.1);ctx.lineCap='round';ctx.beginPath();ctx.moveTo(o.x-s/2,o.y-s/2);ctx.lineTo(o.x+s/2,o.y+s/2);ctx.stroke();}
  else if(o.t==='tekst'){ctx.font=`700 ${s}px ${FONT}`;ctx.textAlign='center';ctx.textBaseline='middle';if(o.tocke){ctx.setLineDash([2,Math.max(9,s*0.07)]);ctx.lineCap='round';ctx.lineWidth=Math.max(4,s*0.045);ctx.strokeStyle=o.col||GREY;ctx.strokeText(o.txt,o.x,o.y);}else{ctx.fillStyle=o.col||INK;ctx.fillText(o.txt,o.x,o.y);}}
  else{const k=o.kind||'kucica';const col=o.col||INK;ctx.strokeStyle=col;ctx.lineWidth=Math.max(4,s*0.05);ctx.setLineDash([s*0.15,s*0.09]);
    if(k==='kucica'){rrect(ctx,o.x-s/2,o.y-s/2,s,s,s*0.15);if(o.fill){ctx.fillStyle=o.fill;ctx.fill();}ctx.stroke();}
    else if(k==='krug'){ctx.beginPath();ctx.arc(o.x,o.y,s/2,0,7);if(o.fill){ctx.fillStyle=o.fill;ctx.fill();}ctx.stroke();}
    else if(k==='crta'){ctx.setLineDash([]);ctx.lineWidth=Math.max(4,s*0.05);ctx.beginPath();ctx.moveTo(o.x-s*0.8,o.y+s*0.4);ctx.lineTo(o.x+s*0.8,o.y+s*0.4);ctx.stroke();}
    else if(k==='zvjezdica'){ctx.setLineDash([]);star5(ctx,o.x,o.y,s*0.5,o.fill||null,col);}
    else if(k==='srce'){ctx.setLineDash([]);heartPath(ctx,o.x,o.y,s*1.1);if(o.fill){ctx.fillStyle=o.fill;ctx.fill();}ctx.stroke();}
    else if(k==='tockice'){ctx.setLineDash([]);ctx.fillStyle=col;for(let q=0;q<3;q++){ctx.beginPath();ctx.arc(o.x-s*0.3+q*s*0.3,o.y+s*0.3,s*0.05,0,7);ctx.fill();}}
    else if(k==='slicica'&&o.ch){ctx.setLineDash([]);ctx.font=`${s}px ${EMOJI}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(o.ch,o.x,o.y+s*0.04);}}
  ctx.restore();}
function objBox(o){if(o.t==='tekst'){const c=document.createElement('canvas').getContext('2d');c.font=`700 ${o.s}px ${FONT}`;const w=c.measureText(o.txt).width;return [o.x-w/2,o.y-o.s*0.5,w,o.s];}const s=o.t==='box'&&o.kind==='crta'?o.s*1.6:o.s;return [o.x-s/2,o.y-o.s/2,s,o.s];}
function sameKind(a,b){if(a.t!==b.t)return false;if(a.t==='emoji')return a.ch===b.ch;if(a.t==='box')return (a.kind||'kucica')===(b.kind||'kucica');if(a.t==='tekst')return true;return true;}

// ---------- moje fotografije ----------
var PHOTOS=[];var PHOTO_IMG={};
function drawPhoto(ctx,tok,x,y,size){const id=tok.slice(4);const im=PHOTO_IMG[id];const s=size*0.95;ctx.save();rrect(ctx,x-s/2,y-s/2,s,s,s*0.18);ctx.clip();
  if(im&&im.complete&&im.naturalWidth){const k=Math.max(s/im.naturalWidth,s/im.naturalHeight);ctx.drawImage(im,x-im.naturalWidth*k/2,y-im.naturalHeight*k/2,im.naturalWidth*k,im.naturalHeight*k);}else{ctx.fillStyle='#eee';ctx.fillRect(x-s/2,y-s/2,s,s);}
  ctx.restore();ctx.save();rrect(ctx,x-s/2,y-s/2,s,s,s*0.18);ctx.lineWidth=Math.max(3,s*0.03);ctx.strokeStyle='#2b2236';ctx.stroke();ctx.restore();}
function photoTok(p){return 'img:'+p.id;}
const _motifIcons=motifIcons,_motifPairs=motifPairs,_motifName=motifName,_wordToEmoji=wordToEmoji;
motifIcons=function(m){if(m==='foto'&&PHOTOS.length)return PHOTOS.map(photoTok);return _motifIcons(m==='foto'?'':m);};
motifPairs=function(m){if(m==='foto'){if(PHOTOS.length<2)return PHOTOS.length?PHOTOS.map(p=>[photoTok(p),'⭐',`${cap1(p.name)} traži zvjezdicu`]):null;const out=[];PHOTOS.forEach((p,i)=>{const q=PHOTOS[(i+1)%PHOTOS.length];out.push([photoTok(p),photoTok(q),`${cap1(p.name)} ide do: ${q.name}`]);});return out;}return _motifPairs(m);};
motifName=function(m){return m==='foto'?'Moje fotografije':_motifName(m);};
function cap1(s){s=String(s||'');return s?s[0].toUpperCase()+s.slice(1):s;}
wordToEmoji=function(w){const k=String(w||'').toLowerCase().trim();const p=PHOTOS.find(x=>x.name&&x.name.toLowerCase().trim()===k);if(p)return photoTok(p);return _wordToEmoji(w);};
MOTIF_OPTS.splice(2,0,['foto','📷 Moje fotografije']);
// sličice u uređivaču i tekst s poravnanjem
const _drawObj=drawObj;
drawObj=function(ctx,o){if(o.hidden)return;if(o.t==='emoji'&&typeof o.ch==='string'&&o.ch.startsWith('img:')){ctx.save();if(o.a!=null&&o.a<1)ctx.globalAlpha=o.a;drawPhoto(ctx,o.ch,o.x,o.y,o.s);ctx.restore();return;}
  if(o.t==='box'&&o.kind==='slicica'&&o.ch&&o.ch.startsWith('img:')){drawPhoto(ctx,o.ch,o.x,o.y,o.s);return;}
  if(o.t==='tekst'&&o.cap){ctx.save();ctx.font=`700 ${o.s}px ${FONT}`;ctx.textAlign=o.align||'left';ctx.textBaseline='alphabetic';ctx.fillStyle=o.col||INK;ctx.fillText(o.txt,o.x,o.y);ctx.restore();return;}
  _drawObj(ctx,o);};
const _objBox=objBox;
objBox=function(o){if(o.t==='tekst'&&o.cap){const c=document.createElement('canvas').getContext('2d');c.font=`700 ${o.s}px ${FONT}`;const w=c.measureText(o.txt).width;const x=o.align==='center'?o.x-w/2:o.align==='right'?o.x-w:o.x;return [x,o.y-o.s*0.85,w,o.s];}return _objBox(o);};
// listić od vlastitih fotografija
GENS.fotokartice={cat:'izgovor',sub:'Predvježbe čitanja',label:'Kartice od mojih fotografija',desc:'Vaše fotografije (obitelj, igračke, ljubimci) s imenom: imenuj, pljesni slogove, prvi glas i ocrtaj riječ.',
 params:[{key:'broj',label:'Broj kartica',opts:[2,3,4,5,6,7,8,9,10].map(n=>[String(n),String(n)]),def:'6'},{key:'vrsta',label:'Vrsta',opts:[['nasumicno','Svaki put drugi'],['pljesni','Pljesni slogove'],['prviglas','Prvi glas'],['pisi','Ocrtaj riječ']],def:'nasumicno'}],
 draw(ctx,o,r,p){const lay=layoutOf({raspored:o.vrsta},r,['pljesni','prviglas','pisi']);const n=+o.broj||6;
  const T={pljesni:['Pljesni slogove','Imenuj sliku i pljesni. Za svaki pljesak oboji jedan dlan.'],prviglas:['Prvi glas','Imenuj sliku. Koji glas čuješ na početku? Zaokruži ga.'],pisi:['Ocrtaj riječ','Pogledaj sliku, pročitaj riječ i ocrtaj je po točkicama.']}[lay];
  const f=frame(ctx,'izgovor',T[0],T[1],p);
  if(!PHOTOS.length){txt(ctx,'Dodajte fotografije u aplikaciji (📷 Moje fotografije)',PW/2,PH/2-40,46,GREY,'center',700);txt(ctx,'i upišite što je na svakoj slici.',PW/2,PH/2+30,46,GREY,'center',700);return;}
  const list=shuffle(r,PHOTOS);const G=gridFor(n,{w:PW-2*M,h:f.bottom-f.top});
  for(let i=0;i<n;i++){const ph=list[i%list.length];const name=ph.name||'?';const b={w:name,e:photoTok(ph),syl:syllabify(name),g:glasovi(name)};noteWord(b);
    const x=M+(i%G.cols)*G.cw,y=f.top+Math.floor(i/G.cols)*G.rh;const pw=Math.min(G.cols===1?440:330,G.rh*1.05);card(ctx,x+10,y+10,pw,G.rh-20,f.col,'#fff');emoji(ctx,photoTok(ph),x+10+pw/2,y+10+(G.rh-20)*0.42,Math.min(pw,G.rh)*0.72);
    txt(ctx,name,x+10+pw/2,y+G.rh-30,Math.min(34,G.rh*0.12),'#6d6878','center',700);const bx=x+pw+40,bw=G.cw-pw-60;
    if(lay==='pljesni'){const k=Math.max(3,b.syl.length);const st=Math.min(120,bw/k);for(let q=0;q<k;q++)clap(ctx,bx+st*(q+0.5),y+G.rh/2,st*0.85,false,f.col);}
    else if(lay==='prviglas')letterOpts(ctx,r,(b.g[0]||'A').toUpperCase(),bx,y,bw,G.rh);
    else{const yt=y+G.rh*0.3,yb=y+G.rh*0.75;guideLines(ctx,bx,bx+bw,yt,yb);let size=(yb-yt)/capRatio();const w=name.toUpperCase();ctx.save();ctx.font=`700 ${size}px ${FONT}`;const tw=ctx.measureText(w).width;ctx.restore();if(tw>bw-20)size*=(bw-20)/tw;
      ctx.save();ctx.font=`700 ${size}px ${FONT}`;traceGlyph(ctx,size,w,bx+10,yb);ctx.restore();}}}};

// ---------- jednopotezna slova i brojke za ocrtavanje (jedan red točkica) ----------
// koordinate: 0 = gornja crta, 1 = donja crta, 0.5 = srednja crta; ['M',x,y] ['L',x,y] ['A',cx,cy,rx,ry,od°,do°,obrnuto]
const CAR=(c,y)=>[['M',c-0.13,y],['L',c,y+0.11],['L',c+0.13,y]],ACU=(c,y)=>[['M',c-0.04,y+0.11],['L',c+0.12,y-0.03]];
const SF={
 A:[0.8,[['M',0,1],['L',0.4,0],['L',0.8,1],['M',0.15,0.64],['L',0.65,0.64]]],
 B:[0.62,[['M',0,1],['L',0,0],['L',0.32,0],['A',0.32,0.25,0.25,0.25,-90,90],['L',0,0.5],['M',0.32,0.5],['A',0.35,0.75,0.27,0.25,-90,90],['L',0,1]]],
 C:[0.72,[['A',0.42,0.5,0.4,0.5,-40,40,1]]],
 D:[0.72,[['M',0,0],['L',0,1],['L',0.28,1],['A',0.28,0.5,0.42,0.5,90,-90,1],['L',0,0]]],
 E:[0.58,[['M',0.58,0],['L',0,0],['L',0,1],['L',0.58,1],['M',0,0.5],['L',0.48,0.5]]],
 F:[0.56,[['M',0.56,0],['L',0,0],['L',0,1],['M',0,0.5],['L',0.46,0.5]]],
 G:[0.8,[['A',0.42,0.5,0.4,0.5,-40,10,1],['L',0.82,0.55],['M',0.82,0.55],['L',0.5,0.55]]],
 H:[0.66,[['M',0,0],['L',0,1],['M',0.66,0],['L',0.66,1],['M',0,0.5],['L',0.66,0.5]]],
 I:[0.12,[['M',0.06,0],['L',0.06,1]]],
 J:[0.5,[['M',0.46,0],['L',0.46,0.72],['A',0.24,0.72,0.22,0.28,0,180]]],
 K:[0.64,[['M',0,0],['L',0,1],['M',0.62,0],['L',0,0.58],['M',0.2,0.42],['L',0.66,1]]],
 L:[0.54,[['M',0,0],['L',0,1],['L',0.54,1]]],
 M:[0.86,[['M',0,1],['L',0,0],['L',0.43,0.62],['L',0.86,0],['L',0.86,1]]],
 N:[0.7,[['M',0,1],['L',0,0],['L',0.7,1],['L',0.7,0]]],
 O:[0.86,[['A',0.43,0.5,0.43,0.5,-90,270]]],
 P:[0.62,[['M',0,1],['L',0,0],['L',0.32,0],['A',0.32,0.27,0.28,0.27,-90,90],['L',0,0.54]]],
 R:[0.64,[['M',0,1],['L',0,0],['L',0.32,0],['A',0.32,0.27,0.28,0.27,-90,90],['L',0,0.54],['M',0.3,0.54],['L',0.64,1]]],
 S:[0.6,[['A',0.3,0.25,0.28,0.25,-25,90,1],['A',0.3,0.75,0.3,0.25,-90,155]]],
 T:[0.7,[['M',0,0],['L',0.7,0],['M',0.35,0],['L',0.35,1]]],
 U:[0.68,[['M',0,0],['L',0,0.66],['A',0.34,0.66,0.34,0.34,180,0,1],['L',0.68,0]]],
 V:[0.76,[['M',0,0],['L',0.38,1],['L',0.76,0]]],
 Z:[0.64,[['M',0,0],['L',0.64,0],['L',0,1],['L',0.64,1]]],
 '0':[0.6,[['A',0.3,0.5,0.3,0.5,-90,270]]],
 '1':[0.66,[['M',0.08,0.22],['L',0.38,0],['L',0.38,1],['M',0.06,1],['L',0.68,1]]],
 '2':[0.6,[['A',0.3,0.28,0.28,0.28,195,380],['L',0,1],['L',0.62,1]]],
 '3':[0.6,[['A',0.3,0.25,0.26,0.25,-160,90],['A',0.3,0.74,0.3,0.26,-90,155]]],
 '4':[0.66,[['M',0.34,0],['L',0.02,0.66],['L',0.66,0.66],['M',0.5,0.24],['L',0.5,1]]],
 '5':[0.6,[['M',0.56,0],['L',0.08,0],['L',0.05,0.45],['A',0.3,0.68,0.3,0.32,-137,150]]],
 '6':[0.62,[['A',0.34,0.5,0.32,0.5,-70,180,1],['A',0.31,0.7,0.29,0.3,180,540]]],
 '7':[0.6,[['M',0,0],['L',0.6,0],['L',0.18,1]]],
 '8':[0.6,[['A',0.3,0.25,0.25,0.25,90,450],['A',0.3,0.73,0.3,0.27,-90,270]]],
 '9':[0.6,[['A',0.3,0.3,0.28,0.3,0,360],['M',0.58,0.3],['L',0.5,1]]],
 a:[0.52,[['A',0.25,0.75,0.25,0.25,0,360],['M',0.5,0.5],['L',0.5,1]]],
 b:[0.52,[['M',0,0],['L',0,1],['A',0.26,0.75,0.26,0.25,180,540]]],
 c:[0.5,[['A',0.27,0.75,0.26,0.25,-40,40,1]]],
 d:[0.52,[['A',0.25,0.75,0.25,0.25,0,360],['M',0.5,0],['L',0.5,1]]],
 e:[0.54,[['M',0.02,0.76],['L',0.53,0.76],['A',0.27,0.75,0.26,0.25,0,40-360,1]]],
 f:[0.42,[['M',0.42,0.04],['A',0.32,0.16,0.12,0.13,-60,180,1],['L',0.2,1],['M',0.02,0.5],['L',0.4,0.5]]],
 g:[0.52,[['A',0.25,0.75,0.25,0.25,0,360],['M',0.5,0.5],['L',0.5,1.12],['A',0.27,1.12,0.23,0.2,0,165]]],
 h:[0.52,[['M',0,0],['L',0,1],['M',0,0.74],['A',0.26,0.72,0.26,0.22,180,360],['L',0.52,1]]],
 i:[0.1,[['M',0.05,0.5],['L',0.05,1],['M',0.05,0.3],['L',0.05,0.31]]],
 j:[0.32,[['M',0.3,0.5],['L',0.3,1.12],['A',0.12,1.12,0.18,0.2,0,165],['M',0.3,0.3],['L',0.3,0.31]]],
 k:[0.48,[['M',0,0],['L',0,1],['M',0.46,0.5],['L',0,0.8],['L',0.48,1]]],
 l:[0.1,[['M',0.05,0],['L',0.05,1]]],
 m:[0.82,[['M',0,1],['L',0,0.5],['M',0,0.72],['A',0.2,0.7,0.2,0.2,180,360],['L',0.4,1],['M',0.4,0.72],['A',0.61,0.7,0.21,0.2,180,360],['L',0.82,1]]],
 n:[0.52,[['M',0,1],['L',0,0.5],['M',0,0.74],['A',0.26,0.72,0.26,0.22,180,360],['L',0.52,1]]],
 o:[0.54,[['A',0.27,0.75,0.27,0.25,-90,270]]],
 p:[0.52,[['M',0,0.5],['L',0,1.35],['A',0.26,0.75,0.26,0.25,180,540]]],
 r:[0.38,[['M',0,1],['L',0,0.5],['M',0,0.74],['A',0.22,0.72,0.22,0.22,180,310]]],
 s:[0.46,[['A',0.23,0.63,0.21,0.13,-20,90,1],['A',0.23,0.87,0.23,0.13,-90,160]]],
 t:[0.4,[['M',0.18,0.15],['L',0.18,0.9],['A',0.3,0.9,0.12,0.1,180,90,1],['M',0,0.5],['L',0.4,0.5]]],
 u:[0.52,[['M',0,0.5],['L',0,0.78],['A',0.25,0.78,0.25,0.22,180,0,1],['M',0.52,0.5],['L',0.52,1]]],
 v:[0.52,[['M',0,0.5],['L',0.26,1],['L',0.52,0.5]]],
 z:[0.48,[['M',0,0.5],['L',0.48,0.5],['L',0,1],['L',0.48,1]]]};
const ACC={Č:['C',CAR(0.42,-0.27)],Ć:['C',ACU(0.42,-0.26)],Š:['S',CAR(0.3,-0.27)],Ž:['Z',CAR(0.32,-0.27)],Đ:['D',[['M',-0.12,0.5],['L',0.26,0.5]]],č:['c',CAR(0.27,0.28)],ć:['c',ACU(0.27,0.27)],š:['s',CAR(0.23,0.28)],ž:['z',CAR(0.24,0.28)],đ:['d',[['M',0.3,0.15],['L',0.66,0.15]]]};
function sfGlyph(ch){if(SF[ch])return SF[ch];if(ACC[ch]){const [b,extra]=ACC[ch];return [SF[b][0],[...SF[b][1],...extra]];}return null;}
function sfSupported(s){return [...s].every(c=>c===' '||sfGlyph(c));}
function sfWidth(s,h,gap){gap=gap==null?0.32:gap;let w=0;[...s].forEach(c=>{if(c===' '){w+=h*0.5;return;}const g=sfGlyph(c);w+=(g?g[0]:0.4)*h+h*gap;});return w-h*gap;}
function sfPath(ctx,ch,x,yTop,h){const g=sfGlyph(ch);if(!g)return 0;ctx.beginPath();g[1].forEach(c=>{if(c[0]==='M')ctx.moveTo(x+c[1]*h,yTop+c[2]*h);else if(c[0]==='L')ctx.lineTo(x+c[1]*h,yTop+c[2]*h);else ctx.ellipse(x+c[1]*h,yTop+c[2]*h,c[3]*h,c[4]*h,0,c[5]*Math.PI/180,c[6]*Math.PI/180,!!c[7]);});ctx.stroke();return g[0]*h;}
function sfTrace(ctx,s,x,yBase,h,col,gap){gap=gap==null?0.32:gap;ctx.save();ctx.lineCap='round';ctx.lineJoin='round';ctx.lineWidth=Math.max(5,h*0.07);ctx.strokeStyle=col||'#8f899c';ctx.setLineDash([0.1,Math.max(12,h*0.11)]);let cx=x;const yTop=yBase-h;
  [...s].forEach(c=>{if(c===' '){cx+=h*0.5;return;}const w=sfPath(ctx,c,cx,yTop,h);cx+=w+h*gap;});ctx.restore();return cx-x;}
const _traceGlyph=traceGlyph;
traceGlyph=function(ctx,size,s,x,y){s=String(s);if(!sfSupported(s))return _traceGlyph(ctx,size,s,x,y);const h=size*capRatio();const gap=s.length>1?0.2:0.32;const target=ctx.measureText(s).width*1.02;const w=sfWidth(s,h,gap);ctx.save();ctx.setLineDash([]);ctx.translate(x+h*0.04,0);if(w>target&&target>0)ctx.scale(target/w,1);sfTrace(ctx,s,0,y,h,null,gap);ctx.restore();};
