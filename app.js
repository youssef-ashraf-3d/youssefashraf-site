(async()=>{
const $=s=>document.querySelector(s),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
let C;try{C=await (await fetch('/api/content',{cache:'no-store'})).json()}catch(e){}
if(!C||!C.name)C=await (await fetch('/content.json')).json();
const EN=()=>window.I18N&&I18N.lang==='en';
const pick=k=>(EN()&&C[k+'_en'])||C[k]||'';
const NM=()=>pick('name');
const wh=$('#wordsH');
function texts(){$('#h1').textContent=NM();$('#role').textContent=C.role;$('#tag').textContent=pick('tagline');$('#bio').textContent=pick('bio');
 const hl=(EN()?(C.headline_en||'I design and build things you can feel'):(C.headline||'أنا بصمم وببني حاجات بتتحس')).trim();
 wh.textContent='';wh.setAttribute('aria-label',hl);hl.split(/\s+/).forEach(t=>{const s=document.createElement('span');s.className='w';s.setAttribute('aria-hidden','true');s.textContent=t+' ';wh.appendChild(s)})}
texts();
// cards
const grid=$('#grid');const strip=$('#wstrip');const WX=C.wexcombe;
const all=[];(C.sections||[]).forEach(sec=>(sec.items||[]).forEach(it=>all.push({sec:sec,it:it})));
function mkCard(p,big){const sec=p.sec,it=p.it;const d=document.createElement('article');d.className='card'+(big?' big':'');
 d.setAttribute('role','button');d.tabIndex=0;
 let m='';if(it.media){m=/\.(mp4|webm|mov)|video/i.test(it.media)?`<video src="${it.media}" muted loop playsinline autoplay preload="metadata"></video>`:`<img src="${it.media}" alt="" loading="lazy" decoding="async">`}
 d.innerHTML=(m?`<div class="media">${m}</div>`:'')+`<div class="cap"><h3></h3></div>`;
 if(!m)d.classList.add('nomedia');
 const h3=d.querySelector('h3');h3.textContent=it.title||'';h3.dataset.en=it.title_en||'';
 return d}
const wItems=all.filter(p=>WX&&p.sec.id===WX),flat=all.filter(p=>!(WX&&p.sec.id===WX));
if(strip&&wItems.length){wItems.forEach((p,i)=>{const d=mkCard(p,false);if(i===0)d.classList.add('lead');strip.appendChild(d)})}
const shots=[];
(C.sections||[]).forEach(sec=>{
 if(WX&&sec.id===WX)return;
 const head=document.createElement('div');head.className='gh';
 const t=document.createElement('h3');t.textContent=sec.title;t.dataset.en=sec.title_en||'';
 const n=document.createElement('span');n.className='gn';n.textContent=(sec.items||[]).length;
 head.appendChild(t);head.appendChild(n);grid.appendChild(head);
 (sec.items||[]).forEach(it=>{const d=mkCard({sec:sec,it:it},false);grid.appendChild(d);
  if(it.media&&!/\.(mp4|webm|mov)|video/i.test(it.media)){const i=shots.length;shots.push({src:it.media,title:it.title||'',title_en:it.title_en||''});d.dataset.i=i;
   d.addEventListener('click',()=>openLB(i));d.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openLB(i)}})}})
});
// ---- lightbox
const lb=$('#lb'),lbi=$('#lbi'),lbc=$('#lbc');let cur=0;
function openLB(i){if(!lb)return;cur=i;const s=shots[i];lbi.src=s.src;lbi.alt='';lbc.textContent=(EN()&&s.title_en)?s.title_en:s.title;lb.hidden=false;document.documentElement.style.overflow='hidden'}
function closeLB(){if(!lb)return;lb.hidden=true;lbi.removeAttribute('src');document.documentElement.style.overflow=''}
function step(n){if(!shots.length)return;cur=(cur+n+shots.length)%shots.length;openLB(cur)}
if(lb){$('#lbx').onclick=closeLB;$('#lbp').onclick=e=>{e.stopPropagation();step(-1)};$('#lbn').onclick=e=>{e.stopPropagation();step(1)};
 lb.addEventListener('click',e=>{if(e.target===lb)closeLB()});
 addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')closeLB();if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)})}
const L=$('#links');(C.links||[]).forEach(l=>{const a=document.createElement('a');a.href=l.url;a.textContent=l.label;a.target=/^mailto:|^\/cv\/|^\/wxc\//.test(l.url)?'_self':'_blank';a.rel='noopener';L.appendChild(a)});
if(!(C.links||[]).length)L.innerHTML='<a href="#hero">للأعلى</a>';
gsap.registerPlugin(ScrollTrigger);
if(!reduce&&window.Lenis){const lenis=new Lenis({lerp:.1});window.__lenis=lenis;lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
 document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();lenis.scrollTo(a.getAttribute('href'))}))}
