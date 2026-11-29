// Stilisierte (illustrierte) Varianten der Schrööm-Grafiken als SVG-Strings
const INK='#2a3170', CREAM='#f4e7cc', EDGE='#d8c39b', ROT='#b3121f', ROTD='#7d0b14';
// Lage der Glasabdrücke wie in den Fotovorlagen (x, y, Radius bei 300×300)
const ABDRUECKE={rot:[[113,109,69],[181,185,69]],lila:[[104,107,61],[198,126,60],[141,194,66]],gruen:[[103,136,69],[193,160,68]]};
const TEAM={rot:'#c0392b',lila:'#5b3c8f',gruen:'#2f6b45'};
const rnd=(seed)=>()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646;};


function wobble(cx,cy,R,r,amp,steps=72){
  const ph=[r()*6,r()*6,r()*6];let d='';
  for(let i=0;i<=steps;i++){const t=i/steps*Math.PI*2;
    const rr=R+amp*(Math.sin(t*3+ph[0])*.5+Math.sin(t*5+ph[1])*.3+Math.sin(t*9+ph[2])*.2);
    d+=(i?'L':'M')+(cx+rr*Math.cos(t)).toFixed(1)+' '+(cy+rr*Math.sin(t)).toFixed(1);}
  return d+'Z';
}
function abdruck(cx,cy,R,seed){
  const r=rnd(seed), dash=()=>Array.from({length:10},()=>Math.round(15+r()*60)+' '+Math.round(1+r()*7)).join(' ');
  const hof=`<path d="${wobble(cx,cy,R-5,r,4)}" fill="#c99a55" opacity=".06"/>`;
  const weich=`<path d="${wobble(cx,cy,R,r,3.5)}" fill="none" stroke="#c49352" stroke-width="9" opacity=".13"/>`;
  const rand=`<path d="${wobble(cx,cy,R+1,r,3.2)}" fill="none" stroke="#a8742f" stroke-width="2.6" opacity=".34" stroke-dasharray="${dash()}" stroke-linecap="round"/>`;
  const rand2=`<path d="${wobble(cx,cy,R-2,r,3)}" fill="none" stroke="#b9884a" stroke-width="1.4" opacity=".35" stroke-dasharray="${dash()}"/>`;
  const a0=r()*Math.PI*2;let blasen='';
  for(let i=0;i<10;i++){const t=a0+i*.06, rr=R-6-r()*4;blasen+=`<circle cx="${(cx+rr*Math.cos(t)).toFixed(1)}" cy="${(cy+rr*Math.sin(t)).toFixed(1)}" r="${(1.2+r()*2).toFixed(1)}" fill="none" stroke="#a8742f" stroke-width=".9" opacity=".25"/>`;}
  return hof+weich+rand2+rand+blasen;
}

