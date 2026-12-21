'use strict';
// ---------- ПРИГОЛОСНІ: 13-18 ----------
add('Банан','Банан',0,()=>{
  _s=5;let fr='';
  for(let i=0;i<26;i++){fr+=`<circle cx="${F(70+R()*110)}" cy="${F(110+R()*50)}" r="${F(.8+R()*1.2)}" fill="#7a5a10" opacity=".45"/>`}
  const ban=(tr,id)=>`<g transform="${tr}"><path d="M44 52C38 120 90 188 176 168C196 163 208 150 206 142C150 168 96 130 80 52Z" fill="url(#${id})"/><path d="M56 60C56 118 100 160 190 156" stroke="#c99400" stroke-width="2" fill="none" opacity=".7"/><path d="M68 56C70 108 106 142 184 150" stroke="#fff6a0" stroke-width="2" fill="none" opacity=".5"/><path d="M44 52L48 34L78 36L80 52Z" fill="#7a6a1c"/><circle cx="206" cy="143" r="4" fill="#3a2a08"/></g>`;
  return W(
    lg('b1',1,1,'#fff08a','#f6cf1c','#c99a08')+lg('b2',1,1,'#ffe46a','#e8b416','#a87a06')+lg('bgb',0,1,'#8fe0e8','#3aa0c8'),
    `<rect width="240" height="240" fill="url(#bgb)"/><ellipse cx="120" cy="214" rx="120" ry="26" fill="#d8a85a" opacity=".6"/>`+SH(130,206,92)
    +ban('translate(30 -4) rotate(10 120 120)','b2')+ban('translate(-14 6) rotate(-6 120 120)','b1')+`<g transform="translate(-14 6) rotate(-6 120 120)">${fr}</g>`
  );
});

add('Ключ','Ключ',0,()=>{
  const key=`<path fill-rule="evenodd" d="M26 120a34 34 0 1 0 68 0a34 34 0 1 0 -68 0M44 120a16 16 0 1 0 32 0a16 16 0 1 0 -32 0" fill="url(#gd)"/><circle cx="60" cy="120" r="26" fill="none" stroke="#7a4a08" stroke-width="2" opacity=".5"/><rect x="92" y="113" width="118" height="14" rx="5" fill="url(#gd)"/><rect x="98" y="108" width="8" height="24" rx="3" fill="url(#gd)"/><rect x="112" y="109" width="8" height="22" rx="3" fill="url(#gd)"/><path d="M170 127h12v24h-12zM190 127h18v14h-18z" fill="url(#gd)"/><path d="M40 98Q60 86 82 98" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none" opacity=".6"/><path d="M120 116H206" stroke="#fff" stroke-width="2" opacity=".6"/>`;
  return W(
    lg('gd',0,1,'#fff0a0','#e2ae2c','#8a5a0c')+rg('bgk2',.5,.4,'#6a3ca0','#2a1658'),
    `<rect width="240" height="240" fill="url(#bgk2)"/><g opacity=".18">${[0,1,2,3,4].map(i=>`<circle cx="${30+i*45}" cy="${40+(i%2)*150}" r="${10+i*3}" fill="none" stroke="#ffd869" stroke-width="2"/>`).join('')}</g>`
    +`<g transform="translate(8 12) rotate(-32 120 120)" opacity=".3" fill="#000">${key.replace(/url\(#gd\)/g,'#000')}</g><g transform="rotate(-32 120 120)">${key}</g>`
  );
});

add('Гриб','Гриб',0,()=>{
  _s=9;let bl='';
  for(let i=0;i<26;i++){const x=40+i*7,h=14+R()*26;bl+=`<path d="M${x} 218Q${F(x+R()*8-4)} ${F(218-h*.6)} ${F(x+R()*14-7)} ${F(218-h)}" stroke="${i%2?'#3a9a3a':'#5ab84a'}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`}
  return W(
    rg('cp',.4,.25,'#e0a06a','#a65a26','#6b3414')+lg('sm',1,0,'#d8c89a','#f6ecd2','#b9a878')+lg('bgg',0,1,'#8fd0f0','#e8f6c8'),
    `<rect width="240" height="240" fill="url(#bgg)"/><ellipse cx="120" cy="222" rx="130" ry="24" fill="#4a8a3a"/>`+SH(122,218,78)
    +`<path d="M96 132C86 170 80 200 70 216L180 216C166 198 160 168 150 132Z" fill="url(#sm)"/><path d="M104 140C100 170 98 196 94 212" stroke="#fff" stroke-width="3" opacity=".35" fill="none"/>`
    +`<ellipse cx="122" cy="128" rx="82" ry="13" fill="#e8d3a0"/><ellipse cx="122" cy="130" rx="78" ry="9" fill="#c2a46a" opacity=".6"/>`
    +`<path d="M40 124C40 56 90 30 124 30C164 30 206 62 204 124C170 138 80 138 40 124Z" fill="url(#cp)"/>`
    +`<ellipse cx="90" cy="66" rx="22" ry="10" fill="#fff" opacity=".28" transform="rotate(-25 90 66)"/><ellipse cx="150" cy="58" rx="14" ry="6" fill="#f6d0a0" opacity=".35" transform="rotate(15 150 58)"/>`
    +`<path d="M56 112C90 124 160 124 190 110" stroke="#4a220c" stroke-width="2" fill="none" opacity=".4"/>`
    +bl+`<ellipse cx="46" cy="204" rx="16" ry="6" fill="#2f7a2a"/>`
  );
});