const dpr=Math.min(devicePixelRatio||1,2);
const P={x:-999,y:-999,vx:0,vy:0,down:false};
function move(x,y){P.vx=x-P.x;P.vy=y-P.y;P.x=x;P.y=y;const c=$('#cur');c.style.left=x+'px';c.style.top=y+'px'}
addEventListener('pointermove',e=>{move(e.clientX,e.clientY);drops(e.clientX,e.clientY,Math.min(3,Math.hypot(P.vx,P.vy)/14|0))},{passive:true});
addEventListener('pointerdown',e=>{P.down=true;move(e.clientX,e.clientY);drops(e.clientX,e.clientY,10)},{passive:true});
addEventListener('pointerup',()=>{P.down=false;P.x=-999;P.y=-999});
const DBG=/[?&]debug=1/.test(location.search),dbg=m=>{console.warn('[name]',m);if(!DBG)return;let d=document.getElementById('dbg');if(!d){d=document.createElement('pre');d.id='dbg';d.style.cssText='position:fixed;left:0;right:0;bottom:0;z-index:999;margin:0;padding:6px;font:11px monospace;background:#000c;color:#0f0;max-height:40vh;overflow:auto;direction:ltr;white-space:pre-wrap';document.body.appendChild(d)}d.textContent+=m+'\n'};
dbg('ua '+navigator.userAgent+' dpr '+devicePixelRatio);
// ---- dots name
const nc=$('#name'),nx=nc.getContext('2d');let pts=[],W,H;
function build(){let r=(nc.parentElement||nc).getBoundingClientRect();const r0=r;if(!r.width||!r.height)r=$('#hero').getBoundingClientRect();W=r.width;H=r.height;if(!W||!H){dbg('build: zero size nc='+r0.width+'x'+r0.height+' hero='+r.width+'x'+r.height);return}nc.width=W*dpr;nc.height=H*dpr;
 const o=document.createElement('canvas');o.width=Math.round(W);o.height=Math.round(H);const g=o.getContext('2d',{willReadFrequently:true});W=o.width;H=o.height;
 let fs=Math.min(W*.34,H*(EN()?.40:.38));g.font=`900 ${fs}px Cairo`;const mw=Math.max(...NM().split(' ').map(w=>g.measureText(w).width));if(mw>W*.9)fs*=W*.9/mw;g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.direction=EN()?'ltr':'rtl';const words=NM().split(' ');const lh=1.15;const need=((words.length-1)*lh+1)*fs;if(need>H*.86){fs*=H*.86/need;}g.font=`900 ${fs}px Cairo`;
 words.forEach((w,i)=>g.fillText(w,W/2,H*.5+(i-(words.length-1)/2)*fs*lh));
 const d=g.getImageData(0,0,W,H).data,step=W<500?3:4;pts=[];
 for(let y=0;y<H;y+=step)for(let x=0;x<W;x+=step)if(d[(y*W+x)*4+3]>128){const ang=Math.random()*6.28,rr=Math.random()*Math.max(W,H);
  pts.push({hx:x,hy:y,x:W/2+Math.cos(ang)*rr,y:H/2+Math.sin(ang)*rr,vx:0,vy:0,h:200+x/W*120})}
 dbg('build W='+W+' H='+H+' fs='+fs.toFixed(0)+' font='+(document.fonts.check('900 40px Cairo',NM())?'ok':'NOT-ready')+' nm='+NM()+' pts='+pts.length)}
