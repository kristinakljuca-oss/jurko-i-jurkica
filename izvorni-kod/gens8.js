// ===== Jurko: bojanke od bilo čega što roditelj upiše (sličice i vlastite fotografije) =====
const _artCache={};
function srcCanvas(tok,S){const c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d');
  if(typeof tok==='string'&&tok.startsWith('img:')){const im=PHOTO_IMG[tok.slice(4)];if(im&&im.naturalWidth){const k=Math.min(S*0.94/im.naturalWidth,S*0.94/im.naturalHeight);x.drawImage(im,(S-im.naturalWidth*k)/2,(S-im.naturalHeight*k)/2,im.naturalWidth*k,im.naturalHeight*k);}}
  else{x.font=`${S*0.8}px ${EMOJI}`;x.textAlign='center';x.textBaseline='middle';x.fillText(tok,S/2,S/2+S*0.04);}return x.getImageData(0,0,S,S);}
// k-means boje + rubovi između područja
function analyzeArt(tok,K){const key=tok+'|'+K;if(_artCache[key])return _artCache[key];const S=640;const img=srcCanvas(tok,S);const d=img.data;const isPhoto=tok.startsWith('img:');
  const samp=[];for(let i=0;i<S*S;i+=7){const a=d[i*4+3];if(a>140)samp.push([d[i*4],d[i*4+1],d[i*4+2]]);}
  if(!samp.length){return _artCache[key]={S,lab:new Int16Array(S*S).fill(-1),cent:[]};}
  let cent=[];for(let k=0;k<K;k++)cent.push(samp[Math.floor((k+0.5)*samp.length/K)].slice());
  for(let it=0;it<10;it++){const sum=cent.map(()=>[0,0,0,0]);samp.forEach(p=>{let b=0,bd=1e9;cent.forEach((c,k)=>{const dd=(p[0]-c[0])**2+(p[1]-c[1])**2+(p[2]-c[2])**2;if(dd<bd){bd=dd;b=k;}});const s=sum[b];s[0]+=p[0];s[1]+=p[1];s[2]+=p[2];s[3]++;});cent=cent.map((c,k)=>sum[k][3]?[sum[k][0]/sum[k][3],sum[k][1]/sum[k][3],sum[k][2]/sum[k][3]]:c);}
  const lab=new Int16Array(S*S);for(let i=0;i<S*S;i++){if(d[i*4+3]<=140){lab[i]=-1;continue;}const r=d[i*4],g=d[i*4+1],b=d[i*4+2];let bb=0,bd=1e9;for(let k=0;k<cent.length;k++){const c=cent[k];const dd=(r-c[0])**2+(g-c[1])**2+(b-c[2])**2;if(dd<bd){bd=dd;bb=k;}}lab[i]=bb;}
  // izgladi oznake (većinski filtar) da nema sitnih točkica
  for(let pass=0;pass<(isPhoto?3:2);pass++){const L2=lab.slice();for(let y=1;y<S-1;y++)for(let x=1;x<S-1;x++){const i=y*S+x;const cnt={};let best=lab[i],bc=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const v=lab[i+dy*S+dx];cnt[v]=(cnt[v]||0)+1;if(cnt[v]>bc){bc=cnt[v];best=v;}}if(bc>=5)L2[i]=best;}lab.set(L2);}
  return _artCache[key]={S,lab,cent};}
function lineCanvas(tok,K,thick,col){const ck='L|'+tok+'|'+K+'|'+thick+'|'+(col||'');if(_artCache[ck])return _artCache[ck];const A=analyzeArt(tok,K);const {S,lab}=A;const c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d');const out=x.createImageData(S,S);const o=out.data;const rad=thick;
  const edge=new Uint8Array(S*S);for(let y=0;y<S-1;y++)for(let xx=0;xx<S-1;xx++){const i=y*S+xx;if(lab[i]!==lab[i+1]||lab[i]!==lab[i+S])edge[i]=1;}
  const [cr,cg,cb]=col||[30,24,40];
  for(let y=0;y<S;y++)for(let xx=0;xx<S;xx++){let on=0;for(let dy=-rad;dy<=rad&&!on;dy++)for(let dx=-rad;dx<=rad;dx++){if(dx*dx+dy*dy>rad*rad+0.5)continue;const yy=y+dy,x2=xx+dx;if(yy>=0&&x2>=0&&yy<S&&x2<S&&edge[yy*S+x2]){on=1;break;}}if(on){const j=(y*S+xx)*4;o[j]=cr;o[j+1]=cg;o[j+2]=cb;o[j+3]=255;}}
  x.putImageData(out,0,0);return _artCache[ck]=c;}
