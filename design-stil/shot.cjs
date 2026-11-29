const { chromium } = require('playwright');const s=require('./stil.js');
(async()=>{const b=await chromium.launch();
let p=await b.newPage({viewport:{width:900,height:900},deviceScaleFactor:2});
await p.goto('file://'+__dirname+'/vergleich.html',{waitUntil:'networkidle'});await p.waitForTimeout(500);
await p.screenshot({path:__dirname+'/vergleich.png',fullPage:true});
// App mit illustrierten Grafiken
for(const stil of [false,true]){
 p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});
 if(stil) await p.route(/\/img\/(deckel|glas|kamelle)[^/]*\.webp$/,r=>{const u=r.request().url();let m;let svg;
  if(m=u.match(/deckel-(\w+)-(\d+)\.webp/)) svg=s.deckel(+m[2],m[1]); else if(m=u.match(/glas-(\d)\.webp/)) svg=s.glas(+m[1]); else svg=s.kamelle();
  r.fulfill({contentType:'image/svg+xml',body:svg});});
 await p.goto('file:///home/user/schromm/index.html');await p.waitForTimeout(500);
 if(stil) await p.evaluate(svg=>{const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Lobster&display=swap';document.head.appendChild(l);
   const i=document.querySelector('.schrom-logo');const d=document.createElement('div');d.className='schrom-logo';d.innerHTML=svg;d.firstElementChild.style.width='100%';i.replaceWith(d);},s.logo());
 await p.click('#plus');await p.click('#start');await p.waitForTimeout(600);
 await p.evaluate(()=>{const P=game.players;P[0].yearHits=4;P[0].bonusTotal=3;P[0].kamelle=3;P[1].bonusTotal=3;P[2].yearHits=2;renderGame();P.state='playing';glasUhr.ms=9000;updatePlayerUI();});
 await p.waitForTimeout(1200);
 await p.screenshot({path:__dirname+(stil?'/app-illustriert.png':'/app-foto.png'),fullPage:true});
}
await b.close();})();
