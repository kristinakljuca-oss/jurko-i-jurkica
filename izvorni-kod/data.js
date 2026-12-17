// ===== Baza riječi: riječ, sličica, slogovi =====
const WORDS = [
 ['avion','✈️','a-vi-on'],['auto','🚗','au-to'],['ananas','🍍','a-na-nas'],['autobus','🚌','au-to-bus'],
 ['banana','🍌','ba-na-na'],['balon','🎈','ba-lon'],['bubamara','🐞','bu-ba-ma-ra'],['bicikl','🚲','bi-cikl'],['brod','🚢','brod'],['bombon','🍬','bom-bon'],['bundeva','🎃','bun-de-va'],
 ['cvijet','🌷','cvi-jet'],['cipela','👟','ci-pe-la'],['cirkus','🎪','cir-kus'],
 ['čaša','🥛','ča-ša'],['čarapa','🧦','ča-ra-pa'],['čokolada','🍫','čo-ko-la-da'],['čizme','👢','čiz-me'],
 ['ćuk','🦉','ćuk'],
 ['dupin','🐬','du-pin'],['dinosaur','🦕','di-no-sa-ur'],['drvo','🌳','dr-vo'],['dvorac','🏰','dvo-rac'],
 ['ekran','📺','e-kran'],
 ['flamingo','🦩','fla-min-go'],['fotoaparat','📷','fo-to-a-pa-rat'],
 ['gljiva','🍄','glji-va'],['grožđe','🍇','grož-đe'],['gitara','🎸','gi-ta-ra'],
 ['hlače','👖','hla-če'],['helikopter','🚁','he-li-kop-ter'],['hamburger','🍔','ham-bur-ger'],['haljina','👗','ha-lji-na'],['hobotnica','🐙','ho-bot-ni-ca'],
 ['ivančica','🌼','i-van-či-ca'],
 ['jabuka','🍎','ja-bu-ka'],['jaje','🥚','ja-je'],['jež','🦔','jež'],['jagoda','🍓','ja-go-da'],
 ['kuća','🏠','ku-ća'],['krava','🐄','kra-va'],['kruška','🍐','kruš-ka'],['kišobran','☂️','ki-šo-bran'],['knjiga','📖','knji-ga'],['konj','🐴','konj'],['kokos','🥥','ko-kos'],['kornjača','🐢','kor-nja-ča'],['koza','🐐','ko-za'],['kokoš','🐔','ko-koš'],['kruna','👑','kru-na'],['kapa','🧢','ka-pa'],['kolač','🍪','ko-lač'],['kruh','🍞','kruh'],['kiša','🌧️','ki-ša'],['ključ','🔑','ključ'],['krevet','🛏️','kre-vet'],['kukuruz','🌽','ku-ku-ruz'],['kesten','🌰','kes-ten'],['kit','🐳','kit'],['kost','🦴','kost'],['krastavac','🥒','kra-sta-vac'],
 ['lav','🦁','lav'],['lopta','⚽','lop-ta'],['limun','🍋','li-mun'],['leptir','🦋','lep-tir'],['lisica','🦊','li-si-ca'],['lubenica','🍉','lu-be-ni-ca'],['luk','🧅','luk'],['list','🍁','list'],['lizalica','🍭','li-za-li-ca'],
 ['mačka','🐱','mač-ka'],['miš','🐭','miš'],['mrkva','🥕','mrk-va'],['med','🍯','med'],['mjesec','🌙','mje-sec'],['medvjed','🐻','med-vjed'],['majmun','🐒','maj-mun'],['mrav','🐜','mrav'],
 ['nos','👃','nos'],['naočale','👓','na-o-ča-le'],['naranča','🍊','na-ran-ča'],
 ['oblak','☁️','o-blak'],['olovka','✏️','o-lov-ka'],['oko','👁️','o-ko'],['ovca','🐑','ov-ca'],
 ['pas','🐶','pas'],['ptica','🐦','pti-ca'],['patka','🦆','pat-ka'],['puž','🐌','puž'],['pingvin','🐧','ping-vin'],['pica','🍕','pi-ca'],['pčela','🐝','pče-la'],['pauk','🕷️','pa-uk'],
 ['riba','🐟','ri-ba'],['raketa','🚀','ra-ke-ta'],['ruža','🌹','ru-ža'],['rak','🦀','rak'],['rukavice','🧤','ru-ka-vi-ce'],['rajčica','🍅','raj-či-ca'],
 ['sunce','☀️','sun-ce'],['slon','🐘','slon'],['sat','⌚','sat'],['sir','🧀','sir'],['sova','🦉','so-va'],['srce','❤️','sr-ce'],['sladoled','🍦','sla-do-led'],['snjegović','⛄','snje-go-vić'],['svinja','🐷','svi-nja'],['stolica','🪑','sto-li-ca'],
 ['šešir','🎩','še-šir'],['šal','🧣','šal'],['školjka','🐚','školj-ka'],
 ['tigar','🐯','ti-gar'],['torta','🎂','tor-ta'],['telefon','📱','te-le-fon'],['traktor','🚜','trak-tor'],['trešnja','🍒','treš-nja'],
 ['uho','👂','u-ho'],
 ['voda','💧','vo-da'],['vlak','🚂','vlak'],['vuk','🐺','vuk'],['vjeverica','🐿️','vje-ve-ri-ca'],['vrata','🚪','vra-ta'],
 ['zec','🐰','zec'],['zvijezda','⭐','zvi-jez-da'],['zub','🦷','zub'],
 ['žaba','🐸','ža-ba'],['žirafa','🦒','ži-ra-fa']
];
// riječi bez sličice za slova koja rijetko imaju sličicu
const EXTRA_WORDS = {'DŽ':'džem','Đ':'đak','LJ':'ljuljačka','NJ':'njuška','E':'ekran','U':'uho','I':'igla'};
const ALPHA = ['A','B','C','Č','Ć','D','DŽ','Đ','E','F','G','H','I','J','K','L','LJ','M','N','NJ','O','P','R','S','Š','T','U','V','Z','Ž'];
const VOWELS = ['A','E','I','O','U'];
// rastavi riječ na glasove (dž, lj, nj su jedan glas)
function glasovi(w){
  w=w.toLowerCase(); const out=[];
  for(let i=0;i<w.length;i++){
    const two=w.slice(i,i+2);
    if(two==='dž'||two==='lj'||two==='nj'){out.push(two.toUpperCase());i++;}
    else if(w[i]!==' ') out.push(w[i].toUpperCase());
  }
  return out;
}
const BANK = WORDS.map(([w,e,s])=>({w,e,syl:s.split('-'),g:glasovi(w)}));

