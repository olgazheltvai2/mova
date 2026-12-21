'use strict';
// ---------- ГОЛОСНІ: 7-12 ----------
add('Оса','Оса',1,()=>W(
  lg('ab1',0,1,'#ffe04a','#f0b400','#b07a00')+rg('th',.4,.3,'#5a4630','#1c140c')+rg('hd',.4,.3,'#ffe65a','#e0a800')+rg('ey',.35,.3,'#5a6a7a','#0a0f14')+lg('wg',1,1,'rgba(255,255,255,.75)','rgba(185,220,240,.35)')+lg('bgw',0,1,'#bfe88a','#6cb84a')
  +`<clipPath id="abc"><ellipse cx="152" cy="138" rx="52" ry="32" transform="rotate(12 152 138)"/></clipPath>`,
  `<rect width="240" height="240" fill="url(#bgw)"/>`
  +`<ellipse cx="128" cy="76" rx="48" ry="20" transform="rotate(-28 128 76)" fill="url(#wg)" stroke="#8aa" stroke-width="1"/><ellipse cx="104" cy="84" rx="38" ry="15" transform="rotate(-52 104 84)" fill="url(#wg)" stroke="#8aa" stroke-width="1"/>`
  +`<path d="M92 82L150 62M96 86L136 70M88 92L104 52" stroke="#8aa" stroke-width=".9" opacity=".7"/>`
  +[[84,130,70,176],[96,134,96,184],[106,134,120,178]].map(l=>`<path d="M${l[0]} ${l[1]}L${l[2]} ${l[3]-14}L${l[2]-4} ${l[3]}" stroke="#1c140c" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join('')
  +`<path d="M198 152L228 170L204 160Z" fill="#1c140c"/>`
  +`<g clip-path="url(#abc)"><rect x="90" y="96" width="130" height="90" fill="url(#ab1)"/><rect x="126" y="90" width="12" height="100" fill="#15100a"/><rect x="154" y="90" width="14" height="100" fill="#15100a"/><rect x="184" y="90" width="14" height="100" fill="#15100a"/></g>`
  +`<ellipse cx="152" cy="138" rx="52" ry="32" transform="rotate(12 152 138)" fill="none" stroke="#6a4a00" stroke-width="1.5" opacity=".6"/>`
  +`<ellipse cx="104" cy="128" rx="10" ry="8" fill="#15100a"/><ellipse cx="88" cy="118" rx="25" ry="22" fill="url(#th)"/>`
  +`<circle cx="80" cy="108" r="3" fill="#ffd23a"/><circle cx="96" cy="112" r="3" fill="#ffd23a"/>`
  +`<circle cx="56" cy="114" r="22" fill="url(#hd)"/><ellipse cx="49" cy="107" rx="10" ry="13" fill="url(#ey)"/><ellipse cx="46" cy="102" rx="3" ry="4" fill="#fff" opacity=".8"/><path d="M40 128L54 134L48 124Z" fill="#15100a"/>`
  +`<path d="M44 94Q34 72 24 62M50 92Q50 70 40 56" stroke="#15100a" stroke-width="2.6" fill="none" stroke-linecap="round"/><circle cx="24" cy="62" r="2.5" fill="#15100a"/><circle cx="40" cy="56" r="2.5" fill="#15100a"/>`
));

add('Орел','Орёл',1,()=>{
  let ft='';
  for(let r=0;r<6;r++)for(let c=0;c<9;c++){const x=64+c*20+(r%2)*10,y=150+r*14;ft+=`<path d="M${x} ${y}q10 12 20 0" fill="none" stroke="#25140a" stroke-width="1.6" opacity=".55"/>`}
  let hk='';
  for(let i=0;i<14;i++){const x=96+i*5,y=118+((i*7)%5);hk+=`<path d="M${x} ${y}l-4 14" stroke="#8a6a3a" stroke-width="1.4" opacity=".7"/>`}
  return W(
    lg('eb',0,1,'#8a5a2e','#4e2f16','#2a190b')+lg('eh',0,1,'#ffffff','#e9dfca','#b8a888')+lg('ek',0,1,'#ffe066','#e5a812')+lg('en',1,0,'#d7b070','#a67a38')+lg('bgk',0,1,'#4aa4d8','#cfeaf5')
    +`<clipPath id="ec"><path d="M62 240C54 190 78 146 122 136C170 130 214 152 234 240Z"/></clipPath>`,
    `<rect width="240" height="240" fill="url(#bgk)"/><path d="M0 200L50 150L90 190L140 130L200 190L240 160V240H0Z" fill="#6f8fb8" opacity=".55"/>`
    +`<path d="M62 240C54 190 78 146 122 136C170 130 214 152 234 240Z" fill="url(#eb)"/><g clip-path="url(#ec)">${ft}</g>`
    +`<path d="M96 120C104 150 100 170 90 190C130 176 160 170 190 176C175 150 160 130 140 118Z" fill="url(#en)"/>${hk}`
    +`<path d="M80 52C80 20 120 10 148 30C170 46 168 84 156 112C140 130 104 130 90 108C82 96 80 72 80 52Z" fill="url(#eh)"/>`
    +`<path d="M82 50C60 46 40 56 36 76C34 90 44 100 54 96C50 88 52 82 60 78C72 76 82 70 86 62Z" fill="url(#ek)"/><path d="M36 76C34 90 44 100 54 96C50 90 50 84 44 82Z" fill="#7a5a10" opacity=".55"/><path d="M60 62C70 62 80 58 84 54" stroke="#9a6a08" stroke-width="2" fill="none"/><circle cx="68" cy="58" r="2" fill="#5a3a08"/>`
    +`<circle cx="106" cy="56" r="9.5" fill="#ffe680"/><circle cx="106" cy="56" r="5" fill="#111"/><circle cx="104" cy="54" r="1.8" fill="#fff"/><path d="M88 48C100 38 120 42 124 54C112 48 100 48 90 52Z" fill="#7b5a2c"/>`
    +`<path d="M120 30C140 36 152 52 150 70M130 80C140 90 140 100 134 110" stroke="#c8bba0" stroke-width="1.6" fill="none" opacity=".8"/>`
  );
});

add('Арфа','Арфа',1,()=>{
  const nk=t=>{const u=1-t;return[u*u*52+2*u*t*120+t*t*200,u*u*44+2*u*t*28+t*t*108]};
  let s='';
  for(let i=0;i<13;i++){const [x,y]=nk(.16+i*.062),yb=208-(x-60)*.714,k=i%7==0,b=i%7==3;
    if(yb>y+12)s+=`<line x1="${F(x)}" y1="${F(y+3)}" x2="${F(x)}" y2="${F(yb-2)}" stroke="${k?'#ff4a54':b?'#4a78e8':'#fff5cf'}" stroke-width="${k||b?2.3:1.6}"/><circle cx="${F(x)}" cy="${F(y+2)}" r="2.6" fill="#ffd869"/>`}
  return W(
    lg('wd',1,0,'#f4c46a','#c98a2b','#8a5516')+lg('wd2',1,1,'#ffd98a','#b97820')+rg('bgh',.5,.4,'#7a3fa8','#2e1a5a'),
    `<rect width="240" height="240" fill="url(#bgh)"/>`
    +`<g opacity=".2">${[0,1,2,3,4,5].map(i=>`<circle cx="${40+i*32}" cy="${30+(i%2)*14}" r="${3+i%3}" fill="#ffe28a"/>`).join('')}</g>`
    +SH(80,218,70)
    +`<path d="M38 214H100L92 200H52Z" fill="url(#wd)"/><rect x="50" y="42" width="20" height="172" rx="6" fill="url(#wd)"/><path d="M54 50V206" stroke="#fff" stroke-opacity=".35" stroke-width="2"/>`
    +`<path d="M64 212L204 108L212 120L190 150L108 218Z" fill="url(#wd)"/><path d="M70 208L200 112" stroke="#6a3a08" stroke-width="2" opacity=".6"/>`
    +`<path d="M52 46Q120 28 200 108" stroke="url(#wd2)" stroke-width="14" stroke-linecap="round" fill="none"/>`
    +`<ellipse cx="60" cy="44" rx="17" ry="8" fill="#ffd86a"/><circle cx="60" cy="40" r="5" fill="#fff2b0"/>`
    +`<circle cx="60" cy="206" r="5" fill="#ffd86a"/>`+s
  );
});

add('Ескімо','Эскимо',1,()=>{
  const bite=[[164,44,22],[176,70,19],[150,34,16]];
  return W(
    lg('ch',1,0,'#5a2c14','#8a4a24','#4a2210')+lg('cr',0,1,'#fff6d8','#f1dfae')+lg('st',1,0,'#e8c48a','#b8884a')+lg('bgi',0,1,'#ff8fb8','#ffc86a'),
    `<rect width="240" height="240" fill="url(#bgi)"/><g opacity=".25">${[0,1,2,3,4,5,6].map(i=>`<path d="M${i*40-10} 0L${i*40+30} 240" stroke="#fff" stroke-width="8"/>`).join('')}</g>`
    +`<clipPath id="bd"><path d="M76 60Q76 28 120 28Q164 28 164 60V152Q164 162 154 162H86Q76 162 76 152Z"/></clipPath>`
    +`<mask id="bm"><rect width="240" height="240" fill="#fff"/>${bite.map(b=>`<circle cx="${b[0]}" cy="${b[1]}" r="${b[2]}" fill="#000"/>`).join('')}</mask>`
    +SH(120,226,56)
    +`<rect x="108" y="158" width="24" height="64" rx="12" fill="url(#st)"/><path d="M114 168V212" stroke="#fff" stroke-opacity=".4" stroke-width="3"/>`
    +`<g mask="url(#bm)"><path d="M76 60Q76 28 120 28Q164 28 164 60V152Q164 162 154 162H86Q76 162 76 152Z" fill="url(#ch)"/>`
    +`<g clip-path="url(#bd)">${bite.map(b=>`<circle cx="${b[0]}" cy="${b[1]}" r="${b[2]+8}" fill="url(#cr)"/>`).join('')}</g>`
    +`<path d="M86 158q0 22 10 22q10 0 10-22ZM128 158q0 28 10 28q10 0 10-28Z" fill="#5a2c14"/></g>`
    +`<rect x="88" y="44" width="9" height="104" rx="4" fill="#fff" opacity=".22"/>`
  );
});

add('Айсберг','Айсберг',1,()=>W(
  lg('sky',0,1,'#6cc0ee','#e9f7ff')+lg('sea',0,1,'#2aa0c8','#0a3a66')+lg('f1',1,1,'#ffffff','#cfeaf7')+lg('f2',1,1,'#bfe0f2','#7fb8dc')+lg('ub',0,1,'rgba(170,240,255,.75)','rgba(40,150,190,.35)'),
  `<rect width="240" height="240" fill="url(#sky)"/>`
  +`<rect y="130" width="240" height="110" fill="url(#sea)"/>`
  +`<path d="M64 132L40 170L78 214L140 226L198 190L180 150L172 132Z" fill="url(#ub)"/><path d="M80 150L100 190L130 160M110 132L120 200" stroke="#e8ffff" stroke-width="1.5" opacity=".4" fill="none"/>`
  +`<path d="M66 132L92 94L106 70L124 40L140 72L160 98L176 132Z" fill="url(#f2)"/>`
  +`<path d="M66 132L92 94L106 70L124 40L126 96L118 132Z" fill="url(#f1)"/>`
  +`<path d="M126 96L140 72L160 98L176 132L150 132Z" fill="#9ccbe8" opacity=".8"/><path d="M124 40L126 96" stroke="#fff" stroke-width="1.5" opacity=".7"/>`
  +`<path d="M150 118L190 104L206 132L170 132Z" fill="url(#f1)"/><path d="M190 104L206 132L186 132Z" fill="#a9d4ee"/>`
  +`<path d="M0 134Q20 128 40 134T80 134T120 134T160 134T200 134T240 134V142H0Z" fill="#3cb4d8" opacity=".85"/><path d="M0 134Q20 128 40 134T80 134T120 134T160 134T200 134T240 134" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/>`
  +`<path d="M20 170Q40 164 60 170T100 170M150 200Q170 194 190 200T230 200" stroke="#fff" stroke-width="1.6" fill="none" opacity=".25"/>`
));

add('Острів','Остров',1,()=>{
  let fr='';
  [-165,-135,-105,-75,-45,-15].forEach((a,i)=>{const r=a*PI/180,dx=C(r)*62,dy=S(r)*30,tx=134+dx,ty=70+dy+(Math.abs(dx)>40?30:10),cx=134+dx*.5,cy=70+dy*.5-16;
    fr+=`<path d="M134 70Q${F(cx)} ${F(cy)} ${F(tx)} ${F(ty)}Q${F(cx)} ${F(cy+14)} 134 76Z" fill="url(#pf${i%2})" stroke="#1a5a1a" stroke-width="1"/><path d="M134 72Q${F(cx)} ${F(cy+5)} ${F(tx)} ${F(ty)}" stroke="#1a5a1a" stroke-width="1.2" fill="none"/>`});
  return W(
    lg('sky2',0,1,'#58b8f0','#fde6b0')+lg('sea2',0,1,'#26b6c8','#0a5a8a')+rg('snd',.4,.3,'#fff0b8','#e8c070','#b88a40')+lg('pf0',0,1,'#6fc84a','#1f7a22')+lg('pf1',0,1,'#4fb03a','#16601a')+lg('tr',1,0,'#6a4020','#a8743a','#5a3414'),
    `<rect width="240" height="240" fill="url(#sky2)"/><rect y="150" width="240" height="90" fill="url(#sea2)"/>`
    +`<path d="M0 156Q20 150 40 156T80 156T120 156T160 156T200 156T240 156" stroke="#fff" stroke-width="2" fill="none" opacity=".5"/>`
    +`<ellipse cx="120" cy="196" rx="96" ry="24" fill="#bfeef0" opacity=".45"/><ellipse cx="120" cy="190" rx="84" ry="22" fill="url(#snd)"/>`
    +`<path d="M118 192C110 152 118 112 134 72" stroke="url(#tr)" stroke-width="13" stroke-linecap="round" fill="none"/>`
    +[0,1,2,3,4,5].map(i=>`<path d="M${F(114+i*2.4)} ${F(176-i*20)}l12 -3" stroke="#3a2008" stroke-width="1.6" opacity=".6"/>`).join('')
    +fr+`<circle cx="130" cy="78" r="5" fill="#5a3a14"/><circle cx="139" cy="80" r="5" fill="#4a2e10"/>`
    +`<path d="M30 200Q60 214 100 210M140 212Q180 214 214 198" stroke="#fff" stroke-width="3" fill="none" opacity=".7" stroke-linecap="round"/>`
  );
});
