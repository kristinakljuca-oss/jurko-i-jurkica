import os, sys
D = os.path.dirname(os.path.abspath(__file__))
rd = lambda f: open(os.path.join(D, f), encoding='utf-8').read()
s = rd('index.src.html')
js = 'var RAZRED=4;\n' + '\n'.join(('const LMP='+open('/tmp/claude-0/-home-claude/b1bec552-ed8c-5b5b-96f8-5c303f07a1a9/scratchpad/lmp/lmp_all.json',encoding='utf-8').read()+';') if f=='LMPDATA' else ('var IDEJE='+open('/home/claude/prvas/ideje_predmeti.json',encoding='utf-8').read()+';') if f=='IDEJEDATA' else rd(f) for f in ['gens.js','gens2.js','gens3.js','gens4.js','gens5.js','gens6.js','gens7.js','gens8.js','prvas1.js','LMPDATA','prvas3.js','jkslike_draw.js','posp.js','pid2.js','bojanke.js','tpt.js','IDEJEDATA','lk_umjetnici.js','citanje.js','znacajni.js','mat2.js','pid3.js','grupe.js','mark.js','mark_baza.js','razred2.js','razred2b.js','razred2c.js','citanje2.js','mnoz2.js','prepisi.js','mark_r2.js','razred3.js','razred3b.js','razred3c.js','mark_r3.js','razred4.js','razred4b.js','razred4c.js','vodic.js','pinterest.js','mark_r4.js','razred_filter.js'])
js = js.replace("txt(ctx,'Jurko',PW/2", "txt(ctx,'Jurko Četvrtaš · 4. razred',PW/2").replace("const EMOJI='\"Apple Color Emoji\"", "const EMOJI='\"Noto Color Emoji\",\"Apple Color Emoji\"")

def rep(a, b, cnt=1):
    global s
    n = s.count(a)
    if n < 1: sys.exit('NEMA: ' + a[:80])
    s = s.replace(a, b) if cnt == 0 else s.replace(a, b, cnt)

rep('<title>Jurko</title>', '<title>Jurko i Jurkica Četvrtaši</title>')
rep('family=Andika:wght@400;700&', 'family=Andika:wght@400;700&family=Noto+Color+Emoji&family=Playwrite+HR&')
rep('<span class="o">o</span></h1>', '<span class="o">o</span> <span class="pv">Četvrtaš</span></h1>')
rep('<p class="lead">Jurko i Sovica slažu listiće za predškolce: pisanje, računanje i izgovor. Svaki put novi listić, s imenom i slikom djeteta, prilagođen dobi od 3 do 7 godina.</p>',
    '<p class="lead">Listići za 4. razred osnovne škole, usklađeni s kurikulumom: rod i broj imenica, glagolska vremena, bilješke i opis, brojevi do milijun, pisano množenje i dijeljenje, kutovi, trokuti, površina, Republika Hrvatska, ljudsko tijelo, energija. Pet razina: od podrške do izazova za darovite.</p>')
rep('<div class="pills"><span class="pill">🖍️ Bojanke</span><span class="pill">✏️ Pisanje</span><span class="pill">🔢 Računanje</span><span class="pill">🗣️ Izgovor</span><span class="pill">🍂 Godišnja doba i teme</span><span class="pill">🖨️ PDF za ispis</span></div>',
    '<div class="pills"><span class="pill">🇭🇷 Moja domovina</span><span class="pill">📖 Hrvatski</span><span class="pill">🔢 Matematika</span><span class="pill">🌍 Priroda i društvo</span><span class="pill">📚 Plan sata</span><span class="pill">🏆 Za darovite</span><span class="pill">🎚️ 5 razina</span><button class="pill pillbtn" id="otokHero" type="button">🏝️ Otok glasova</button><button class="pill" type="button">🎮 Igraonica</button></div>')
rep('<div class="fld"><label for="age">Dob</label>', '<div class="fld" hidden><label for="age">Dob</label>')
rep('''  </section>
 <div class="workrow">''', '''  </section>
 <section class="panel skola" aria-labelledby="h-skola">
    <details open id="skolaD"><summary><h2 id="h-skola"><span class="num n5">🎒</span>Razina i školski plan <span class="badge" id="razTag"></span></h2></summary>
    <div id="skolaBody"></div></details>
 </section>
 <div class="workrow">''')
for k in ['mv_profiles', 'mv_cur', 'mv_plan']:
    rep("'" + k + "'", "'" + k.replace('mv_', 'cv_') + "'", 0)
rep("indexedDB.open('mv_audio',1)", "indexedDB.open('cv_audio',1)")
rep("[{id:'p1',name:'Lara',age:'5-6',photo:null},{id:'p2',name:'Sara',age:'5-6',photo:null}]",
    "[{id:'p1',name:'Lara',age:'6-7',raz:'3',poc:'pisana',slova:'auto',photo:null},{id:'p2',name:'Sara',age:'6-7',raz:'3',poc:'pisana',slova:'auto',photo:null}]")
