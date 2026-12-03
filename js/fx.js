/* Motion: the opening mark, and the desk filling up when it scrolls into view. */
(function(){
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches||navigator.webdriver===true;
const intro=document.getElementById("intro");
function done(){
  document.documentElement.classList.add("intro-done");
  dispatchEvent(new Event("introdone"));
}
if(!intro||reduce||sessionStorage.getItem("introSeen")){
  if(intro) intro.remove();
  done();
}else{
  sessionStorage.setItem("introSeen","1");
  const finish=()=>{intro.classList.add("done");setTimeout(()=>intro.remove(),700);done()};
  const t=setTimeout(finish,1700);
  intro.addEventListener("click",()=>{clearTimeout(t);finish()},{once:true});
  addEventListener("keydown",()=>{clearTimeout(t);finish()},{once:true});
}

/* desk objects arrive one by one, the first time the desk is seen */
const desk=document.getElementById("desk");
if(desk&&!reduce&&"IntersectionObserver" in window){
  const hots=[...desk.querySelectorAll(".hot")];
  desk.classList.add("pre");
  const io=new IntersectionObserver(es=>{
    if(!es[0].isIntersecting) return;
    io.disconnect();
    desk.classList.add("in");
    hots.forEach((h,i)=>{h.style.transitionDelay=(i*70)+"ms"});
    requestAnimationFrame(()=>requestAnimationFrame(()=>desk.classList.remove("pre")));
    setTimeout(()=>hots.forEach(h=>h.style.transitionDelay=""),hots.length*70+700);
  },{threshold:.25});
  io.observe(desk);
}
})();
