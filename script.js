const SECRET='200711',START=new Date(2026,7,22,0,0,0);const $=id=>document.getElementById(id);let code='',heartFrame=0;
const music=$('music');music.volume=.82;
function show(id){document.querySelectorAll('.scene').forEach(s=>s.classList.remove('active'));$(id).classList.add('active');scrollTo(0,0);if(id==='message'){const l=$('letterScroll');l.scrollTop=0;requestAnimationFrame(letterHint);}document.body.classList.toggle('celebrating',id==='song');if(id==='know')drawHeart();if(id==='song'){music.pause();music.currentTime=0;syncPlayer();startFireworks();}else stopFireworks();}
function dots(){[...$('dots').children].forEach((d,i)=>d.classList.toggle('on',i<code.length));}
function press(k){$('error').textContent='';if(k==='del')code=code.slice(0,-1);else if(k==='ok')unlock();else if(code.length<6)code+=k;dots();if(code.length===6)setTimeout(unlock,180);}
document.querySelectorAll('[data-key]').forEach(b=>b.onclick=()=>press(b.dataset.key));document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>show(b.dataset.go));
document.addEventListener('keydown',e=>{if(!$('gate').classList.contains('active'))return;if(/^[0-9]$/.test(e.key))press(e.key);if(e.key==='Backspace')press('del');if(e.key==='Enter')press('ok')});
function unlock(){if(code!==SECRET){$('error').textContent='الرمز غير صحيح، حاولي مرة ثانية';code='';dots();return;}code='';dots();show('intro');}
const pad=n=>String(Math.floor(n)).padStart(2,'0');function tick(){let s=Math.max(0,Math.floor((Date.now()-START)/1000));$('days').textContent=Math.floor(s/86400).toLocaleString('en-US');$('hours').textContent=pad(Math.floor(s/3600)%24);$('minutes').textContent=pad(Math.floor(s/60)%60);$('seconds').textContent=pad(s%60);}tick();setInterval(tick,1000);
function drawHeart(){
 const c=$('heart'),ctx=c.getContext('2d');let w=c.clientWidth,h=c.clientHeight,d=Math.min(window.devicePixelRatio||1,2);
 if(!w||!h)return;c.width=Math.round(w*d);c.height=Math.round(h*d);ctx.setTransform(d,0,0,d,0,0);
 const scale=Math.min(w/42,h/35),cx=w/2,cy=h/2+3,pts=[];
 for(let t=0;t<Math.PI*2;t+=.012){let x=16*Math.sin(t)**3,y=-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t));pts.push([cx+x*scale,cy+y*scale]);}
 const dust=Array.from({length:Math.round(Math.min(145,w*h/1250))},()=>({x:Math.random()*w,y:Math.random()*h,r:.35+Math.random()*1.2,p:Math.random()*8,s:.4+Math.random()*1.4}));
 const sparks=Array.from({length:26},(_,i)=>({a:i/26*Math.PI*2,r:scale*(19+Math.random()*5),p:Math.random()*7,size:.7+Math.random()*1.5}));
 let progress=0,last=0,raf=0,alive=true;cancelAnimationFrame(heartFrame);
 function frame(now){if(!alive)return;const dt=Math.min((now-last)/16.67||1,2);last=now;ctx.clearRect(0,0,w,h);
  const pulse=1+Math.sin(now/760)*.018;
  // soft atmospheric halo
  const halo=ctx.createRadialGradient(cx,cy,scale*2,cx,cy,scale*23);halo.addColorStop(0,'rgba(226,190,130,.12)');halo.addColorStop(1,'rgba(95,75,135,0)');ctx.fillStyle=halo;ctx.fillRect(0,0,w,h);
  dust.forEach(s=>{let tw=.2+.55*(.5+.5*Math.sin(now/900+s.p));ctx.globalAlpha=tw;ctx.fillStyle='#d8c8a7';ctx.beginPath();ctx.arc(s.x+Math.sin(now/1800+s.p)*3,s.y,s.r,0,Math.PI*2);ctx.fill();});ctx.globalAlpha=1;
  progress=Math.min(pts.length,progress+Math.max(1.1,dt*1.45));const n=Math.floor(progress);
  if(n>1){ctx.save();ctx.translate(cx,cy);ctx.scale(pulse,pulse);ctx.translate(-cx,-cy);
   ctx.beginPath();for(let i=0;i<n;i++){let [x,y]=pts[i];i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.closePath();
   const grad=ctx.createLinearGradient(cx-scale*18,cy-scale*15,cx+scale*18,cy+scale*15);grad.addColorStop(0,'#fff0cf');grad.addColorStop(.42,'#d8ae70');grad.addColorStop(1,'#9e83c4');
   ctx.strokeStyle=grad;ctx.lineWidth=1.55;const a0=ctx.globalAlpha;ctx.globalAlpha=.1;ctx.lineWidth=14;ctx.stroke();ctx.globalAlpha=.22;ctx.lineWidth=6;ctx.stroke();ctx.globalAlpha=a0;ctx.lineWidth=1.55;ctx.stroke();
   // tiny light beads travel along the completed outline
   for(let k=0;k<7;k++){let idx=(Math.floor(now/22)+k* Math.max(1,Math.floor(n/7)))%Math.max(1,n),[x,y]=pts[idx];ctx.beginPath();ctx.fillStyle='#fff4d9';glowAt(ctx,x,y,11,'245,214,157');ctx.arc(x,y,1.1+(k%3)*.45,0,Math.PI*2);ctx.fill();}ctx.restore();}
  sparks.forEach(s=>{let a=s.a+now/6500,x=cx+Math.cos(a)*s.r,y=cy+Math.sin(a)*s.r*.72;ctx.globalAlpha=.25+.65*(.5+.5*Math.sin(now/480+s.p));ctx.fillStyle='#f5dfb4';glowAt(ctx,x,y,s.size*5,'230,199,141');ctx.beginPath();ctx.arc(x,y,s.size,0,Math.PI*2);ctx.fill();});ctx.shadowBlur=0;ctx.globalAlpha=1;
  heartFrame=requestAnimationFrame(frame);
 }
 heartFrame=requestAnimationFrame(frame);
}
// The music is deliberately silent until the final scene and a deliberate Play tap.
const visual=$('visualizer'),fortyFiveConst=45;for(let i=0;i<fortyFiveConst;i++){let bar=document.createElement('i');bar.style.setProperty('--i',i);visual.appendChild(bar);}
function syncPlayer(){let playing=!music.paused;$('play').textContent=playing?'Ⅱ':'▶';visual.classList.toggle('active',playing);$('mute').textContent=music.muted?'♩':'♫';document.querySelector('.record').classList.toggle('playing',playing);}
$('play').onclick=()=>{if(music.paused)music.play().then(syncPlayer).catch(()=>{});else{music.pause();syncPlayer();}};$('mute').onclick=()=>{music.muted=!music.muted;syncPlayer();};$('restart').onclick=()=>{music.currentTime=0;if(music.paused)music.play().catch(()=>{});syncPlayer();};$('restartStory').onclick=()=>{music.pause();music.currentTime=0;show('gate');};
function time(n){n=Math.floor(n||0);return pad(n/60)+':'+pad(n%60);}
music.addEventListener('timeupdate',()=>{$('elapsed').textContent=time(music.currentTime);$('duration').textContent=time(music.duration||43.468);$('seek').value=music.duration?music.currentTime/music.duration*1000:0;});music.addEventListener('loadedmetadata',()=>$('duration').textContent=time(music.duration));music.addEventListener('play',syncPlayer);music.addEventListener('pause',syncPlayer);$('seek').addEventListener('input',()=>{if(music.duration)music.currentTime=Number($('seek').value)/1000*music.duration;});
// Deep space: nebulae, 3-depth parallax stars with bloom, meteors, warp between scenes.
const sky=$('sky'),ctx=sky.getContext('2d');
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const halos={};
function glowAt(g,x,y,r,rgb){const c=halos[rgb]||(halos[rgb]=sprite(rgb));g.drawImage(c,x-r,y-r,r*2,r*2);}
let stars=[],meteors=[],backdrop,W=0,H=0,warp=0,tx=0,ty=0,cx0=0,cy0=0,nextMeteor=800,prev=0;
function sprite(rgb){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'#fff');q.addColorStop(.08,`rgba(${rgb},.95)`);q.addColorStop(.3,`rgba(${rgb},.18)`);q.addColorStop(1,`rgba(${rgb},0)`);g.fillStyle=q;g.fillRect(0,0,64,64);return c;}
const glows=['150,185,255','215,228,255','255,255,255','255,226,180','255,185,140'].map(sprite);
let skyRes=1.5,late=0;
const universe=document.querySelector('.universe');
function layers(){universe.querySelectorAll('.backdrop').forEach(n=>n.remove());backdrop.className='backdrop';universe.insertBefore(backdrop,sky);}
function resizeSky(){const d=Math.min(devicePixelRatio||1,skyRes);W=universe.clientWidth;H=universe.clientHeight;sky.width=W*d;sky.height=H*d;ctx.setTransform(d,0,0,d,0,0);
 backdrop=document.createElement('canvas');const bd=Math.min(devicePixelRatio||1,1.5);backdrop.width=(W+60)*bd;backdrop.height=(H+60)*bd;const g=backdrop.getContext('2d');g.setTransform(bd,0,0,bd,0,0);g.globalCompositeOperation='lighter';
 const gauss=()=>(Math.random()+Math.random()+Math.random()-1.5)/1.5,len=Math.hypot(W,H),ang=-1.05;
 const band=(t,o)=>[W/2+Math.cos(ang)*t-Math.sin(ang)*o,H/2+Math.sin(ang)*t+Math.cos(ang)*o];
 const blob=(x,y,r,c)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c);q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2);};
 const cloud=(x,y,rgb,n,spread)=>{for(let i=0;i<n;i++)blob(x+gauss()*spread,y+gauss()*spread,18+Math.random()*60,`rgba(${rgb},.035)`);};
 cloud(W*.12,H*.22,'150,60,190',60,W*.3);cloud(W*.9,H*.66,'30,120,200',60,W*.3);cloud(W*.35,H*.9,'210,80,110',40,W*.25);
 for(let i=0;i<170;i++){const [x,y]=band((Math.random()-.5)*len,gauss()*W*.15);blob(x,y,18+Math.random()*55,i%3?'rgba(130,140,210,.035)':'rgba(230,180,140,.038)');}
 g.globalCompositeOperation='source-over';
 for(let i=0;i<70;i++){const [x,y]=band((Math.random()-.5)*len,gauss()*W*.06);blob(x,y,8+Math.random()*28,'rgba(2,3,9,.28)');}
 for(let i=0;i<2800;i++){const [x,y]=band((Math.random()-.5)*len,gauss()*W*.22);g.globalAlpha=.15+Math.random()*.55;g.fillStyle='#e4e8ff';g.fillRect(x,y,.7,.7);}
 stars=Array.from({length:Math.min(260,Math.floor(W*H/1700))},()=>{const z=Math.pow(Math.random(),2.2);return{x:Math.random()*W,y:Math.random()*H,z:.15+z,c:Math.floor(Math.random()*5),p:Math.random()*7,s:300+Math.random()*900};});}
