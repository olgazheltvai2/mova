'use strict';
// ---------- ГОЛОСНІ: 1-6 ----------
add('Автобус','Автобус',1,()=>W(
  lg('bb',0,1,'#ffe96a','#ffc400','#d98f00')+lg('wn',1,1,'#cdeeff','#69b3e0','#2f6fa8')+rg('mt',.35,.3,'#f6f8fa','#a3acb6','#4b535c')+lg('sk1',0,1,'#6fc6f2','#d9f2ff'),
  `<rect width="240" height="240" fill="url(#sk1)"/><rect y="196" width="240" height="44" fill="#4a4f57"/><path d="M0 218H240" stroke="#f2d04a" stroke-width="3" stroke-dasharray="22 14"/>`
  +SH(120,207,104)
  +`<rect x="14" y="66" width="212" height="114" rx="22" fill="url(#bb)"/>`
  +`<path d="M26 84Q26 70 42 70H198Q214 70 214 84" fill="none" stroke="#fffb" stroke-width="3"/>`
  +[0,1,2,3,4].map(i=>`<rect x="${28+i*33}" y="86" width="27" height="34" rx="5" fill="url(#wn)" stroke="#7a5a00" stroke-width="2"/><path d="M${32+i*33} 116L${42+i*33} 90H${50+i*33}L${38+i*33} 116Z" fill="#fff7"/>`).join('')
  +`<path d="M194 86H208Q216 86 217 96L222 124H194Z" fill="url(#wn)" stroke="#7a5a00" stroke-width="2"/>`
  +`<rect x="14" y="132" width="212" height="9" fill="#262626"/><rect x="14" y="146" width="212" height="3" fill="#b87800" opacity=".7"/>`
  +`<rect x="10" y="164" width="220" height="15" rx="7" fill="#3b3b3b"/><circle cx="224" cy="150" r="16" fill="#fff6b0" opacity=".3"/><ellipse cx="224" cy="150" rx="6" ry="9" fill="#fffbe0"/>`
  +[62,168].map(x=>`<circle cx="${x}" cy="178" r="30" fill="#2b2118"/><circle cx="${x}" cy="180" r="24" fill="#151515"/><circle cx="${x}" cy="180" r="14" fill="url(#mt)"/><circle cx="${x}" cy="180" r="4" fill="#2b2b2b"/>`).join('')
));

add('Апельсин','Апельсин',1,()=>{
  _s=7;let d='';
  for(let i=0;i<150;i++){const a=R()*6.283,q=Math.sqrt(R())*64;d+=`<circle cx="${F(100+C(a)*q)}" cy="${F(110+S(a)*q)}" r="${F(.7+R()*.9)}" fill="#a84a08" opacity=".35"/>`}
  return W(
    rg('or',.35,.3,'#ffd27a','#ff9c1c','#e0650a','#963a05')+rg('lf',.3,.3,'#8be061','#2c8a2a')+sDef('sl',166,168,40,'#ffbf3a','#ee7f0c')+lg('bgo',0,1,'#7fd8c8','#2a9aa8'),
    `<rect width="240" height="240" fill="url(#bgo)"/><ellipse cx="120" cy="220" rx="130" ry="30" fill="#c98c4a" opacity=".55"/>`
    +SH(118,214,92)+`<circle cx="100" cy="110" r="68" fill="url(#or)"/>`+d
    +`<ellipse cx="78" cy="78" rx="22" ry="12" fill="#fff" opacity=".28" transform="rotate(-35 78 78)"/>`
    +`<path d="M100 46C116 28 146 30 152 44C138 58 114 58 100 46Z" fill="url(#lf)"/><path d="M104 46C120 44 134 44 148 44" stroke="#1d6a1d" stroke-width="1.5" fill="none"/><circle cx="100" cy="46" r="5" fill="#6a4a1a"/>`
    +`<ellipse cx="170" cy="208" rx="40" ry="6" fill="url(#shd)"/>`+slice(166,168,40,'sl','#f08a12','#ffe9b0',9)
  );
});

