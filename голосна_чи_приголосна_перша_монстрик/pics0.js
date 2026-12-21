'use strict';
const PICS=[];
let _s=1;
const R=()=>{_s=(_s*16807)%2147483647;return(_s-1)/2147483646};
const F=x=>+(+x).toFixed(1),C=Math.cos,S=Math.sin,PI=Math.PI;
const add=(u,r,v,f)=>PICS.push({u,r,v:!!v,f});
const stops=c=>c.map((x,i)=>`<stop offset="${(i/(c.length-1)).toFixed(2)}" stop-color="${x}"/>`).join('');
const rg=(id,fx,fy,...c)=>`<radialGradient id="${id}" cx="${fx}" cy="${fy}" r=".8" fx="${fx}" fy="${fy}">${stops(c)}</radialGradient>`;
const lg=(id,x2,y2,...c)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops(c)}</linearGradient>`;
const sDef=(id,cx,cy,r,a,b)=>`<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="${r}"><stop offset=".15" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
const W=(d,b)=>`<svg viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg"><defs>${rg('shd',.5,.5,'rgba(0,0,0,.5)','rgba(0,0,0,0)')}${d}</defs>${b}</svg>`;
const SH=(cx,cy,rx)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${F(rx*.13)}" fill="url(#shd)"/>`;
// citrus slice: rind, pith, wedges
const slice=(cx,cy,r,id,rind,pith,n)=>{
  let s=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${rind}"/><circle cx="${cx}" cy="${cy}" r="${F(r*.92)}" fill="${pith}"/>`;
  for(let i=0;i<n;i++){
    const a0=i/n*6.2832+.06,a1=(i+1)/n*6.2832-.06,q=r*.84,m=(a0+a1)/2;
    s+=`<path d="M${F(cx+C(m)*r*.08)} ${F(cy+S(m)*r*.08)}L${F(cx+C(a0)*q)} ${F(cy+S(a0)*q)}A${F(q)} ${F(q)} 0 0 1 ${F(cx+C(a1)*q)} ${F(cy+S(a1)*q)}Z" fill="url(#${id})" stroke="${pith}" stroke-width="1"/>`;
    s+=`<path d="M${F(cx+C(m)*r*.2)} ${F(cy+S(m)*r*.2)}L${F(cx+C(m)*q*.85)} ${F(cy+S(m)*q*.85)}" stroke="#fff" stroke-opacity=".35" stroke-width="2" stroke-linecap="round"/>`;
  }
  return s;
};
const pent=(cx,cy,r,a0)=>[0,1,2,3,4].map(k=>[cx+C(a0+k*1.2566)*r,cy+S(a0+k*1.2566)*r]);
const pts=a=>a.map(p=>p.map(F).join(',')).join(' ');
