(()=>{
const scene=document.getElementById('message'),env=document.getElementById('envelope'),box=document.getElementById('letterScroll');
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
let timer,wasActive=false;
function seal(){clearTimeout(timer);scene.classList.remove('opening','opened');scene.classList.add('sealed');}
new MutationObserver(()=>{const on=scene.classList.contains('active');if(on&&!wasActive)seal();wasActive=on;}).observe(scene,{attributes:true,attributeFilter:['class']});
function burst(){
  const r=env.getBoundingClientRect();
  for(let i=0;i<22;i++){
    const s=document.createElement('span');s.className='env-dust';
    s.style.cssText=`left:${r.x+r.width*(.2+Math.random()*.6)}px;top:${r.y+r.height*.6}px`;
    document.body.appendChild(s);
    s.animate([{opacity:0},{opacity:1,offset:.3},{transform:`translate(${(Math.random()-.5)*120}px,${-80-Math.random()*180}px)`,opacity:0}],{duration:1600+Math.random()*1200,delay:Math.random()*800,easing:'ease-out',fill:'backwards'}).onfinish=()=>s.remove();
  }
}
function hearts(){
  if(calm)return;
  for(let i=0;i<26;i++){
    const s=document.createElement('span');s.className='env-heart';s.textContent='♥';
    s.style.cssText=`left:${Math.random()*100}vw;top:100vh;font-size:${12+Math.random()*22}px`;
    document.body.appendChild(s);
    s.animate([{opacity:0},{opacity:.9,offset:.15},{transform:`translate(${(Math.random()-.5)*90}px,-${60+Math.random()*50}vh)`,opacity:0}],{duration:3000+Math.random()*2500,delay:Math.random()*1500,fill:'backwards'}).onfinish=()=>s.remove();
  }
}
env.addEventListener('click',()=>{
  if(scene.classList.contains('opening'))return;
  scene.classList.add('opening');if(!calm)burst();
  timer=setTimeout(()=>{
    starName(()=>{
  scene.classList.remove('sealed','opening');scene.classList.add('opened');
    document.body.classList.add('celebrating');hearts();box.scrollTop=0;box.dispatchEvent(new Event('scroll'));
    if(!calm)box.querySelectorAll('p,.sign').forEach((e,i)=>e.animate([{opacity:0,translate:'0 14px'},{opacity:1,translate:'0 0'}],{duration:700,delay:450+i*220,fill:'backwards'}));
    });
  },calm?0:2200);
});
})();
(()=>{
const env=document.getElementById('envelope');
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const tilt=e=>{const r=env.getBoundingClientRect();env.style.setProperty('--ry',(e.clientX-r.x-r.width/2)/r.width*14+'deg');env.style.setProperty('--rx',-(e.clientY-r.y-r.height/2)/r.height*14+'deg');};
const flat=()=>{env.style.removeProperty('--rx');env.style.removeProperty('--ry');};
env.addEventListener('pointermove',tilt);env.addEventListener('pointerleave',flat);env.addEventListener('click',flat);
})();