add('Лимон','Лимон',0,()=>{
  _s=4;let d='';
  for(let i=0;i<90;i++){const a=R()*6.283,q=Math.sqrt(R())*.9;d+=`<circle cx="${F(104+C(a)*q*72)}" cy="${F(96+S(a)*q*44)}" r="${F(.6+R()*.8)}" fill="#a87a00" opacity=".35"/>`}
  return W(
    rg('lm',.35,.3,'#fffbb0','#f8dc2a','#d8a80e','#9a6e04')+rg('lf',.3,.3,'#8be061','#2c8a2a')+sDef('ls',162,172,38,'#fff6b0','#f3d63a')+lg('bgl',0,1,'#9fe0b0','#4aa88a'),
    `<rect width="240" height="240" fill="url(#bgl)"/><ellipse cx="120" cy="218" rx="130" ry="24" fill="#2f7a6a" opacity=".5"/>`+SH(108,160,84)
    +`<path d="M22 100Q30 94 40 92C52 66 90 52 120 54C154 56 182 72 190 94Q202 98 208 104Q202 110 190 114C180 138 152 148 120 148C88 148 56 138 42 112Q30 110 22 100Z" fill="url(#lm)"/>`
    +d+`<ellipse cx="78" cy="78" rx="20" ry="8" fill="#fff" opacity=".4" transform="rotate(-25 78 78)"/>`
    +`<path d="M120 54C130 34 160 30 168 40C158 56 136 60 120 54Z" fill="url(#lf)"/><path d="M122 52L160 40" stroke="#1d6a1d" stroke-width="1.4"/>`
    +`<ellipse cx="164" cy="212" rx="38" ry="5" fill="url(#shd)"/>`+slice(162,172,38,'ls','#f2d11a','#fff6c8',8)
  );
});

add("М'яч",'Мяч',0,()=>{
  const cp=pent(120,118,25,-PI/2);let sm='',ot='';
  for(let k=0;k<5;k++){
    const ang=-PI/2+k*1.2566+.6283,ox=120+C(ang)*84,oy=118+S(ang)*84;
    ot+=`<polygon points="${pts(pent(ox,oy,27,ang+PI))}" fill="#1a1a1f"/>`;
    const va=-PI/2+k*1.2566,ex=120+C(va)*58,ey=118+S(va)*58;
    sm+=`<path d="M${F(120+C(va)*25)} ${F(118+S(va)*25)}L${F(ex)} ${F(ey)}" stroke="#2a2a30" stroke-width="2.6"/>`;
    [ -1.2566/2, 1.2566/2 ].forEach(o=>{const na=va+o,nx=120+C(na)*58,ny=118+S(na)*58;sm+=`<path d="M${F(ex)} ${F(ey)}L${F(nx)} ${F(ny)}" stroke="#2a2a30" stroke-width="2.6"/>`});
  }
  return W(
    rg('fb',.36,.3,'#ffffff','#e8e8ec','#a4a4ae')+rg('sp',.36,.3,'#ffffff00','#00000000','#00000099')+lg('bgf',0,1,'#58c85a','#1f7a34'),
    `<rect width="240" height="240" fill="url(#bgf)"/><g opacity=".2">${[0,1,2,3,4,5].map(i=>`<rect x="0" y="${i*40}" width="240" height="20" fill="#fff"/>`).join('')}</g>`
    +SH(122,210,82)+`<clipPath id="bc"><circle cx="120" cy="118" r="86"/></clipPath><circle cx="120" cy="118" r="86" fill="url(#fb)"/>`
    +`<g clip-path="url(#bc)">${sm}<polygon points="${pts(cp)}" fill="#1a1a1f"/>${ot}</g>`
    +`<circle cx="120" cy="118" r="86" fill="url(#sp)"/><ellipse cx="86" cy="70" rx="26" ry="14" fill="#fff" opacity=".45" transform="rotate(-35 86 70)"/>`
  );
});