await Promise.race([document.fonts.load('900 40px Cairo',NM()).catch(()=>0),new Promise(r=>setTimeout(r,1500))]);build();
// ---- WebGL GPU dots (Three.js); falls back to 2D canvas if unavailable
let GL=null;
try{const T=await import('/vendor/three.module.js');
 const wc=document.createElement('canvas');wc.id='name3d';wc.style.cssText='position:absolute;inset:0;width:100%;height:100%;touch-action:pan-y';nc.after(wc);
 const ren=new T.WebGLRenderer({canvas:wc,alpha:true,antialias:false});ren.setPixelRatio(Math.min(devicePixelRatio,2));
 const sc=new T.Scene(),cam=new T.OrthographicCamera(0,1,0,1,-10,10);
 const mat=new T.ShaderMaterial({transparent:true,depthTest:false,blending:T.NormalBlending,
  uniforms:{uT:{value:0},uIn:{value:0},uM:{value:new T.Vector4(-999,-999,0,0)},uTr:{value:Array.from({length:10},()=>new T.Vector3(-999,-999,0))},uS:{value:(innerWidth<500?2.6:2.4)*Math.min(devicePixelRatio,2)}},
  vertexShader:`attribute vec3 aR;uniform float uT,uIn,uS;uniform vec3 uTr[10];varying vec3 vC;
  void main(){vec2 h=position.xy;float e=smoothstep(0.,1.,clamp(uIn*1.6-aR.z*.6,0.,1.));vec2 p=mix(aR.xy,h,e);
  vec2 push=vec2(0.);float heat=0.;for(int i=0;i<10;i++){vec2 d=p-uTr[i].xy;float l=length(d)+.001;float f=smoothstep(130.,0.,l)*uTr[i].z;push+=d/l*f*55.;heat+=f;}
  p+=push+vec2(sin(uT*1.3+h.y*.05),cos(uT*1.1+h.x*.05))*(.8+heat*3.);
  heat=min(heat,1.);vC=clamp(.78+.35*cos(6.28*(vec3(.0,.33,.67)+h.x*.0009+uT*.05+heat*.3)),0.,1.);
  gl_PointSize=uS*(1.+heat*.9);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,0.,1.);}`,
  fragmentShader:`varying vec3 vC;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(vC,smoothstep(.5,.3,d));}`});
 let mesh=null;
 const trail=[];for(let i=0;i<10;i++)trail.push({x:-999,y:-999,s:0});
 GL={build(){if(mesh){sc.remove(mesh);mesh.geometry.dispose()}
   ren.setSize(W,H,false);cam.right=W;cam.bottom=H;cam.left=0;cam.top=0;cam.updateProjectionMatrix();
   const n=pts.length,pos=new Float32Array(n*3),r=new Float32Array(n*3);
   pts.forEach((q,i)=>{pos[i*3]=q.hx;pos[i*3+1]=q.hy;const a=Math.random()*6.28,rr=(.3+Math.random())*Math.max(W,H)*.7;r[i*3]=W/2+Math.cos(a)*rr;r[i*3+1]=H/2+Math.sin(a)*rr;r[i*3+2]=Math.random()});
   const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('aR',new T.BufferAttribute(r,3));
   mesh=new T.Points(g,mat);mesh.frustumCulled=false;sc.add(mesh);mat.uniforms.uIn.value=0;gsap.to(mat.uniforms.uIn,{value:1,duration:2.2,ease:'power2.out',delay:document.documentElement.classList.contains('intro')?.9:0})},
  draw(t){const r=nc.getBoundingClientRect(),x=P.x-r.left,y=P.y-r.top;
   trail.unshift({x,y,s:(P.x<0?0:1)*(P.down?-1.6:1)});trail.pop();
   mat.uniforms.uTr.value.forEach((v,i)=>{v.set(trail[i].x,trail[i].y,trail[i].s*(1-i/10))});mat.uniforms.uT.value=t/1000;try{ren.render(sc,cam)}catch(e){dbg('render err '+e);failGL();return}
   if(!GL.t0)GL.t0=t;const el=t-GL.t0;if(!GL.c1&&el>3600){GL.c1=1;if(!lit())failGL('blank@3.6s')}else if(!GL.c2&&el>7000){GL.c2=1;if(!lit())failGL('blank@7s');else dbg('gl ok')}}};
 const lit=()=>{try{const g=ren.getContext(),w=g.drawingBufferWidth,h=g.drawingBufferHeight,b=new Uint8Array(w*h*4);g.readPixels(0,0,w,h,g.RGBA,g.UNSIGNED_BYTE,b);let n=0;for(let i=3;i<b.length;i+=4)if(b[i]>20&&++n>40)return true;return false}catch(e){dbg('read err '+e);return true}};
 const failGL=(why)=>{dbg('GL->2D '+(why||''));GL=null;try{wc.remove()}catch(e){}nc.style.display='';build()};
 wc.addEventListener('webglcontextlost',e=>{e.preventDefault();failGL('ctx lost')});
 nc.style.display='none';
}catch(e){dbg('webgl setup fail '+e);GL=null;nc.style.display=''}
setTimeout(()=>{if(!pts.length||!W){dbg('no points; text fallback');const h=$('#h1');h.classList.remove('sr');h.style.cssText='position:absolute;top:30%;left:0;right:0;text-align:center;font:900 15vw Cairo;color:#fff;z-index:3'}},2500);
let __rt=0;const __ri=setInterval(()=>{if(pts.length||++__rt>16){clearInterval(__ri);if(pts.length&&__rt>0){const h=$('#h1');h.classList.add('sr');h.style.cssText=''}return}dbg('retry build '+__rt);build();if(pts.length&&GL)GL.build()},500);
if(GL)GL.build();addEventListener('langchange',async()=>{texts();await Promise.race([document.fonts.load('900 40px Cairo',NM()).catch(()=>0),new Promise(r=>setTimeout(r,1500))]);build();if(GL)GL.build()});addEventListener('resize',()=>{build();if(GL)GL.build();bgInit()});
function drawName(){nx.setTransform(dpr,0,0,dpr,0,0);nx.clearRect(0,0,W,H);const r=nc.getBoundingClientRect(),px=P.x-r.left,py=P.y-r.top,R=W<500?70:110;
 const t=performance.now()/1000;
 for(const p of pts){let dx=p.x-px,dy=p.y-py,d=Math.hypot(dx,dy);if(d<R){const f=(1-d/R)*(P.down?-1.4:3.2);p.vx+=dx/(d||1)*f;p.vy+=dy/(d||1)*f}
  p.vx+=(p.hx-p.x)*.045;p.vy+=(p.hy-p.y)*.045;p.vx*=.86;p.vy*=.86;p.x+=p.vx;p.y+=p.vy;
  const s=Math.hypot(p.vx,p.vy);nx.fillStyle=`hsl(${p.h+s*6+t*20},${80}%,${62+Math.min(s*4,25)}%)`;
  nx.beginPath();nx.arc(p.x,p.y,1.5+Math.min(s*.25,2.5),0,6.28);nx.fill()}}
