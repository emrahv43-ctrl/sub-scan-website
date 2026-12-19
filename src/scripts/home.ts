// @ts-nocheck
// Ana sayfa animasyonu: anten sürüklenince toprak kesiti hesaplanmış radargrama dönüşür.
const $=s=>document.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;$('.home').classList.add('js');const TX=$('#g').dataset.targets.split('|'),MT=$('#g').dataset.metre;
// --- scan stage: soil illustration on the right of the antenna, its computed radargram on the left
const cv=$('#g'),cx=cv.getContext('2d'),cart=$('#cart');let W,H,D,A,B,T,pos=calm?.6:.05,goal=pos,auto=!calm,t0=0,drag=false,vis=true,last=-1;
const lay=(i,x)=>{const b=[.17,.40,.70][i];return b+.022*Math.sin(x*7+i*2)+.012*Math.sin(x*17+i*5)};   // x,depth in 0..1
const rnd=(s=>()=>(s=s*16807%2147483647)/2147483647)(77);
const mk=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
function soil(){const c=mk(W*D,H*D),g=c.getContext('2d');g.scale(D,D);
 const col=[['#5a3823','#3b2317'],['#c08a4a','#a87038'],['#b9603a','#97422a'],['#8c3a24','#a3452a']];
 for(let i=0;i<4;i++){g.beginPath();g.moveTo(0,H);for(let x=0;x<W+6;x+=6)g.lineTo(x,i?lay(i-1,x/W)*H:3+2*Math.sin(x/37));g.lineTo(W,H);const a=i?lay(i-1,.5)*H:0,b=i<3?lay(i,.5)*H:H,q=g.createLinearGradient(0,a,0,b);q.addColorStop(0,col[i][0]);q.addColorStop(1,col[i][1]);g.fillStyle=q;g.fill()}
 for(let n=W*H/2600|0;n--;){const x=rnd()*W,y=H*(.05+rnd()*.93),r=1.5+rnd()*rnd()*11;g.fillStyle=rnd()<.5?'#00000026':'#ffe2b02e';g.beginPath();g.ellipse(x,y,r*1.5,r,rnd()*3,0,7);g.fill()}
 g.strokeStyle='#6f9a4b';g.lineWidth=2;for(let x=0;x<W;x+=4){g.beginPath();g.moveTo(x,9);g.quadraticCurveTo(x+rnd()*4,4,x+rnd()*8-4,-1-rnd()*3);g.stroke()}
 const[p,t,w]=T;                                                   // pipe, tunnel, buried wall
 g.fillStyle='#2b1d16';g.beginPath();g.arc(p.x,p.z+p.r,p.r*1.15,0,7);g.fill();const m=g.createLinearGradient(p.x-p.r,p.z,p.x+p.r,p.z+2*p.r);m.addColorStop(0,'#dfe6ea');m.addColorStop(1,'#66737c');g.fillStyle=m;g.beginPath();g.arc(p.x,p.z+p.r,p.r,0,7);g.arc(p.x,p.z+p.r,p.r*.66,0,7,true);g.fill();
 const arch=(r,h)=>{g.beginPath();g.moveTo(t.x-r,t.z+h);g.lineTo(t.x-r,t.z+t.r);g.arc(t.x,t.z+t.r,r,Math.PI,0);g.lineTo(t.x+r,t.z+h);g.closePath()};
 g.fillStyle='#e0c08e';arch(t.r,t.h);g.fill();g.strokeStyle='#8a5a30';g.lineWidth=1.5;for(let a=0;a<=8;a++){const k=Math.PI+a*Math.PI/8;g.beginPath();g.moveTo(t.x+Math.cos(k)*t.r*.76,t.z+t.r+Math.sin(k)*t.r*.76);g.lineTo(t.x+Math.cos(k)*t.r,t.z+t.r+Math.sin(k)*t.r);g.stroke()}
 g.fillStyle='#1c100b';arch(t.r*.76,t.h);g.fill();
 const bw=w.r*2/3,bh=w.h/4;for(let r=0;r<4;r++)for(let k=0;k<3;k++){g.fillStyle=['#d9c6a2','#c7b08a','#e6d6b6'][(r+k)%3];g.beginPath();g.roundRect(w.x-w.r+k*bw+(r%2?4:-4),w.z+r*bh,bw-3,bh-3,4);g.fill()}
 return c}
