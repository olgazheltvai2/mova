'use strict';
// ---------- ПРИГОЛОСНІ: 19-24 ----------
add('Парасолька','Зонт',0,()=>{
  let p='',rain='';
  _s=2;
  for(let i=0;i<6;i++){
    const x0=30+i*30,x1=x0+30,cl=120+(x0-120)*.86,cr=120+(x1-120)*.86;
    p+=`<path d="M120 38Q${F(cl)} 50 ${x0} 122Q${F(x0+15)} 108 ${x1} 122Q${F(cr)} 50 120 38Z" fill="url(#${i%2?'u1':'u2'})" stroke="#5a1a30" stroke-width="1.2"/>`;
  }
  for(let i=0;i<40;i++){const x=R()*240,y=R()*240;rain+=`<path d="M${F(x)} ${F(y)}l-3 12" stroke="#b8e4ff" stroke-width="1.6" stroke-linecap="round" opacity=".6"/>`}
  return W(
    lg('u1',1,1,'#ffd84a','#f0a010')+lg('u2',1,1,'#ff5a7a','#c81e50')+lg('bgu',0,1,'#4a6a9a','#27385e')+lg('hd',1,0,'#e8c070','#9a6a20'),
    `<rect width="240" height="240" fill="url(#bgu)"/>${rain}<ellipse cx="120" cy="226" rx="70" ry="8" fill="#9fd0f0" opacity=".35"/>`
    +`<path d="M120 122V184Q120 206 100 206Q84 206 84 190" stroke="url(#hd)" stroke-width="7" stroke-linecap="round" fill="none"/>`
    +`<path d="M120 38L120 122" stroke="#d8d8e0" stroke-width="3"/>`+p
    +`<path d="M120 38Q60 52 30 122M120 38Q180 52 210 122" stroke="#fff" stroke-opacity=".25" stroke-width="3" fill="none"/>`
    +`<path d="M120 38L120 22" stroke="#e8d8a0" stroke-width="4" stroke-linecap="round"/><circle cx="120" cy="21" r="3.5" fill="#ffe08a"/>`
    +`<path d="M62 70Q80 54 100 48" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".35"/>`
    +[[40,134],[72,138],[110,140],[150,140],[186,136]].map(d=>`<path d="M${d[0]} ${d[1]}v14" stroke="#9fd0f0" stroke-width="2" stroke-linecap="round" opacity=".7"/><circle cx="${d[0]}" cy="${d[1]+17}" r="2.2" fill="#9fd0f0" opacity=".7"/>`).join('')
  );
});

add('Морква','Морковь',0,()=>{
  let lv='',rg2='';
  [-34,-17,0,17,34].forEach((a,i)=>{const r=a*PI/180,L=62-Math.abs(a)*.4,tx=120+S(r)*L,ty=78-C(r)*L;
    lv+=`<path d="M120 80Q${F(120+S(r)*L*.5)} ${F(78-C(r)*L*.5)} ${F(tx)} ${F(ty)}" stroke="url(#cl)" stroke-width="5" stroke-linecap="round" fill="none"/>`;
    for(let j=1;j<5;j++){const t=j/5,x=120+S(r)*L*t,y=78-C(r)*L*t;lv+=`<ellipse cx="${F(x-6)}" cy="${F(y)}" rx="8" ry="2.6" fill="#3fa638" transform="rotate(${F(-30+a)} ${F(x-6)} ${F(y)})"/><ellipse cx="${F(x+6)}" cy="${F(y)}" rx="8" ry="2.6" fill="#52c046" transform="rotate(${F(30+a)} ${F(x+6)} ${F(y)})"/>`}
  });
  for(let i=0;i<9;i++){const y=96+i*14,w=26-i*2.2;rg2+=`<path d="M${F(120-w)} ${y}q${F(w*.5)} 5 ${F(w*.9)} 0" stroke="#a83e08" stroke-width="1.6" fill="none" opacity=".7"/><path d="M${F(120+w*.1)} ${y+7}q${F(w*.5)} 5 ${F(w*.9)} 0" stroke="#a83e08" stroke-width="1.6" fill="none" opacity=".7"/>`}
  return W(
    lg('cr',1,0,'#ffb04a','#ff8a1e','#c9560a')+lg('cl',0,1,'#7fd860','#2a8a2a')+lg('bgq',0,1,'#ffe48a','#e8a860'),
    `<rect width="240" height="240" fill="url(#bgq)"/><ellipse cx="120" cy="222" rx="130" ry="24" fill="#8a5a2a" opacity=".5"/>`+SH(130,226,60)
    +`<g transform="rotate(-24 120 150)">${lv}<path d="M92 82C92 70 148 70 148 82C148 132 132 190 120 228C108 190 92 132 92 82Z" fill="url(#cr)"/>${rg2}<path d="M104 88C102 130 110 170 116 200" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".3"/><ellipse cx="120" cy="80" rx="22" ry="7" fill="#3a8a2a"/></g>`
  );
});