// ---- ambient background
const bg=$('#bg'),bx=bg.getContext('2d');let bd=[];
function bgInit(){bg.width=innerWidth*dpr;bg.height=innerHeight*dpr;bd=Array.from({length:innerWidth<600?45:90},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3}))}
bgInit();
function drawBg(){bx.setTransform(dpr,0,0,dpr,0,0);bx.clearRect(0,0,innerWidth,innerHeight);
 for(const a of bd){a.x+=a.vx;a.y+=a.vy;if(a.x<0||a.x>innerWidth)a.vx*=-1;if(a.y<0||a.y>innerHeight)a.vy*=-1;
  const dx=a.x-P.x,dy=a.y-P.y,d=Math.hypot(dx,dy);if(d<120){a.x+=dx/d*2;a.y+=dy/d*2}
  bx.fillStyle='rgba(124,92,255,.7)';bx.fillRect(a.x,a.y,2,2)}
 for(let i=0;i<bd.length;i++)for(let j=i+1;j<bd.length;j++){const a=bd[i],b=bd[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<110){bx.strokeStyle=`rgba(39,211,176,${.18*(1-d/110)})`;bx.beginPath();bx.moveTo(a.x,a.y);bx.lineTo(b.x,b.y);bx.stroke()}}}
// ---- water drops
const fx=$('#fx'),fc=fx.getContext('2d');let D=[];
function fxSize(){fx.width=innerWidth*dpr;fx.height=innerHeight*dpr}fxSize();addEventListener('resize',fxSize);
function drops(x,y,n){for(let i=0;i<n;i++){const a=Math.random()*6.28,s=2+Math.random()*5;D.push({x,y,vx:Math.cos(a)*s+P.vx*.15,vy:Math.sin(a)*s-2,r:2+Math.random()*4,l:1})}}
function drawFx(){fc.setTransform(dpr,0,0,dpr,0,0);fc.clearRect(0,0,innerWidth,innerHeight);
 D=D.filter(d=>d.l>0);for(const d of D){d.vy+=.22;d.x+=d.vx;d.y+=d.vy;d.l-=.018;
  const g=fc.createRadialGradient(d.x-d.r*.3,d.y-d.r*.3,0,d.x,d.y,d.r);g.addColorStop(0,`rgba(255,255,255,${d.l})`);g.addColorStop(1,`rgba(90,200,255,${d.l*.55})`);
  fc.fillStyle=g;fc.beginPath();fc.ellipse(d.x,d.y,d.r*.8,d.r*(1+Math.min(Math.abs(d.vy)*.05,.6)),0,0,6.28);fc.fill()}}
