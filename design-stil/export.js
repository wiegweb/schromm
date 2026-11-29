// Deckel = Bildvorlage (design-stil/vorlagen/base-<farbe>.png) + gezeichnete Schrööm, als WebP
const s=require('./stil.js'),fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const O=path.join(__dirname,'../img/'), V=path.join(__dirname,'vorlagen/');
const seeds={rot:7,lila:23,gruen:41};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:300,height:300},deviceScaleFactor:2});
for(const f of Object.keys(seeds)){
  const base='data:image/png;base64,'+fs.readFileSync(V+`base-${f}.png`).toString('base64');
  for(let n=0;n<=10;n++){
    await p.setContent(`<html><body style="margin:0;background:transparent"><svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300"><image href="${base}" width="300" height="300"/>${s.striche(n,seeds[f])}</svg></body></html>`);
    await p.screenshot({path:O+`deckel-${f}-${n}.png`,omitBackground:true,clip:{x:0,y:0,width:300,height:300}});
  }}
await b.close();})();