function deckel(n,farbe='rot',seed=7){
  const r=rnd(seed+n*13), re=rnd(seed+99), c=TEAM[farbe];
  // Schrööm: Gruppen à 5, vier senkrecht + ein Querstrich
  let strokes='';
  const groups=[[88,100],[178,100]];
  for(let i=0;i<Math.min(n,10);i++){
    const g=Math.floor(i/5), k=i%5, [gx,gy]=groups[g];
    if(k<4){
      const x=gx+k*15+(r()-.5)*3, y1=gy+(r()-.5)*6, y2=gy+92+(r()-.5)*8, bend=(r()-.5)*6;
      strokes+=`<path d="M${x} ${y1} Q${x+bend} ${(y1+y2)/2} ${x+(r()-.5)*4} ${y2}" />`;
    } else {
      strokes+=`<path d="M${gx-12} ${gy+72+(r()-.5)*4} Q${gx+25} ${gy+50} ${gx+60} ${gy+22+(r()-.5)*4}" />`;
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">
<defs>
 <radialGradient id="p" cx=".42" cy=".38" r=".75"><stop offset="0" stop-color="#fbf2de"/><stop offset=".75" stop-color="${CREAM}"/><stop offset="1" stop-color="#e6d0a6"/></radialGradient>
 <pattern id="dots" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r=".7" fill="#c9a96e" opacity=".22"/></pattern>
</defs>
<path d="${wobble(150,150,145,re,1.6,140)}" fill="${EDGE}"/>
<path d="${wobble(150,150,140,re,1.2,140)}" fill="url(#p)"/>
<circle cx="150" cy="150" r="141" fill="url(#dots)"/>
<circle cx="150" cy="150" r="128" fill="none" stroke="${c}" stroke-width="7"/>
<circle cx="150" cy="150" r="119" fill="none" stroke="${c}" stroke-width="2.5"/>
${(ABDRUECKE[farbe]||ABDRUECKE.rot).map(([x,y,R],i)=>abdruck(x,y,R,seed+1+i)).join("")}
<g fill="none" stroke="${INK}" stroke-width="5.5" stroke-linecap="round">${strokes}</g>
</svg>`;
}

function kamelle(){
  // Bonbon mit Spirale und gedrehten Enden
  let swirl='';
  for(let i=0;i<6;i++){const a=i*60;swirl+=`<path transform="rotate(${a} 100 50)" d="M100 50 C104 38 116 30 128 34 C118 30 108 36 100 50Z" fill="${ROT}"/>`;}
  const end=(s)=>`<g transform="translate(100 50) scale(${s} 1)">
   <path d="M30 0 L58 -30 Q66 -22 64 -8 Q70 0 64 8 Q66 22 58 30Z" fill="${ROT}" stroke="${ROTD}" stroke-width="2" stroke-linejoin="round"/>
   <path d="M55 -26 Q62 -18 60 -6 Q65 0 60 6 Q62 18 55 26" fill="none" stroke="${CREAM}" stroke-width="3"/>
   <path d="M38 -6 L52 -18 M38 6 L52 18 M40 0 L56 0" stroke="${ROTD}" stroke-width="1.5" opacity=".6"/></g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 100">
${end(1)}${end(-1)}
<circle cx="100" cy="50" r="33" fill="${CREAM}" stroke="${ROTD}" stroke-width="2.5"/>
<g>${swirl.replace(/C104 38 116 30 128 34 C118 30 108 36 100 50Z/g,'C96 36 104 22 118 20 C108 26 104 36 100 50Z')}</g>
<circle cx="100" cy="50" r="33" fill="none" stroke="${ROTD}" stroke-width="2.5"/>
<ellipse cx="90" cy="34" rx="12" ry="5" fill="#fff" opacity=".55" transform="rotate(-25 90 34)"/>
</svg>`;
}

function glas(frame){
  // frame 0 = voll, 9 = leer
  const top=22, bottom=150, fullTop=34, level=frame>=9?bottom-4:fullTop+(bottom-fullTop)*frame/9.2;
  const beer=frame<9?`<rect x="13" y="${level}" width="34" height="${bottom-level}" fill="url(#bier)"/>
   ${[0,1,2,3,4,5,6].map(i=>{const y=level+12+((i*23)%(Math.max(8,bottom-level-14)));return y<bottom-4?`<circle cx="${17+(i*7)%26}" cy="${y}" r="${1+(i%3)*.5}" fill="#fff6c8" opacity=".7"/>`:''}).join('')}
   ${frame===0?`<path d="M10 ${level+6} q-2 -14 8 -16 q3 -9 12 -6 q8 -6 13 2 q9 1 7 14 v6 h-40z" fill="#fffaf0" stroke="#e2d2ad" stroke-width="1.2"/><circle cx="22" cy="${level-4}" r="2" fill="#fff"/><circle cx="36" cy="${level-6}" r="1.5" fill="#fff"/>`:`<path d="M13 ${level} q4 -9 9 -6 q4 -8 9 -3 q5 -7 9 0 q6 -5 7 4 v6 h-34z" fill="#fffaf0" stroke="#e7d9b8" stroke-width="1"/>`}`
   :`<ellipse cx="30" cy="${bottom-4}" rx="15" ry="3" fill="#f4d27a" opacity=".7"/>`;
  const foamRest=frame>0&&frame<9?`<path d="M14 ${fullTop+4} q6 4 10 0 q5 5 9 0 q6 4 12 1" fill="none" stroke="#fffaf0" stroke-width="3" opacity=".8"/>`:'';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 170">
<defs><linearGradient id="bier" x1="0" x2="1"><stop offset="0" stop-color="#e9a521"/><stop offset=".45" stop-color="#f7cd4a"/><stop offset="1" stop-color="#d98d14"/></linearGradient>
<linearGradient id="gl" x1="0" x2="1"><stop offset="0" stop-color="#dfe7ea" stop-opacity=".9"/><stop offset=".2" stop-color="#fff" stop-opacity=".15"/><stop offset=".8" stop-color="#fff" stop-opacity=".1"/><stop offset="1" stop-color="#c9d4d8" stop-opacity=".8"/></linearGradient></defs>
${beer}${foamRest}
<rect x="11" y="${top}" width="38" height="${bottom-top}" rx="3" fill="url(#gl)" stroke="#9fb0b7" stroke-width="2"/>
<path d="M11 ${bottom} h38 v10 q0 4 -4 4 h-30 q-4 0 -4 -4z" fill="#e6eef0" stroke="#9fb0b7" stroke-width="2"/>
<rect x="15" y="${top+6}" width="4" height="${bottom-top-14}" rx="2" fill="#fff" opacity=".7"/>
<g transform="translate(30 96)">
 <path d="M-3.5 -7 v-9 l1.75 -8 l1.75 8 v9z M1.75 -7 v-9 l1.75 -8 l1.75 8 v9z M-6 -7 v-5 h12 v5z M8 -7 v-12 M8 -16 h0" fill="${CREAM}" stroke="${ROTD}" stroke-width=".6"/>
 <path d="M8.5 -7 v-13" stroke="${CREAM}" stroke-width="1.2"/><ellipse cx="8.5" cy="-15" rx="1.8" ry=".9" fill="${CREAM}"/>
 <ellipse rx="14" ry="9" fill="${CREAM}" stroke="#c9a45c" stroke-width=".8"/>
 <ellipse rx="12.2" ry="7.4" fill="${ROT}"/>
 <path d="M-10 -2.2 Q0 -4.5 10 -2.2" fill="none" stroke="${CREAM}" stroke-width=".9"/>
 <path d="M-7 3 c1 -3 3 -4 4 -2 c1 2 -1 3 0 1 c1 -2 2 -3 3 -1 c1 2 0 2 1 0 c1 -2 2 -2 3 0" fill="none" stroke="${CREAM}" stroke-width="1.3" stroke-linecap="round"/>
</g>
<rect x="41" y="${top+10}" width="2" height="${bottom-top-30}" rx="1" fill="#fff" opacity=".5"/>
</svg>`;
}

function logo(){
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 210">
<ellipse cx="160" cy="118" rx="152" ry="86" fill="${CREAM}" stroke="#c9a45c" stroke-width="5"/>
<ellipse cx="160" cy="118" rx="140" ry="75" fill="${ROT}"/>
<ellipse cx="160" cy="132" rx="118" ry="50" fill="none" stroke="${CREAM}" stroke-width="3"/>
<g fill="${CREAM}">
 <path d="M70 92 h20 v-14 l4 -6 l4 6 v14 h8 v-10 l5 -8 l5 8 v10 h10 v-16 h12 v16"/>
 <path d="M140 92 V44 l6 -26 l6 26 V92 Z M156 92 V44 l6 -26 l6 26 V92 Z M134 92 v-26 h40 v26z"/>
 <path d="M178 92 v-12 h8 v-10 l4 -6 l4 6 v22"/>
 <rect x="205" y="34" width="5" height="58"/><ellipse cx="207.5" cy="50" rx="9" ry="4"/><rect x="206.5" y="22" width="2" height="12"/>
 <path d="M60 92 Q160 84 262 96 v5 Q160 90 60 98z"/>
</g>
<path d="M218 96 Q240 60 262 96 M226 96 v-16 M234 96 v-24 M242 96 v-26 M250 96 v-22 M256 96 v-12" fill="none" stroke="${CREAM}" stroke-width="2.5"/>
<text x="160" y="152" text-anchor="middle" font-family="Lobster, 'Brush Script MT', cursive" font-size="64" fill="${CREAM}" stroke="${ROTD}" stroke-width="2" paint-order="stroke">Schrööm</text>
</svg>`;
}
function striche(n,seed=7){
  const r=rnd(seed+n*13);let strokes='';const groups=[[88,100],[178,100]];
  for(let i=0;i<Math.min(n,10);i++){
    const g=Math.floor(i/5), k=i%5, [gx,gy]=groups[g];
    if(k<4){const x=gx+k*15+(r()-.5)*3, y1=gy+(r()-.5)*6, y2=gy+92+(r()-.5)*8, bend=(r()-.5)*6;
      strokes+=`<path d="M${x} ${y1} Q${x+bend} ${(y1+y2)/2} ${x+(r()-.5)*4} ${y2}" />`;}
    else strokes+=`<path d="M${gx-12} ${gy+72+(r()-.5)*4} Q${gx+25} ${gy+50} ${gx+60} ${gy+22+(r()-.5)*4}" />`;
  }
  return `<g fill="none" stroke="${INK}" stroke-width="5.5" stroke-linecap="round">${strokes}</g>`;
}
module.exports={striche,deckel,kamelle,glas,logo};
