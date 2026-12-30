(()=>{
const $=s=>document.querySelector(s),grid=$('#tgrid');if(!grid)return;
const cache={},meta=[];let cur=null;
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
async function code(t){if(cache[t.id]!=null)return cache[t.id];const r=await fetch(t.custom?'/api/templates/'+t.id:'/tpl/'+t.id+'.html');cache[t.id]=r.ok?await r.text():'';return cache[t.id]}
function hl(src){return esc(src).replace(/(&lt;!--[\s\S]*?--&gt;)|(&lt;\/?[a-zA-Z][\w-]*)|(\s[\w:-]+)(=)|(&quot;[^&]*?&quot;|"[^"]*")/g,(m,c,t,a,e,s)=>c?`<span class="c">${c}</span>`:t?`<span class="t">${t}</span>`:a?`<span class="a">${a}</span>=`:`<span class="s">${s}</span>`)}
function scaleThumbs(){grid.querySelectorAll('.th').forEach(h=>{const f=h.firstChild;if(!f)return;const w=h.clientWidth;if(!w)return;f.style.transformOrigin='0 0';f.style.transform='scale('+(w/1000)+')'})}
async function init(){
 let b=[],c=[];try{b=await (await fetch('/tpl/index.json')).json()}catch{}try{c=await (await fetch('/api/templates')).json()}catch{}
 if(!Array.isArray(c))c=[];if(!Array.isArray(b))b=[];meta.push(...c.map(x=>({...x,custom:1})),...b);
 meta.forEach(t=>{const d=document.createElement('button');d.className='tc';d.innerHTML='<div class="th"></div><div class="ci"><b></b><small></small><p></p></div>';
  d.querySelector('b').textContent=t.title;d.querySelector('small').textContent=t.tag||'';d.querySelector('p').textContent=t.desc||'';grid.appendChild(d);d.onclick=()=>open(t);
  const io=new IntersectionObserver(async e=>{if(!e[0].isIntersecting)return;io.disconnect();const th=d.querySelector('.th'),f=document.createElement('iframe');f.setAttribute('sandbox','allow-scripts');f.tabIndex=-1;f.loading='lazy';f.srcdoc=await code(t);th.appendChild(f);requestAnimationFrame(scaleThumbs)},{rootMargin:'300px'});io.observe(d)});
 addEventListener('resize',scaleThumbs);
 if(window.ResizeObserver){const ro=new ResizeObserver(()=>{clearTimeout(window.__tsz);window.__tsz=setTimeout(scaleThumbs,80)});ro.observe(grid)}
 requestAnimationFrame(()=>requestAnimationFrame(scaleThumbs));
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(scaleThumbs).catch(()=>{});
}
const tv=$('#tv'),fr=$('#tvf'),ta=$('#tve'),pc=$('#tvc'),cb=$('#tvcopy');
function view(v){tv.querySelectorAll('.tv-tabs button').forEach(b=>b.classList.toggle('on',b.dataset.v===v));tv.querySelectorAll('.tv-pane').forEach(p=>p.hidden=p.dataset.p!==v);
 if(v==='code')pc.innerHTML=hl(ta.value)}
async function open(t){cur=t;$('#tvt').textContent=t.title;const c=await code(t);ta.value=c;fr.srcdoc=c;pc.innerHTML='';size();view('pre');tv.hidden=false;document.documentElement.style.overflow='hidden';window.__lenis&&window.__lenis.stop();history.pushState({tv:1},'')}
function close(){tv.hidden=true;fr.srcdoc='';document.documentElement.style.overflow='';window.__lenis&&window.__lenis.start()}
function size(){$('#tvsz').textContent=(new Blob([ta.value]).size/1024).toFixed(1)+' KB · '+ta.value.split('\n').length+' سطر'}
tv.querySelectorAll('.tv-tabs button').forEach(b=>b.onclick=()=>view(b.dataset.v));
tv.querySelectorAll('.tv-dev button').forEach(b=>b.onclick=()=>{tv.querySelectorAll('.tv-dev button').forEach(x=>x.classList.toggle('on',x===b));fr.style.width=b.dataset.w});
let tm;ta.addEventListener('input',()=>{size();clearTimeout(tm);tm=setTimeout(()=>fr.srcdoc=ta.value,400)});
$('#tvx').onclick=()=>{close();if(history.state&&history.state.tv)history.back()};
addEventListener('popstate',()=>{if(!tv.hidden)close()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!tv.hidden)$('#tvx').click()});
cb.onclick=async()=>{const v=ta.value;try{await navigator.clipboard.writeText(v)}catch{const x=document.createElement('textarea');x.value=v;x.style.position='fixed';x.style.opacity=0;document.body.appendChild(x);x.select();document.execCommand('copy');x.remove()}
 cb.textContent='✓ تم النسخ';cb.classList.add('ok');setTimeout(()=>{cb.textContent='📋 انسخ الكود كامل';cb.classList.remove('ok')},2000)};
$('#tvdl').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ta.value],{type:'text/html'}));a.download=(cur.id||'template')+'.html';a.click()};
init();
})();
