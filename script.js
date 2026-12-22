const c=document.getElementById('bg'),x=c.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let W,H,paused=false;const size=()=>{W=c.width=innerWidth;H=c.height=innerHeight};
const O=Array.from({length:7},(_,i)=>({x:Math.random(),y:Math.random(),vx:(Math.random()-.5)*.0007,vy:(Math.random()-.5)*.0007,s:40+Math.random()*60,k:i%3}));
function draw(t){x.clearRect(0,0,W,H);x.lineWidth=1;x.strokeStyle='#ffffff14';
const g=(t/60)%60;x.beginPath();for(let i=g;i<W;i+=60){x.moveTo(i,0);x.lineTo(i,H)}for(let j=g;j<H;j+=60){x.moveTo(0,j);x.lineTo(W,j)}x.stroke();
const scan=(t/6)%(H+200)-100;x.fillStyle='#ffffff55';x.fillRect(0,scan,W,1.5);
O.forEach((o,i)=>{if(!still&&!paused){o.x=(o.x+o.vx+1)%1;o.y=(o.y+o.vy+1)%1}
const px=o.x*W,py=o.y*H,r=o.s/2,hit=Math.abs(py-scan)<120,m=hit?r+8:r+18,l=14;
x.strokeStyle='#ffffff55';x.beginPath();if(o.k==0)x.arc(px,py,r*.6,0,7);else if(o.k==1)x.rect(px-r*.55,py-r*.55,r*1.1,r*1.1);else{x.moveTo(px,py-r*.7);x.lineTo(px+r*.65,py+r*.5);x.lineTo(px-r*.65,py+r*.5);x.closePath()}x.stroke();
x.strokeStyle=hit?'#fff':'#ffffff66';x.lineWidth=hit?2.5:1;x.beginPath();
[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([a,b])=>{x.moveTo(px+a*m,py+b*(m-l));x.lineTo(px+a*m,py+b*m);x.lineTo(px+a*(m-l),py+b*m)});x.stroke();x.lineWidth=1;
x.fillStyle=hit?'#fff':'#ffffff88';x.font='12px monospace';x.fillText((hit?'detected ':'tracking ')+'0'+(i+1),px-m,py-m-6)});
if(!still&&!paused)requestAnimationFrame(draw)}
size();addEventListener('resize',()=>{size();if(still||paused)draw(0)});draw(0);
function show(){const h=location.hash.slice(1),p=['work','about'].includes(h)?h:'home';
document.querySelectorAll('.page').forEach(e=>e.classList.toggle('on',e.dataset.p===p));document.querySelectorAll('nav>a').forEach(a=>a.getAttribute('href')==='#'+p?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
const order=['home','work','about'],n=order[(order.indexOf(p)+1)%3],x2=document.getElementById('next');x2.href='#'+n;x2.textContent='Next: '+n[0].toUpperCase()+n.slice(1)+' →';scrollTo(0,0)}
addEventListener('hashchange',show);
const mb=document.getElementById('motion');mb.hidden=still;mb.onclick=()=>{paused=!paused;mb.textContent=paused?'Play motion':'Pause motion';mb.setAttribute('aria-pressed',paused);if(!paused)requestAnimationFrame(draw)};
const words=['see','read','drive'],wd=document.getElementById('word');let wi=0;
const turn=(a,b)=>wd.animate([{transform:'perspective(600px) rotateX('+a+'deg)'},{transform:'perspective(600px) rotateX('+b+'deg)'}],{duration:350,easing:'ease-in-out'});
if(!still)setInterval(()=>{if(paused)return;turn(0,90).onfinish=()=>{wd.textContent=words[++wi%3];turn(-90,0)}},2800);
const cb=document.getElementById('copy');cb.onclick=()=>{const fail=()=>cb.textContent='Select the address above to copy';try{navigator.clipboard.writeText('sabiojacob10@gmail.com').then(()=>cb.textContent='Copied',fail)}catch(e){fail()}};show();
