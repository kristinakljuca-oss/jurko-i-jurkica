import os, sys
D = os.path.dirname(os.path.abspath(__file__))
rd = lambda f: open(os.path.join(D, f), encoding='utf-8').read()
s = rd('index.src.html')
js = '\n'.join(('const LMP='+open('/tmp/claude-0/-home-claude/b1bec552-ed8c-5b5b-96f8-5c303f07a1a9/scratchpad/lmp/lmp_all.json',encoding='utf-8').read()+';') if f=='LMPDATA' else ('var IDEJE='+open('/home/claude/prvas/ideje_predmeti.json',encoding='utf-8').read()+';') if f=='IDEJEDATA' else rd(f) for f in ['gens.js','gens2.js','gens3.js','gens4.js','gens5.js','gens6.js','gens7.js','gens8.js','prvas1.js','LMPDATA','prvas3.js','jkslike_draw.js','posp.js','pid2.js','bojanke.js','tpt.js','IDEJEDATA','lk_umjetnici.js','citanje.js','znacajni.js','mat2.js','pid3.js','grupe.js','citanje2.js','prepisi.js','pinterest.js'])
js = js.replace("txt(ctx,'Jurko',PW/2", "txt(ctx,'Jurko Prvaš · 1. razred',PW/2").replace("const EMOJI='\"Apple Color Emoji\"", "const EMOJI='\"Noto Color Emoji\",\"Apple Color Emoji\"")

def rep(a, b, cnt=1):
    global s
    n = s.count(a)
    if n < 1: sys.exit('NEMA: ' + a[:80])
    s = s.replace(a, b) if cnt == 0 else s.replace(a, b, cnt)

rep('<title>Jurko</title>', '<title>Jurko Prvaš</title>')
rep('family=Andika:wght@400;700&', 'family=Andika:wght@400;700&family=Noto+Color+Emoji&')
rep('<span class="o">o</span></h1>', '<span class="o">o</span> <span class="pv">Prvaš</span></h1>')
rep('<p class="lead">Jurko i Sovica slažu listiće za predškolce: pisanje, računanje i izgovor. Svaki put novi listić, s imenom i slikom djeteta, prilagođen dobi od 3 do 7 godina.</p>',
    '<p class="lead">Listići za 1. razred osnovne škole, usklađeni s kurikulumom i tempom početnice. Pet razina: od podrške i prilagođenog programa do izazova za darovite. Uz to Jurkov otok glasova za vježbu izgovora.</p>')
rep('<div class="pills"><span class="pill">🖍️ Bojanke</span><span class="pill">✏️ Pisanje</span><span class="pill">🔢 Računanje</span><span class="pill">🗣️ Izgovor</span><span class="pill">🍂 Godišnja doba i teme</span><span class="pill">🖨️ PDF za ispis</span></div>',
    '<div class="pills"><span class="pill">📖 Hrvatski</span><span class="pill">🔢 Matematika</span><span class="pill">🌍 Priroda i društvo</span><span class="pill">📚 Plan sata</span><span class="pill">🏆 Za darovite</span><span class="pill">🎚️ 5 razina</span><button class="pill pillbtn" id="otokHero" type="button">🏝️ Otok glasova</button><button class="pill" type="button">🎮 Igraonica</button></div>')
rep('<div class="fld"><label for="age">Dob</label>', '<div class="fld" hidden><label for="age">Dob</label>')
rep('''  </section>
 <div class="workrow">''', '''  </section>
 <section class="panel skola" aria-labelledby="h-skola">
    <details open id="skolaD"><summary><h2 id="h-skola"><span class="num n5">🎒</span>Razina i školski plan <span class="badge" id="razTag"></span></h2></summary>
    <div id="skolaBody"></div></details>
 </section>
 <div class="workrow">''')
for k in ['mv_profiles', 'mv_cur', 'mv_plan']:
    rep("'" + k + "'", "'" + k.replace('mv_', 'pv_') + "'", 0)
rep("indexedDB.open('mv_audio',1)", "indexedDB.open('pv_audio',1)")
rep("[{id:'p1',name:'Lara',age:'5-6',photo:null},{id:'p2',name:'Sara',age:'5-6',photo:null}]",
    "[{id:'p1',name:'Lara',age:'6-7',raz:'3',poc:'pcelica',slova:'auto',photo:null},{id:'p2',name:'Sara',age:'6-7',raz:'3',poc:'pcelica',slova:'auto',photo:null}]")
rep("[{id:'crte',o:{vrsta:'kose_d'}},{id:'zbrajanje',o:{do:'5'}},{id:'logoped',o:{glas:'R'}}]", "[{id:'citajspoji',o:{}},{id:'racunam',o:{}},{id:'dani',o:{}}]")
rep("let curCat='pisanje';", "let curCat='hrvatski';")
rep("const p={id:'p'+Date.now(),name:'',age:'5-6',photo:null};", "const p={id:'p'+Date.now(),name:'',age:'6-7',raz:'3',poc:'pcelica',slova:'auto',photo:null};")
rep("{sve:'🌈',bojanje:'🖍️',pisanje:'✏️',racunanje:'🔢',izgovor:'🗣️'}", "{sve:'🌈',hrvatski:'📖',matematika:'🔢',pid:'🌍',engleski:'💬',izgovor:'🗣️',izazovi:'🏆',bojanje:'🖍️',nastava:'🤸'}")
rep('placeholder="npr. Lara treba vježbati kose crte i zbrajanje do 5, a teško joj ide glas R."', 'placeholder="npr. Lara treba vježbati čitanje riječi, zbrajanje do 10 i glas R."')
rep('Jurko · listići za vježbu kod kuće i u vrtiću.', 'Jurko Prvaš · listići za 1. razred, kod kuće i u školi. Svi zadaci i slike su Jurkovi: ne kopiramo sadržaj udžbenika, nego pratimo redoslijed i tempo.')
rep('https://jurko.pages.dev', 'https://jurko-prvas.pages.dev', 0)
rep("(Jurko)", "(Jurko Prvaš)", 0)
css = rd('prvas.css') + '\n' + rd('otok.css')
rep('</style>', css + '\n</style>')
s = s.replace('<script>/*DATA*/</script>', '<script>\n' + rd('data.js') + '\n</script>').replace('<script>/*GENS*/</script>', '<script>\n' + js + '\n</script>')
TJ2 = 'const ISHODI=' + rd('ishodi.json') + ';\n' + rd('tjedni2.js')
rep('</body>', ''.join('<script>\n' + (TJ2 if f=='tjedni2.js' else rd(f)) + '\n</script>\n' for f in ['zajednicko_ui.js','prvas2.js','tjedni2.js','otok.js','jkslike_ui.js','posp_ui.js']) + '</body>')
import brand
s = brand.patch(s, True)
open(os.path.join(D, 'index.html'), 'w', encoding='utf-8').write(s)
print('ok', len(s))