add('Акула','Акула',1,()=>W(
  lg('sk',0,1,'#7d9bb0','#46667f','#2b465c')+lg('sb',0,1,'#f4f8fb','#b7c8d4')+lg('fn',0,1,'#587890','#2b465c')+lg('wt',0,1,'#38b0dc','#0e4e7c'),
  `<rect width="240" height="240" fill="url(#wt)"/>`
  +`<path d="M40 0L90 0L130 240L10 240Z" fill="#fff" opacity=".07"/><path d="M130 0L170 0L230 240L150 240Z" fill="#fff" opacity=".06"/>`
  +`<path d="M104 86C118 60 132 44 146 38C148 58 150 76 152 92Z" fill="url(#fn)"/>`
  +`<path d="M14 128C40 96 100 80 150 90C176 96 192 106 206 90L228 66C224 90 220 108 214 122C222 138 228 150 232 168L204 146C170 160 100 172 60 158C36 150 20 140 14 128Z" fill="url(#sk)"/>`
  +`<path d="M18 130C45 148 100 158 150 150C175 146 195 144 204 146C170 160 100 172 60 158C36 150 22 140 18 130Z" fill="url(#sb)"/>`
  +`<path d="M96 142C92 162 84 176 70 188C100 184 128 168 140 150Z" fill="url(#fn)"/>`
  +`<path d="M74 106Q82 120 76 138M84 104Q92 120 86 138M94 104Q102 120 96 136" stroke="#1d3446" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".7"/>`
  +`<path d="M20 134C40 142 62 146 84 144" stroke="#14232e" stroke-width="2.2" fill="none"/>`
  +[0,1,2,3,4,5].map(i=>`<path d="M${28+i*10} ${137+i*1.1}l4 8l4 -8Z" fill="#fff"/>`).join('')
  +`<circle cx="46" cy="115" r="6" fill="#0a0f14"/><circle cx="44.5" cy="113" r="1.8" fill="#fff"/><circle cx="26" cy="122" r="1.6" fill="#1d3446"/>`
  +`<path d="M60 96C80 88 110 86 140 94" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none" opacity=".25"/>`
  +`<circle cx="22" cy="72" r="5" fill="none" stroke="#fff" stroke-width="1.5" opacity=".6"/><circle cx="34" cy="52" r="3" fill="none" stroke="#fff" stroke-width="1.2" opacity=".6"/><circle cx="18" cy="38" r="2" fill="none" stroke="#fff" stroke-width="1" opacity=".6"/>`
));

add('Ананас','Ананас',1,()=>{
  const lv=[-62,-44,-26,-9,9,26,44,62].map((a,i)=>{
    const r=a*PI/180,L=70+(1-Math.abs(a)/70)*40,tx=120+S(r)*L,ty=100-C(r)*L,mx=120+S(r)*L*.5,my=100-C(r)*L*.5,c=C(r),s=S(r);
    return {a:Math.abs(a),p:`<path d="M${F(120-6*c)} ${F(104-6*s)}Q${F(mx-10*c)} ${F(my-10*s)} ${F(tx)} ${F(ty)}Q${F(mx+10*c)} ${F(my+10*s)} ${F(120+6*c)} ${F(104+6*s)}Z" fill="url(#${i%2?'l1':'l2'})"/>`};
  }).sort((x,y)=>y.a-x.a).map(o=>o.p).join('');
  return W(
    rg('pa',.35,.3,'#ffe070','#f0a81c','#b8690c','#7a3f08')+lg('l1',0,1,'#9fe070','#2f8a2a')+lg('l2',0,1,'#6fc04a','#1f6a22')+rg('pv',.5,.45,'#0000','#0000','#0008')
    +`<pattern id="dm" width="24" height="28" patternUnits="userSpaceOnUse"><path d="M12 0L24 14L12 28L0 14Z" fill="none" stroke="#6f3a08" stroke-width="2"/><circle cx="12" cy="14" r="2.6" fill="#4a2404"/></pattern>`+lg('bgp',0,1,'#ffd88a','#f08a5a'),
    `<rect width="240" height="240" fill="url(#bgp)"/>`+SH(120,226,70)+lv
    +`<ellipse cx="120" cy="162" rx="53" ry="66" fill="url(#pa)"/><ellipse cx="120" cy="162" rx="53" ry="66" fill="url(#dm)" opacity=".85"/><ellipse cx="120" cy="162" rx="53" ry="66" fill="url(#pv)"/>`
    +`<ellipse cx="98" cy="128" rx="10" ry="26" fill="#fff" opacity=".22" transform="rotate(12 98 128)"/>`
  );
});

