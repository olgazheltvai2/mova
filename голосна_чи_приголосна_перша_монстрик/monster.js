'use strict';
// Кумедний монстрик: хутряне тіло, великі очі, різні пози (спокій / співає / знизує плечима / «ні»).
const MON=(()=>{
  const body='#7c57db';
  const hand=(x,y,rot)=>`<g transform="rotate(${rot} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="24" ry="22" fill="url(#mb)" filter="url(#fur)"/>${[-14,0,14].map(d=>`<circle cx="${x+d}" cy="${y-17}" r="8.5" fill="url(#mb)"/>`).join('')}<path d="M${x-7} ${y-12}v10M${x+7} ${y-12}v10" stroke="#4b2aa6" stroke-width="2" opacity=".5"/></g>`;
  const arm=(side)=>{
    const t=side?'translate(420 0) scale(-1 1)':'';
    return `<g transform="${t}"><g class="arm" style="transform-origin:112px 296px;transform-box:view-box">
      <g class="v v-hang"><path d="M114 292Q62 326 70 392" stroke="url(#mb)" stroke-width="38" stroke-linecap="round" fill="none" filter="url(#fur)"/>${hand(70,404,8)}</g>
      <g class="v v-up"><path d="M114 292Q46 280 56 204" stroke="url(#mb)" stroke-width="38" stroke-linecap="round" fill="none" filter="url(#fur)"/>${hand(56,190,-8)}</g>
      <g class="v v-shrug"><path d="M114 306Q58 344 44 300" stroke="url(#mb)" stroke-width="38" stroke-linecap="round" fill="none" filter="url(#fur)"/>${hand(42,286,-14)}</g>
    </g></g>`;
  };
  const eye=(cx,id)=>`<g class="eyes v v-open"><circle cx="${cx}" cy="236" r="38" fill="url(#ew)" stroke="#3a1f86" stroke-width="3"/>
      <g id="${id}" class="pup"><circle cx="${cx}" cy="238" r="23" fill="url(#ir)"/><circle cx="${cx}" cy="238" r="12" fill="#150a2e"/><circle cx="${cx-8}" cy="229" r="6.5" fill="#fff"/><circle cx="${cx+9}" cy="247" r="3" fill="#fff" opacity=".8"/></g>
      <ellipse class="lid" cx="${cx}" cy="236" rx="39" ry="39" fill="${body}" style="transform-origin:${cx}px 197px;transform-box:view-box"/></g>
    <path class="v v-closed" d="M${cx-30} 244Q${cx} 204 ${cx+30} 244" stroke="#1b0d44" stroke-width="9" stroke-linecap="round" fill="none"/>`;
  let fur='';
  for(let i=0;i<22;i++){const a=i*2.4,r=40+(i*37)%92;fur+=`<circle cx="${F(210+Math.cos(a)*r*.9)}" cy="${F(305+Math.sin(a)*r*1.05)}" r="${6+(i*5)%9}" fill="#5a37b8" opacity=".32"/>`}
  const svg=`<svg id="mon" data-s="idle" viewBox="0 0 420 480" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="mb" cx=".35" cy=".25" r=".9"><stop offset="0" stop-color="#b79cff"/><stop offset=".5" stop-color="#7c57db"/><stop offset="1" stop-color="#4b2aa6"/></radialGradient>
    <radialGradient id="bl" cx=".5" cy=".35" r=".8"><stop offset="0" stop-color="#f2e8ff"/><stop offset="1" stop-color="#c0a4f4"/></radialGradient>
    <radialGradient id="ew" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".8" stop-color="#eef0ff"/><stop offset="1" stop-color="#b9b4e8"/></radialGradient>
    <radialGradient id="ir" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#7affd8"/><stop offset="1" stop-color="#1a9aa0"/></radialGradient>
    <linearGradient id="hn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe680"/><stop offset="1" stop-color="#e8861c"/></linearGradient>
    <radialGradient id="shm" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="rgba(0,0,0,.45)"/><stop offset="1" stop-color="rgba(0,0,0,0)"/></radialGradient>
    <clipPath id="mc"><path d="M158 288C170 350 250 350 262 288C230 300 190 300 158 288Z"/></clipPath>
    <clipPath id="mc2"><ellipse cx="210" cy="312" rx="36" ry="42"/></clipPath>
    <filter id="fur" x="-15%" y="-15%" width="130%" height="130%">
      <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="3" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="9" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="8" result="n2"/>
      <feColorMatrix in="n2" type="matrix" values="0 0 0 0 .1  0 0 0 0 .02  0 0 0 0 .3  0 0 0 -1 .6" result="gr"/>
      <feComposite in="gr" in2="d" operator="in" result="g2"/>
      <feMerge><feMergeNode in="d"/><feMergeNode in="g2"/></feMerge>
    </filter>
  </defs>
  <ellipse cx="210" cy="456" rx="150" ry="16" fill="url(#shm)"/>
  <g id="mg">
    <path d="M150 176Q140 124 166 100Q172 142 186 176Z" fill="url(#hn)"/><path d="M270 176Q280 124 254 100Q248 142 234 176Z" fill="url(#hn)"/>
    <ellipse cx="96" cy="212" rx="28" ry="36" fill="url(#mb)" filter="url(#fur)" transform="rotate(-18 96 212)"/><ellipse cx="96" cy="214" rx="14" ry="22" fill="#ff9ec8" opacity=".7" transform="rotate(-18 96 212)"/>
    <ellipse cx="324" cy="212" rx="28" ry="36" fill="url(#mb)" filter="url(#fur)" transform="rotate(18 324 212)"/><ellipse cx="324" cy="214" rx="14" ry="22" fill="#ff9ec8" opacity=".7" transform="rotate(18 324 212)"/>
    <g id="bd"><ellipse cx="210" cy="302" rx="134" ry="152" fill="url(#mb)" filter="url(#fur)"/>${fur}
      <ellipse cx="210" cy="352" rx="84" ry="96" fill="url(#bl)" filter="url(#fur)"/>
      <path d="M150 360Q176 380 200 366M222 380Q246 392 268 372" stroke="#8a64e0" stroke-width="4" fill="none" stroke-linecap="round" opacity=".35"/></g>
    <g id="ft"><ellipse cx="148" cy="446" rx="52" ry="22" fill="#5a37b8" filter="url(#fur)"/><ellipse cx="272" cy="446" rx="52" ry="22" fill="#5a37b8" filter="url(#fur)"/>
      ${[118,142,166,254,278,302].map(x=>`<circle cx="${x}" cy="${x<210?458:458}" r="10" fill="#7c57db"/>`).join('')}</g>
    <g id="arms">${arm(0)}${arm(1)}</g>
    <g id="hd">
      <ellipse cx="120" cy="292" rx="18" ry="13" fill="#ff7aa8" opacity=".5"/><ellipse cx="300" cy="292" rx="18" ry="13" fill="#ff7aa8" opacity=".5"/>
      ${eye(162,'pl')}${eye(258,'pr')}
      <g class="brows"><path class="br l" d="M124 190Q162 168 198 190" stroke="#2a1470" stroke-width="10" stroke-linecap="round" fill="none"/><path class="br r" d="M222 190Q258 168 296 190" stroke="#2a1470" stroke-width="10" stroke-linecap="round" fill="none"/></g>
      <ellipse cx="210" cy="272" rx="11" ry="8" fill="#2a1470"/><ellipse cx="207" cy="269" rx="3.4" ry="2" fill="#fff" opacity=".6"/>
      <g class="v v-idlem"><path d="M158 288C170 350 250 350 262 288C230 300 190 300 158 288Z" fill="#3a0c2a"/>
        <g clip-path="url(#mc)"><ellipse cx="210" cy="338" rx="26" ry="14" fill="#ff6f8f"/><rect x="190" y="290" width="19" height="20" rx="5" fill="#fff"/><rect x="211" y="290" width="19" height="20" rx="5" fill="#fff"/></g></g>
      <g class="v v-singm"><g class="mo"><ellipse cx="210" cy="316" rx="38" ry="42" fill="#3a0c2a"/><g clip-path="url(#mc2)"><ellipse cx="210" cy="348" rx="28" ry="16" fill="#ff6f8f"/><rect x="186" y="272" width="48" height="12" rx="5" fill="#fff"/></g></g></g>
      <path class="v v-shrugm" d="M166 318C190 304 222 304 254 324" stroke="#2a0a22" stroke-width="9" stroke-linecap="round" fill="none"/>
      <path class="v v-nom" d="M170 334Q210 302 250 334" stroke="#2a0a22" stroke-width="9" stroke-linecap="round" fill="none"/>
      <path class="v v-drop" d="M330 150Q316 176 330 184Q344 176 330 150Z" fill="#5ac8ff" stroke="#2a8ad0" stroke-width="2"/>
    </g>
  </g></svg>`;
  return svg;
})();