// ---- liquid glass runner
const gl=$('#glass'),turb=$('#turb');let gp={x:0,y:0,t:0};
// keep the drifting glass card fully inside the hero on small phones (360px and below)
let gsz={w:220,h:126};const gmeas=()=>{gsz={w:gl.offsetWidth||220,h:gl.offsetHeight||126}};
gmeas();addEventListener('resize',gmeas);addEventListener('langchange',()=>setTimeout(gmeas,80));
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(gmeas).catch(()=>{});
function glass(t){const r=$('#hero').getBoundingClientRect();const w=r.width,h=r.height;gp.t=t/1000;
 const pad=16,xa=Math.max(0,Math.min(w*.03,24)),ya=Math.max(0,Math.min(h*.02,14));
 const x=Math.sin(gp.t*.7)*xa,y=Math.sin(gp.t*1.1)*ya;gl.style.transform=`translate(${-x}px,${y}px) rotate(${Math.sin(gp.t*.9)*5}deg) scale(${1+Math.sin(gp.t*2)*.03})`;
 gl.style.borderRadius=`${40+Math.sin(gp.t*1.7)*14}% ${50+Math.cos(gp.t*1.3)*12}% / 100% 100% 100% 100%`;
 if(!reduce)turb.setAttribute('baseFrequency',`${.012+Math.sin(gp.t*.8)*.004} ${.02+Math.cos(gp.t*.6)*.005}`)}
