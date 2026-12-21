'use strict';
const AU=(()=>{
  let x=null,master,lp,nb;
  const FM={a:[800,1200],o:[500,900],u:[330,800],e:[500,1800],m:[260,1100]};
  const init=()=>{
    if(x){if(x.state==='suspended')x.resume();return x}
    const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;
    x=new AC();master=x.createGain();master.gain.value=.6;
    const cmp=x.createDynamicsCompressor();master.connect(cmp);cmp.connect(x.destination);
    lp=x.createBiquadFilter();lp.type='lowpass';lp.frequency.value=950;lp.connect(master);
    nb=x.createBuffer(1,x.sampleRate*1.5,x.sampleRate);
    const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    return x;
  };
  const env=(g,t,dur,pk,a)=>{g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(pk,t+a);g.gain.setValueAtTime(pk,t+Math.max(a,dur-.08));g.gain.linearRampToValueAtTime(0,t+dur)};
  const tone=(f,t,dur,type,pk,f2,dest)=>{
    const o=x.createOscillator(),g=x.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);
    if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);
    env(g,t,dur,pk||.25,.015);o.connect(g);g.connect(dest||master);o.start(t);o.stop(t+dur+.05);
  };
  const bell=(f,t,dur,pk)=>{
    [1,2.01,3.02].forEach((m,i)=>{
      const o=x.createOscillator(),g=x.createGain();o.type='sine';o.frequency.value=f*m;
      g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime((pk||.22)/(i+1),t+.008);g.gain.exponentialRampToValueAtTime(.0008,t+dur);
      o.connect(g);g.connect(master);o.start(t);o.stop(t+dur+.05);
    });
  };
  const noise=(t,dur,type,f,q,pk,f2)=>{
    const s=x.createBufferSource();s.buffer=nb;const fl=x.createBiquadFilter();fl.type=type;fl.frequency.setValueAtTime(f,t);
    if(f2)fl.frequency.exponentialRampToValueAtTime(f2,t+dur);fl.Q.value=q;
    const g=x.createGain();env(g,t,dur,pk,.01);s.connect(fl);fl.connect(g);g.connect(master);s.start(t);s.stop(t+dur+.05);
  };
  const voice=(f,t,dur,fm,pk,f2,vib)=>{
    const o=x.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(f,t);
    if(f2)o.frequency.linearRampToValueAtTime(f2,t+dur);
    const l=x.createOscillator(),lgn=x.createGain();l.frequency.value=5.6;lgn.gain.value=f*.02*(vib==null?1:vib);l.connect(lgn);lgn.connect(o.frequency);
    const g=x.createGain();env(g,t,dur,pk,.07);
    fm.forEach((fr,i)=>{const b=x.createBiquadFilter();b.type='bandpass';b.frequency.value=fr;b.Q.value=6;const gg=x.createGain();gg.gain.value=i?.7:1;o.connect(b);b.connect(gg);gg.connect(g)});
    g.connect(master);o.start(t);l.start(t);o.stop(t+dur+.05);l.stop(t+dur+.05);
  };
  const T=d=>x.currentTime+.04+(d||0);
  const PENT=[392,440,523,587,659,784,880,1047];
  return{
    init,
    click(){if(!init())return;const t=T();tone(700,t,.07,'triangle',.18,1100)},
    whoosh(){if(!init())return;const t=T();noise(t,.35,'bandpass',300,1.2,.25,3000)},
    // співає: повертає {offs,dur}
    sing(delay){
      if(!init())return{offs:[0,.5,1,1.5],dur:2.6};
      let t=T(delay),i=2+Math.floor(Math.random()*3),offs=[];
      const du=[.42,.42,.42,.42,.5,1.1],vw=[FM.a,FM.o,FM.a,FM.u,FM.o,FM.a];
      let acc=delay||0;
      du.forEach((d,k)=>{
        i=Math.max(0,Math.min(PENT.length-1,i+(Math.random()<.5?-1:1)*(1+Math.floor(Math.random()*2))));
        if(k==du.length-1)i=Math.min(PENT.length-1,i+2);
        voice(PENT[i]*.5,t,d,vw[k],1.6,null,k==du.length-1?1.8:1);
        offs.push(acc);t+=d;acc+=d;
      });
      return{offs,dur:acc};
    },
    shrug(delay){
      if(!init())return{dur:1.8};
      const t=T(delay);
      noise(t,.2,'bandpass',900,1,.2);noise(t+.55,.2,'bandpass',900,1,.2);
      voice(210,t+.1,.42,FM.m,1.4,185,.5);voice(250,t+.65,.55,FM.e,1.4,170,.6);
      tone(120,t,.14,'sine',.2,60);
      return{dur:1.5};
    },
    wrong(){
      if(!init())return;const t=T();
      tone(90,t,.18,'sine',.5,45);
      [[233,0,.26],[220,.28,.26],[196,.56,.7]].forEach((n,k)=>tone(n[0],t+.1+n[1],n[2],'sawtooth',.2,k==2?150:null,lp));
    },
    ok(){
      if(!init())return;let t=T();
      const v=Math.floor(Math.random()*4),n=6+Math.floor(Math.random()*3),sp=.07+Math.random()*.05;
      const seq=[[0,1,2,3,4,5,6,7],[0,2,1,3,2,4,3,5],[7,5,4,2,3,1,0,2],[0,3,1,4,2,5,3,7]][v];
      for(let i=0;i<n;i++)bell(PENT[seq[i]]*(i>5?1:1),t+i*sp,.7,.2);
      bell(1568,t+n*sp,1.1,.14);bell(2093,t+n*sp+.08,1,.1);
      noise(t,.12,'highpass',2500,1,.15);
    },
    pop(){if(!init())return;const t=T();tone(900,t,.09,'sine',.3,200);noise(t,.05,'highpass',3000,1,.2)},
    boom(){if(!init())return;const t=T();noise(t,.6,'lowpass',900,1,.55,80);for(let i=0;i<6;i++)noise(t+.05+i*.04,.04,'highpass',3500,1,.12)},
    rocket(){if(!init())return;const t=T();noise(t,.55,'bandpass',500,2,.12,2400)},
    speak(text,lang){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=lang;u.rate=.75;u.pitch=1.15;speechSynthesis.speak(u)}catch(e){}}
  };
})();