// brojevi u područjima (oboji po brojevima)
function regionLabels(tok,K){const A=analyzeArt(tok,K);const {S,lab}=A;const G=130,f=S/G;const g=new Int16Array(G*G);for(let y=0;y<G;y++)for(let x=0;x<G;x++)g[y*G+x]=lab[Math.floor((y+0.5)*f)*S+Math.floor((x+0.5)*f)];
  const comp=new Int32Array(G*G).fill(-1);const out=[];let id=0;
  for(let i=0;i<G*G;i++){if(g[i]<0||comp[i]>=0)continue;const st=[i];comp[i]=id;const cells=[];while(st.length){const j=st.pop();cells.push(j);const y=Math.floor(j/G),x=j%G;[[1,0],[-1,0],[0,1],[0,-1]].forEach(([dy,dx])=>{const yy=y+dy,xx=x+dx;if(yy<0||xx<0||yy>=G||xx>=G)return;const k=yy*G+xx;if(comp[k]<0&&g[k]===g[i]){comp[k]=id;st.push(k);}});}
    if(cells.length>=G*G*0.0035){// najudaljenija točka od ruba
      const set=new Set(cells);let best=cells[0],bd=-1;for(const j of cells){const y=Math.floor(j/G),x=j%G;let dmin=99;for(let r=1;r<12&&dmin===99;r++){for(const [dy,dx] of [[r,0],[-r,0],[0,r],[0,-r],[r,r],[-r,-r],[r,-r],[-r,r]]){const yy=y+dy,xx=x+dx;if(yy<0||xx<0||yy>=G||xx>=G||!set.has(yy*G+xx)){dmin=r;break;}}}if(dmin>bd){bd=dmin;best=j;}}
      out.push({k:g[i],x:((best%G)+0.5)/G,y:(Math.floor(best/G)+0.5)/G,r:bd/G});}id++;}
  return out;}
function colorName(c){const [r,g,b]=c;const mx=Math.max(r,g,b),mn=Math.min(r,g,b);if(mx<60)return 'crna';if(mn>215)return 'bijela';if(mx-mn<25)return mx>150?'svijetlosiva':'siva';const h=(()=>{let hh;if(mx===r)hh=((g-b)/(mx-mn))%6;else if(mx===g)hh=(b-r)/(mx-mn)+2;else hh=(r-g)/(mx-mn)+4;return (hh*60+360)%360;})();
  const sat=(mx-mn)/mx;if((h<45||h>=345)&&mx<175&&sat<0.75)return 'smeđa';if(h<15||h>=345)return 'crvena';if(h<40)return mx<160?'smeđa':'narančasta';if(h<65)return 'žuta';if(h<160)return 'zelena';if(h<200)return 'tirkizna';if(h<255)return 'plava';if(h<290)return 'ljubičasta';return 'roza';}