// pomoćni parovi za "put do cilja"
const PAIRS = [['🐝','🌸'],['🐶','🦴'],['🐰','🥕'],['🐭','🧀'],['🦋','🌷'],['🐒','🍌'],['🚗','🏠'],['🐦','🌳'],['🐸','💧'],['🐻','🍯'],['🐿️','🌰'],['🐱','🥛'],['🚀','🌙'],['🐞','🍁']];
const COUNT_ICONS = ['🍎','🍐','⭐','🐞','🌸','🍓','🎈','🐟','🦋','🍄','🚗','🐣','🌰','🍁','🧁','⚽'];

// razvojni redoslijed glasova (orijentacijski)
const SOUND_INFO = [
 ['do 3. godine','samoglasnici, P, B, M, T, D, N, K, G, V, F, J'],
 ['oko 4. – 5. godine','H, L, LJ, NJ, C, S, Z'],
 ['oko 5. – 6. godine','Š, Ž, Č, Ć, DŽ, Đ i R']
];

// ===== Vodič za izgovor (za roditelje) =====
// usta: osmijeh | trubica | otvoreno | zubi_usna
const GUIDE_GENERAL = {
 koraci:[
  ['Najprije slušanje','Dijete prvo mora čuti razliku. Izgovorite riječ jednom dobro, jednom krivo („riba” / „liba”), a dijete pokaže palac gore ili dolje. Ne traži se da ono ponavlja.'],
  ['Glas sam za sebe','Kad dijete čuje glas, vježbajte ga samog: „sss”, „rrr”. Koristite sliku (zmija, motor) i ogledalo, da vidi vaša i svoja usta.'],
  ['Slogovi','Spojite glas sa samoglasnicima: sa, se, si, so, su, pa obrnuto: as, es, is… Neki samoglasnici pomažu: uz I usne su u osmijehu, uz U u trubici.'],
  ['Riječi','Prvo riječi s glasom na početku, zatim na kraju, pa u sredini. Najteže su riječi s dva suglasnika zajedno (srce, krava, šljiva).'],
  ['Rečenice i igre','Kratke rečenice, brojalice i pjesmice. Na kraju glas „preseli” u svakodnevni govor: pri ručku, u autu, uz slikovnicu.']
 ],
 savjeti:[
  'Vježbajte svaki dan kratko: 5 do 10 minuta je bolje nego pola sata jednom tjedno.',
  'Sjednite pred ogledalo jedno uz drugo. Dijete najbolje uči gledajući vaša usta.',
  'Hvalite trud, ne samo uspjeh. Ne ismijavajte i ne tražite ponavljanje pred drugima.',
  'Kad dijete kaže riječ krivo, samo je ponovite točno i veselo: „Da, to je RRRiba!”. Bez „Ne, nije tako!”.',
  'Igre s jezikom i usnama dobre su za zagrijavanje i zabavu, ali glas se nauči tek vježbanjem samog glasa.',
  'Ako dijete dugo koristi dudu ili bočicu ili siše prst, to može otežati izgovor. Razgovarajte s pedijatrom ili logopedom.'
 ],
 logoped:[
  'dijete je starije od dobi u kojoj se glas obično usvaja (vidi tablicu) i nema napretka nakon nekoliko tjedana vježbanja',
  'jezik stalno ispada između zubi kod S, Z, C, Š, Ž, Č',
  'zrak izlazi sa strane usta, pa glas zvuči „šuškavo” ili „mokro” (to obično ne prolazi samo)',
  'dijete izgovara R u grlu, kao Francuzi',
  'govor je teško razumljiv ljudima izvan obitelji, ili dijete izbjegava govoriti',
  'dijete često ima upale uha ili ne reagira kad ga zovete (prvo provjeriti sluh)'
 ]
};
const GUIDE = {
 'S':{usta:'osmijeh',slika:'🐍 zmija: sssss',kako:['Usne su razvučene kao u osmijehu.','Zubi su skoro spojeni, kao zatvorene škare.','Vrh jezika je DOLJE, iza donjih zubi, i ne viri van.','Zrak izlazi tankim mlazom kroz sredinu, glas je tih (bez glasa u grlu).'],
  greske:['Jezik viri između zubi, pa S zvuči kao engleski „th”.','Zrak izlazi sa strane usta, zvuk je šuškav.','S se zamjenjuje sa Š ili T („tunce”).'],
  vjezbe:['„Zmija”: dugo sssss dok dijete gleda u ogledalo, pa natjecanje tko dulje.','„Zatvorene škare”: zubi skupa, osmijeh, pa puhnite zrak kroz zube.','Stavite dlan pred usta: kod dobrog S osjeti se tanak, hladan mlaz.','Slogovi uz I su najlakši: si, si, si, pa sa, so, su.'],
  rijeci:'sir, sat, sunce, sova, nos, pas, kokos, lisica, osa, mjesec'},
 'Z':{usta:'osmijeh',slika:'🐝 pčelica: zzzzz',kako:['Sve isto kao kod S: osmijeh, zubi skupa, vrh jezika dolje iza donjih zubi.','Razlika: kod Z „pjeva” grlo, glasnice titraju.','Neka dijete stavi ruku na vrat: kod Z osjeti zujanje, kod S ne.'],
  greske:['Z se izgovara kao S (bez glasa): „seko” umjesto „zeko”.','Jezik između zubi ili zrak sa strane, kao kod S.'],
  vjezbe:['„Pčelica”: zzzz dok pčelica leti od cvijeta do cvijeta (prstom po stolu).','Ruka na vratu: ssss (tiho) pa zzzz (zuji). Pogodi koji je bio!','Slogovi: zi, za, zo, zu, ze.'],
  rijeci:'zec, zub, zvijezda, zvono, koza, zima, vaza, mraz'},
 'C':{usta:'osmijeh',slika:'⏱️ sat: c-c-c',kako:['C je brzi spoj T i S, izgovoreni zajedno: „ts”.','Vrh jezika na trenutak dotakne mjesto iza gornjih zubi (kao za T), pa se odmah spusti dolje u položaj za S.','Usne u osmijehu, zubi skoro spojeni.'],
  greske:['C se izgovara kao S („sipela”) ili kao T.','Jezik između zubi.'],
  vjezbe:['Polako pa brže: „t…s”, „t-s”, „ts”, „c”, kao sat koji kuca.','„Cvrčak”: c-c-c-c u ritmu, pljeskajte.','Slogovi: ci, ca, co, cu, a zatim na kraju: ac, ic, oc.'],
  rijeci:'cipela, cvijet, cirkus, ptica, ovca, zec, sunce, lonac'},
 'Š':{usta:'trubica',slika:'🤫 tišina: šššš',kako:['Usne su zaokružene i ispružene naprijed, kao trubica.','Zubi su skoro spojeni.','Vrh jezika je GORE, iza gornjih zubi (ne dodiruje ih), jezik je širok.','Zrak je topliji i širi nego kod S.'],
  greske:['Š se izgovara kao S („sesir”).','Jezik između zubi ili zrak sa strane.'],
  vjezbe:['„Tišina u knjižnici”: prst na usta i dugo šššš.','„Lišće šušti” ili „vjetar”: dugo š, dlan pred usta osjeti topao zrak.','Razlika S i Š: kod S osmijeh, kod Š trubica. Pokazujte usnama i pogađajte.','Slogovi uz U i O su najlakši: šu, šo, pa ša, še, ši.'],
  rijeci:'šešir, šal, školjka, miš, kruška, kiša, kišobran, tuš'},
 'Ž':{usta:'trubica',slika:'🐞 buba: žžžž',kako:['Isto kao Š: usne u trubici, vrh jezika gore iza gornjih zubi.','Razlika: kod Ž grlo „pjeva” (ruka na vratu osjeti zujanje).'],
  greske:['Ž se izgovara kao Š (bez glasa) ili kao Z („zaba”).'],
  vjezbe:['„Buba žuži”: žžžž dok buba leti po papiru.','Ruka na vratu: šššš (tiho) pa žžžž (zuji).','Slogovi: žu, žo, ža, že, ži.'],
  rijeci:'žaba, žirafa, ruža, jež, puž, nož, grožđe'},
 'Č':{usta:'trubica',slika:'🚂 vlak: čiču-čiču',kako:['Č je brzi spoj: jezik gore iza gornjih zubi kratko „pukne”, pa odmah prelazi u Š.','Usne su ispružene u trubici.','Č je „tvrd”: jezik gore, usne naprijed.'],
  greske:['Č se izgovara kao C („cokolada”) ili kao Ć.','Č i Ć zvuče isto (česta pojava i kod odraslih u nekim krajevima).'],
  vjezbe:['„Vlak”: čiču-čiču, pa ruke kao kotači.','Polako: „t…š”, „tš”, „č”.','Č i Ć: kod Č usne naprijed i jezik gore, kod Ć osmijeh i jezik dolje.'],
  rijeci:'čaša, čarapa, čokolada, čizme, kolač, ključ, mačka'},
 'DŽ':{usta:'trubica',slika:'🫙 džem: dž-dž',kako:['Isto kao Č (usne u trubici, jezik gore), samo s glasom iz grla.','Ruka na vratu: kod DŽ osjeti se zujanje.'],
  greske:['DŽ se izgovara kao Č ili Đ.'],vjezbe:['Polako: „d…ž”, „dž”.','Slogovi: džu, džo, dža.'],rijeci:'džem, džep, patlidžan'},
 'Ć':{usta:'osmijeh',slika:'🐤 ptičica: ći-ći',kako:['Usne su razvučene u osmijeh.','Vrh jezika je DOLJE iza donjih zubi, a srednji dio jezika pritisne nepce.','Ć je „mekan”, sitan i nježan glas.'],
  greske:['Ć se izgovara kao Č ili kao T („kuta” umjesto „kuća”).'],
  vjezbe:['„Ptičica”: ći-ći-ći, sitno i nježno.','Ogledalo: kod Ć osmijeh, kod Č trubica.','Slogovi: ći, će, ća, ćo, ću.'],
  rijeci:'ćuk, kuća, noć, sreća, snjegović, vrući'},
 'Đ':{usta:'osmijeh',slika:'🎒 đak',kako:['Isto kao Ć (osmijeh, vrh jezika dolje), samo s glasom iz grla.'],greske:['Đ se izgovara kao DŽ ili kao D.'],vjezbe:['Slogovi: đa, đe, đi.','Ruka na vratu: Ć (tiho), Đ (zuji).'],rijeci:'đak, grožđe, lađa, žeđ'},
 'L':{usta:'otvoreno',slika:'🎶 pjesma: la-la-la',kako:['Usta su malo otvorena, dijete smije pokazati zube.','Vrh jezika se podigne i pritisne „kvrgicu” iza gornjih zubi.','Zrak i glas izlaze sa strane jezika.'],
  greske:['L se izgovara kao J („jopta”) ili kao V/U („vopta”).','Vrh jezika ostaje dolje.'],
  vjezbe:['„Pjevamo”: la-la-la, le-le-le, jezik vidljivo „skače” gore.','Pomoć: prvo neka L kaže s jezikom lagano između zubi, pa ga polako pomaknite iza gornjih zubi.','„Jezik liže sladoled” odozdo prema gore i „čisti” kvrgicu iza gornjih zubi.','Slogovi: la, lo, lu, le, li, pa al, ol, ul.'],
  rijeci:'lav, lopta, limun, list, lisica, sol, stol, kolač, balon'},
 'LJ':{usta:'otvoreno',slika:'🎠 ljuljačka: lju-lju',kako:['LJ je jedan glas: mekaniji L.','Vrh jezika je iza gornjih zubi, ali se i srednji dio jezika široko priljubi uz nepce.','Usne su malo razvučene.'],
  greske:['LJ se izgovara kao L ili kao J („jubav”).'],vjezbe:['„Ljuljačka”: lju-lju-lju dok se ljuljate.','Polako: „l…i…a” brzo spojeno postane „lja”.','Slogovi: lja, lje, lju, ljo.'],rijeci:'ljuljačka, ljubav, ljeto, gljiva, školjka, haljina'},
 'NJ':{usta:'otvoreno',slika:'🐽 njuška',kako:['NJ je jedan glas: mekani N.','Srednji dio jezika se široko priljubi uz nepce, zrak izlazi kroz nos.'],
  greske:['NJ se izgovara kao N ili kao J.'],vjezbe:['Polako: „n…i…a” brzo spojeno postane „nja”.','„Njuška”: njuškajte kao zeko i govorite nja-nje-nji.','Slogovi: nja, nje, nju, njo.'],rijeci:'njuška, konj, svinja, trešnja, kornjača, knjiga'},
 'R':{usta:'otvoreno',slika:'🏍️ motor: rrrr',kako:['Usta su otvorena, kao za osmijeh.','Vrh jezika je GORE na kvrgici iza gornjih zubi, a zrak ga tjera da brzo treperi.','Jezik ne smije biti dolje ni u grlu.','R se obično usvaja zadnji, oko 5. do 6. godine. Ne požurujte mlađe dijete.'],
  greske:['R se izgovara kao L ili J („liba”, „jiba”) ili se izostavlja.','R se izgovara u grlu (grleni R). Tad je potreban logoped.'],
  vjezbe:['„Konjić”: jezikom klikćite o nepce, kao kopita.','„Motor bez R”: brzo ponavljajte d-d-d-d ili t-d-t-d, sve brže, jezik iza gornjih zubi. Iz brzog „dddd” uz jaki izdah često se rodi prvi R.','„Dr” i „tr”: počnite riječima gdje je R iza D ili T: drvo, trava, traktor, dvorac. Jezik je već na pravom mjestu.','„Brrr, hladno”: zabavno, ali to titraju usne, ne jezik. Koristite samo za igru disanjem.'],
  rijeci:'riba, raketa, ruža, drvo, trava, traktor, krava, sir, tigar, torta'},
 'K':{usta:'otvoreno',slika:'🐔 kokoš: ko-ko-ko',kako:['Usta su otvorena, vrh jezika je DOLJE iza donjih zubi.','Stražnji dio jezika se podigne do stražnjeg dijela nepca i zrak „pukne”.'],
  greske:['K se izgovara kao T („tuća” umjesto „kuća”).'],
  vjezbe:['„Kuc-kuc” i „kokoš”: ko-ko-ko.','Čistim prstom ili drškom žličice lagano držite vrh jezika dolje dok dijete kaže „ka”. Tad jezik mora raditi straga.','„Grgljanje” vode (uz nadzor) zagrijava stražnji dio jezika.','Slogovi: ka, ko, ku, pa ak, ok, uk.'],
  rijeci:'kuća, kapa, krava, knjiga, mačka, rak, mlijeko, vuk'},
 'G':{usta:'otvoreno',slika:'🦢 guska: ga-ga',kako:['Isto kao K (vrh jezika dolje, stražnji dio gore), samo s glasom iz grla.'],
  greske:['G se izgovara kao D („dljiva”) ili kao K.'],vjezbe:['„Guska”: ga-ga-ga.','Vrh jezika lagano pridržite dolje dok kaže „ga”.','Ruka na vratu: K (tiho) i G (zuji).'],rijeci:'gljiva, gitara, guska, noga, igla, snijeg, bubanj'},
 'H':{usta:'otvoreno',slika:'🙌 grijemo ruke: hhhh',kako:['Usta otvorena, jezik opušten dolje.','Zrak lagano struji iz grla, kao kad grijemo ruke ili zamaglimo ogledalo.'],
  greske:['H se izostavlja („laće” umjesto „hlače”) ili se izgovara kao K.'],vjezbe:['„Grijemo ruke” i „zamaglimo ogledalo”: hhhh.','„Umorni pas” dahće: h-h-h.','Slogovi: ha, ho, hu, he, hi.'],rijeci:'hlače, hamburger, helikopter, kruh, uho, juha'},
 'F':{usta:'zubi_usna',slika:'🕯️ svjećica: ffff',kako:['Gornji zubi lagano stoje na donjoj usni.','Zrak se puše između zubi i usne, bez glasa.'],
  greske:['F se izgovara kao P („potoaparat”).'],vjezbe:['„Ugasi svjećicu” ili puhanje perja: ffff.','Ogledalo: „zečji zubići” na donjoj usni.','Slogovi: fa, fo, fu, fe, fi.'],rijeci:'fotoaparat, flamingo, frula, šef, žirafa'},
 'V':{usta:'zubi_usna',slika:'🚗 auto: vvvv',kako:['Isto kao F (gornji zubi na donjoj usni), samo s glasom iz grla.'],
  greske:['V se izgovara kao B ili kao F.'],vjezbe:['„Auto vozi”: vvvv dok autić vozi po stolu.','Ruka na vratu: F (tiho) i V (zuji).','Slogovi: va, vo, vu, ve, vi.'],rijeci:'voda, vlak, vuk, vrata, ovca, krava, lav'}
};

