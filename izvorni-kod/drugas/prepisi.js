// ===== Slova za praćenje jednom crtom (kostur slova) + generator rečenica za prepisivanje =====
(function(){if(typeof GENS==='undefined')return;
const SKEL={};
function kostur(s,font,size){const key=font+'|'+s;if(SKEL[key])return SKEL[key];
 const c=document.createElement('canvas'),g=c.getContext('2d');g.font=font;const w=Math.ceil(g.measureText(s).width);const pad=Math.ceil(size*0.5);
 const W=c.width=w+2*pad,H=c.height=Math.ceil(size*2);const by=Math.round(size*1.25);g.font=font;g.textBaseline='alphabetic';g.fillStyle='#000';g.fillText(s,pad,by);
 const d=g.getImageData(0,0,W,H).data;const B=new Uint8Array(W*H);for(let i=0;i<W*H;i++)B[i]=d[i*4+3]>110?1:0;
 // Zhang-Suen stanjivanje do jedne crte
 const at=(x,y)=>B[y*W+x];let ch=true;const del=[];
 while(ch){ch=false;for(let step=0;step<2;step++){del.length=0;
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){if(!B[y*W+x])continue;const p2=at(x,y-1),p3=at(x+1,y-1),p4=at(x+1,y),p5=at(x+1,y+1),p6=at(x,y+1),p7=at(x-1,y+1),p8=at(x-1,y),p9=at(x-1,y-1);
   const b=p2+p3+p4+p5+p6+p7+p8+p9;if(b<2||b>6)continue;const a=(!p2&&p3)+(!p3&&p4)+(!p4&&p5)+(!p5&&p6)+(!p6&&p7)+(!p7&&p8)+(!p8&&p9)+(!p9&&p2);if(a!==1)continue;
   if(step===0){if(p2*p4*p6||p4*p6*p8)continue;}else{if(p2*p4*p8||p2*p6*p8)continue;}del.push(y*W+x);}
  if(del.length){ch=true;del.forEach(i=>B[i]=0);}}}
 // jednoliko razmaknute točkice duž crte
 const gap=Math.max(5,size*0.075),g2=gap*gap,pts=[];const cell=new Map();const ck=(x,y)=>Math.floor(x/gap)+','+Math.floor(y/gap);
 for(let x=0;x<W;x++)for(let y=0;y<H;y++){if(!B[y*W+x])continue;const cx=Math.floor(x/gap),cy=Math.floor(y/gap);let ok=true;
  for(let i=-1;i<=1&&ok;i++)for(let j=-1;j<=1&&ok;j++){const L=cell.get((cx+i)+','+(cy+j));if(L)for(const q of L){if((q[0]-x)**2+(q[1]-y)**2<g2){ok=false;break;}}}
  if(ok){pts.push([x-pad,y-by]);const k=ck(x,y);if(!cell.has(k))cell.set(k,[]);cell.get(k).push([x,y]);}}
 const r={w,pts};try{if(document.fonts.check(font))SKEL[key]=r;}catch(e){}return r;}
// nacrtaj tekst kao točkice jedne crte; align left/center
function tragTekst(ctx,s,x,yb,font,size,col,align){const k=kostur(s,font,size);const x0=align==='center'?x-k.w/2:align==='right'?x-k.w:x;const rr=Math.max(1.6,size*0.018);
 ctx.save();ctx.fillStyle=col||'#9a94a8';ctx.beginPath();k.pts.forEach(([dx,dy])=>{ctx.moveTo(x0+dx+rr,yb+dy);ctx.arc(x0+dx,yb+dy,rr,0,Math.PI*2);});ctx.fill();ctx.restore();return k.w;}
window.tragTekst=tragTekst;
const PIS="'Playwrite HR', cursive";
// --- generator rečenica za prepisivanje
const PRIMJERI=['Jesen je stigla u naš grad.','Lišće pada sa stabala.','Mama peče kolač od jabuka.','Ja volim čitati knjige.','Moj pas trči po livadi.','Danas pada kiša.','Baka mi priča priče.','Sunce sja na nebu.','U školi učimo pisati.','Ptice lete na jug.','Zimi pada snijeg.','Moja prijateljica zove se Ana.'];
function crt(ctx,x1,x2,yb,h,pisano){ctx.save();ctx.lineWidth=2;ctx.strokeStyle='#b9b4c3';const L=pisano?[[yb-h,[]],[yb-h*0.58,[10,8]],[yb,[]],[yb+h*0.45,[10,8]]]:[[yb-h,[]],[yb-h*0.5,[10,8]],[yb,[]]];L.forEach(([y,d])=>{ctx.setLineDash(d);ctx.beginPath();ctx.moveTo(x1,y);ctx.lineTo(x2,y);ctx.stroke();});ctx.restore();}
const R2=typeof RAZRED!=='undefined'&&RAZRED>=2;
GENS.prepisi={cat:'hrvatski',sub:R2?'Pisana slova':'Pisanje',label:R2?'Generator rečenica pisanim slovima':'Generator rečenica tiskanim slovima',
 desc:'Učiteljica ili roditelj upiše svoje rečenice, a Jurko ih složi za prepisivanje: uzor, pa praćenje po točkicama (jednom crtom), pa prazno crtovlje.',
 params:[{key:'tekst',label:'Vaše rečenice',type:'text',hint:'npr. Jesen je stigla. Lišće pada. (rečenice odvojite točkom, upitnikom ili uskličnikom)',def:''},
  {key:'pismo',label:'Pismo',opts:R2?[['pisana','Pisana slova'],['tiskana','Tiskana slova (velika i mala)'],['velika','Velika tiskana slova']]:[['velika','Velika tiskana slova'],['tiskana','Tiskana slova (velika i mala)'],['pisana','Pisana slova']],def:R2?'pisana':'velika'},
  {key:'pomoc',label:'Pomoć',opts:[['prati','Uzor, jedan red za praćenje, prazan red'],['sve','Uzor i dva reda za praćenje'],['samo','Uzor i dva prazna reda']],def:'prati'},
  {key:'velicina',label:'Veličina',opts:[['veliki','Velika (početak)'],['srednji','Srednja'],['mali','Manja']],def:'srednji'}],
 draw(ctx,o,r,p){const pis=o.pismo==='pisana';const up=o.pismo==='velika';
  let S=String(o.tekst||'').replace(/\s+/g,' ').trim();let L=S?S.split(/(?<=[.!?])\s+/).filter(Boolean):shuffle(r,PRIMJERI).slice(0,4);
  if(up)L=L.map(x=>x.toUpperCase());
  const f=frame(ctx,'hrvatski',pis?'Prepiši pisanim slovima':'Prepiši tiskanim slovima',o.pomoc==='samo'?'Pročitaj rečenicu i prepiši je u crtovlje.':'Pročitaj rečenicu. Prati po točkicama, pa je napiši sam.',p);
  const h=({veliki:62,srednji:48,mali:38}[o.velicina]||48)*(pis?1.25:1);const fs=pis?h/0.9:h/0.72;const font=pis?`400 ${fs}px ${PIS}`:`400 ${fs}px ${FONT}`;const rowH=pis?h*2.0:h*1.95;
  const X1=M+20,X2=PW-M-20,maxW=X2-X1-40;ctx.save();ctx.font=font;
  const wrap=s=>{const out=[];let cur='';s.split(' ').forEach(w=>{const t=cur?cur+' '+w:w;if(Math.max(ctx.measureText(t).width,ctx.measureText(t).actualBoundingBoxRight||0)>maxW*0.95&&cur){out.push(cur);cur=w;}else cur=t;});if(cur)out.push(cur);return out;};ctx.restore();
  let y=f.top+10;const kraj=f.bottom-10;let stalo=0;
  for(const s of L){const lines=wrap(s);const need=lines.length*3*rowH+30;if(y+need>kraj&&stalo>0)break;
   ctx.save();rrect(ctx,M,y,PW-2*M,lines.length*3*rowH+16,18);ctx.fillStyle=stalo%2?'#ffffff':'#fff6f2';ctx.fill();ctx.restore();
   lines.forEach(t=>{let yb=y+rowH*0.72;crt(ctx,X1,X2,yb,h,pis);ctx.save();ctx.font=font;ctx.fillStyle=INK;ctx.textBaseline='alphabetic';ctx.fillText(t,X1+20,yb);ctx.restore();y+=rowH;
    for(let q=0;q<2;q++){yb=y+rowH*0.72;crt(ctx,X1,X2,yb,h,pis);if(o.pomoc==='sve'||(o.pomoc!=='samo'&&q===0))tragTekst(ctx,t,X1+20,yb,font,fs,'#a49eb2');y+=rowH;}});
   y+=26;stalo++;}
  if(stalo<L.length)txt(ctx,`Na listić je stalo ${stalo} od ${L.length} rečenica: ostale dodajte na novi listić.`,PW/2,f.bottom-4,24,'#9a94a8','center',600);}};
try{const G=window.GRUPE;if(G){const k=R2?'Pisana slova':'Pisanje';const g=G.hrv.find(x=>x[0]===k);if(g)g[1].unshift('prepisi');else G.hrv.unshift([k,['prepisi']]);if(window.grupirajListice)grupirajListice();}}catch(e){}
try{if(typeof wrapAllGens==='function')wrapAllGens();}catch(e){}
})();
