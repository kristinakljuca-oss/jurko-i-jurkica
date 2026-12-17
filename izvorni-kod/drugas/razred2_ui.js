// ===== Drugaši: sitne prilagodbe sučelja =====
(function(){if(typeof RAZRED==='undefined'||RAZRED<2)return;
const fix=()=>{const b=document.getElementById('skolaBody');if(!b)return;b.querySelectorAll('.tjedan div').forEach(d=>{if(/^🔤 Slova:/.test(d.textContent)&&RAZRED>=3){d.remove();return;}if(/^🔤 Slova:/.test(d.textContent)&&!d.dataset.d2){d.dataset.d2=1;d.innerHTML='✍️ Pisana slova: <b>'+(POCETNICE.pisana.o.slice(0,Math.max(1,Math.min(30,Math.round((skolskiTjedan()-2)*1.2)+1))).join(' '))+'</b>';}});
 b.querySelectorAll('.hint').forEach(h=>{if(/do \d+$/.test(h.textContent))h.textContent=h.textContent.replace(/do \d+$/,'do 100');});};
const b=document.getElementById('skolaBody');if(b){new MutationObserver(fix).observe(b,{childList:true,subtree:true});fix();}
})();
