const s=require('./stil.js'),fs=require('fs'),O='/home/user/schromm/img/';
const seeds={rot:7,lila:23,gruen:41};
for(const f of Object.keys(seeds)) for(let n=0;n<=10;n++) fs.writeFileSync(`${O}deckel-${f}-${n}.svg`,s.deckel(n,f,seeds[f]));
for(let i=0;i<10;i++) fs.writeFileSync(`${O}glas-${i}.svg`,s.glas(i));
fs.writeFileSync(`${O}kamelle.svg`,s.kamelle());
