/* Access badge on a lanyard: drops in, swings, can be dragged, flips on tap. */
(function(){
const rig=document.getElementById("rig"), badge=document.getElementById("badge"), zone=document.getElementById("lanyard");
if(!rig||!badge) return;
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches||navigator.webdriver===true;

let angle=0, vel=0, drop=reduce?0:-520, dropVel=0, dragging=false, moved=false, startX=0, startY=0, last=performance.now(), raf=0;
const K=26, DAMP=2.2, MAX=0.9;

function pivot(){const r=rig.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top}}
function render(){rig.style.transform=`translateY(${drop}px) rotate(${angle}rad)`}

function tick(now){
  const dt=Math.min(.032,(now-last)/1000); last=now;
  if(!dragging){
    vel+=(-K*Math.sin(angle)-DAMP*vel)*dt; angle+=vel*dt;
  }
  if(drop<0||dropVel!==0){
    dropVel+=(-90*drop-9*dropVel)*dt; drop+=dropVel*dt;
    if(Math.abs(drop)<.3&&Math.abs(dropVel)<.3){drop=0;dropVel=0}
  }
  render();
  if(dragging||Math.abs(angle)>.0005||Math.abs(vel)>.0005||drop!==0||dropVel!==0) raf=requestAnimationFrame(tick); else raf=0;
}
function kick(){if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}}

if(!reduce){
  const start=()=>{setTimeout(()=>{vel=.9;kick()},120)};
  if(document.documentElement.classList.contains("intro-done")) start(); else addEventListener("introdone",start,{once:true});
  render();
}

badge.addEventListener("pointerdown",e=>{
  if(e.button!==0) return;
  dragging=true; moved=false; startX=e.clientX; startY=e.clientY;
  badge.setPointerCapture(e.pointerId);
});
badge.addEventListener("pointermove",e=>{
  if(!dragging) return;
  if(Math.hypot(e.clientX-startX,e.clientY-startY)>6) moved=true;
  if(!moved||reduce) return;
  const p=pivot(), prev=angle;
  const a=Math.atan2(p.x-e.clientX,e.clientY-p.y);
  angle=Math.max(-MAX,Math.min(MAX,a));
  vel=(angle-prev)*40; kick();
});
function end(e){
  if(!dragging) return; dragging=false;
  if(!moved){flip()} else kick();
}
badge.addEventListener("pointerup",end);
badge.addEventListener("pointercancel",()=>{dragging=false;kick()});
badge.addEventListener("click",e=>{if(e.detail===0) flip()}); /* keyboard Enter/Space */
function flip(){
  const on=badge.getAttribute("aria-pressed")!=="true";
  badge.setAttribute("aria-pressed",String(on));
  if(!reduce){vel+=on?.35:-.35;kick()}
}

/* a gentle nudge when the pointer brushes past */
if(!reduce&&matchMedia("(hover:hover)").matches){
  let lx=null;
  zone.addEventListener("pointermove",e=>{
    if(dragging) return;
    if(lx!==null){const dx=e.clientX-lx; if(Math.abs(dx)>2){vel+=dx*.0016;kick()}}
    lx=e.clientX;
  });
  zone.addEventListener("pointerleave",()=>lx=null);
}
})();
