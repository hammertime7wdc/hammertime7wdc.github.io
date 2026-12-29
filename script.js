const c=document.getElementById('bg'),x=c.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let W,H,paused=false;const size=()=>{W=c.width=innerWidth;H=c.height=innerHeight};
const anchors=[[.12,.18],[.3,.42],[.5,.2],[.7,.39],[.88,.18],[.17,.76],[.4,.84],[.64,.72],[.84,.82]];
const targets=anchors.map(([x,y],i)=>({
  x,y,vx:(i%2?1:-1)*(.006+(i%3)*.002),vy:(i%3-1)*.003,size:34+(i%3)*7
}));
let lastFrame=0;
function draw(t){const dt=Math.min(t-lastFrame,50);lastFrame=t;x.clearRect(0,0,W,H);x.lineWidth=1;x.strokeStyle='#ffffff12';
const hexSize=40,hexWidth=Math.sqrt(3)*hexSize,rowStep=1.5*hexSize;
const offset=!still&&!paused?(t/180)%hexWidth:0;x.beginPath();
for(let row=-1;row<=Math.ceil(H/rowStep)+1;row++){
  const cy=row*rowStep-offset*(rowStep/hexWidth),rowOffset=(row%2)*hexWidth/2;
  for(let col=-1;col<=Math.ceil(W/hexWidth)+1;col++){
    const cx=col*hexWidth+rowOffset-offset;
    for(let side=0;side<6;side++){
      const angle=Math.PI/3*side,px=cx+hexSize*Math.cos(angle),py=cy+hexSize*Math.sin(angle);
      if(side===0)x.moveTo(px,py);else x.lineTo(px,py)
    }
    x.closePath()
  }
}
x.stroke();
const scan=!still&&!paused?(t/6)%(H+200)-100:-100;
if(!still&&!paused){x.fillStyle='#ffffff30';x.fillRect(0,scan,W,1.5)}
targets.forEach((target,i)=>{
  if(W<700&&i>=6)return;
  if(!still&&!paused){target.x+=target.vx*dt/1000;target.y+=target.vy*dt/1000}
  const radius=target.size/2,m=radius+15,px=target.x*W,py=target.y*H;
  const edgeX=(m+2)/W,edgeY=(m+2)/H;
  if(target.x<edgeX||target.x>1-edgeX)target.vx*=-1;
  if(target.y<edgeY||target.y>1-edgeY)target.vy*=-1;
  const detected=Math.abs(py-scan)<120,tone=['#ffffff','#dddddd','#aaaaaa'][i%3];
  x.strokeStyle=detected?tone+'a0':'#f2f2f050';x.beginPath();
  if(i%3===0)x.arc(px,py,radius*.62,0,Math.PI*2);
  else if(i%3===1)x.rect(px-radius*.55,py-radius*.55,radius*1.1,radius*1.1);
  else{x.moveTo(px,py-radius*.7);x.lineTo(px+radius*.65,py+radius*.5);x.lineTo(px-radius*.65,py+radius*.5);x.closePath()}
  x.stroke();
  const corner=10;x.strokeStyle=detected?tone+'e0':'#f2f2f07a';x.lineWidth=detected?1.5:1;x.beginPath();
  [[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([sx,sy])=>{x.moveTo(px+sx*m,py+sy*(m-corner));x.lineTo(px+sx*m,py+sy*m);x.lineTo(px+sx*(m-corner),py+sy*m)});
  x.stroke();x.lineWidth=1;x.font='10px monospace';x.fillStyle=detected?tone+'ff':'#f2f2f0aa';
  x.fillText('TRACK 0'+(i+1),px-m,py-m-6);x.fillStyle=detected?tone+'cc':'#f2f2f080';
  x.fillText(detected?'DETECTED':'SCANNING',px-m,py+m+13)
});
if(!still&&!paused)requestAnimationFrame(draw)}
size();addEventListener('resize',()=>{size();if(still||paused)draw(0)});draw(0);

let wordAnimation=null;
const mb=document.getElementById('motion');mb.hidden=still;mb.onclick=()=>{paused=!paused;mb.textContent=paused?'Play motion':'Pause motion';mb.setAttribute('aria-pressed',paused);if(!paused)requestAnimationFrame(draw);if(wordAnimation){if(paused)wordAnimation.pause();else wordAnimation.play()}};
const cb=document.getElementById('copy');cb.onclick=()=>{const fail=()=>cb.textContent='Select the address above to copy';try{navigator.clipboard.writeText('sabiojacob10@gmail.com').then(()=>cb.textContent='Copied',fail)}catch(e){fail()}};
const wd=document.getElementById('word'),words=['see','read'];let wordIndex=0;
function animateWord(from,to,onfinish){
  wordAnimation=wd.animate(
    [{transform:'perspective(600px) rotateX('+from+'deg)'},{transform:'perspective(600px) rotateX('+to+'deg)'}],
    {duration:350,easing:'ease-in-out'}
  );
  if(onfinish)wordAnimation.onfinish=onfinish
}
if(!still&&wd&&typeof wd.animate==='function')setInterval(()=>{
  if(paused)return;
  animateWord(0,90,()=>{
    wordIndex=(wordIndex+1)%words.length;wd.textContent=words[wordIndex];animateWord(-90,0)
  })
},3200);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)document.querySelectorAll('nav>a').forEach(a=>a.getAttribute('href')==='#'+e.target.id?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))}),{rootMargin:'-45% 0px -50% 0px'});
['work','about','contact'].forEach(i=>io.observe(document.getElementById(i)));
// certificates: one looping row
(()=>{const box=document.getElementById('courses'),grid=box&&box.querySelector('.certs');if(!grid)return;
const cards=[...box.querySelectorAll('.certs a')],reel=document.createElement('div'),track=document.createElement('div');
reel.className='reel';track.className='track';cards.forEach(c=>track.append(c));
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)cards.forEach(c=>{const d=c.cloneNode(true);d.tabIndex=-1;d.setAttribute('aria-hidden','true');track.append(d)});
reel.append(track);grid.replaceWith(reel);box.querySelector('.more')?.remove()})();
// intro, scroll reveals, cursor reticle and spotlight
(()=>{const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(!calm){const boot=document.createElement('div');boot.id='boot';boot.setAttribute('aria-hidden','true');boot.innerHTML='<span>SYSTEM ONLINE</span>';document.body.append(boot);setTimeout(()=>boot.remove(),1300);
const see=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');see.unobserve(e.target);setTimeout(()=>e.target.classList.remove('rv','seen'),900)}}),{threshold:.1});
document.querySelectorAll('#work>.head,#work>article,#about .face,#about .bio,#courses h2,#courses .reel,#contact h2,#contact .btn').forEach(el=>{el.classList.add('rv');see.observe(el)})}
document.querySelectorAll('#work>article').forEach(card=>card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect();card.style.setProperty('--mx',e.clientX-r.left+'px');card.style.setProperty('--my',e.clientY-r.top+'px')}));
if(calm||!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
const ret=document.createElement('div');ret.id='reticle';ret.setAttribute('aria-hidden','true');document.body.append(ret);
addEventListener('pointermove',e=>{const t=e.target.closest('#work>article,.track a,.btn');let x=e.clientX-17,y=e.clientY-17,w=34,h=34;
if(t){const r=t.getBoundingClientRect();x=r.left-6;y=r.top-6;w=r.width+12;h=r.height+12}
Object.assign(ret.style,{opacity:1,width:w+'px',height:h+'px',transform:'translate('+x+'px,'+y+'px)'})});
addEventListener('scroll',()=>ret.style.opacity=0,{passive:true});document.documentElement.addEventListener('pointerleave',()=>ret.style.opacity=0)})();