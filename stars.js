(()=>{
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
window.starName=done=>{
  if(calm)return done();
  const c=document.createElement('canvas'),W=innerWidth,H=innerHeight,d=Math.min(devicePixelRatio||1,2);
  c.className='star-name';c.width=W*d;c.height=H*d;c.setAttribute('aria-label','حنين');document.body.appendChild(c);
  const x=c.getContext('2d');x.scale(d,d);
  const o=document.createElement('canvas');o.width=W;o.height=H;const q=o.getContext('2d',{willReadFrequently:true});
  q.direction='rtl';q.textAlign='center';q.textBaseline='middle';
  q.font=`700 ${Math.min(W*.4,190)}px 'Aref Ruqaa',Amiri,serif`;q.fillText('حنين',W/2,H*.4);
  const data=q.getImageData(0,0,W,H).data,pts=[];
  for(let j=0;j<H;j+=3)for(let i=0;i<W;i+=3)if(data[(j*W+i)*4+3]>128)pts.push({tx:i,ty:j,c:Math.random()<.7?'#ffe2a0':'#fff'});
  const s=Math.min(W*.011,4.4);
  for(let k=0;k<150;k++){const t=k/150*Math.PI*2,m=.86+Math.random()*.14;
    pts.push({tx:W/2+16*Math.sin(t)**3*s*m,ty:H*.65-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*s*m,c:'#ff6f8f',h:1});}
  pts.forEach(p=>{p.x=Math.random()*W;p.y=Math.random()*H;p.w=Math.random()*600;p.r=.8+Math.random()*1.2;});
  const hearts=Array.from({length:22},()=>({x:Math.random()*W,y:H+Math.random()*H*.6,v:60+Math.random()*90,s:12+Math.random()*20}));
  let start,over=false,t0=0,leave=0;
  /* يبدي التلاشي والرسالة تظهر من وراه */
  function end(){if(over)return;over=true;leave=t0;c.style.pointerEvents='none';done();}
  c.onclick=end;
  function frame(now){
    if(!c.isConnected)return;start??=now;const t=now-start;
    x.clearRect(0,0,W,H);t0=t;
    const gone=over?(t-leave)/1000:0,fade=d=>1-Math.min(1,Math.max(0,(gone-d)/1.6));
    c.style.opacity=fade(1.1);
    for(const p of pts){
      const k=Math.min(1,Math.max(0,(t-p.w)/1900)),e=1-(1-k)**3;
      const beat=p.h&&k===1?1+.06*Math.max(0,Math.sin(t/170))**4:1;
      const f=1-fade((p.w%100)/100*.9);
      let px=p.x+((p.tx-W/2)*beat+W/2-p.x)*e,py=p.y+((p.ty-H*.65)*(p.h?beat:1)+H*.65-p.y)*e;
      px+=Math.sin(p.w)*55*f*f;py-=(30+p.w%80)*f*f;
      x.globalAlpha=Math.max(0,.55+.45*Math.sin(t/220+p.w))*(1-f);x.fillStyle=p.c;
      x.beginPath();x.arc(px,py,p.r,0,7);x.fill();
      if(!p.h&&f<1){const tw=Math.max(0,Math.sin(t/300+p.w*7))**16;if(tw>.3&&p.w<150)glint(x,px,py,9*tw,tw*(1-f));}
      if(p.w<30){x.fillRect(px-6,py-.4,12,.8);x.fillRect(px-.4,py-6,.8,12);}
    }
    x.shadowColor='#ff6b8f';x.shadowBlur=16;
    x.fillStyle='#ff5c7c';x.textAlign='center';
    for(const h of hearts){const y=h.y-h.v*t/1000;x.globalAlpha=.75*fade(.3);x.font=h.s+'px serif';x.fillText('♥',h.x+Math.sin(t/600+h.s)*14,y);}
    x.shadowBlur=0;
    if(t>2300){x.globalAlpha=Math.min(1,(t-2300)/700)*fade(.2);x.fillStyle='#ffe2a8';x.direction='rtl';x.textAlign='center';x.font="26px 'Aref Ruqaa',Amiri,serif";x.fillText('كل عام وأنتِ حبي',W/2,H*.8);}
    x.globalAlpha=1;
    if(t>6000)end();
    if(gone>2.8){c.remove();return;}
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
};
})();
