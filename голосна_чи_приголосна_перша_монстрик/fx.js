'use strict';
// Святкові ефекти: конфетті, салюти, кульки, веселка, фонтан іскор, бульбашки, пелюстки, пил.
const FX=(()=>{
  const cv=document.getElementById('fx'),g=cv.getContext('2d');
  let w=0,h=0,dpr=1,ps=[],run=false,rb=null;
  const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];
  const COL=['#ff4a6a','#ffd23a','#3ad0ff','#7a5aff','#46e07a','#ff8a2a','#ff7ad0'];
  function resize(){dpr=Math.min(2,window.devicePixelRatio||1);w=innerWidth;h=innerHeight;cv.width=w*dpr;cv.height=h*dpr;g.setTransform(dpr,0,0,dpr,0,0)}
  addEventListener('resize',resize);resize();
  const add=p=>{ps.push(Object.assign({x:0,y:0,vx:0,vy:0,ay:0,life:0,max:2,sz:6,rot:0,vr:0,col:'#fff',k:'conf'},p));if(!run){run=true;last=performance.now();requestAnimationFrame(loop)}};
  const star=(x,y,r,rot)=>{g.beginPath();for(let i=0;i<8;i++){const a=rot+i*.7854,rr=i%2?r*.28:r;g.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}g.closePath();g.fill()};
  let last=0;
  function loop(now){
    const dt=Math.min(.05,(now-last)/1000);last=now;
    g.clearRect(0,0,w,h);
    if(rb){rb.t+=dt;const p=Math.min(1,rb.t/1.1),fade=rb.t>2.6?Math.max(0,1-(rb.t-2.6)/.9):1;
      g.globalAlpha=.9*fade;g.lineCap='butt';const cx=w*.5,cy=h*.88,R0=h*.62,bw=h*.028;
      ['#ff3a3a','#ff8a2a','#ffe03a','#46d46a','#3ab4ff','#4a5aff','#a050ff'].forEach((c,i)=>{g.strokeStyle=c;g.lineWidth=bw+1;g.beginPath();g.arc(cx,cy,R0-i*bw,Math.PI,Math.PI+Math.PI*p);g.stroke()});
      g.globalAlpha=1;if(rb.t>3.5)rb=null}
    ps=ps.filter(p=>{
      p.life+=dt;if(p.life>p.max)return false;
      if(p.k==='rocket'){p.y+=p.vy*dt;if(p.y<=p.ty){burst(p.x,p.y);return false}g.fillStyle='#ffe9a0';g.beginPath();g.arc(p.x,p.y,3,0,6.2832);g.fill();add({k:'spark',x:p.x,y:p.y+4,vx:rnd(-10,10),vy:rnd(20,60),ay:60,max:.5,sz:2.4,col:'#ffb84a'});return true}
      p.vy+=p.ay*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.rot+=p.vr*dt;
      const a=Math.max(0,1-p.life/p.max);
      if(p.k==='conf'){g.save();g.translate(p.x,p.y);g.rotate(p.rot);g.scale(1,Math.cos(p.life*8+p.sz));g.fillStyle=p.col;g.fillRect(-p.sz,-p.sz*.5,p.sz*2,p.sz);g.restore()}
      else if(p.k==='spark'){g.globalAlpha=a;g.fillStyle=p.col;star(p.x,p.y,p.sz*(.6+a*.6),p.rot);g.globalAlpha=1}
      else if(p.k==='ball'){p.x+=Math.sin(p.life*2+p.sz)*.6;
        g.strokeStyle='rgba(60,50,70,.55)';g.lineWidth=1.4;g.beginPath();g.moveTo(p.x,p.y+p.sz*1.3);g.quadraticCurveTo(p.x+Math.sin(p.life*3)*8,p.y+p.sz*2.2,p.x,p.y+p.sz*3.4);g.stroke();
        const gr=g.createRadialGradient(p.x-p.sz*.35,p.y-p.sz*.4,p.sz*.1,p.x,p.y,p.sz*1.3);gr.addColorStop(0,'#ffffffcc');gr.addColorStop(.25,p.col);gr.addColorStop(1,p.col2);
        g.fillStyle=gr;g.beginPath();g.ellipse(p.x,p.y,p.sz,p.sz*1.2,0,0,6.2832);g.fill();g.beginPath();g.moveTo(p.x-3,p.y+p.sz*1.2);g.lineTo(p.x+3,p.y+p.sz*1.2);g.lineTo(p.x,p.y+p.sz*1.45);g.fill()}
      else if(p.k==='bub'){g.globalAlpha=Math.min(1,a*2);g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=2;g.fillStyle='rgba(150,220,255,.22)';g.beginPath();g.arc(p.x,p.y,p.sz,0,6.2832);g.fill();g.stroke();
        g.fillStyle='rgba(255,255,255,.8)';g.beginPath();g.arc(p.x-p.sz*.35,p.y-p.sz*.35,p.sz*.18,0,6.2832);g.fill();g.globalAlpha=1;p.x+=Math.sin(p.life*3+p.sz)*.7;
        if(p.life>p.max-.05&&!p.popped){p.popped=1;AU.pop();for(let i=0;i<8;i++)add({k:'spark',x:p.x,y:p.y,vx:Math.cos(i*.785)*90,vy:Math.sin(i*.785)*90,max:.35,sz:3,col:'#d8f4ff'})}}
      else if(p.k==='petal'){g.save();g.translate(p.x,p.y);g.rotate(p.rot);g.scale(1,.55+.45*Math.sin(p.life*5));g.fillStyle=p.col;g.globalAlpha=Math.min(1,a*3);g.beginPath();g.ellipse(0,0,p.sz,p.sz*.55,0,0,6.2832);g.fill();g.restore();g.globalAlpha=1;p.x+=Math.sin(p.life*2.5+p.sz)*.9}
      else if(p.k==='dust'){g.globalAlpha=a*.6;g.fillStyle='#9aa0a8';g.beginPath();g.arc(p.x,p.y,p.sz*(1+p.life*2.4),0,6.2832);g.fill();g.globalAlpha=1}
      return true;
    });
    if(ps.length||rb)requestAnimationFrame(loop);else{run=false;g.clearRect(0,0,w,h)}
  }
  function burst(x,y){
    AU.boom();const c=pick(COL),c2=pick(COL),n=46;
    for(let i=0;i<n;i++){const a=i/n*6.2832,s=rnd(90,230);add({k:'spark',x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,ay:130,max:rnd(.9,1.5),sz:rnd(3,5.5),col:i%3?c:c2,vr:rnd(-4,4)})}
  }
  const fn={
    confetti(){AU.pop();for(let s=0;s<2;s++){const x=w*(s?.78:.22),y=h*.55;for(let i=0;i<90;i++){const a=rnd(-2.5,-.6)+(s?0:0),sp=rnd(300,800);add({k:'conf',x,y,vx:Math.cos(a)*sp*(s?-.9:.9),vy:Math.sin(a)*sp,ay:900,max:rnd(2.2,3.4),sz:rnd(4,8),col:pick(COL),rot:rnd(0,6),vr:rnd(-9,9)})}}},
    fireworks(){for(let i=0;i<4;i++)setTimeout(()=>{AU.rocket();add({k:'rocket',x:w*rnd(.2,.8),y:h*.95,vy:-h*.9,ty:h*rnd(.12,.4),max:3})},i*420)},
    balloons(){for(let i=0;i<16;i++)setTimeout(()=>{const c=pick(COL);add({k:'ball',x:rnd(.05,.95)*w,y:h+40,vy:-rnd(110,220),max:7,sz:rnd(22,38),col:c,col2:c+'bb'});if(i%4==0)AU.pop()},i*110)},
    rainbow(){rb={t:0};AU.whoosh();add({k:'spark',x:-50,y:-50,max:.01});for(let i=0;i<60;i++)setTimeout(()=>add({k:'spark',x:w*(.2+.6*(i/60)),y:h*.88-Math.sin(i/60*3.1416)*h*.62,vx:rnd(-30,30),vy:rnd(-60,-10),ay:80,max:1,sz:rnd(3,6),col:pick(COL)}),i*18)},
    fountain(){const x=w*.5,y=h*.95;for(let k=0;k<4;k++)setTimeout(()=>{AU.pop();for(let i=0;i<46;i++)add({k:'spark',x,y,vx:rnd(-260,260),vy:-rnd(500,900),ay:1100,max:rnd(1.2,2),sz:rnd(4,8),col:pick(['#ffd23a','#ff7ad0','#3ad0ff','#fff1a0']),vr:rnd(-5,5)})},k*350)},
    bubbles(){for(let i=0;i<22;i++)add({k:'bub',x:rnd(.05,.95)*w,y:h+30,vy:-rnd(80,200),max:rnd(1.8,3.8),sz:rnd(14,34)})},
    petals(){for(let i=0;i<70;i++)setTimeout(()=>add({k:'petal',x:rnd(0,1)*w,y:-20,vx:rnd(-30,30),vy:rnd(60,140),max:6,sz:rnd(7,13),col:pick(['#ff8ab8','#ffc2d8','#ffd23a','#ff9a5a','#c8a0ff']),rot:rnd(0,6),vr:rnd(-3,3)}),i*50)}
  };
  const names=Object.keys(fn);let prev='';
  return{
    random(){let k;do{k=pick(names)}while(k===prev);prev=k;fn[k]()},
    dust(x,y){for(let i=0;i<7;i++)add({k:'dust',x:x+rnd(-20,20),y,vx:rnd(-40,40),vy:-rnd(20,70),max:.7,sz:rnd(8,15)})}
  };
})();