rep("[{id:'crte',o:{vrsta:'kose_d'}},{id:'zbrajanje',o:{do:'5'}},{id:'logoped',o:{glas:'R'}}]", "[{id:'rodbroj',o:{}},{id:'pisano4',o:{}},{id:'regije',o:{}}]")
rep("let curCat='pisanje';", "let curCat='hrvatski';")
rep("const p={id:'p'+Date.now(),name:'',age:'5-6',photo:null};", "const p={id:'p'+Date.now(),name:'',age:'6-7',raz:'3',poc:'pisana',slova:'auto',photo:null};")
rep("{sve:'🌈',bojanje:'🖍️',pisanje:'✏️',racunanje:'🔢',izgovor:'🗣️'}", "{sve:'🌈',hrvatski:'📖',matematika:'🔢',pid:'🌍',engleski:'💬',izgovor:'🗣️',izazovi:'🏆',bojanje:'🖍️',nastava:'🤸'}")
rep('placeholder="npr. Lara treba vježbati kose crte i zbrajanje do 5, a teško joj ide glas R."', 'placeholder="npr. Lara treba vježbati pisano množenje, glagolska vremena i krajeve Hrvatske."')
rep('Jurko · listići za vježbu kod kuće i u vrtiću.', 'Jurko Četvrtaš · listići za 4. razred, kod kuće i u školi. Svi zadaci i slike su Jurkovi: ne kopiramo sadržaj udžbenika, nego pratimo redoslijed i tempo.')
rep('https://jurko.pages.dev', 'https://jurko-cetvrtas.pages.dev', 0)
rep("(Jurko)", "(Jurko Četvrtaš)", 0)
css = rd('prvas.css') + '\n' + rd('otok.css') + '\n' + rd('drugas.css')
rep('</style>', css + '\n</style>')
s = s.replace('<script>/*DATA*/</script>', '<script>\n' + rd('data.js') + '\n</script>').replace('<script>/*GENS*/</script>', '<script>\n' + js + '\n</script>')
T2 = rd('tjedni2.js')
for a,b in [('const raz=1;','const raz=(window.RAZRED||1);'),('function ishodiPredlog(c){', "function ishodiPredlog(c){const r=ishodiPredlog1(c);const R=window.RAZRED||1;if(R===1)return r;const L=ishodiZa(c.p,R).map(x=>x.k);const x2=(window.ISH2&&window.ISH2[c.p]&&window.ISH2[c.p][c.k])||null;const o=(x2||r.map(k=>k.replace(/\\.1\\.(\\d+)$/,'.'+R+'.$1'))).filter(k=>L.includes(k));return o.length?o:L.slice(0,2);}\nfunction ishodiPredlog1(c){")]:
    assert a in T2, a
    T2 = T2.replace(a,b,1)
TJ2 = 'const ISHODI=' + rd('ishodi.json') + ';\n' + T2
P2 = rd('prvas2.js')
for a,b in [("out=ord.filter(L=>LMP[L]).map((L,i)=>[L,PS.vez==='udz'?`${ord.indexOf(L)+1}. slovo u početnici: ${L}`:`Slovo ${L}`]);","out=(window.HJ2_TEME||[]).map(x=>[x[0],x[0]]);if(!out.some(x=>x[0]===PS.tema))PS.tema=out[0][0];"),("PS.pred==='hrvatski'?'Slovo':'Tema / lekcija'","'Tema / lekcija'"),("if(PS.pred==='hrvatski')return 'Redoslijed slova: '+(POCETNICE[p.poc]||POCETNICE.pcelica).n;","if(PS.pred==='hrvatski')return 'Teme: gramatika, pravopis, pisanje, čitanje, lektira';")]:
    assert a in P2, a
    P2 = P2.replace(a,b)
rep('</body>', ''.join('<script>\n' + (TJ2 if f=='tjedni2.js' else P2 if f=='prvas2.js' else rd(f)) + '\n</script>\n' for f in ['zajednicko_ui.js','prvas2.js','tjedni2.js','otok.js','jkslike_ui.js','posp_ui.js','razred2_ui.js']) + '</body>')
import brand
s = brand.patch(s, True)
s = s.replace('<title>Jurko i Jurkica Prvaši</title>','<title>Jurko i Jurkica Četvrtaši</title>').replace('Jurko i Jurkica Prvaši','Jurko i Jurkica Četvrtaši')
import shutil
O='/home/claude/cetvrtas'
os.makedirs(O,exist_ok=True)
for f in ['jurko_slike.json','bojanke_likovi.json','fluent.json']: shutil.copy(os.path.join(D,f),O)
if not os.path.exists(O+'/pospanko'): shutil.copytree(D+'/pospanko',O+'/pospanko')
open('/home/claude/cetvrtas/index.html', 'w', encoding='utf-8').write(s)
print('ok', len(s))