function meteor(x=W*(.25+Math.random()*.85),y=H*Math.random()*.45){const v=11+Math.random()*9,a=2.55+Math.random()*.3;meteors.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,age:0,max:38+Math.random()*25,w:1.2+Math.random()*1.6});}
// Living spiral galaxy: every star rides its own tilted ellipse (density wave), inner stars orbit faster.
const galaxy=(()=>{const c=document.createElement('canvas'),g=c.getContext('2d');
 const rnd=()=>(Math.random()+Math.random()+Math.random()-1.5)/1.5;
 const soft=rgb=>{const e=document.createElement('canvas');e.width=e.height=64;const q=e.getContext('2d'),r=q.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,`rgba(${rgb},1)`);r.addColorStop(.4,`rgba(${rgb},.4)`);r.addColorStop(1,`rgba(${rgb},0)`);q.fillStyle=r;q.fillRect(0,0,64,64);return e;};
 const blue=soft('95,135,255'),pink=soft('255,90,175'),warm=soft('255,200,140'),core=soft('255,232,200'),white=soft('255,255,255'),shade=soft('6,4,18');
 const make=(n,f)=>Array.from({length:n},f);
 const orbit=(a,jit)=>({a,t:Math.random()*Math.PI*2,w:.11/(a+.22),tilt:a*5.4+(Math.random()<.5?0:Math.PI)+rnd()*jit,p:Math.random()*7});
 const small=innerWidth<600;
 const cols=['#bcd2ff','#ffffff','#ffe0b8','#ff9fd0'];
 const stars=make(small?3200:5000,()=>{const a=.05+Math.pow(Math.random(),.85)*.95,o=orbit(a,.42);o.c=a<.3?2:Math.random()<.07?3:Math.random()<.3?1:0;o.r=Math.random()<.05?2.4:Math.random()*.9+.7;o.al=.45+Math.random()*.55;return o;}).sort((x,y)=>x.c-y.c);
 const gas=make(small?150:220,(_,i)=>{const a=.12+Math.random()*.85,o=orbit(a,.25);o.img=i%7===0?pink:a<.34?warm:blue;o.s=.07+Math.random()*.12;o.al=i%7===0?.16:.11;return o;});
 const lanes=make(46,()=>{const a=.18+Math.random()*.6,o=orbit(a,.15);o.tilt+=.55;o.s=.05+Math.random()*.07;return o;});
 const bright=make(34,()=>orbit(.15+Math.random()*.8,.3));
 let size=0,px=0,d=1;
 const fit=()=>{d=Math.min(devicePixelRatio||1,1.4);size=Math.round(Math.min(1100,Math.max(innerWidth*1.55,innerHeight*.8)));px=Math.round(size*d);c.width=c.height=px;c.style.width=c.style.height=size+'px';};
 fit();addEventListener('resize',()=>{if(Math.abs(size-Math.round(Math.min(1100,Math.max(innerWidth*1.55,innerHeight*.8))))>40)fit();});
 let last=0,time=0;
 function draw(now){requestAnimationFrame(draw);if(document.hidden||now-last<32)return;const dt=Math.min((now-last)/1000,.1);last=now;time+=dt*(calm?.25:1);
  const R=px*.44,m=px/2,spin=time*.075;
  const at=o=>{const th=o.t+time*o.w*(1+0),x=Math.cos(th)*o.a*R,y=Math.sin(th)*o.a*R*.7,f=o.tilt+spin,cf=Math.cos(f),sf=Math.sin(f);return[m+x*cf-y*sf,m+x*sf+y*cf];};
  const put=(img,x,y,r)=>g.drawImage(img,x-r,y-r,r*2,r*2);
  g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,px,px);g.globalCompositeOperation='lighter';
  g.globalAlpha=.3;put(core,m,m,R*.5);
  for(const o of gas){const [x,y]=at(o);g.globalAlpha=o.al;put(o.img,x,y,o.s*R);}
  g.globalCompositeOperation='source-over';g.globalAlpha=.22;for(const o of lanes){const [x,y]=at(o);put(shade,x,y,o.s*R);}
  g.globalCompositeOperation='lighter';
  let col=-1;for(const o of stars){if(o.c!==col){col=o.c;g.fillStyle=cols[col];}const [x,y]=at(o),r=o.r*d;g.globalAlpha=o.al*(.72+.28*Math.sin(time*2.6+o.p));g.fillRect(x-r/2,y-r/2,r,r);}
  for(const o of bright){const [x,y]=at(o),k=Math.max(0,Math.sin(time*1.7+o.p*3));g.globalAlpha=.5+.5*k;put(white,x,y,(4+7*k*k)*d);if(k>.8){const L=18*d*(k-.8)*5;g.fillStyle='#fff';g.fillRect(x-L,y-d*.5,L*2,d);g.fillRect(x-d*.5,y-L,d,L*2);}}
  const beat=1+Math.sin(time*1.6)*.07;g.globalAlpha=.8;put(core,m,m,R*.2*beat);g.globalAlpha=1;put(white,m,m,R*.065*beat);
 }
 requestAnimationFrame(draw);
 return{el:c,get size(){return size;}};})();