add('Абрикос','Абрикос',1,()=>W(
  rg('ab',.32,.28,'#ffe58f','#ffb540','#f08a2c','#c24e18')+rg('bl',.8,.7,'#e0302a99','#e0302a00')+rg('fl',.5,.4,'#ffd070','#f59a2a')+rg('pt',.35,.3,'#c89868','#8a5a30','#5a3418')+rg('lf',.3,.3,'#8be061','#2c8a2a')+lg('bga',0,1,'#9bdc8a','#3d9a5a'),
  `<rect width="240" height="240" fill="url(#bga)"/>`+SH(96,208,60)+SH(172,208,46)
  +`<circle cx="94" cy="130" r="64" fill="url(#ab)"/><circle cx="94" cy="130" r="64" fill="url(#bl)"/>`
  +`<path d="M94 68C82 104 82 156 98 192" stroke="#b8481a" stroke-width="2.4" fill="none" opacity=".55"/><path d="M98 70C88 106 88 154 102 190" stroke="#ffe6a8" stroke-width="1.6" fill="none" opacity=".5"/>`
  +`<ellipse cx="68" cy="100" rx="18" ry="10" fill="#fff" opacity=".35" transform="rotate(-40 68 100)"/>`
  +`<path d="M94 70C110 54 134 58 138 68C124 80 106 80 94 70Z" fill="url(#lf)"/><path d="M94 68L92 56" stroke="#5a3d1a" stroke-width="4" stroke-linecap="round"/>`
  +`<circle cx="172" cy="162" r="42" fill="#f08a2c"/><circle cx="172" cy="162" r="37" fill="url(#fl)"/><ellipse cx="172" cy="162" rx="15" ry="20" fill="#6a3c1c" opacity=".35"/><ellipse cx="172" cy="162" rx="12" ry="17" fill="url(#pt)"/>`
  +`<path d="M166 150Q172 146 178 150M164 160Q172 154 180 160M166 172Q172 168 178 172" stroke="#4a2a12" stroke-width="1.2" fill="none" opacity=".6"/>`
));

add('Огірок','Огурец',1,()=>{
  _s=3;let b='';
  for(let i=0;i<70;i++){b+=`<circle cx="${F(40+R()*170)}" cy="${F(104+R()*40)}" r="${F(1+R()*1.4)}" fill="#d7efb0" opacity=".55"/>`}
  let sd='';for(let i=0;i<8;i++){const a=i*.785;sd+=`<ellipse cx="${F(172+C(a)*12)}" cy="${F(182+S(a)*12)}" rx="3.4" ry="1.7" fill="#f5f0c0" transform="rotate(${F(a*57.3)} ${F(172+C(a)*12)} ${F(182+S(a)*12)})"/>`}
  return W(
    lg('cu',0,1,'#b9e27d','#4a9a26','#1f5c12')+rg('cf',.4,.35,'#e9f7c8','#b8dc84','#7ab04a')+lg('bgc',0,1,'#ffd66b','#f2994a'),
    `<rect width="240" height="240" fill="url(#bgc)"/>`+SH(118,200,96)
    +`<g transform="rotate(-22 120 110)"><rect x="22" y="86" width="196" height="54" rx="27" fill="url(#cu)"/>`
    +`<path d="M40 100C100 96 160 96 206 102M36 114C100 110 170 110 212 114M40 128C100 126 160 126 206 124" stroke="#d6efa6" stroke-width="2.2" fill="none" opacity=".45"/>`
    +b+`<path d="M44 94C100 88 170 88 204 96" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".28" fill="none"/>`
    +`<path d="M20 108Q14 112 20 120L28 118L28 110Z" fill="#6a7a2a"/><circle cx="216" cy="112" r="3" fill="#6a4a1a"/></g>`
    +`<ellipse cx="172" cy="212" rx="34" ry="5" fill="url(#shd)"/><circle cx="172" cy="182" r="34" fill="#2f7a1c"/><circle cx="172" cy="182" r="30" fill="#cfe9a0"/><circle cx="172" cy="182" r="25" fill="url(#cf)"/>`+sd
  );
});
