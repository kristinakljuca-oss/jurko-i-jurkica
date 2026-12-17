// ===== svaki razred ima samo svoj set listića (+ zajednički alati) =====
(function(){if(typeof RAZRED==='undefined'||RAZRED<2||typeof GENS==='undefined'||!window.__OZ)return;
const SHARED=new Set(['tjedniplan','prepisi','citajrazumij','lektira','tzksat','lksat','gksat']);const t='r'+RAZRED;
Object.keys(GENS).forEach(k=>{if(__OZ[k]!==t&&!SHARED.has(k))delete GENS[k];});
try{for(let i=CATS.length-1;i>=0;i--){const c=CATS[i][0];if(c!=='sve'&&!Object.values(GENS).some(g=>g.cat===c))CATS.splice(i,1);}}catch(e){}
try{if(window.grupirajListice)grupirajListice();}catch(e){}})();