let dust=[];
function sparkle(x,y,n=1){for(let i=0;i<n;i++){const a=Math.random()*7,v=Math.random()*(n>1?4:.6);dust.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-.3,age:0,max:35+Math.random()*35,r:3+Math.random()*7,c:Math.random()<.6?3:1});}}
function flare(now){const x=W*.04,y=H*.07,k=1+Math.sin(now/1300)*.08;glowAt(ctx,x,y,150*k,'255,190,120');glowAt(ctx,x,y,55*k,'255,240,215');
 const dx=W/2-x,dy=H/2-y;[[.45,22,'120,170,255'],[.8,10,'255,150,200'],[1.25,38,'140,255,220'],[1.65,16,'255,200,130']].forEach(([t,r,c])=>{ctx.globalAlpha=.13;glowAt(ctx,x+dx*t-cx0*20*t,y+dy*t-cy0*20*t,r*2,c);});ctx.globalAlpha=1;}
function orbit(now){const c=document.querySelector('.scene.active canvas[data-planet]');if(!c)return;const b=c.getBoundingClientRect();if(b.bottom<0)return;const x=b.x+b.width/2,y=b.y+b.height/2,R=c.dataset.planet==='saturn'?b.width*.46:Math.min(b.width,b.height)*.72;
 for(let ring=0;ring<2;ring++){const rx=R*(1+ring*.2),ry=rx*.3,tilt=ring?.35:-.3,ct=Math.cos(tilt),st=Math.sin(tilt),head=now/(1300+ring*700)*(ring?-1:1);
  ctx.globalAlpha=.16;ctx.strokeStyle='#bcd2ff';ctx.lineWidth=.8;ctx.beginPath();ctx.ellipse(x,y,rx,ry,tilt,0,7);ctx.stroke();
  for(let i=0;i<34;i++){const a=head-i*.055*(ring?-1:1),px=Math.cos(a)*rx,py=Math.sin(a)*ry,f=1-i/34;ctx.globalAlpha=f*.9;glowAt(ctx,x+px*ct-py*st,y+px*st+py*ct,1.5+f*(i?4:11),ring?'160,200,255':'255,205,140');}}
 ctx.globalAlpha=1;}
function comet(now){const p=(now%14000)/4200;if(p>1)return;const x=W*(1.15-1.4*p),y=H*(.12+.3*p*p),f=Math.sin(Math.PI*p);for(let i=0;i<46;i++){ctx.globalAlpha=f*(1-i/46)*.6;glowAt(ctx,x+i*5,y-i*(1.1+1.6*(1-p))+Math.sin(i*.6+now/200),3+i*.22,i<6?'255,255,255':'110,200,255');}ctx.globalAlpha=1;}
function skyFrame(now=0){if(!calm&&document.body.classList.contains('celebrating')&&now-prev<30){requestAnimationFrame(skyFrame);return;}const dt=Math.min((now-prev)/16.67||1,3);prev=now;if(skyRes>1&&now>3000){late=dt>1.45?late+1:Math.max(0,late-1);if(late>45){skyRes=1;const d=Math.min(devicePixelRatio||1,skyRes);sky.width=W*d;sky.height=H*d;ctx.setTransform(d,0,0,d,0,0);}}cx0+=(tx-cx0)*.04*dt;cy0+=(ty-cy0)*.04*dt;warp*=Math.pow(.95,dt);
 ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;ctx.clearRect(0,0,W,H);if(backdrop.parentNode!==universe)layers();backdrop.style.transform=`translate3d(${-30-cx0*10+Math.sin(now/9000)*12}px,${-30-cy0*10+Math.cos(now/11000)*12}px,0)`;
 ctx.globalCompositeOperation='lighter';
 {const size=galaxy.size,e=galaxy.el;e.style.opacity=document.querySelector('#message.active,#know.active')?.4:.95;
  e.style.transform=`translate3d(${W*.55-cx0*18-size/2}px,${H*.4-cy0*18-size/2}px,0) rotate(-.42rad) scale(1,.56)`;}
 for(const s of stars){if(!calm){s.x-=s.z*.09*dt;if(s.x<-30)s.x+=W+60;if(warp>.02){s.x+=(s.x-W/2)*warp*.05*s.z*dt;s.y+=(s.y-H/2)*warp*.05*s.z*dt;if(s.x>W+30||s.y<-30||s.y>H+30||s.x<-30){s.x=W/2+(Math.random()-.5)*W*.6;s.y=H/2+(Math.random()-.5)*H*.6;}}}
  const x=s.x-cx0*s.z*26,y=s.y-cy0*s.z*26,r=2+s.z*s.z*11;ctx.globalAlpha=Math.min(1,.45+s.z*.5)*(.78+.22*Math.sin(now/s.s+s.p));ctx.drawImage(glows[s.c],x-r,y-r,r*2,r*2);
  if(warp>.05){ctx.strokeStyle='#b9ccff';ctx.lineWidth=s.z;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-(x-W/2)*warp*.22*s.z,y-(y-H/2)*warp*.22*s.z);ctx.stroke();}
  if(s.z>1.07){const L=r*2.1*(.8+.2*Math.sin(now/500+s.p));ctx.globalAlpha=.3;ctx.fillStyle='#dce8ff';ctx.fillRect(x-L,y-.4,L*2,.8);ctx.fillRect(x-.4,y-L,.8,L*2);}}
 if(!calm&&now>nextMeteor){nextMeteor=now+900+Math.random()*2600;meteor();if(Math.random()<.18)for(let i=0;i<3;i++)setTimeout(meteor,180*i+120);}
 meteors=meteors.filter(m=>{m.x+=m.vx*dt;m.y+=m.vy*dt;m.age+=dt;const f=Math.max(0,Math.sin(Math.PI*Math.min(1,m.age/m.max))),ex=m.x-m.vx*13,ey=m.y-m.vy*13;
  const g=ctx.createLinearGradient(m.x,m.y,ex,ey);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(150,200,255,.55)');g.addColorStop(1,'rgba(120,90,255,0)');
  ctx.globalAlpha=f;ctx.strokeStyle=g;ctx.lineCap='round';ctx.lineWidth=m.w;ctx.beginPath();ctx.moveTo(m.x,m.y);ctx.lineTo(ex,ey);ctx.stroke();const r=9*m.w;ctx.drawImage(glows[1],m.x-r,m.y-r,r*2,r*2);return m.age<m.max;});
 flare(now);if(!calm){orbit(now);comet(now);}
 if(!calm&&Math.random()<.16*dt)sparkle(Math.random()*W,H*(.2+Math.random()*.8));
 dust=dust.filter(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.97;p.vy*=.98;p.age+=dt;ctx.globalAlpha=Math.max(0,Math.sin(Math.PI*Math.min(1,p.age/p.max)))*.9;ctx.drawImage(glows[p.c],p.x-p.r,p.y-p.r,p.r*2,p.r*2);return p.age<p.max;});
 requestAnimationFrame(skyFrame);}