add('Ложка','Ложка',0,()=>W(
  lg('sp1',1,0,'#7d848c','#f8fafc','#a9b0b8','#e3e7ea','#767d85')+lg('sp2',0,1,'#c8e6ff','#7a8a9a','#e8f0f8')+rg('bgs',.5,.45,'#e8a8d8','#7a4aa8'),
  `<rect width="240" height="240" fill="url(#bgs)"/><g opacity=".25">${[0,1,2,3,4].map(i=>`<circle cx="${20+i*52}" cy="${30+(i%2)*170}" r="${14+i*2}" fill="#fff"/>`).join('')}</g>`
  +`<g transform="translate(10 8) rotate(28 120 130)" opacity=".28"><ellipse cx="120" cy="66" rx="38" ry="50" fill="#000"/><path d="M110 112C112 140 108 170 110 214Q120 222 130 214C132 170 128 140 130 112Z" fill="#000"/></g>`
  +`<g transform="rotate(28 120 130)"><path d="M110 112C112 140 108 170 110 210Q120 222 130 210C132 170 128 140 130 112Z" fill="url(#sp1)"/><path d="M116 126C116 160 114 190 116 208" stroke="#fff" stroke-width="2.4" fill="none" opacity=".7"/>`
  +`<ellipse cx="120" cy="66" rx="38" ry="50" fill="url(#sp1)"/><ellipse cx="120" cy="68" rx="31" ry="43" fill="url(#sp2)"/><path d="M100 46Q108 34 124 32" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".85"/><path d="M104 96Q120 108 138 92" stroke="#4a5a6a" stroke-width="3" stroke-linecap="round" fill="none" opacity=".35"/><circle cx="108" cy="58" r="3" fill="#fff" opacity=".9"/></g>`
));

add('Риба','Рыба',0,()=>{
  let sc='';
  for(let r=0;r<6;r++)for(let c=0;c<7;c++){sc+=`<path d="M${64+c*16+(r%2)*8} ${84+r*13}q8 10 16 0" fill="none" stroke="#b8480a" stroke-width="1.4" opacity=".55"/>`}
  return W(
    rg('fb2',.3,.3,'#ffd27a','#ff9a1f','#d9540a')+lg('tl',1,0,'rgba(255,150,40,.95)','rgba(255,90,40,.6)')+lg('bgf2',0,1,'#46c8e8','#0e5a98')+`<clipPath id="fc"><path d="M30 120C40 80 100 66 150 84C170 92 170 140 150 150C100 172 40 160 30 120Z"/></clipPath>`,
    `<rect width="240" height="240" fill="url(#bgf2)"/><path d="M60 0L110 0L150 240L20 240Z" fill="#fff" opacity=".07"/>`
    +`<path d="M166 116C196 66 236 56 232 110C230 124 222 132 216 130C228 150 210 178 166 130Z" fill="url(#tl)"/><path d="M176 118Q210 90 228 100M178 124Q212 120 222 134M174 126Q196 150 210 160" stroke="#fff" stroke-width="1" fill="none" opacity=".5"/>`
    +`<path d="M96 74C110 38 150 38 160 84C140 74 120 72 96 74Z" fill="url(#tl)"/><path d="M96 138C110 152 120 170 88 172C94 162 92 150 96 138Z" fill="url(#tl)"/>`
    +`<path d="M30 120C40 80 100 66 150 84C170 92 170 140 150 150C100 172 40 160 30 120Z" fill="url(#fb2)"/><g clip-path="url(#fc)">${sc}<ellipse cx="100" cy="150" rx="70" ry="16" fill="#ffe9b0" opacity=".45"/></g>`
    +`<path d="M74 96C84 112 84 130 72 146" stroke="#a83e08" stroke-width="2.4" fill="none" opacity=".7"/>`
    +`<path d="M70 82C100 72 130 80 148 92" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".35"/>`
    +`<circle cx="50" cy="112" r="8.5" fill="#fff6d8"/><circle cx="49" cy="112" r="5.2" fill="#14100a"/><circle cx="47" cy="110" r="1.7" fill="#fff"/><path d="M31 124Q36 128 42 126" stroke="#7a2a06" stroke-width="2" fill="none" stroke-linecap="round"/>`
    +`<circle cx="26" cy="86" r="5" fill="none" stroke="#fff" stroke-width="1.6" opacity=".7"/><circle cx="36" cy="64" r="3.4" fill="none" stroke="#fff" stroke-width="1.4" opacity=".7"/><circle cx="24" cy="44" r="2.4" fill="none" stroke="#fff" stroke-width="1.2" opacity=".7"/>`
  );
});

