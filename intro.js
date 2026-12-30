// Opening burst: a core pulls in light, flashes, and explodes into palette-colored particles
// while the dark cover fades and the dotted name assembles underneath. Original code. ~2.3s, skippable, once per visit.
(()=>{const root=document.documentElement,v=document.getElementById('introv');if(!v)return;
if(!root.classList.contains('intro')){v.remove();return}
try{sessionStorage.setItem('introSeen','1')}catch(e){}
const c=v.querySelector('canvas'),g=c.getContext('2d');const dpr=Math.min(devicePixelRatio||1,2);let W,H;
function size(){W=innerWidth;H=innerHeight;c.width=W*dpr;c.height=H*dpr;g.setTransform(dpr,0,0,dpr,0,0)}size();addEventListener('resize',size);
const PAL=['#7c5cff','#27d3b0','#e6c25a','#ff7a59','#ff6b9a','#ffffff'];
const small=Math.min(innerWidth,innerHeight)<500;
const TA=.35,TB=1.5,rnd=(a,b)=>a+Math.random()*(b-a);
const inP=Array.from({length:small?70:120},()=>({a:rnd(0,6.283),r0:rnd(.35,.62),s:rnd(1,2.4),c:PAL[Math.random()*PAL.length|0],d:rnd(0,.25)}));
const bP=Array.from({length:small?520:900},()=>{const a=rnd(0,6.283),f=Math.pow(Math.random(),.6);return{a,v:rnd(380,2300)*(small?.75:1)*(.25+f),s:rnd(1.6,5),c:PAL[Math.random()*PAL.length|0],k:rnd(2.2,4.2)}});
let t0=performance.now(),raf=0,done=false,fade=0;
const ease=x=>x*x*x;
const hero=document.getElementById('hero');
function shake(b){if(b<.1||b>1.1){if(b>1.1)unshake();return}const k=Math.pow(1-(b-.1)/1,2),A=(small?14:22)*k,ph=b*70;const x=Math.sin(ph*1.7)*A,y=Math.cos(ph*2.3)*A*.8;const tr=x.toFixed(1)+'px '+y.toFixed(1)+'px';c.style.translate=tr;if(hero)hero.style.translate=tr}
function unshake(){c.style.translate='';if(hero)hero.style.translate=''}
function frame(now){if(done)return;const t=(now-t0)/1000;if(t>=TB){return end()}
 const cx=W/2,cy=H*.4,m=Math.max(W,H);g.clearRect(0,0,W,H);g.globalCompositeOperation='lighter';
 if(t<TA){const p=t/TA,e=ease(p);
  for(const q of inP){const pp=Math.min(1,Math.max(0,(p-q.d)/(1-q.d))),r=q.r0*m*(1-ease(pp));if(pp>=1)continue;const x=cx+Math.cos(q.a+pp*1.4)*r,y=cy+Math.sin(q.a+pp*1.4)*r;g.globalAlpha=.25+.75*pp;g.fillStyle=q.c;g.beginPath();g.arc(x,y,q.s,0,6.283);g.fill()}
  const R=4+e*26,gr=g.createRadialGradient(cx,cy,0,cx,cy,R*3);gr.addColorStop(0,'#fff');gr.addColorStop(.25,'#c9b8ff');gr.addColorStop(1,'rgba(124,92,255,0)');g.globalAlpha=.55+.45*p;g.fillStyle=gr;g.beginPath();g.arc(cx,cy,R*3,0,6.283);g.fill();
 }else{const b=t-TA;
  // shock rings + flash
  for(let i=0;i<3;i++){const rr=b*(i==2?650:i?1000:1900)*(small?.75:1),al=Math.max(0,1-b/(i?1:.7));if(al>0){g.globalAlpha=Math.min(1,al*1.1);g.strokeStyle=i==2?'#e6c25a':i?'#27d3b0':'#fff';g.lineWidth=(i?3:5)*(1+al*1.5);g.beginPath();g.arc(cx,cy,rr,0,6.283);g.stroke()}}
  const fl=Math.max(0,1-b/.4);if(fl>0){const R=m*.85*(1-fl*.3);const gr=g.createRadialGradient(cx,cy,0,cx,cy,R);gr.addColorStop(0,'#fff');gr.addColorStop(.3,'rgba(201,184,255,.8)');gr.addColorStop(1,'rgba(124,92,255,0)');g.globalAlpha=Math.min(1,fl*1.2);g.fillStyle=gr;g.beginPath();g.arc(cx,cy,R,0,6.283);g.fill()}
  shake(b);
  const life=Math.max(0,1-b/(TB-TA));
  for(const q of bP){const d=q.v*(1-Math.exp(-q.k*b))/q.k,x=cx+Math.cos(q.a)*d,y=cy+Math.sin(q.a)*d+b*b*40;g.globalAlpha=Math.min(1,life*1.6);g.fillStyle=q.c;g.beginPath();g.arc(x,y,q.s*(.6+life*.6),0,6.283);g.fill()}
 }
 g.globalCompositeOperation='source-over';g.globalAlpha=1;
 const a=t<TA+.3?1:Math.max(0,1-(t-TA-.3)/1);v.style.background='rgba(7,7,12,'+a.toFixed(3)+')';
 raf=requestAnimationFrame(frame)}
function end(){if(done)return;done=true;cancelAnimationFrame(raf);removeEventListener('resize',size);root.classList.remove('intro');unshake();v.remove()}
function skip(){if(done)return;done=true;cancelAnimationFrame(raf);unshake();v.style.transition='opacity .25s';v.style.opacity='0';setTimeout(()=>{root.classList.remove('intro');unshake();v.remove()},260)}
v.addEventListener('pointerdown',skip);addEventListener('keydown',e=>{if(done)return;if(e.key==='Escape'||e.key==='Enter'||e.key===' ')skip()});
v.querySelector('#introskip').addEventListener('click',e=>{e.stopPropagation();skip()});
raf=requestAnimationFrame(frame);
})();
