'use strict';
// Живий фон: сонячний луг із вітряком, хмарами, птахами, метеликами, травою та пилком.
const Scene=(()=>{
  const cv=document.getElementById('bg'),g=cv.getContext('2d');
  let w=0,h=0,dpr=1;
  const rnd=(a,b)=>a+Math.random()*(b-a);
  const clouds=[...Array(7)].map((_,i)=>({x:Math.random(),y:.05+Math.random()*.26,s:.55+Math.random()*.9,v:.004+Math.random()*.008}));
  const birds=[...Array(4)].map(()=>({x:Math.random(),y:.12+Math.random()*.2,v:.02+Math.random()*.02,p:Math.random()*6}));
  const flies=[...Array(5)].map(()=>({x:Math.random(),y:.72+Math.random()*.2,p:Math.random()*9,c:['#ff7aa8','#ffc23a','#6ac8ff','#ff9a3a','#c88aff'][Math.floor(Math.random()*5)]}));
  const pol=[...Array(46)].map(()=>({x:Math.random(),y:Math.random(),v:rnd(.004,.012),p:Math.random()*9,r:rnd(1,2.6)}));
  let flowers=[];
  const ridge=(base,amp,f1,f2,ph,x)=>base+Math.sin(x*f1+ph)*amp+Math.sin(x*f2+ph*2.3)*amp*.45;
  function build(){
    flowers=[];const n=Math.floor(w/46);
    for(let i=0;i<n;i++)flowers.push({x:(i+Math.random())*46,y:h*(.86+Math.random()*.12),c:['#ff5a8a','#ffd23a','#ff8a3a','#c06aff','#ff6a6a','#ffe86a'][Math.floor(Math.random()*6)],s:.8+Math.random()*.8,p:Math.random()*9});
  }
  function resize(){
    dpr=Math.min(2,window.devicePixelRatio||1);w=innerWidth;h=innerHeight;
    cv.width=w*dpr;cv.height=h*dpr;g.setTransform(dpr,0,0,dpr,0,0);build();
  }
  function cloud(c,t){
    const x=((c.x+t*c.v)%1.3-.15)*w,y=c.y*h,s=c.s*h*.07;
    const gr=g.createRadialGradient(x,y-s*.4,s*.2,x,y,s*2.2);gr.addColorStop(0,'rgba(255,255,255,.97)');gr.addColorStop(1,'rgba(205,230,250,.9)');
    g.fillStyle=gr;g.beginPath();
    [[0,0,1],[1,.2,.8],[-1,.25,.75],[.5,-.5,.8],[-.5,-.35,.7],[1.8,.4,.55],[-1.8,.4,.55]].forEach(p=>{g.moveTo(x+p[0]*s*1.1+s*p[2],y+p[1]*s);g.arc(x+p[0]*s*1.1,y+p[1]*s,s*p[2],0,6.2832)});
    g.fill();
  }
  function windmill(x,y,sz,t){
    g.fillStyle='#8a5a3a';g.beginPath();g.moveTo(x-sz*.16,y);g.lineTo(x-sz*.09,y-sz*.9);g.lineTo(x+sz*.09,y-sz*.9);g.lineTo(x+sz*.16,y);g.fill();
    g.fillStyle='#b8452e';g.beginPath();g.moveTo(x-sz*.12,y-sz*.9);g.lineTo(x,y-sz*1.1);g.lineTo(x+sz*.12,y-sz*.9);g.fill();
    g.save();g.translate(x,y-sz*.88);g.rotate(t*.5);
    for(let i=0;i<4;i++){g.rotate(1.5708);g.fillStyle='#5a3a22';g.fillRect(-sz*.02,0,sz*.04,sz*.62);g.fillStyle='#f3e4c0';g.fillRect(sz*.02,sz*.1,sz*.13,sz*.5);g.strokeStyle='#8a6a42';g.lineWidth=1;g.strokeRect(sz*.02,sz*.1,sz*.13,sz*.5)}
    g.restore();g.fillStyle='#3a2410';g.beginPath();g.arc(x,y-sz*.88,sz*.04,0,6.2832);g.fill();
  }
  function frame(ms){
    const t=ms/1000;
    let gr=g.createLinearGradient(0,0,0,h*.72);gr.addColorStop(0,'#3aa8ee');gr.addColorStop(.55,'#9edcf8');gr.addColorStop(1,'#fdf0c4');
    g.fillStyle=gr;g.fillRect(0,0,w,h);
    // сонце
    const sx=w*.12,sy=h*.17,sr=h*.065;
    const sg=g.createRadialGradient(sx,sy,sr*.5,sx,sy,sr*4);sg.addColorStop(0,'rgba(255,240,150,.8)');sg.addColorStop(1,'rgba(255,240,150,0)');
    g.fillStyle=sg;g.fillRect(0,0,w*.5,h*.6);
    g.save();g.translate(sx,sy);g.rotate(t*.12);g.fillStyle='rgba(255,226,110,.55)';
    for(let i=0;i<14;i++){g.rotate(.4488);g.beginPath();g.moveTo(sr*1.2,-sr*.1);g.lineTo(sr*2.1,0);g.lineTo(sr*1.2,sr*.1);g.fill()}g.restore();
    const sd=g.createRadialGradient(sx-sr*.3,sy-sr*.3,sr*.1,sx,sy,sr);sd.addColorStop(0,'#fffbd0');sd.addColorStop(1,'#ffc93a');g.fillStyle=sd;g.beginPath();g.arc(sx,sy,sr,0,6.2832);g.fill();
    clouds.forEach(c=>cloud(c,t));
    // гори
    g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=10)g.lineTo(x,ridge(h*.55,h*.09,.004,.011,1,x));g.lineTo(w,h);
    gr=g.createLinearGradient(0,h*.42,0,h*.7);gr.addColorStop(0,'#8aa6e0');gr.addColorStop(1,'#cfe0f6');g.fillStyle=gr;g.fill();
    // пагорби
    g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=10)g.lineTo(x,ridge(h*.66,h*.045,.0055,.013,3,x));g.lineTo(w,h);
    gr=g.createLinearGradient(0,h*.58,0,h*.8);gr.addColorStop(0,'#7ad88a');gr.addColorStop(1,'#46b96a');g.fillStyle=gr;g.fill();
    const wx=w*.78;windmill(wx,ridge(h*.66,h*.045,.0055,.013,3,wx)+4,h*.2,t);
    g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=10)g.lineTo(x,ridge(h*.78,h*.035,.0042,.01,5,x));g.lineTo(w,h);
    gr=g.createLinearGradient(0,h*.72,0,h);gr.addColorStop(0,'#58c860');gr.addColorStop(1,'#237a3a');g.fillStyle=gr;g.fill();
    // птахи
    g.strokeStyle='#2a3a58';g.lineWidth=2;g.lineCap='round';
    birds.forEach(b=>{const x=((b.x+t*b.v)%1.2-.1)*w,y=b.y*h+Math.sin(t+b.p)*8,f=Math.sin(t*7+b.p)*7;g.beginPath();g.moveTo(x-12,y-f);g.quadraticCurveTo(x-5,y-f-5,x,y);g.quadraticCurveTo(x+5,y-f-5,x+12,y-f);g.stroke()});
    // трава
    for(let x=0;x<w;x+=7){
      const hh=h*(.035+.03*((x*7.13)%1)),yb=h*(.88+.12*((x*3.7)%1)),sw=Math.sin(t*1.7+x*.04)*h*.012;
      g.strokeStyle=((x/7)|0)%3?'#2f9a46':'#58c05a';g.lineWidth=2.4;g.beginPath();g.moveTo(x,h);g.quadraticCurveTo(x+sw*.3,h-hh*.6,x+sw,h-hh);g.stroke();
    }
    // квіти
    flowers.forEach(f=>{
      const sw=Math.sin(t*1.6+f.p)*5,r=9*f.s*(h/800+.4),x=f.x+sw,y=f.y-r*3.2;
      g.strokeStyle='#2a8a3a';g.lineWidth=3;g.beginPath();g.moveTo(f.x,h);g.quadraticCurveTo(f.x,f.y,x,y);g.stroke();
      g.fillStyle=f.c;for(let i=0;i<6;i++){const a=i*1.0472+t*.2;g.beginPath();g.arc(x+C(a)*r,y+S(a)*r,r*.62,0,6.2832);g.fill()}
      g.fillStyle='#ffb400';g.beginPath();g.arc(x,y,r*.55,0,6.2832);g.fill();
    });
    // метелики
    flies.forEach(b=>{
      const x=(b.x*w+Math.sin(t*.6+b.p)*w*.12+w)%w,y=b.y*h+Math.sin(t*1.3+b.p*2)*h*.06,fl=Math.abs(Math.sin(t*9+b.p)),sz=h*.016;
      g.fillStyle=b.c;g.beginPath();g.ellipse(x-sz*.6*fl,y,sz*fl+1,sz*.9,-.4,0,6.2832);g.ellipse(x+sz*.6*fl,y,sz*fl+1,sz*.9,.4,0,6.2832);g.fill();
      g.fillStyle='#2a1a10';g.fillRect(x-1,y-sz*.6,2,sz*1.2);
    });
    // пилок
    g.fillStyle='rgba(255,250,200,.75)';
    pol.forEach(p=>{const x=((p.x+t*p.v)%1)*w+Math.sin(t+p.p)*14,y=((p.y-t*p.v*.5)%1+1)%1*h;g.beginPath();g.arc(x,y,p.r,0,6.2832);g.fill()});
    requestAnimationFrame(frame);
  }
  addEventListener('resize',resize);resize();requestAnimationFrame(frame);
  return{};
})();