// chrome-only true refraction; others keep frosted look
if(/Chrome\//.test(navigator.userAgent)&&!/Mobile|Android/.test(navigator.userAgent))gl.style.backdropFilter='blur(6px) saturate(1.8) url(#warp)';
// ---- words jump
document.querySelectorAll('.w').forEach(w=>{const j=()=>{if(w._b)return;w._b=1;gsap.timeline({onComplete:()=>w._b=0}).to(w,{y:-34,rotation:gsap.utils.random(-9,9),scale:1.12,duration:.22,ease:'power2.out'}).to(w,{y:0,rotation:0,scale:1,duration:.7,ease:'elastic.out(1,.35)'})};
 w.addEventListener('pointerenter',j);w.addEventListener('pointerdown',j)});
if(!reduce)gsap.from('.w',{yPercent:100,opacity:0,stagger:.12,duration:.9,ease:'power4.out',scrollTrigger:{trigger:'.words',start:'top 70%'}});
// ---- characters
const lines=[['أهلاً! أنا يوسف','ده مكان شغلي'],['بتحب تشوف إيه؟','المس أي حاجة'],['الصفحة دي حيّة','جرّب تلمس الكلمات']];
document.querySelectorAll('.char').forEach((c,i)=>{const b=c.querySelector('.bub'),sp=b.querySelector('span'),m=c.querySelector('.mouth');let ti;
 const say=txt=>{sp.textContent=txt;gsap.fromTo(b,{scale:0},{scale:1,duration:.4,ease:'back.out(2)'});clearInterval(ti);ti=setInterval(()=>gsap.to(m,{attr:{ry:gsap.utils.random(2,9)},duration:.08}),110);setTimeout(()=>{clearInterval(ti);gsap.to(m,{attr:{ry:2},duration:.1})},1700)};
 let k=0;const cycle=()=>{say(lines[i][k++%2]);};
 ScrollTrigger.create({trigger:'.chars',start:'top 70%',once:true,onEnter:()=>{gsap.to(c,{y:0,yPercent:0,duration:.9,delay:i*.25,ease:'back.out(1.6)',onComplete:()=>{cycle();setInterval(cycle,3600+i*500)}})}});
 c.addEventListener('pointerdown',cycle);c.style.cursor='pointer'});
gsap.set('.char',{yPercent:110});document.querySelectorAll('.char svg').forEach((v,i)=>{gsap.to(v,{y:-6,duration:1.4+i*.2,yoyo:true,repeat:-1,ease:'sine.inOut'});v.querySelectorAll('circle[r="3.5"]').forEach(e=>gsap.to(e,{attr:{ry:.5},transformOrigin:'50% 50%',scaleY:.1,duration:.08,yoyo:true,repeat:-1,repeatDelay:2.5+i,ease:'none'}))});
gsap.from('#grid .card',{y:18,opacity:0,duration:.7,stagger:.02,ease:'power2.out',scrollTrigger:{trigger:'#grid',start:'top 92%'}});gsap.from('#wstrip .card',{y:26,opacity:0,duration:.9,stagger:.07,ease:'power2.out',scrollTrigger:{trigger:'#wstrip',start:'top 92%'}});
// ---- loop (pause hero dots when off-screen)
let heroVis=true;new IntersectionObserver(e=>heroVis=e[0].isIntersecting).observe($('#hero'));
let __lt=0;const __mob=matchMedia('(pointer:coarse)').matches||innerWidth<820;gsap.ticker.add(t=>{if(window.__covered||document.hidden)return;if(reduce){if(__lt)return;__lt=1}else if(__mob){if(t-__lt<.032)return;__lt=t}drawBg();if(heroVis){GL?GL.draw(t*1000):drawName();glass(t*1000)}drawFx()});

// ---- contact form: static site, so the form composes a mailto with everything filled in
const cf=$('#cform'),cn=$('#cformNote');
if(cf)cf.addEventListener('submit',e=>{e.preventDefault();
 const f=new FormData(cf),n=(f.get('name')||'').toString().trim(),fr=(f.get('from')||'').toString().trim(),m=(f.get('msg')||'').toString().trim();
 if(!n||!fr||!m){cn.textContent=EN()?'Fill in all three fields.':'كمّل التلاتة.';return}
 const subj=(EN()?'New enquiry from ':'طلب جديد من ')+n;
 const body=(EN()?'Name: ':'الاسم: ')+n+'\n'+(EN()?'Contact: ':'للتواصل: ')+fr+'\n\n'+m;
 location.href='mailto:ashrafyoussef1119@gmail.com?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(body);
 cn.textContent=EN()?'Your mail app opens with the message ready to send.':'بيفتح بريدك بالرسالة جاهزة، ابعت من عندك.';});
})();