const SVETLO=(c)=>c.map(v=>Math.round(v));
GENS.bojanka={cat:'bojanje',sub:'Bojanke',label:'Bojanka (upiši što želiš)',desc:'Upišite bilo što (mačka, jednorog, dinosaur, princeza, vatrogasno vozilo, 🦄) ili ime vaše fotografije i dobijete bojanku. Obična, oboji po brojevima ili precrtaj pa oboji.',
 params:[{key:'sto',label:'Što bojamo?',type:'text',hint:'npr. mačka, jednorog, dinosaur',def:''},{key:'vrsta',label:'Vrsta',opts:[['obicna','Obična bojanka'],['brojevi','Oboji po brojevima'],['precrtaj','Precrtaj pa oboji (svijetle crte)']],def:'obicna'},
  {key:'broj',label:'Slika na listiću',opts:[['1','1 velika'],['2','2'],['4','4'],['6','6']],def:'1'},{key:'natpis',label:'Natpis za ocrtavanje',opts:[['da','Da'],['ne','Ne']],def:'da'},P_MOTIV],
 draw(ctx,o,r,p){const n=+o.broj||1;let list=parseCustom(o.sto);const names=String(o.sto||'').split(/[,;]+/).map(s=>s.trim()).filter(Boolean);
  let labels=list.map((e,i)=>names[i]&&!/\p{Extended_Pictographic}/u.test(names[i])?names[i]:'');
  if(!list.length){const pool=motifIcons(o.motiv).filter(e=>e&&!/^[☀-⟿]/.test(e));list=shuffle(r,pool);labels=list.map(e=>{const hit=(typeof BANK!=='undefined'?BANK:[]).find(b=>b.e===e);const ph=String(e).startsWith('img:')?PHOTOS.find(q=>'img:'+q.id===e):null;return ph?ph.name:hit?hit.w:'';});}
  const items=[...Array(n)].map((_,i)=>[list[i%list.length],labels[i%list.length]]);
  const T={obicna:['Bojanka','Oboji sliku kako ti se sviđa. Pazi da ne izađeš preko crte!'],brojevi:['Oboji po brojevima','Svaki broj ima svoju boju. Pogledaj ključ dolje i oboji.'],precrtaj:['Precrtaj pa oboji','Prvo olovkom prijeđi preko svijetlih crta, a onda oboji.']}[o.vrsta]||['Bojanka',''];
  const f=frame(ctx,'pisanje',T[0]+(n===1&&items[0][1]?': '+items[0][1]:''),T[1],p);
  const legendH=o.vrsta==='brojevi'?200:0;const cols=n<=2?1:2,rows=Math.ceil(n/cols);const W=(PW-2*M)/cols,H=(f.bottom-f.top-legendH)/rows;const nat=o.natpis!=='ne';const K=o.vrsta==='brojevi'?6:7;
  const usedK=new Map();
  items.forEach(([tok,name],i)=>{const cx=M+W*((i%cols)+0.5),top=f.top+Math.floor(i/cols)*H;const capH=nat&&name?Math.min(150,H*0.16):0;const side=Math.min(W-40,H-capH-30);const x0=cx-side/2,y0=top+10+(H-capH-20-side)/2;
    if(n>1){ctx.save();rrect(ctx,cx-W/2+10,top+6,W-20,H-12,28);ctx.lineWidth=4;ctx.strokeStyle='#e3dfea';ctx.stroke();ctx.restore();}
    const th=Math.max(1,Math.round(640/side*2.4));const lc=lineCanvas(tok,K,th,o.vrsta==='precrtaj'?[185,180,195]:null);ctx.save();ctx.imageSmoothingQuality='high';ctx.drawImage(lc,x0,y0,side,side);ctx.restore();
    if(o.vrsta==='brojevi'){const A=analyzeArt(tok,K);regionLabels(tok,K).forEach(rg=>{const key=A.cent[rg.k].map(v=>Math.round(v/24)).join(',');if(!usedK.has(key))usedK.set(key,{n:usedK.size+1,c:A.cent[rg.k]});const num=usedK.get(key).n;const fs=Math.max(22,Math.min(56,rg.r*side*1.4));txt(ctx,String(num),x0+rg.x*side,y0+rg.y*side+fs*0.36,fs,'#6d6878','center',700);});}
    if(capH){const W2=String(name).toUpperCase();let hh=Math.min(90,capH*0.6);let ww=sfWidth(W2,hh,0.22);if(ww>W-80){hh*=(W-80)/ww;ww=W-80;}const yb=top+H-capH*0.25,yt=yb-hh;guideLines(ctx,cx-W/2+40,cx+W/2-40,yt,yb);if(sfSupported(W2))sfTrace(ctx,W2,cx-ww/2,yb,hh,null,0.22);}});
  if(o.vrsta==='brojevi'&&usedK.size){const y=f.bottom-legendH+30;card(ctx,M,y,PW-2*M,legendH-40,f.col,'#fff');const arr=[...usedK.values()];const step=(PW-2*M-40)/Math.max(arr.length,1);
    arr.forEach((v,k)=>{const x=M+20+step*(k+0.5);ctx.save();ctx.beginPath();ctx.arc(x-55,y+(legendH-40)/2,38,0,7);ctx.fillStyle=`rgb(${v.c.map(Math.round).join(',')})`;ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=INK;ctx.stroke();ctx.restore();txt(ctx,String(v.n),x+5,y+(legendH-40)/2+22,64,INK,'center',700);txt(ctx,colorName(v.c),x-55,y+legendH-50,26,'#6d6878','center',700);});}
  }};
(function(){const all=Object.assign({},GENS);const keys=Object.keys(all).filter(k=>k!=='bojanka');const i=keys.indexOf('labirint');keys.splice(i+1,0,'bojanka');Object.keys(GENS).forEach(k=>delete GENS[k]);keys.forEach(k=>GENS[k]=all[k]);})();

CAT_COL.bojanje='#9c4dcc';
if(!CATS.some(c=>c[0]==='bojanje'))CATS.unshift(['bojanje','Bojanje','Bojanke od bilo čega što upišete']);