add('Дім','Дом',0,()=>{
  let rf='';
  return W(
    lg('sk3',0,1,'#78c8f4','#fdf0c0')+lg('gr',0,1,'#6cc858','#2f8a3a')+lg('wl',0,1,'#6aa0e8','#2a5aa8')+lg('dr',1,0,'#b8742e','#7a4418')+lg('rfg',0,1,'#c8483a','#7a2216')
    +`<pattern id="br" width="24" height="12" patternUnits="userSpaceOnUse"><rect width="24" height="12" fill="#c06040"/><path d="M0 .6H24M0 6.6H24M6 .6V6.6M18 6.6V12.6" stroke="#e8c4a0" stroke-width="1.2"/></pattern>`
    +`<pattern id="rt" width="16" height="10" patternUnits="userSpaceOnUse"><rect width="16" height="10" fill="#a43a2a"/><path d="M0 10Q8 2 16 10" fill="#c85040" stroke="#5e1a10" stroke-width="1"/></pattern>`,
    `<rect width="240" height="240" fill="url(#sk3)"/><circle cx="40" cy="40" r="14" fill="#fff6a0" opacity=".9"/>`
    +`<ellipse cx="190" cy="40" rx="30" ry="9" fill="#fff" opacity=".7"/><ellipse cx="170" cy="46" rx="20" ry="7" fill="#fff" opacity=".7"/>`
    +`<rect y="172" width="240" height="68" fill="url(#gr)"/><path d="M104 240L112 180H136L146 240Z" fill="#d8b878"/>`
    +`<circle cx="204" cy="150" r="22" fill="#2f8a3a"/><circle cx="216" cy="162" r="18" fill="#3a9a46"/><rect x="204" y="160" width="6" height="22" fill="#6a4420"/>`
    +`<rect x="152" y="56" width="20" height="44" fill="url(#br)" stroke="#6a2a18" stroke-width="2"/><rect x="148" y="52" width="28" height="8" fill="#8a3a28"/>`
    +[0,1,2].map(i=>`<circle cx="${160+i*8}" cy="${42-i*14}" r="${7+i*4}" fill="#cfd6dc" opacity="${.65-i*.18}"/>`).join('')
    +`<rect x="52" y="112" width="136" height="68" fill="url(#br)" stroke="#6a2a18" stroke-width="2"/>`
    +`<path d="M36 118L120 52L204 118Z" fill="url(#rt)" stroke="#5e1a10" stroke-width="3"/><path d="M36 118L120 52L204 118" fill="none" stroke="#e86a50" stroke-width="2" opacity=".6"/>`
    +`<circle cx="120" cy="92" r="11" fill="#f6d890" stroke="#5e3a18" stroke-width="3"/><circle cx="120" cy="92" r="7" fill="url(#wl)"/>`
    +`<rect x="108" y="130" width="26" height="50" rx="3" fill="url(#dr)" stroke="#4a2a0c" stroke-width="2"/><circle cx="128" cy="156" r="2.4" fill="#ffd84a"/>`
    +[[62,128],[148,128]].map(w=>`<rect x="${w[0]-4}" y="${w[1]-4}" width="38" height="36" fill="#f3c46a" stroke="#8a5a1a" stroke-width="2"/><rect x="${w[0]}" y="${w[1]}" width="30" height="28" fill="url(#wl)"/><path d="M${w[0]+15} ${w[1]}V${w[1]+28}M${w[0]} ${w[1]+14}H${w[0]+30}" stroke="#f3c46a" stroke-width="2"/><path d="M${w[0]+3} ${w[1]+24}L${w[0]+14} ${w[1]+3}H${w[0]+22}L${w[0]+9} ${w[1]+24}Z" fill="#fff" opacity=".3"/>`).join('')
    +`<ellipse cx="68" cy="182" rx="12" ry="8" fill="#2f8a3a"/><ellipse cx="170" cy="184" rx="14" ry="9" fill="#2f8a3a"/>`
    +[[60,186,'#ff5a7a'],[74,188,'#ffd23a'],[164,188,'#ff7a3a'],[178,186,'#ff5a7a']].map(f=>`<circle cx="${f[0]}" cy="${f[1]}" r="3.4" fill="${f[2]}"/>`).join('')
  );
});
