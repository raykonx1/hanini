(()=>{
const calmMode=matchMedia('(prefers-reduced-motion: reduce)').matches;
const el=id=>document.getElementById(id);

/* سحب لليمين = التالي، لليسار = السابق */
const order=['intro','beginning','message','know','song'];
let sx=null,sy=0;
addEventListener('touchstart',e=>{sx=e.target.closest('button,input,canvas,.letter-scroll')?null:e.touches[0].clientX;sy=e.touches[0].clientY;},{passive:true});
addEventListener('touchend',e=>{
  if(sx===null)return;
  const t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;sx=null;
  if(Math.abs(dx)<70||Math.abs(dx)<Math.abs(dy)*1.5)return;
  const i=order.findIndex(id=>el(id).classList.contains('active')),next=order[i+(dx>0?1:-1)];
  if(i>=0&&next){window.show(next);}
},{passive:true});

/* قلوب عند النقر مرتين */
let lastTap=0;
addEventListener('pointerup',e=>{
  if(calmMode||e.target.closest('button,input'))return;
  const now=performance.now(),dbl=now-lastTap<300;lastTap=now;
  if(!dbl||el('gate').classList.contains('active'))return;
  for(let i=0;i<10;i++){
    const h=document.createElement('span');h.className='fx-heart';h.textContent='♥';
    h.style.cssText=`left:${e.clientX}px;top:${e.clientY}px;font-size:${12+Math.random()*18}px`;
    document.body.appendChild(h);
    h.animate([{transform:'translate(-50%,-50%) scale(.3)',opacity:1},{transform:`translate(${(Math.random()-.5)*160}px,${-90-Math.random()*150}px) rotate(${(Math.random()-.5)*60}deg)`,opacity:0}],{duration:1100+Math.random()*700,easing:'cubic-bezier(.2,.7,.3,1)'}).onfinish=()=>h.remove();
  }
});

/* ظهور سطور الرسالة */
if(!calmMode&&window.IntersectionObserver){
  const io=new IntersectionObserver(list=>list.forEach(x=>{if(x.isIntersecting){x.target.classList.remove('fx-wait');io.unobserve(x.target);}}),{root:el('letterScroll'),threshold:.15});
  el('letterScroll').querySelectorAll('p,.sign').forEach(p=>{p.classList.add('fx-wait');io.observe(p);});
}

/* الأغنية تبدي بهدوء (الآيفون يتجاهل التحكم بالصوت) */
const music=el('music');let fade;
music.addEventListener('play',()=>{clearInterval(fade);music.volume=0;fade=setInterval(()=>{music.volume=Math.min(1,music.volume+.05);if(music.volume>=1)clearInterval(fade);},100);});
})();

/* لمعة النجوم */
(()=>{
window.glint=(g,x,y,r,a=1)=>{g.save();g.globalAlpha=a;g.translate(x,y);g.fillStyle='#fff';g.shadowColor='#ffe2a0';g.shadowBlur=10;g.beginPath();for(let i=0;i<8;i++){const m=i%2?r*.12:r,t=i*Math.PI/4;g.lineTo(Math.cos(t)*m,Math.sin(t)*m);}g.fill();g.restore();};
const dot=rgb=>{const e=document.createElement('canvas');e.width=e.height=32;const q=e.getContext('2d'),r=q.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,'#fff');r.addColorStop(.3,`rgba(${rgb},.95)`);r.addColorStop(1,`rgba(${rgb},0)`);q.fillStyle=r;q.fillRect(0,0,32,32);return e;};
/* اسم مكتوب بنجوم مجمعة */
window.shineName=(size,d,text='حنين')=>{const w=Math.ceil(size*3.2),h=Math.ceil(size*2.2),e=document.createElement('canvas');e.width=w;e.height=h;const q=e.getContext('2d',{willReadFrequently:true});
  q.direction='rtl';q.textAlign='center';q.textBaseline='middle';q.font=`700 ${size}px 'Aref Ruqaa',Amiri,serif`;q.fillText(text,w/2,h/2);
  const px=q.getImageData(0,0,w,h).data,gap=Math.max(2,Math.round(size/22)),pts=[],imgs=[dot('255,215,130'),dot('255,240,200'),dot('190,215,255')];
  for(let y=0;y<h;y+=gap)for(let x=0;x<w;x+=gap)if(px[(y*w+x)*4+3]>128)pts.push({x:x-w/2+Math.random()-.5,y:y-h/2+Math.random()-.5,c:Math.random()<.6?0:Math.random()<.75?1:2,r:gap*(.75+Math.random()*.55),p:Math.random()*7});
  return{draw(g,cx,cy,k){const a=g.globalAlpha,op=g.globalCompositeOperation;g.globalCompositeOperation='lighter';
    pts.forEach((p,i)=>{g.globalAlpha=a*(.65+.35*Math.sin(k*4+p.p));g.drawImage(imgs[p.c],cx+p.x-p.r,cy+p.y-p.r,p.r*2,p.r*2);if(i%11===0){const tw=Math.max(0,Math.sin(k*2.6+p.p*5))**12;if(tw>.03)glint(g,cx+p.x,cy+p.y,size*.13*tw,tw*a);}});
    g.globalAlpha=a;g.globalCompositeOperation=op;}};
};
/* القلوب الطايرة تلمع */
const css=document.createElement('style');
css.textContent=`.env-heart,.fx-heart{animation:heartShine .9s ease-in-out infinite alternate}
@keyframes heartShine{to{text-shadow:0 0 8px #fff,0 0 22px #ff6f95,0 0 38px #ff3d6e;filter:brightness(1.4)}}`;
css.textContent+=`.env-address{color:transparent!important;text-shadow:none!important;background:linear-gradient(100deg,#d9a84e 25%,#ffe9ae 40%,#fff 50%,#ffe9ae 60%,#d9a84e 75%) 0 0/250% 100%;-webkit-background-clip:text;background-clip:text;filter:drop-shadow(0 0 6px #ffcf6eaa);animation:nameShine 2.6s linear infinite}
.env-address small{-webkit-text-fill-color:#f6dc9c}
@keyframes nameShine{from{background-position:100% 0}to{background-position:-66% 0}}`;
document.head.appendChild(css);
})();
