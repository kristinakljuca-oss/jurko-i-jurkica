import re,os
D=os.path.dirname(os.path.abspath(__file__))
def patch(s,prvas):
    # paket + listići = jedno: listić se odmah napravi, stabilne verzije
    R=[("seed:(Math.random()*1e9)|0,canvas:c,item:it}","seed:(it.seed=it.seed||((Math.random()*1e9)|0))+pg*7919,canvas:c,item:it}"),
       ("sh.seed=(Math.random()*1e9)|0;","sh.seed=(Math.random()*1e9)|0;if(sh.item)sh.item.seed=sh.seed-sh.page*7919;save();"),
       ("rb.onclick=()=>{sheets=sheets.filter(s=>s!==sh);w.remove();};","rb.onclick=()=>{const ix=plan.indexOf(sh.item);if(ix>=0){plan.splice(ix,1);save();}sheets=sheets.filter(s=>s.item!==sh.item);document.querySelectorAll('#sheets .sheet').forEach(x=>{const c=x.querySelector('canvas');if(!sheets.some(t=>t.canvas===c))x.remove();});updCounts();if(!plan.length)renderAll();};"),
       ('id="floatPak" hidden>📦 <span id="floatCount">0</span> u paketu · Napravi listiće</button>','id="floatPak" hidden>📄 <span id="floatCount">0</span> listića · Pogledaj</button>'),
       ('<span>📦</span>Paket <b class="mbadge" id="mBadge">0</b>','<span>📄</span>Listići <b class="mbadge" id="mBadge">0</b>')]
    for a,b in R:
        assert a in s,a[:50]; s=s.replace(a,b)
    logo=open(os.path.join(D,'logo_par.txt')).read().strip()
    s,n=re.subn(r'<svg class="logo"[\s\S]*?</svg>',f'<img class="logo logopar" src="{logo}" alt="Jurko i Jurkica">',s,count=1);assert n==1
    old='<h1><span class="j">J</span><span class="u">u</span><span class="r">r</span><span class="k">k</span><span class="o">o</span>'
    assert old in s
    s=s.replace(old,'<h1><span class="j">J</span><span class="u">u</span><span class="r">r</span><span class="k">k</span><span class="o">o</span> <span class="ii">i</span> <span class="j">J</span><span class="u">u</span><span class="r">r</span><span class="k">k</span><span class="o">i</span><span class="j">c</span><span class="r">a</span>')
    s=s.replace('<title>Jurko Prvaš</title>','<title>Jurko i Jurkica Prvaši</title>').replace('<title>Jurko</title>','<title>Jurko i Jurkica</title>')
    css='.logo.logopar{width:auto;height:118px;max-width:200px;object-fit:contain}.hero h1 .ii{color:var(--muted);font-size:.6em}.pill[data-go]{cursor:pointer;border:0;font:inherit;font-weight:800;color:var(--ink)}.pill[data-go]:hover{transform:translateY(-2px);box-shadow:0 6px 14px rgba(60,40,20,.15)}.tab .ti img{width:30px;height:30px;object-fit:contain;vertical-align:middle}#paketPanel{display:none!important}@media (max-width:700px){.logo.logopar{height:70px}}'
    s=s.replace('</style>',css+'\n</style>',1)
    js=open(os.path.join(D,'brand.js')).read()+'\n'+open(os.path.join(D,'igre.js')).read()
    s=s.replace('</body>','<script>\n'+js+'\n</script>\n</body>')
    return s