// ===== Motivi po godišnjim dobima: [tko, cilj, opis] + sličice za brojanje =====
const MOTIFS = {
 jesen:{naziv:'Jesen',parovi:[['🦔','🍎','Jež nosi jabuku'],['🐿️','🌰','Vjeverica traži lješnjak'],['🍂','🧺','Lišće pada u košaru'],['🌧️','☂️','Kiša pada na kišobran'],['🐌','🍄','Puž ide do gljive'],['🦉','🌙','Sova leti prema mjesecu'],['🐻','🍯','Medo traži med'],['🦊','🍇','Lisica traži grožđe'],['🐁','🎃','Miš ide do bundeve'],['🦆','🌾','Patka leti na jug']],
  ikone:['🍎','🍐','🌰','🍄','🍂','🎃','🦔','🍇','🍁','🌽']},
 zima:{naziv:'Zima',parovi:[['❄️','🧤','Pahulja pada na rukavicu'],['🐧','🐟','Pingvin lovi ribu'],['⛄','🥕','Snjegović traži nos'],['🛷','🏔️','Saonice jure niz brijeg'],['🐻','🏠','Medo ide na zimski san'],['🦌','🎁','Sob nosi poklon'],['🐦','🌰','Ptica traži sjemenke'],['🧒','⛸️','Idemo na klizanje'],['🐇','🥬','Zeko traži kupus'],['☕','🍪','Topli čaj i keks']],
  ikone:['❄️','⛄','🧤','🧣','🐧','🎁','⭐','🍪','🎄','🔔']},
 proljece:{naziv:'Proljeće',parovi:[['🐰','🥕','Zeko traži mrkvu'],['🐝','🌸','Pčela leti do cvijeta'],['🦋','🌷','Leptir traži tulipan'],['🐣','🥚','Pile traži jaje'],['🐛','🍃','Gusjenica ide do lista'],['🌧️','🌱','Kiša zalijeva klicu'],['🐸','💧','Žaba skače u lokvu'],['🐞','🌼','Bubamara ide do ivančice'],['🐦','🪺','Ptica leti u gnijezdo'],['🐑','🌿','Ovčica traži travu']],
  ikone:['🌷','🌸','🐝','🦋','🐣','🐞','🥕','🌼','🐰','🌱']},
 ljeto:{naziv:'Ljeto',parovi:[['🦀','🐚','Rak traži školjku'],['🐬','🏝️','Dupin pliva do otoka'],['☀️','🌻','Sunce grije suncokret'],['🧒','🍦','Idemo po sladoled'],['⛵','🏖️','Brodić plovi do plaže'],['🐢','🌊','Kornjača ide u more'],['🐠','🐙','Ribica pliva do hobotnice'],['🍉','🧺','Lubenica za piknik'],['🦩','💦','Flamingo ide do vode'],['🐝','🍓','Pčela leti do jagode']],
  ikone:['☀️','🍦','🐚','🦀','🍉','🐠','⛱️','🌻','🍓','🐬']},
 farma:{naziv:'Na farmi',grupa:'teme',parovi:[['🐄','🌾','Krava ide na livadu'],['🐖','🌽','Prase traži kukuruz'],['🐔','🥚','Kokoš snese jaje'],['🐑','🌿','Ovca traži travu'],['🐴','🥕','Konj traži mrkvu'],['🐶','🦴','Pas traži kost'],['🐱','🥛','Mačka ide do mlijeka'],['🦆','💧','Patka ide do bare'],['🚜','🏠','Traktor vozi do štale'],['🐇','🥬','Zeko traži salatu']],
  ikone:['🐄','🐖','🐔','🐑','🐴','🚜','🥚','🌽','🦆','🐓']},
 ljubimci:{naziv:'Kućni ljubimci',grupa:'teme',parovi:[['🐶','🦴','Pas traži kost'],['🐱','🐟','Maca traži ribu'],['🐹','🌻','Hrčak traži sjemenke'],['🐰','🥕','Zeko traži mrkvu'],['🐦','🪺','Papiga leti u kavez'],['🐠','🫧','Ribica pliva do mjehurića'],['🐢','🥬','Kornjača traži salatu'],['🐕','🎾','Pas trči po lopticu'],['🐈','🧶','Maca se igra klupkom'],['🐁','🧀','Miš traži sir']],
  ikone:['🐶','🐱','🐹','🐰','🐠','🐢','🦴','🎾','🧶','🐾']},
 suma:{naziv:'U šumi',grupa:'teme',parovi:[['🦊','🕳️','Lisica ide u jazbinu'],['🐻','🍯','Medo traži med'],['🐿️','🌰','Vjeverica nosi žir'],['🦉','🌳','Sova leti na drvo'],['🦌','🌿','Jelen traži grm'],['🐺','🌙','Vuk zavija mjesecu'],['🦔','🍄','Jež ide do gljive'],['🐗','🌰','Divlja svinja traži žir'],['🐸','🪷','Žaba skače na lopoč'],['🐦','🍒','Ptica traži bobice']],
  ikone:['🌲','🍄','🦊','🦉','🐿️','🦔','🐻','🌰','🍃','🦌']},
 more:{naziv:'More',grupa:'teme',parovi:[['🐠','🪸','Ribica pliva do koralja'],['🐙','🐚','Hobotnica traži školjku'],['🐳','🌊','Kit pliva kroz valove'],['🦀','🏖️','Rak ide na plažu'],['🐬','⚽','Dupin se igra loptom'],['🐢','🏝️','Kornjača pliva do otoka'],['⛵','⚓','Brodić traži sidro'],['🦈','🐟','Morski pas lovi ribu'],['🧜‍♀️','💎','Sirena traži biser'],['🦭','🐟','Tuljan lovi ribu']],
  ikone:['🐠','🐙','🐚','🦀','🐬','🐳','🐢','⚓','🦑','🪼']},
 dzungla:{naziv:'Džungla i safari',grupa:'teme',parovi:[['🐒','🍌','Majmun traži bananu'],['🦁','🏠','Lav ide u jazbinu'],['🐘','💧','Slon ide do vode'],['🦒','🌳','Žirafa jede lišće'],['🦓','🌾','Zebra traži travu'],['🐊','🌊','Krokodil pliva u rijeci'],['🦜','🥭','Papiga traži mango'],['🐍','🪨','Zmija puzi do kamena'],['🦛','💦','Nilski konj ide u blato'],['🐯','🌴','Tigar ide do palme']],
  ikone:['🐒','🦁','🐘','🦒','🦓','🐊','🦜','🐍','🌴','🍌']},
 dinosauri:{naziv:'Dinosauri',grupa:'teme',parovi:[['🦕','🌿','Dinosaur jede lišće'],['🦖','🥩','T-rex traži hranu'],['🥚','🦕','Iz jaja izlazi dino'],['🦕','🌋','Dino bježi od vulkana'],['🦖','🦴','T-rex traži kost'],['🦕','💧','Dino ide do jezera'],['🦖','🌴','T-rex ide do palme'],['🦕','🪺','Dino ide u gnijezdo'],['🦖','🏔️','T-rex se penje na brdo'],['🦕','🌳','Dino traži drvo']],
  ikone:['🦕','🦖','🥚','🌋','🦴','🌿','🌴','🪨','🐊','🦎']},
 vozila:{naziv:'Promet i vozila',grupa:'teme',parovi:[['🚗','🏠','Auto vozi kući'],['🚌','🏫','Autobus vozi u vrtić'],['🚒','🔥','Vatrogasci gase vatru'],['🚑','🏥','Hitna vozi u bolnicu'],['🚓','🚦','Policija stoji na semaforu'],['🚂','🚉','Vlak ide na stanicu'],['✈️','☁️','Avion leti u oblake'],['🚲','🌳','Bicikl vozi u park'],['🚜','🌾','Traktor ide na polje'],['🚀','🌙','Raketa leti na Mjesec']],
  ikone:['🚗','🚌','🚒','🚑','🚓','🚂','✈️','🚲','🚜','🚦']},
 svemir:{naziv:'Svemir',grupa:'teme',parovi:[['🚀','🌙','Raketa leti na Mjesec'],['👩‍🚀','🪐','Astronautkinja leti na planet'],['🛸','⭐','NLO leti do zvijezde'],['🌍','☀️','Zemlja kruži oko Sunca'],['☄️','🌌','Komet leti kroz svemir'],['👽','🛸','Vanzemaljac traži svoj brod'],['🔭','✨','Gledamo zvijezde'],['🚀','🪐','Raketa leti do Saturna'],['👨‍🚀','🚀','Astronaut ide u raketu'],['🌙','⭐','Mjesec traži zvjezdicu']],
  ikone:['🚀','🌙','⭐','🪐','☀️','🌍','☄️','🛸','👽','✨']},
 bajke:{naziv:'Princeze i bajke',grupa:'teme',parovi:[['👸','🏰','Princeza ide u dvorac'],['🤴','👑','Princ traži krunu'],['🧚','✨','Vila leti do zvjezdica'],['🦄','🌈','Jednorog trči do duge'],['🐉','💎','Zmaj čuva dragulj'],['🐸','👑','Žabac traži krunu'],['🧙','🪄','Čarobnjak traži štapić'],['🎃','👠','Bundeva i staklena cipelica'],['🐴','🏰','Konj vozi u dvorac'],['🧜‍♀️','🐚','Sirena traži školjku']],
  ikone:['👑','🏰','🦄','🧚','💎','🌈','🪄','⭐','🐉','👸']},
 kukci:{naziv:'Kukci na livadi',grupa:'teme',parovi:[['🐝','🌻','Pčela leti do suncokreta'],['🦋','🌸','Leptir traži cvijet'],['🐞','🍃','Bubamara puzi po listu'],['🐜','🍞','Mrav nosi mrvicu'],['🐛','🍎','Gusjenica jede jabuku'],['🐌','🍓','Puž ide do jagode'],['🕷️','🕸️','Pauk ide u mrežu'],['🦗','🌾','Skakavac skače u travu'],['🐝','🍯','Pčela nosi med'],['🐞','🌼','Bubamara leti do ivančice']],
  ikone:['🐝','🦋','🐞','🐜','🐛','🐌','🌸','🌼','🌻','🍃']},
 vocepovrce:{naziv:'Voće i povrće',grupa:'teme',parovi:[['🐰','🥕','Zeko traži mrkvu'],['🐒','🍌','Majmun traži bananu'],['🐛','🍎','Crv ide u jabuku'],['🐦','🍒','Ptica traži trešnje'],['🐻','🍓','Medo bere jagode'],['🐷','🌽','Prase traži kukuruz'],['🧒','🍉','Idemo po lubenicu'],['🧺','🍐','Košara za kruške'],['🐌','🥬','Puž traži salatu'],['🦔','🍇','Jež nosi grožđe']],
  ikone:['🍎','🍐','🍌','🍓','🍒','🍇','🥕','🌽','🥦','🍅']},
 bozic:{naziv:'Božić',grupa:'blagdani',parovi:[['🎅','🎁','Djed Božićnjak nosi poklon'],['🦌','🛷','Sob vuče saonice'],['⭐','🎄','Zvijezda ide na bor'],['⛄','🧣','Snjegović traži šal'],['🧦','🍬','Čarapa za slatkiše'],['🔔','⛪','Zvono zvoni u crkvi'],['🍪','🥛','Keks i mlijeko'],['🧒','🎄','Kitimo bor'],['🕯️','🌟','Svijeća sjaji'],['🐧','❄️','Pingvin traži pahulju']],
  ikone:['🎄','🎁','⭐','🔔','🎅','🦌','⛄','🍪','🧦','🕯️']},
 uskrs:{naziv:'Uskrs',grupa:'blagdani',parovi:[['🐰','🥚','Zeko traži pisanicu'],['🐣','🌷','Pile ide do tulipana'],['🧺','🥚','Košarica za jaja'],['🐑','🌿','Janje traži travu'],['🐥','🐔','Pile traži mamu'],['🦋','🌸','Leptir leti do cvijeta'],['🐰','🧺','Zeko nosi košaricu'],['🐝','🌼','Pčela traži cvjetić'],['🐣','🥚','Pile izlazi iz jaja'],['🐰','🥕','Zeko traži mrkvu']],
  ikone:['🥚','🐰','🐣','🌷','🧺','🐥','🌸','🦋','🌼','🐑']},
 rodjendan:{naziv:'Rođendan',grupa:'blagdani',parovi:[['🎈','🎂','Balon leti do torte'],['🧒','🎁','Dijete traži poklon'],['🐻','🧁','Medo traži kolačić'],['🎉','🎊','Zabava počinje'],['🐱','🎈','Maca lovi balon'],['🕯️','🎂','Svjećica na torti'],['🍭','🧒','Lizalica za slavljenika'],['🎁','🎀','Poklon traži mašnu'],['🐶','🥳','Pas na zabavi'],['🍰','🍴','Komad torte']],
  ikone:['🎈','🎂','🎁','🧁','🍭','🎉','🎀','🍰','🥳','🕯️']},
 halloween:{naziv:'Noć vještica',grupa:'blagdani',parovi:[['🧙','🧹','Vještica traži metlu'],['👻','🏚️','Duh ide u kuću'],['🦇','🌙','Šišmiš leti prema mjesecu'],['🐈‍⬛','🎃','Crna maca ide do bundeve'],['🕷️','🕸️','Pauk ide u mrežu'],['🎃','🍬','Bundeva traži bombone'],['🦉','🌳','Sova leti na drvo'],['🧛','🏰','Vampir ide u dvorac'],['🧒','🍭','Slatkiš ili psina'],['🐭','🧀','Miš traži sir']],
  ikone:['🎃','👻','🦇','🕷️','🍬','🌙','🧙','🍭','🐈‍⬛','🕸️']},
 sport:{naziv:'Sport i igra',grupa:'teme',parovi:[['⚽','🥅','Lopta ide u gol'],['🏀','🧺','Lopta ide u koš'],['🚲','🏁','Bicikl do cilja'],['🏊','🌊','Plivamo u bazenu'],['⛷️','🏔️','Skijamo niz brijeg'],['🏓','🏆','Igramo za pehar'],['🛼','🏁','Rolanje do cilja'],['🪁','☁️','Zmaj leti u oblake'],['🏃','🥇','Trčimo po medalju'],['🛝','🧒','Idemo na tobogan']],
  ikone:['⚽','🏀','🎾','🏐','🚲','🪁','🥇','🛼','🏓','⛸️']}
};
function currentSeason(dt){const m=(dt||new Date()).getMonth();return m<=1||m===11?'zima':m<=4?'proljece':m<=7?'ljeto':'jesen';}
const MOTIF_OPTS=[['auto','Automatski (prema datumu)'],['','Bez motiva'],['jesen','Jesen'],['zima','Zima'],['proljece','Proljeće'],['ljeto','Ljeto'],['sva','Sva godišnja doba'],['farma','Na farmi'],['ljubimci','Kućni ljubimci'],['suma','U šumi'],['more','More'],['dzungla','Džungla i safari'],['dinosauri','Dinosauri'],['vozila','Promet i vozila'],['svemir','Svemir'],['bajke','Princeze i bajke'],['kukci','Kukci na livadi'],['vocepovrce','Voće i povrće'],['sport','Sport i igra'],['bozic','Božić'],['uskrs','Uskrs'],['rodjendan','Rođendan'],['halloween','Noć vještica'],['sve','Sve teme izmiješano']];
function motifName(m){return m==='sva'?'Godišnja doba':m==='sve'?'Moje teme':(MOTIFS[m]?MOTIFS[m].naziv:'');}
function motifPairs(m){if(!m)return null;if(m==='sva')return ['jesen','zima','proljece','ljeto'].flatMap(k=>MOTIFS[k].parovi);if(m==='sve')return Object.values(MOTIFS).flatMap(x=>x.parovi);return MOTIFS[m]?MOTIFS[m].parovi:null;}
function motifIcons(m){if(!m)return COUNT_ICONS;if(m==='sva')return ['jesen','zima','proljece','ljeto'].flatMap(k=>MOTIFS[k].ikone);if(m==='sve')return Object.values(MOTIFS).flatMap(x=>x.ikone);return MOTIFS[m]?MOTIFS[m].ikone:COUNT_ICONS;}