add('Метелик','Бабочка',0,()=>{
  const half=`<path d="M120 112C100 56 46 26 22 50C12 74 44 116 118 128Z" fill="url(#fw)" stroke="#1a1008" stroke-width="5" stroke-linejoin="round"/><path d="M118 128C70 120 34 142 40 178C50 206 94 198 118 152Z" fill="url(#hw)" stroke="#1a1008" stroke-width="5" stroke-linejoin="round"/>`
    +`<path d="M116 116C90 86 56 62 30 56M116 122C84 112 54 100 28 80M114 132C84 134 60 146 46 172M114 142C96 160 80 180 66 196" stroke="#1a1008" stroke-width="2.4" fill="none" opacity=".75"/>`
    +[[40,60],[56,48],[34,74],[50,184],[66,194],[44,170]].map(d=>`<circle cx="${d[0]}" cy="${d[1]}" r="4" fill="#fff6d8"/>`).join('')
    +`<circle cx="80" cy="152" r="10" fill="#1a1008"/><circle cx="80" cy="152" r="5" fill="#ffd23a"/><circle cx="76" cy="88" r="9" fill="#1a1008"/><circle cx="76" cy="88" r="4.5" fill="#fff6d8"/>`
    +`<path d="M60 70Q80 90 118 122" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".18"/>`;
  return W(
    lg('fw',1,1,'#ffb040','#ff7a1a','#e0480c')+lg('hw',1,1,'#ff9a2a','#e85a10')+rg('bd',.4,.3,'#5a4a3a','#1a1008')+lg('bgm',0,1,'#a8e8a0','#4aa860'),
    `<rect width="240" height="240" fill="url(#bgm)"/>`
    +[[30,210,'#ff6a9a'],[210,204,'#ffd23a'],[60,224,'#ffffff'],[190,222,'#ff8a3a']].map(f=>`<path d="M${f[0]} ${f[1]+20}V${f[1]}" stroke="#2f8a3a" stroke-width="3"/><circle cx="${f[0]}" cy="${f[1]}" r="9" fill="${f[2]}"/><circle cx="${f[0]}" cy="${f[1]}" r="3.4" fill="#ffb400"/>`).join('')
    +SH(120,226,54)+half+`<g transform="translate(240 0) scale(-1 1)">${half}</g>`
    +`<ellipse cx="120" cy="132" rx="7.5" ry="48" fill="url(#bd)"/><circle cx="120" cy="80" r="9" fill="url(#bd)"/><path d="M116 74Q104 44 88 36M124 74Q136 44 152 36" stroke="#1a1008" stroke-width="2.2" fill="none" stroke-linecap="round"/><circle cx="88" cy="36" r="3.4" fill="#1a1008"/><circle cx="152" cy="36" r="3.4" fill="#1a1008"/>`
  );
});

add('Годинник','Часы',0,()=>{
  let tk='',nm='';
  for(let i=0;i<60;i++){const a=i*.1047,big=i%5==0,r1=big?64:68,r2=74;tk+=`<path d="M${F(120+C(a)*r1)} ${F(120+S(a)*r1)}L${F(120+C(a)*r2)} ${F(120+S(a)*r2)}" stroke="#3a2410" stroke-width="${big?3:1.2}"/>`}
  for(let i=1;i<=12;i++){const a=(i-3)*.5236;nm+=`<text x="${F(120+C(a)*52)}" y="${F(120+S(a)*52+6)}" font-family="Georgia,serif" font-weight="700" font-size="17" text-anchor="middle" fill="#4a2a10">${i}</text>`}
  return W(
    lg('bz',1,1,'#fff0a0','#d9a020','#7a4c08')+rg('fc2',.4,.35,'#fff4d0','#f0d89a','#d0b070')+lg('bgc2',0,1,'#6ac8c0','#2a7a98')+lg('hnd',1,0,'#4a2a10','#2a1608'),
    `<rect width="240" height="240" fill="url(#bgc2)"/><g opacity=".2">${[0,1,2,3].map(i=>`<circle cx="${30+i*60}" cy="${i%2?30:210}" r="22" fill="none" stroke="#fff" stroke-width="3"/>`).join('')}</g>`
    +SH(122,226,70)+`<circle cx="120" cy="120" r="94" fill="url(#bz)"/><circle cx="120" cy="120" r="84" fill="#6a3c08"/><circle cx="120" cy="120" r="80" fill="url(#fc2)"/>`+tk+nm
    +`<path d="M120 120L82 100" stroke="url(#hnd)" stroke-width="7" stroke-linecap="round"/><path d="M120 120L170 82" stroke="url(#hnd)" stroke-width="5" stroke-linecap="round"/><path d="M120 128L120 64" stroke="#d82a2a" stroke-width="2" stroke-linecap="round"/>`
    +`<circle cx="120" cy="120" r="7" fill="url(#bz)" stroke="#5a3a08" stroke-width="1.5"/><circle cx="120" cy="120" r="2.4" fill="#d82a2a"/>`
    +`<path d="M52 88Q70 52 110 44Q70 60 60 100Z" fill="#fff" opacity=".35"/>`
  );
});