resizeSky();layers();skyFrame();
// Phones fire "resize" whenever the address bar slides. Rebuild only when the sky's size really changes.
let resizeTimer=0;
addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{if(universe.clientWidth===W&&Math.abs(universe.clientHeight-H)<2)return;resizeSky();layers();if($('know').classList.contains('active'))drawHeart();if(document.body.classList.contains('celebrating'))sizeFireworks();},250);});
addEventListener('pointermove',e=>{tx=(e.clientX/W-.5)*2;ty=(e.clientY/H-.5)*2;},{passive:true});
addEventListener('deviceorientation',e=>{if(e.gamma!==null){tx=Math.max(-1,Math.min(1,e.gamma/30));ty=Math.max(-1,Math.min(1,(e.beta-45)/40));}},{passive:true});
addEventListener('pointerdown',e=>{if(!calm&&!e.target.closest('button,input,.letter-scroll')){meteor(e.clientX,e.clientY);sparkle(e.clientX,e.clientY,14);}},{passive:true});
addEventListener('pointermove',e=>{if(!calm&&e.pressure>0)sparkle(e.clientX,e.clientY);},{passive:true});
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>{if(!calm){warp=1;const r=b.getBoundingClientRect();sparkle(r.x+r.width/2,r.y+r.height/2,40);meteor();meteor();}}));
// Gentle depth response on touch, mouse and device movement.
let parallaxX=0,parallaxY=0;function setDepth(x,y){parallaxX=x;parallaxY=y;document.querySelector('.a1').style.transform=`translate3d(${x*10}px,${y*8}px,0) scale(1.08)`;document.querySelector('.a2').style.transform=`translate3d(${-x*12}px,${-y*9}px,0) scale(1.12)`;}
addEventListener('pointermove',e=>{setDepth((e.clientX/innerWidth-.5)*2,(e.clientY/innerHeight-.5)*2)},{passive:true});
addEventListener('deviceorientation',e=>{if(e.gamma!==null&&e.beta!==null)setDepth(Math.max(-1,Math.min(1,e.gamma/35)),Math.max(-1,Math.min(1,(e.beta-45)/45)));},{passive:true});


// Premium New Year fireworks. Runs only on the final scene and pauses off-screen.
const fireCanvas=$('fireworks'),fireCtx=fireCanvas.getContext('2d');
let fireW=0,fireH=0,fireD=1,fireRaf=0,fireLast=0,fireSpawn=0,bursts=[],embers=[],rockets=[];
const fireColors=[[255,218,155],[255,174,112],[205,174,255],[150,214,255],[255,230,195]];
function sizeFireworks(){fireD=1;fireW=universe.clientWidth;fireH=universe.clientHeight;fireCanvas.width=Math.round(fireW*fireD);fireCanvas.height=Math.round(fireH*fireD);fireCtx.setTransform(fireD,0,0,fireD,0,0);}
function launchBurst(x=fireW*(.13+Math.random()*.74),y=fireH*(.12+Math.random()*.43),color=fireColors[Math.floor(Math.random()*fireColors.length)],count=innerWidth<500?24:40){const particles=[];for(let i=0;i<count;i++){const a=Math.PI*2*i/count+(Math.random()-.5)*.12, speed=1.05+Math.random()*2.5;particles.push({x,y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,life:55+Math.random()*28,max:83,size:.7+Math.random()*1.35,tw:Math.random()*7});}bursts.push({particles,color});}
function launchRocket(){rockets.push({x:fireW*(.14+Math.random()*.72),y:fireH+8,target:fireH*(.14+Math.random()*.38),vx:(Math.random()-.5)*1.5,vy:-5.4-Math.random()*2.3,color:fireColors[Math.floor(Math.random()*fireColors.length)],trail:[]});}
function fireFrame(now){if(document.body.classList.contains('celebrating')&&now-fireLast<30){fireRaf=requestAnimationFrame(fireFrame);return;}if(!document.body.classList.contains('celebrating')){fireRaf=0;return;}const dt=Math.min((now-fireLast)/16.67||1,2);fireLast=now;fireCtx.clearRect(0,0,fireW,fireH);fireSpawn+=dt;if(fireSpawn>150){fireSpawn=0;launchRocket();if(Math.random()>.55)setTimeout(()=>{if(document.body.classList.contains('celebrating'))launchRocket();},360);}
 for(let i=rockets.length-1;i>=0;i--){const r=rockets[i];r.trail.push([r.x,r.y]);if(r.trail.length>12)r.trail.shift();r.x+=r.vx*dt;r.y+=r.vy*dt;r.vy+=.035*dt;fireCtx.strokeStyle=`rgba(${r.color.join(',')},.48)`;fireCtx.lineWidth=1.4;fireCtx.beginPath();r.trail.forEach((v,j)=>j?fireCtx.lineTo(v[0],v[1]):fireCtx.moveTo(v[0],v[1]));fireCtx.stroke();glowAt(fireCtx,r.x,r.y,14,r.color.join(','));fireCtx.fillStyle='#fff2d2';fireCtx.beginPath();fireCtx.arc(r.x,r.y,2,0,Math.PI*2);fireCtx.fill();if(r.y<=r.target||r.vy>=-.3){launchBurst(r.x,r.y,r.color);rockets.splice(i,1);}}fireCtx.shadowBlur=0;
 for(let b=bursts.length-1;b>=0;b--){const burst=bursts[b],[r,g,bl]=burst.color;for(let i=burst.particles.length-1;i>=0;i--){const p=burst.particles[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=Math.pow(.986,dt);p.vy=(p.vy+.026*dt)*Math.pow(.992,dt);p.life-=dt;const fade=Math.max(0,p.life/p.max),flicker=.72+.28*Math.sin(now*.035+p.tw);fireCtx.globalAlpha=fade*flicker;fireCtx.fillStyle=`rgb(${r},${g},${bl})`;glowAt(fireCtx,p.x,p.y,p.size*fade*6,`${r},${g},${bl}`);fireCtx.beginPath();fireCtx.arc(p.x,p.y,p.size*fade,0,Math.PI*2);fireCtx.fill();if(p.life<=0)burst.particles.splice(i,1);}if(!burst.particles.length)bursts.splice(b,1);}
 fireCtx.globalAlpha=1;fireCtx.shadowBlur=0;fireRaf=requestAnimationFrame(fireFrame);}
function startFireworks(){sizeFireworks();bursts=[];rockets=[];fireSpawn=0;fireLast=0;if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches&&!fireRaf)fireRaf=requestAnimationFrame(fireFrame);}
function stopFireworks(){if(fireRaf)cancelAnimationFrame(fireRaf);fireRaf=0;bursts=[];rockets=[];fireCtx.clearRect(0,0,fireW,fireH);}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopFireworks();else if(document.body.classList.contains('celebrating'))startFireworks();});

