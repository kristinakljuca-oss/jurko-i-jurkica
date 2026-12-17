// ===================== DRUGAŠI: godišnji plan, teme, plan sata i tjedni plan za 2. razred =====================
(function(){if(typeof RAZRED==='undefined'||RAZRED!==2||typeof GENS==='undefined')return;
// --- HJ: redoslijed pisanih slova (najčešći u udžbenicima 2. razreda: od jednostavnih poteza prema složenima)
const PIS=['I','U','E','O','A','N','M','L','J','T','P','R','S','V','Z','Š','Ž','C','Č','Ć','K','D','G','B','H','F','LJ','NJ','DŽ','Đ'];
Object.keys(POCETNICE).forEach(k=>delete POCETNICE[k]);POCETNICE.pisana={n:'Pisana slova (2. razred)',o:PIS,ok:true};Object.defineProperty(POCETNICE,'pcelica',{value:POCETNICE.pisana,enumerable:false});
// --- teme hrvatskog (uz pisana slova)
const HJ2=[['Čitam i razumijem','citaj'],['Veliko početno slovo','veliko'],['Vrste rečenica','recenice'],['Abeceda','abeceda'],['Č i Ć','cc'],['Lektira','lektira'],['Pričam po slikama','govor']];
window.HJ2_TEME=HJ2;
// --- MAT: teme i godišnji plan (primjer GIK-a za 2. razred)
MAT_TEME.splice(0,MAT_TEME.length,['do100','Brojevi do 100',100],['zod','Zbrajanje i oduzimanje desetica',100],['zo100','Zbrajanje i oduzimanje do 100',100],['mn','Množenje',100],['dij','Dijeljenje; veza s množenjem',100],['geom2','Dužina i mjerenje duljine',100],['vrijeme','Sat i kalendar',100],['novac','Novac do 100',100],['podatci','Podatci; moguće i nemoguće',100]);
SUPER_LEKCIJE.splice(0,SUPER_LEKCIJE.length,...MAT_TEME.map(x=>[x[0],x[1]]));
Object.keys(MAT_PLAN).forEach(k=>delete MAT_PLAN[k]);
MAT_PLAN.gik={n:'Primjer GIK-a za 2. razred (MZOM) – za sve udžbenike',m:{9:['racun100','desetice','usporedibr'],10:['stotica','parni','rimski'],11:['racun100','zadaci100','nepoznati'],12:['racun100','zagrade','novac100'],1:['mnozenje','tablicamn','obiteljmd'],2:['mnozenje','dijeljenje','tablicamn'],3:['dijeljenje','obiteljmd','zadaci100'],4:['ravnalo','jedinice','satminute'],5:['novac100','satminute','moguce'],6:['tablicamn','zadaci100','piktogram']},
 do:{9:100,10:100,11:100,12:100,1:100,2:100,3:100,4:100,5:100,6:100}};
// --- PID: teme i godišnji plan
PID_TEME.splice(0,PID_TEME.length,
 ['skola2','Ja, škola i pravila',['ponasanje','sovapravila','hitne'],['popravi','venn'],'skola'],
 ['vrijeme2','Sat i kalendar: mjeseci u godini',['mjeseci','kalendarmj','dani'],['mojtjedan','lentadana'],'vrijeme'],
 ['jesen2','Jesen: promjene u prirodi',['dobagodine','stablodoba','dobauljez'],['vrijeme','termometar'],'doba'],
 ['obitelj2','Obitelj i rodbina',['obiteljstablo','obitelj','dom'],['nekaddanas','venn'],'obitelj'],
 ['zavicaj','Moje mjesto i zavičaj',['vode','putdoskole','zanimanja'],['vode','venn'],'svijet'],
 ['nekad','Život nekad i danas',['nekaddanas','obitelj'],['nekaddanas','lentadana'],'obitelj'],
 ['zima2','Zima i blagdani',['dobagodine','odjeca','dobaslike'],['termometar','vrijeme'],'doba'],
 ['promet2','Promet i prometni znakovi',['znakovi','promet','prometdl'],['putdoskole','znakovi'],'promet'],
 ['ziva','Živa bića: biljke i životinje',['zivo','ciklus','staniste'],['biljka','pokus'],'priroda'],
 ['zdravlje2','Zdravlje i prehrana',['zdravo','tanjur','redoslijed'],['vocegraf','pokusosjet'],'zdravlje'],
 ['energija','Energija i okoliš',['energija','otpad'],['pokus','vocegraf'],'okolis'],
 ['ljeto2','Proljeće i ljeto',['dobagodine','krugdoba'],['vrijeme','termometar'],'doba']);
Object.keys(PID_PLAN).forEach(k=>delete PID_PLAN[k]);
PID_PLAN.gik={n:'Primjer GIK-a za 2. razred (MZOM) – za sve udžbenike',m:{9:['ponasanje','mjeseci'],10:['dobagodine','kalendarmj'],11:['obiteljstablo','nekaddanas'],12:['dobagodine','obitelj'],1:['vode','zanimanja'],2:['znakovi','promet'],3:['zivo','ciklus'],4:['energija','otpad'],5:['zdravo','tanjur'],6:['dobagodine','znakovi']},
 t:{9:'Ja i škola; mjeseci u godini',10:'Jesen; kalendar',11:'Obitelj i rodbina; nekad i danas',12:'Zima i blagdani',1:'Moje mjesto i zavičaj',2:'Promet i prometni znakovi',3:'Živa bića',4:'Energija i okoliš',5:'Zdravlje',6:'Ljeto i ponavljanje'}};
Object.assign(TP_MAT,{9:'zod',10:'do100',11:'zo100',12:'zo100',1:'mn',2:'mn',3:'dij',4:'geom2',5:'vrijeme',6:'podatci'});
Object.assign(TP_PID,{9:'skola2',10:'jesen2',11:'obitelj2',12:'zima2',1:'zavicaj',2:'promet2',3:'ziva',4:'energija',5:'zdravlje2',6:'ljeto2'});
VRSTE_SATI.hrvatski.splice(0,VRSTE_SATI.hrvatski.length,['obrada','Obrada'],['vjezbanje','Vježbanje'],['citanje','Čitanje s razumijevanjem'],['pisanje','Pisanje i pravopis']);
// --- ishodi 2. razreda po temi (za tjedni plan)
window.ISH2={matematika:{do100:['MAT OŠ A.2.1','MAT OŠ A.2.2'],zod:['MAT OŠ A.2.3'],zo100:['MAT OŠ A.2.3','MAT OŠ A.2.6'],mn:['MAT OŠ A.2.4','MAT OŠ A.2.5'],dij:['MAT OŠ A.2.4','MAT OŠ A.2.5'],geom2:['MAT OŠ C.2.1','MAT OŠ D.2.1'],vrijeme:['MAT OŠ D.2.3'],novac:['MAT OŠ D.2.2','MAT OŠ A.2.3'],podatci:['MAT OŠ E.2.1','MAT OŠ E.2.2']},
 pid:{skola2:['PID OŠ C.2.2','PID OŠ C.2.3'],vrijeme2:['PID OŠ B.2.2'],jesen2:['PID OŠ B.2.1','PID OŠ A.2.2'],obitelj2:['PID OŠ C.2.1'],zavicaj:['PID OŠ A.2.3','PID OŠ C.2.1'],nekad:['PID OŠ B.2.3','PID OŠ B.2.4'],zima2:['PID OŠ B.2.1'],promet2:['PID OŠ B.2.4','PID OŠ C.2.3'],ziva:['PID OŠ A.2.1'],zdravlje2:['PID OŠ A.2.2'],energija:['PID OŠ D.2.1'],ljeto2:['PID OŠ B.2.1']},
 hrvatski:{}};
// --- plan sata: složi listiće
const _sp=satPaket;
satPaket=function(pred,vrsta,tema){if(!['hrvatski','matematika','pid'].includes(pred))return _sp(pred,vrsta,tema);
 const R=razOf();const it=[];const add=(id,o)=>{if(GENS[id])it.push({id,o:o||{}});};
 if(pred==='hrvatski'){const L=tema&&tema.length<=2?tema:null;const T=(HJ2.find(x=>x[0]===tema)||[])[1];
  if(L){if(vrsta==='obrada'){add('pisanaslova',{slovo:L});add('pisanerijeci',{vrsta:'rijeci'});add('citajrazumij');add('opisislike');}
   else if(vrsta==='vjezbanje'){add('pisanaslova',{slovo:L});add('pisanerijeci',{vrsta:'recenice'});add('dopunislovo');add('slozirec');}
   else if(vrsta==='citanje'){add('citajrazumij');add('citajnacrtaj');add('rijecdetektiv');add('dane');}
   else{add('pisanerijeci',{vrsta:'recenice'});add('velikoslovo');add('recznak');add('cc');}}
  else{const m={citaj:['citajrazumij','citajnacrtaj','dane','minikniga'],veliko:['velikoslovo','pisanerijeci','citajrazumij'],recenice:['recznak','slozirec','citajrazumij'],abeceda:['abeceda','rijecdetektiv','pisanerijeci'],cc:['cc','pisanerijeci','dopunislovo'],lektira:['lektira','citajnacrtaj','opisislike'],govor:['pricalica','opisislike','poslici','poredaj']}[T||'citaj'];
   (vrsta==='obrada'?m.slice(0,3):m).forEach(id=>add(id));}
  return it;}
 if(pred==='matematika'){const k=(MAT_TEME.find(x=>x[0]===tema)||MAT_TEME[2])[0];
  const ob={do100:['stotica','desetice','usporedibr','parni','rimski'],zod:['racun100','desetice','stotica','lanac'],zo100:['racun100','zadaci100','nepoznati','zagrade','tajnaporuka'],mn:['mnozenje','tablicamn','obiteljmd','zadaci100'],dij:['dijeljenje','obiteljmd','tablicamn','zadaci100'],geom2:['ravnalo','jedinice','likovi','tijela'],vrijeme:['satminute','sat','kalendarmj','satprocjena'],novac:['novac100','zadaci100','racun100'],podatci:['piktogram','moguce','nizovi']}[k];
  const opt=id=>id==='racun100'?{vrsta:k==='zod'?'desetice':R<=2?'bez':R>=4?'s':'mix'}:id==='desetice'?{do:'100'}:id==='sat'?{pola:'pet'}:{};
  if(vrsta==='obrada')ob.slice(0,3).forEach(id=>add(id,opt(id)));
  else if(vrsta==='vjezbanje')ob.forEach(id=>add(id,opt(id)));
  else if(vrsta==='racunanje'){['racun100','racun100','nepoznati','zagrade',k==='mn'||k==='dij'?'tablicamn':'lanac'].forEach(id=>add(id,opt(id)));}
  else if(vrsta==='zadaci'){add('zadaci100');add('zadaci100');add('piktogram');add('racun100',opt('racun100'));}
  else (R<=2?['nepoznati','vaga','kucice','procjena']:R<=3?['nepoznati','vaga','magicni','greska','dizalo']:['magicni','putmreza','greska','dizalo','zagrade','nepoznati']).forEach(id=>add(id,opt(id)));
  return it;}
 const t=PID_TEME.find(x=>x[0]===tema)||PID_TEME[0];
 if(vrsta==='obrada')t[2].forEach(id=>add(id));else if(vrsta==='vjezbanje'){t[2].forEach(id=>add(id));add('uljez');}else if(vrsta==='istrazivanje')t[3].forEach(id=>add(id));else{t[2].concat(t[3]).forEach(id=>add(id));}
 return it;};
// --- tjedni plan: HJ ide redom kroz pisana slova i teme
generirajTjedan=function(p,tj){p=p||prvProf();tj=tj||skolskiTjedan();const pon=tpPonedjeljak(tj);let m=pon.getMonth()+1;if(m===7||m===8)m=6;
 const li=Math.max(0,Math.min(29,Math.round((tj-2)*1.2)));const L1=PIS[li],L2=PIS[Math.min(29,li+1)];const T1=HJ2[tj%HJ2.length][0],T2=HJ2[(tj+3)%HJ2.length][0];
 const hjV=[['obrada',L1],['vjezbanje',L1],['citanje',T1],['obrada',L2],['pisanje',T2]];const matK=TP_MAT[m]||'zo100',pidK=TP_PID[m]||'skola2';const matV=['obrada','vjezbanje','racunanje',razOf()>=4?'problemski':'zadaci'];
 const zadnji=new Date(pon.getTime()+7*864e5).getMonth()!==pon.getMonth();const pidV=['obrada',zadnji?'ispit':'istrazivanje'];let ih=0,im=0,ip=0;
 const dani=TP_RASPORED.map(dan=>dan.map(pr=>{if(pr==='hrvatski'){const [v,k]=hjV[ih++%5];return {p:pr,v,k,t:k.length<=2?`Pisano slovo ${k}`:k};}
  if(pr==='matematika'){const v=matV[im++%4];return {p:pr,v,k:matK,t:(MAT_TEME.find(x=>x[0]===matK)||['','Brojevi'])[1]};}
  if(pr==='pid'){const v=pidV[ip++%2];return {p:pr,v,k:pidK,t:(PID_TEME.find(x=>x[0]===pidK)||['',''])[1]};}
  return {p:pr,v:'',k:'',t:''};}));
 return {tj,dani};};
const _tp=tpPaket;tpPaket=function(c){if(c&&c.p==='hrvatski'&&c.k==='_pred')return satPaket('hrvatski','citanje','Čitam i razumijem');return _tp(c);};
// razina mijenja raspon brojeva na postojećim listićima
try{['racunam','brojevna','zbrajanje','oduzimanje'].forEach(k=>{if(RAZ_DO[k])RAZ_DO[k]=[0,'20','20','20','20','20'];});RAZ_DO.desetice=[0,'50','100','100','100','100'];}catch(e){}
})();
(function(){if(typeof RAZRED==='undefined'||RAZRED!==2)return;
 Object.values(GENS).forEach(g=>{['label','desc'].forEach(k=>{if(typeof g[k]==='string')g[k]=g[k].replace(/ \(1\. razred\)/,'').replace(/1\. razred/g,'2. razred');});});
 try{RAZINE.forEach(r=>{if(r&&typeof r[1]==='string')r[1]=r[1].replace(/1\. razreda/g,'2. razreda').replace(/1\. razred/g,'2. razred');});}catch(e){}
})();
