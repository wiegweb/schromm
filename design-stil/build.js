const s=require('./stil.js'),fs=require('fs');
const row=(t,foto,stil)=>`<section><h2>${t}</h2><div class="pair"><figure><div class="box">${foto}</div><figcaption>Foto (jetzt)</figcaption></figure><figure><div class="box">${stil}</div><figcaption>Illustriert</figcaption></figure></div></section>`;
const img=p=>`<img src="../img/${p}">`;
const html=`<!doctype html><html lang="de"><head><meta charset="utf-8"><title>Stilvergleich</title>
<link href="https://fonts.googleapis.com/css2?family=Lobster&family=Barlow:wght@500;700&family=Barlow+Condensed:wght@800&display=swap" rel="stylesheet">
<style>body{margin:0;padding:24px;background:#f3e3e3;font-family:Barlow,sans-serif;color:#2a1214}h1{font:800 34px "Barlow Condensed";margin:0 0 16px}
section{background:#fff;border-radius:16px;padding:16px 20px;margin-bottom:16px}h2{font:800 22px "Barlow Condensed";margin:0 0 10px}
.pair{display:grid;grid-template-columns:1fr 1fr;gap:20px}figure{margin:0;text-align:center}.box{height:190px;display:flex;align-items:center;justify-content:center;gap:10px}
.box img,.box svg{max-height:180px;max-width:100%;min-width:0;flex:0 1 auto}.box>*{max-width:31%}.box:has(>:only-child)>*{max-width:100%}.box.sm img,.box.sm svg{max-height:150px}figcaption{color:#7a5a5d;font-size:14px;margin-top:6px}</style></head><body>
<h1>Foto oder Illustration?</h1>
${row('Logo',img('logo.webp'),s.logo())}
${row('Deckel mit Schrööm',img('deckel-rot-7.webp')+img('deckel-lila-3.webp')+img('deckel-gruen-10.webp'),s.deckel(7,'rot')+s.deckel(3,'lila')+s.deckel(10,'gruen'))}
${row('Kölschglas (Hör-Uhr)',[0,3,6,9].map(i=>img('glas-'+i+'.webp')).join(''),[0,3,6,9].map(i=>s.glas(i)).join(''))}
${row('Kamelle',img('kamelle.webp'),s.kamelle())}
</body></html>`;
fs.writeFileSync('vergleich.html',html);