// Letter scrolling: hide the hint once the end is reached.
function letterHint(){const l=$('letterScroll'),end=l.scrollTop+l.clientHeight>=l.scrollHeight-6;l.classList.toggle('at-end',end);$('scrollHint').style.visibility=end?'hidden':'visible';}
$('letterScroll').addEventListener('scroll',letterHint,{passive:true});addEventListener('resize',()=>{if($('message').classList.contains('active'))letterHint();});

// Procedural planets: 3D noise textures, real day/night lighting, slow rotation. No image files.
(()=>{
const TW=1024,TH=512,LIGHT=(()=>{const v=[-.62,.42,.66],l=Math.hypot(...v);return v.map(n=>n/l);})();
const VS='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const FS=`precision highp float;
uniform sampler2D map,moonMap;uniform vec2 res;uniform float time,R,kind,roll,tilt;
const vec3 L=vec3(-.592,.401,.699);
vec3 loc(vec3 p){float c=cos(roll),s=sin(roll);p=vec3(p.x*c+p.y*s,-p.x*s+p.y*c,p.z);c=cos(tilt);s=sin(tilt);return vec3(p.x,p.y*c+p.z*s,-p.y*s+p.z*c);}
float h(float n){return fract(sin(n)*43758.5453);}
float ringA(float r){if(r<1.25||r>2.28||(r>1.93&&r<2.02))return 0.;float i=floor(r*70.),f=fract(r*70.);float n=mix(h(i),h(i+1.),f);return (r<1.53?.3:r<1.93?.92:.65)*(.55+n*.45);}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
vec2 uv(vec3 n,float spin){return vec2(fract(atan(n.z,n.x)/6.28318+spin),.5-asin(clamp(n.y,-1.,1.))/3.14159);}
void over(inout vec4 d,vec3 c,float a){d=vec4(c*a+d.rgb*(1.-a),a+d.a*(1.-a));}
void main(){
 vec2 q=(gl_FragCoord.xy-res*.5)/R;float d=length(q),px=1./R;vec4 o=vec4(0.);float depth=-9.;
 vec3 atm=kind<.5?vec3(.25,.55,1.):kind<1.5?vec3(1.,.8,.5):kind<2.5?vec3(.55,.6,.75):vec3(1.,.45,.25);
 float side=max(0.,dot(q/max(d,.001),L.xy)+.45);
 if(d>1.-px){float g=exp(-max(0.,d-1.)*13.)*side*(kind>1.5&&kind<2.5?.2:.75)*(1.-smoothstep(1.08,1.16,d));over(o,atm,clamp(g,0.,1.));}
 if(d<1.){float z=sqrt(1.-d*d);vec3 p=vec3(q,z),n=loc(p);vec3 c=texture2D(map,uv(n,time*.045)).rgb;c=c*c;
  float day=dot(p,L),lit=smoothstep(-.12,.35,day)*max(day+.12,0.)*1.8;
  if(kind>.5&&kind<1.5){vec3 l=loc(L);float t=-n.y/l.y;if(t>0.)lit*=1.-.7*ringA(length(n.xz+l.xz*t));}
  vec3 col=c*(lit+.006);
  if(kind<.5){float spec=pow(max(dot(reflect(-L,p),vec3(0,0,1)),0.),28.);col+=vec3(1.,.85,.6)*spec*smoothstep(.02,.12,c.b-c.r)*.7;
   float city=step(c.b,c.g*1.3)*step(c.r,.5)*step(.86,h(dot(floor(uv(n,time*.045)*vec2(520.,260.)),vec2(12.9,78.2))));col+=vec3(1.,.6,.2)*city*smoothstep(-.1,-.35,day)*.25;}
  col+=atm*pow(1.-z,2.2)*max(day+.25,0.)*(kind>1.5&&kind<2.5?.25:1.3);
  col=pow(aces(col*.92),vec3(.4545));over(o,col,clamp((1.-d)*R,0.,1.));depth=z;}
 if(kind>.5&&kind<1.5){vec3 nr=loc(vec3(0,0,1));vec3 base=loc(vec3(q,0.));float z=-base.y/nr.y;vec3 hit=base+nr*z;float r=length(hit.xz),a=ringA(r);
  if(a>0.&&z>depth){vec3 l=loc(L);float al=dot(hit,l);float sh=(al<0.&&dot(hit,hit)-al*al<1.)?.12:1.;float n=h(floor(r*34.));vec3 c=mix(vec3(.55,.46,.35),vec3(.98,.9,.75),n)*sh;over(o,c,a*.94);}}
 if(kind<1.5){float a=time*(kind<.5?.55:.3),rad=kind<.5?1.42:2.45;vec3 m=vec3(cos(a)*rad,sin(a)*rad*.28,sin(a)*rad*.8);float mr=kind<.5?.17:.13;vec2 e=(q-m.xy)/mr;float e2=dot(e,e);
  if(e2<1.){float z=sqrt(1.-e2),mz=m.z+z*mr;if(d>=1.||mz>depth){vec3 n=vec3(e,z);vec3 c=texture2D(moonMap,uv(n,time*.01)).rgb;c=c*c*(max(dot(n,L),0.)*2.2+.015);over(o,pow(aces(c),vec3(.4545)),clamp((1.-sqrt(e2))*R*mr,0.,1.));}}}
 gl_FragColor=o;
}`;
const images={};
const ready=Promise.all(Object.entries(PLANET_TEXTURES).map(([k,src])=>{const im=new Image();im.src=src;images[k]=im;return im.decode();}));
function build(canvas){
 const kind=canvas.dataset.planet,id=['earth','saturn','moon','mars'].indexOf(kind),gl=canvas.getContext('webgl',{premultipliedAlpha:true,antialias:false});if(!gl)return null;
 const prog=gl.createProgram();[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]].forEach(([t,src])=>{const sh=gl.createShader(t);gl.shaderSource(sh,src);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(sh));gl.attachShader(prog,sh);});
 gl.linkProgram(prog);gl.useProgram(prog);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 [kind,'moon'].forEach((k,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,images[k]);[[gl.TEXTURE_WRAP_S,gl.REPEAT],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]].forEach(([a,b])=>gl.texParameteri(gl.TEXTURE_2D,a,b));});
 const u=n=>gl.getUniformLocation(prog,n),d=Math.min(devicePixelRatio||1,2),W=Math.round(canvas.clientWidth*d),H=Math.round(canvas.clientHeight*d);canvas.width=W;canvas.height=H;gl.viewport(0,0,W,H);
 gl.uniform1i(u('map'),0);gl.uniform1i(u('moonMap'),1);gl.uniform2f(u('res'),W,H);gl.uniform1f(u('kind'),id);
 gl.uniform1f(u('R'),id===1?Math.min(W/5.3,H/2.4):id===0?Math.min(W,H)/3.25:Math.min(W,H)*.42);gl.uniform1f(u('roll'),id===1?-.3:-.35);gl.uniform1f(u('tilt'),id===1?.42:.16);
 const time=u('time');return{draw(t){gl.uniform1f(time,t);gl.drawArrays(gl.TRIANGLES,0,3);}};
}
const made=new Map();
let spin=0,speed=0,grab=null;
document.querySelectorAll('canvas[data-planet]').forEach(c=>{c.style.touchAction='pan-y';c.style.cursor='grab';c.addEventListener('pointerdown',e=>{grab=e.clientX;c.setPointerCapture(e.pointerId);});c.addEventListener('pointermove',e=>{if(grab===null)return;speed=(e.clientX-grab)*.09;spin+=speed;grab=e.clientX;});['pointerup','pointercancel'].forEach(n=>c.addEventListener(n,()=>grab=null));});
function loop(now){requestAnimationFrame(loop);if(document.hidden)return;if(grab===null){spin+=speed;speed*=.95;}
 document.querySelectorAll('.scene.active canvas[data-planet]').forEach(c=>{if(!made.has(c)){if(!c.clientWidth)return;made.set(c,build(c));made.get(c)?.draw(8);}else if(!calm)made.get(c)?.draw(8+now/1000+spin);});}
ready.then(()=>{requestAnimationFrame(loop);if(calm)return;const todo=[...document.querySelectorAll('canvas[data-planet]')];
 (function warm(){const c=todo.shift();if(!c)return;if(!made.has(c)){const s=c.closest('.scene'),hidden=!s.classList.contains('active');if(hidden)s.style.cssText='display:flex;visibility:hidden;position:absolute;top:0;left:0;right:0';if(c.clientWidth){const planet=build(c);made.set(c,planet);planet?.draw(8);}if(hidden)s.style.cssText='';}setTimeout(warm,250);})();});
})();

// Staggered reveal on every scene, and a light ripple on taps.
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function reveal(scene){if(still)return;[...scene.children].filter(e=>!e.matches('.topline,.bottom-note,.brand')).forEach((e,i)=>e.animate([{opacity:0,translate:'0 22px'},{opacity:1,translate:'0 0'}],{duration:520,delay:i*50,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'}));
 scene.querySelectorAll('.letter-scroll p').forEach((e,i)=>e.animate([{opacity:0,translate:'0 14px'},{opacity:1,translate:'0 0'}],{duration:600,delay:200+i*100,easing:'ease-out',fill:'backwards'}));}
new MutationObserver(list=>list.forEach(m=>{const t=m.target,was=(m.oldValue||'').includes('active');if(!was&&t.classList.contains('active'))reveal(t);})).observe(document.querySelector('main'),{subtree:true,attributes:true,attributeFilter:['class'],attributeOldValue:true});
reveal($('gate'));
document.addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(!b||still)return;const r=b.getBoundingClientRect(),o=document.createElement('span');o.className='ripple';o.style.left=e.clientX-r.left+'px';o.style.top=e.clientY-r.top+'px';b.appendChild(o);o.addEventListener('animationend',()=>o.remove());});

// Cinematic opening: her name gathers out of stardust after the passcode.
async function nameReveal(){
 if(still)return;
 await Promise.race([document.fonts.load("700 120px 'Aref Ruqaa'",'حنين'),new Promise(r=>setTimeout(r,700))]).catch(()=>{});
 const o=document.createElement('div');o.className='name-reveal';o.style.cssText='transition:none;background:radial-gradient(circle at 50% 45%,#1b1138f5,#03040cfc 75%)';const c=document.createElement('canvas');o.appendChild(c);document.body.appendChild(o);
 const w=innerWidth,h=innerHeight,d=Math.min(devicePixelRatio||1,2);c.width=w*d;c.height=h*d;const g=c.getContext('2d');
 const rnd=(a,b)=>a+Math.random()*(b-a),clamp=v=>Math.min(1,Math.max(0,v));
 const S=Math.min(w*.95/32,h*.78/30),cx=w/2,cy=h*.46,beatY=cy+2*S;
 const edge=(t,m=1)=>[cx+16*Math.sin(t)**3*S*m,cy-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*S*m];

 /* قناع الاسم */
 const mk=()=>{const e=document.createElement('canvas');e.width=w;e.height=h;return[e,e.getContext('2d',{willReadFrequently:true})];};
 const [,x]=mk();let size=200;const font=()=>x.font=`700 ${size}px 'Aref Ruqaa',Amiri,serif`;
 font();size*=S*22/x.measureText('حنين').width;font();x.textAlign='center';x.textBaseline='middle';x.direction='rtl';
 const ny=cy-2.5*S;x.fillText('حنين',cx,ny);const name=x.getImageData(0,0,w,h).data;
 /* مساحة داخل القلب بدون مكان الاسم */
 const [,m]=mk();m.beginPath();for(let i=0;i<=90;i++)m.lineTo(...edge(i/90*Math.PI*2,.9));m.fill();
 m.globalCompositeOperation='destination-out';m.font=x.font;m.textAlign='center';m.textBaseline='middle';m.direction='rtl';m.lineWidth=S*1.6;m.lineJoin='round';m.strokeText('حنين',cx,ny);m.fillText('حنين',cx,ny);
 const inside=m.getImageData(0,0,w,h).data;

 /* صور جاهزة للنقاط والنجوم والقلوب */
 const sprite=(color,kind)=>{const e=document.createElement('canvas');e.width=e.height=64;const q=e.getContext('2d');q.translate(32,32);q.shadowColor=color;q.shadowBlur=12;q.fillStyle=color;q.beginPath();
  if(kind==='heart'){for(let i=0;i<=40;i++){const t=i/40*Math.PI*2;q.lineTo(16*Math.sin(t)**3*1.25,-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*1.25);}}
  else if(kind==='star'){for(let i=0;i<8;i++){const r=i%2?3.5:28,a=i*Math.PI/4;q.lineTo(Math.cos(a)*r,Math.sin(a)*r);}}
  else q.arc(0,0,14,0,7);
  q.fill();return e;};
 const gold=['#ffe2a0','#fff6dc','#ffffff'].map(k=>sprite(k,'dot')),spark=sprite('#ffe9b8','star'),
  reds=['#ff4f78','#ff7d9c','#ffa9bd','#e83363'].map(k=>sprite(k,'heart')),pink=sprite('#ff7794','dot');
 const pick=a=>a[Math.floor(Math.random()*a.length)],pts=[];
 const add=(tx,ty,img,s,delay,extra)=>{const a=rnd(0,7),r=rnd(.35,.8)*Math.max(w,h);
  pts.push({tx,ty,img,s,d:delay,sx:tx+Math.cos(a)*r,sy:ty+Math.sin(a)*r,p:rnd(0,7),curl:rnd(-90,90),out:rnd(0,1),vx:rnd(-45,45),vy:rnd(-110,-25),...extra});};
 /* القلوب الصغيرة داخل القلب الجبير */
 const step=Math.max(13,S*1.55);
 for(let j=0,row=0;j<h;j+=step*.9,row++)for(let i=(row%2)*step/2;i<w;i+=step){const px=i+rnd(-2,2),py=j+rnd(-2,2);
  if(inside[((py|0)*w+(px|0))*4+3]>128)add(px,py,pick(reds),step*rnd(1.25,1.75),rnd(.5,1.7),{heart:1,a:.8});}
 /* حدود القلب الجبير */
 for(let i=0;i<150;i++){const t=i/150*Math.PI*2,[px,py]=edge(t,1);add(px,py,i%5?pink:reds[0],i%5?rnd(12,20):rnd(24,32),i/150*1.1,{heart:1,a:1});}
 for(let i=0;i<90;i++){const [px,py]=edge(rnd(0,7),rnd(.97,1.07));add(px,py,pink,rnd(6,11),rnd(.3,1.5),{heart:1,a:.6});}
 /* اسم حنين بالنجوم */
 const gap=Math.max(3,Math.round(size/38));
 for(let j=0;j<h;j+=gap)for(let i=0;i<w;i+=gap)if(name[(j*w+i)*4+3]>128){
  const big=Math.random()<.05;add(i,j,big?spark:pick(gold),gap*(big?rnd(4,6):rnd(2,2.7)),rnd(.2,1.4),{a:1,big});}
 /* قلوب طايرة بالخلفية */
 const floats=Array.from({length:34},()=>({x:rnd(0,w),y:rnd(0,h),s:rnd(14,40),v:rnd(18,55),p:rnd(0,7),img:pick(reds)}));

 let leaveAt=6.2,now0=0;
 o.onclick=()=>{leaveAt=Math.min(leaveAt,now0);o.style.pointerEvents='none';};
 const start=performance.now();
 (function frame(now){if(!o.isConnected)return;const k=Math.max(0,(now-start)/1000);now0=k;
  const gone=k-leaveAt;g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);
  if(gone>0)o.style.pointerEvents='none';
  o.style.opacity=1-clamp((gone-1)/1.8);
  const beat=k>2.9&&gone<0?1+.045*(Math.max(0,Math.sin(k*5.2))**8+.6*Math.max(0,Math.sin(k*5.2-1))**8):1;
  g.globalCompositeOperation='lighter';
  const glow=clamp(k/2.5)*(1-clamp(gone/2));
  const q=g.createRadialGradient(cx,beatY,0,cx,beatY,S*20*beat);q.addColorStop(0,`rgba(255,70,120,${.2*glow})`);q.addColorStop(1,'rgba(255,70,120,0)');g.fillStyle=q;g.fillRect(0,0,w,h);
  for(const f of floats){const y=((f.y-f.v*k)%(h+60)+h+60)%(h+60)-30;g.globalAlpha=.28*clamp(k)*(1-clamp(gone/2));g.drawImage(f.img,f.x+Math.sin(k+f.p)*16-f.s/2,y,f.s,f.s);}
  /* موجة ضوء لما يكتمل التجمع */
  const ring=(k-2.9)/1.2;if(ring>0&&ring<1){g.globalAlpha=(1-ring)*.55;g.strokeStyle='#ff9db4';g.lineWidth=3*(1-ring)+1;g.beginPath();for(let i=0;i<=90;i++)g.lineTo(...edge(i/90*Math.PI*2,1+ring*.45));g.stroke();}
  g.globalCompositeOperation='source-over';
  for(const p of pts){const n=clamp((k-p.d)/1.5);if(!n)continue;const e=1-(1-n)**3,swirl=Math.sin(e*Math.PI)*p.curl;
   let px=p.sx+(p.tx-p.sx)*e+swirl,py=p.sy+(p.ty-p.sy)*e-swirl*.5;
   if(p.heart&&n===1){px=cx+(px-cx)*beat;py=beatY+(py-beatY)*beat;}
   const f=clamp((gone-p.out*.9)/1.5);px+=p.vx*f*f+Math.sin(f*4+p.p)*10*f;py+=p.vy*f*f;
   const tw=.82+.18*Math.sin(k*4+p.p),s=p.s*(p.big?.75+.35*Math.sin(k*3+p.p):1)*(1-.45*f);
   g.globalAlpha=p.a*n*tw*(1-f)**1.5;g.drawImage(p.img,px-s/2,py-s/2,s,s);}
  if(k>2&&gone<.6){g.globalCompositeOperation='lighter';pts.forEach((p,i)=>{if(p.heart&&p.s<20)return;const tw=Math.max(0,Math.sin(k*3+i*1.7))**14;if(tw>.05&&i%(p.heart?3:7)===0)glint(g,p.tx,p.ty,(p.heart?11:8)*tw,tw*(1-clamp(gone/.6)));});g.globalCompositeOperation='source-over';}
  g.globalAlpha=1;
  if(gone>2.9){o.remove();return;}
  requestAnimationFrame(frame);})(start);
}
let opened=false;
new MutationObserver(()=>{const gate=$('gate').classList.contains('active');if(gate){opened=false;return;}if(!opened&&$('intro').classList.contains('active')){opened=true;nameReveal();}}).observe(document.querySelector('main'),{subtree:true,attributes:true,attributeFilter:['class']});

// Five small stars show where she is in the story.
const steps=['intro','beginning','message','know','song'],trail=document.createElement('nav');trail.className='trail';trail.setAttribute('aria-label','مراحل الحكاية');
steps.forEach((id,i)=>{const b=document.createElement('button');b.textContent='✦';b.setAttribute('aria-label','المشهد '+(i+1));b.onclick=()=>show(id);trail.appendChild(b);});document.body.appendChild(trail);
function markTrail(){const n=steps.findIndex(id=>$(id).classList.contains('active'));trail.hidden=n<0;[...trail.children].forEach((b,i)=>{b.classList.toggle('done',i<=n);b.classList.toggle('now',i===n);});}
new MutationObserver(markTrail).observe(document.querySelector('main'),{subtree:true,attributes:true,attributeFilter:['class']});markTrail();

// Touching the heart makes it burst with light.
$('heart').addEventListener('click',e=>{if(!still){sparkle(e.clientX,e.clientY,60);meteor();}});

// Soft cross-fade between scenes: the old one drifts away before the next arrives.
const switchScene=show;let moving=false;
show=function(id){
 const old=document.querySelector('.scene.active');
 if(still||!old||old.id===id){switchScene(id);return;}
 if(moving)return;moving=true;
 const out=old.animate([{opacity:1,translate:'0 0'},{opacity:0,translate:'0 -10px'}],{duration:260,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'});
 out.onfinish=()=>{switchScene(id);out.cancel();moving=false;};
};

// Counter: rolling digits inside glowing rings.
const units=[['days',365],['hours',24],['minutes',60],['seconds',60]].map(([id,max])=>{const src=$(id),view=document.createElement('b'),cell=src.parentElement;view.className='roll';src.hidden=true;cell.insertBefore(view,src);return{src,view,max,cell};});
function paintUnits(){units.forEach(u=>{const text=u.src.textContent,value=Number(text.replace(/,/g,''));u.cell.style.setProperty('--p',((value%u.max)/u.max*100).toFixed(1));
 if(u.view.children.length!==text.length)u.view.replaceChildren(...[...text].map(()=>document.createElement('span')));
 [...text].forEach((ch,i)=>{const s=u.view.children[i];if(s.textContent===ch)return;s.textContent=ch;if(!still)s.animate([{opacity:0,translate:'0 -60%'},{opacity:1,translate:'0 0'}],{duration:520,easing:'cubic-bezier(.16,1,.3,1)'});});});}
paintUnits();setInterval(paintUnits,250);

// While the song plays, soft lights rise around the record.
setInterval(()=>{if(still||music.paused||!$('song').classList.contains('active'))return;const r=document.querySelector('.record').getBoundingClientRect(),a=Math.random()*7;sparkle(r.x+r.width/2+Math.cos(a)*r.width/2,r.y+r.height/2+Math.sin(a)*r.height/2,2);},90);

// A living 3D heart made of light: gathers, beats twice, sways gently.
drawHeart=function(){
 cancelAnimationFrame(heartFrame);
 const c=$('heart'),g=c.getContext('2d'),w=c.clientWidth,h=c.clientHeight;if(!w||!h)return;
 const d=Math.min(devicePixelRatio||1,1.5);c.width=w*d;c.height=h*d;g.setTransform(d,0,0,d,0,0);
 const label=shineName(Math.min(w/38,h/33)*8,d);
 const S=Math.min(w/38,h/33),edge=t=>[16*Math.sin(t)**3,-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))];
 const pts=Array.from({length:900},(_,i)=>{const t=Math.random()*Math.PI*2,rim=i<380,k=rim?.96+Math.random()*.06:Math.pow(Math.random(),.45),[x,y]=edge(t),z=(Math.random()<.5?-1:1)*Math.sqrt(Math.max(0,1-k*k))*7+(Math.random()-.5);
  return{x:x*k,y:y*k-2,z,c:rim&&Math.random()<.3?'255,215,150':Math.random()<.2?'255,170,200':'255,70,130',r:rim?2.2+Math.random()*2.6:1.6+Math.random()*3,p:Math.random()*7,sx:(Math.random()-.5)*w*1.4,sy:(Math.random()-.5)*h*1.4};});
 const start=performance.now();
 (function frame(now){if(!$('know').classList.contains('active'))return;
  const k=(now-start)/1000,gather=still?1:1-Math.pow(1-Math.min(1,k/1.9),3),b=(k*.85)%1,beat=still?1:1+.07*Math.exp(-((b-.1)**2)/.003)+.045*Math.exp(-((b-.32)**2)/.004),ry=still?0:Math.sin(k*.7)*.55,cs=Math.cos(ry),sn=Math.sin(ry),cx=w/2,cy=h/2;
  g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,w,h);g.globalCompositeOperation='lighter';
  g.globalAlpha=.28*gather*beat;glowAt(g,cx,cy,S*19*beat,'255,60,120');
  for(const p of pts){const X=p.x*cs+p.z*sn,Z=-p.x*sn+p.z*cs,f=1+Z/60,px=cx+X*S*f*beat,py=cy+p.y*S*f*beat;
   g.globalAlpha=Math.max(.12,Math.min(1,.62+Z/18))*(.8+.2*Math.sin(now/260+p.p));glowAt(g,cx+p.sx+(px-cx-p.sx)*gather,cy+p.sy+(py-cy-p.sy)*gather,p.r*f*1.7,p.c);}
  // a comet of light tracing the outline
  for(let i=0;i<40;i++){const [x,y]=edge(k*1.6-i*.035),q=(1-i/40)*gather;g.globalAlpha=q;glowAt(g,cx+x*cs*S*1.1*beat,cy+(y-2)*S*1.1*beat,2+q*9,'255,225,170');}
  g.globalCompositeOperation='source-over';
  for(let i=0;i<30;i++){const [x,y]=edge(i/30*Math.PI*2),X=x*cs,Z=-x*sn,f=1+Z/60,tw=Math.max(0,Math.sin(k*2.4+i*2.3))**10;if(tw>.02)glint(g,cx+X*S*f*beat,cy+(y-2)*S*f*beat,S*1.5*tw,tw*gather);}
  if(k>1.3){g.globalAlpha=Math.min(1,k-1.3);g.save();g.translate(cx,cy-S);g.scale(beat,beat);label.draw(g,0,0,k);g.restore();}
  heartFrame=requestAnimationFrame(frame);})(start);
};

// The galaxy sits on its own layer between the nebulae and the stars.
galaxy.el.className='galaxy';universe.insertBefore(galaxy.el,sky);
// Aurora ribbons: painted once, swayed by the graphics chip.
(()=>{const c=document.createElement('canvas');c.className='ribbons';c.width=900;c.height=500;const g=c.getContext('2d');g.globalCompositeOperation='lighter';
 [['80,255,200',150],['120,150,255',215],['255,110,200',275]].forEach(([rgb,base],n)=>{for(let x=0;x<900;x+=3){const y=base+Math.sin(x/120+n*2)*55+Math.sin(x/47+n)*18,len=90+Math.sin(x/31+n*3)*40,q=g.createLinearGradient(0,y-len,0,y+22),f=Math.sin(Math.PI*x/900)*(.55+.45*Math.sin(x/13+n));
   q.addColorStop(0,`rgba(${rgb},0)`);q.addColorStop(.82,`rgba(${rgb},${Math.max(0,.13*f)})`);q.addColorStop(1,`rgba(${rgb},0)`);g.fillStyle=q;g.fillRect(x,y-len,3,len+22);}});
 universe.insertBefore(c,sky);})();
