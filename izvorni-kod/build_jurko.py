import sys,os
sys.path.insert(0,'/home/claude/prvas');import brand
P='/home/claude/prvas/';rd=lambda f:open(P+f,encoding='utf-8').read()
s=open('/home/claude/app/index.src.html',encoding='utf-8').read()
js='var JURKO_MODE=true;\n'+'\n'.join(('const LMP='+open('/tmp/claude-0/-home-claude/b1bec552-ed8c-5b5b-96f8-5c303f07a1a9/scratchpad/lmp/lmp_all.json',encoding='utf-8').read()+';') if f=='LMPDATA' else ('var IDEJE='+open('/home/claude/prvas/ideje_predmeti.json',encoding='utf-8').read()+';') if f=='IDEJEDATA' else rd(f) for f in ['gens.js','gens2.js','gens3.js','gens4.js','gens5.js','gens6.js','gens7.js','gens8.js','prvas1.js','LMPDATA','prvas3.js','jkslike_draw.js','posp.js','pid2.js','bojanke.js','tpt.js','IDEJEDATA','lk_umjetnici.js','citanje.js','znacajni.js','mat2.js','pid3.js','grupe.js','pinterest.js'])
js=js.replace("const EMOJI='\"Apple Color Emoji\"","const EMOJI='\"Noto Color Emoji\",\"Apple Color Emoji\"")
s=s.replace('family=Andika:wght@400;700&','family=Andika:wght@400;700&family=Noto+Color+Emoji&',1)
s=s.replace('<script>/*DATA*/</script>','<script>\n'+rd('data.js')+'\n</script>').replace('<script>/*GENS*/</script>','<script>\n'+js+'\n</script>')
s=s.replace("{sve:'🌈',bojanje:'🖍️',pisanje:'✏️',racunanje:'🔢',izgovor:'🗣️'}","{sve:'🌈',bojanje:'🖍️',pisanje:'✏️',racunanje:'🔢',svijet:'🌍',izgovor:'🗣️',izazovi:'🧩',nastava:'🤸'}")
s=s.replace('<span class="pill">🗣️ Izgovor</span>','<span class="pill">🗣️ Izgovor</span><button class="pill pillbtn" id="otokHero" type="button">🏝️ Otok glasova</button><span class="pill">🌍 Svijet oko nas</span><span class="pill">🧩 Mozgalice</span>')
css=rd('otok.css')+'\n.sayb{margin-left:auto}.pillbtn{border:0;cursor:pointer;font:inherit;font-weight:800;color:var(--ink);background:var(--sun)}\n'
s=s.replace('</style>',css+'</style>',1)
s=s.replace('</body>',''.join('<script>\n'+rd(f)+'\n</script>\n' for f in ['zajednicko_ui.js','otok.js','jkslike_ui.js','posp_ui.js'])+'<script>try{clearThumbs();renderTabs();renderGens();}catch(e){}</script>\n</body>')
s=s.replace('Jurko i Sovica slažu listiće za predškolce: pisanje, računanje i izgovor.','Jurko i Jurkica slažu listiće za predškolce: pisanje, računanje, svijet oko nas, izgovor i mozgalice. Upute su sličicama, a uz to su Otok glasova i Igraonica.')
s=brand.patch(s,False)
open('/home/claude/app/index.html','w',encoding='utf-8').write(s)
print('ok',len(s))