function radar(){const w=Math.min(900,W|0),h=Math.round(w*H/W),s=w/W,c=mk(w,h),g=c.getContext('2d'),im=g.createImageData(w,h),v=new Float32Array(w*h),f=Math.max(2.1,h*.0125);
 const add=(x,d,a)=>{for(let z=Math.max(0,d-3*f|0),e=Math.min(h,d+3*f+1|0);z<e;z++){const u=(z-d)/f,q=u*u;v[z*w+x]+=a*(1-2*q)*Math.exp(-q)}};
 const[p,t,b]=T,pts=[];for(let k=0;k<5;k++)pts.push([p.x,p.z+k*f*3.6/s,1.5*.68**k,.8]);
 for(let k=-4;k<=4;k++){const a=k/4*1.25;pts.push([t.x+Math.sin(a)*t.r,t.z+t.r-Math.cos(a)*t.r,.5,.75])}for(let k=-2;k<=2;k++)pts.push([t.x+k*t.r*.38,t.z+t.h,-.4,.8]);
 for(const k of[-1,-.5,0,.5,1])for(const j of[0,1,2])pts.push([b.x+k*b.r,b.z+j*b.h*.42,(j%2?-.42:.46),.95]);
 for(let x=0;x<w;x++){const X=x/w;add(x,f*1.3,2);add(x,f*4.2,-1.2);
  for(let i=0;i<3;i++)add(x,lay(i,X)*h,[.8,.62,.5][i]*(1+.35*Math.sin(X*60+i)));
  for(const[a,z,m,k]of pts){const dx=(x-a*s)*k,d=Math.hypot(z*s,dx);if(d<h+9)add(x,d,m*Math.exp(-Math.abs(dx)/(h*.42)))}}
 const n=new Float32Array(w*h);for(let i=0;i<n.length;i++)n[i]=rnd()-.5;
 for(let z=0;z<h;z++)for(let x=0;x<w;x++){const i=z*w+x,N=(n[i]+(n[i-1]||0)+(n[i-2]||0)+(n[i+1]||0)+(n[i+2]||0))*(.13+.16*z/h),q=Math.max(-1,Math.min(1,(v[i]+N)*1.15));const L=122+q*(q>0?130:118);im.data.set([L,L*.985,L*.96,255],i*4)}
 g.putImageData(im,0,0);B.v=v;B.w=w;B.h=h;return c}
function build(){const r=cv.getBoundingClientRect();if(r.width===W&&r.height===H)return;W=r.width;H=r.height;D=Math.min(2,devicePixelRatio||1);cv.width=W*D;cv.height=H*D;const u=Math.min(H,W*.62);
 T=[{x:W*.2,z:H*.24,r:u*.05,n:TX[0]},{x:W*.52,z:H*.38,r:Math.min(u*.15,W*.12),h:u*.36,n:TX[1]},{x:W*.83,z:H*.3,r:u*.13,h:u*.24,n:TX[2]}];
 B={};A=soil();B.c=radar();last=-1}
function draw(){const x=pos*W;cx.setTransform(D,0,0,D,0,0);cx.drawImage(A,0,0,W,H);
 cx.save();cx.beginPath();cx.rect(0,6,x,H);cx.clip();cx.imageSmoothingQuality='high';cx.drawImage(B.c,0,6,W,H-6);cx.restore();
 cx.fillStyle='#ffaa0038';cx.beginPath();cx.moveTo(x-8,0);cx.lineTo(x-H*.2,H);cx.lineTo(x+H*.2,H);cx.lineTo(x+8,0);cx.fill();
 const c=Math.min(B.w-1,pos*B.w|0);cx.beginPath();for(let z=0;z<B.h;z+=1){const px=x+B.v[z*B.w+c]*24,py=z/B.h*H;z?cx.lineTo(px,py):cx.moveTo(px,py)}cx.strokeStyle='#20150f';cx.lineWidth=6;cx.stroke();cx.strokeStyle='#ffaa00';cx.lineWidth=2.5;cx.stroke();
 const fs=W<600?13:16;cx.font=`650 ${fs}px Archivo,"IBM Plex Sans Arabic",Bahnschrift,sans-serif`;cx.textAlign='center';cx.textBaseline='middle';
 for(const t of T){const a=Math.max(0,Math.min(1,(x-t.x-t.r*.6)/60));if(!a)continue;cx.globalAlpha=a;const s=t.n,tw=cx.measureText(s).width+20,y=t.z-fs-12,tx=Math.max(tw/2+6,Math.min(W-tw/2-6,t.x));cx.fillStyle='#ffaa00';cx.beginPath();cx.roundRect(tx-tw/2,y-fs*.85,tw,fs*1.7,4);cx.fill();cx.beginPath();cx.moveTo(t.x-6,y+fs*.8);cx.lineTo(t.x+6,y+fs*.8);cx.lineTo(t.x,y+fs*.8+8);cx.fill();cx.fillStyle='#20150f';cx.fillText(s,tx,y+1)}cx.globalAlpha=1;
 cx.textAlign='right';cx.font=`600 13px Archivo,"IBM Plex Sans Arabic",Bahnschrift,sans-serif`;cx.lineWidth=3;cx.strokeStyle='#20150fb0';cx.fillStyle='#fff';for(let m=1;m<4;m++){cx.strokeText(m+' '+MT,W-12,m/4*H);cx.fillText(m+' '+MT,W-12,m/4*H)}
 cart.style.transform=`translateX(${x}px)`;cart.setAttribute('aria-valuenow',Math.round(pos*100));for(const k of document.querySelectorAll('.wh>g'))k.setAttribute('transform',`rotate(${x/22*57.3})`)}
const lim=v=>Math.max(.03,Math.min(.97,v)),hand=()=>{auto=false;$('#tip').style.opacity=0};
const at=e=>{goal=lim((e.clientX-cv.getBoundingClientRect().left)/W)};
for(const el of[cv,cart]){el.addEventListener('pointerdown',e=>{drag=true;hand();try{el.setPointerCapture(e.pointerId)}catch{}at(e)});el.addEventListener('pointermove',e=>{if(drag)at(e)});for(const k of['pointerup','pointercancel'])el.addEventListener(k,()=>drag=false)}
cart.addEventListener('keydown',e=>{const k={ArrowLeft:-.04,ArrowRight:.04}[e.key];if(k){e.preventDefault();hand();goal=lim(goal+k)}});
const ease=k=>k*k*(3-2*k);
function tick(t){if(vis){t0||=t;if(auto){const s=(t-t0)/1000-.5;goal=pos=s<0?.05:s<9?.05+.9*s/9:s<10?.95:s<13?.95-.33*ease((s-10)/3):.62;if(s>=13)auto=false}else pos+=(goal-pos)*(calm?1:.16);if(Math.abs(pos-last)>1e-4){draw();last=pos}}requestAnimationFrame(tick)}
build();new ResizeObserver(()=>build()).observe(cv);document.fonts?.ready.then(()=>last=-1);new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(cv);requestAnimationFrame(tick);

// --- real program clips follow the step being read
const scr=$('.screen'),steps=[...document.querySelectorAll('.step')];
const vids=[...scr.querySelectorAll('video')];let cur=0,seen=false;
const sync=()=>vids.forEach((v,i)=>{v.classList.toggle('on',i===cur);steps[i].classList.toggle('on',i===cur);if(i===cur&&seen&&!calm)v.play().catch(()=>{});else v.pause()});
new IntersectionObserver(e=>{seen=e[0].isIntersecting;sync()}).observe(scr);
const pick=()=>{const m=innerHeight*(innerWidth<821?.72:.5);let b=0,d=1e9;steps.forEach((s,i)=>{const r=s.getBoundingClientRect(),k=Math.abs((r.top+r.bottom)/2-m);if(k<d){d=k;b=i}});if(b!==cur){cur=b;vids[b].currentTime=0;sync()}};
addEventListener('scroll',pick,{passive:true});if(calm)vids.forEach(v=>v.controls=true);
setInterval(()=>{const v=vids[cur];$('.bar i').style.transform=`scaleX(${v.duration?v.currentTime/v.duration:0})`},100);

const reel=$('.reel');
let mx=null;reel.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'){mx=[e.clientX,reel.scrollLeft];reel.setPointerCapture(e.pointerId)}});reel.addEventListener('pointermove',e=>{if(mx)reel.scrollLeft=mx[1]+mx[0]-e.clientX});for(const k of['pointerup','pointercancel'])reel.addEventListener(k,()=>mx=null);

const dlg=$('#dlg'),dv=dlg.querySelector('video');$('#play').onclick=()=>{dlg.showModal();dv.play().catch(()=>{})};dlg.addEventListener('close',()=>dv.pause());dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
