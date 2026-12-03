/* Language, navigation, desk, project list, project sheets and roadmap. */
(function(){
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const LANGS=["es","en","de"];
const ES={}, ESA={}, ESALT={};
$$("[data-i18n]").forEach(el=>ES[el.dataset.i18n]=el.innerHTML);
$$("[data-i18n-aria]").forEach(el=>ESA[el.dataset.i18nAria]=el.getAttribute("aria-label"));
$$("[data-i18n-alt]").forEach(el=>ESALT[el.dataset.i18nAlt]=el.getAttribute("alt"));
ESA.close="Cerrar";

let lang=(new URLSearchParams(location.search).get("lang")||localStorage.getItem("lang")||"es").toLowerCase();
if(!LANGS.includes(lang)) lang="es";
const t=k=>lang==="es"?ES[k]:(I18N[lang][k]??ES[k]);
const ui=()=>UI[lang];
const tx=o=>o?(o[lang]??o.es):"";

function applyLang(next){
  lang=next; localStorage.setItem("lang",lang);
  document.documentElement.lang=lang;
  $$("[data-i18n]").forEach(el=>{el.innerHTML=t(el.dataset.i18n)});
  $$("[data-i18n-aria]").forEach(el=>{const k=el.dataset.i18nAria;el.setAttribute("aria-label",lang==="es"?ESA[k]:(I18N[lang][k]??ESA[k]))});
  $$("[data-i18n-alt]").forEach(el=>{const k=el.dataset.i18nAlt;el.alt=lang==="es"?ESALT[k]:(I18N[lang][k]??ESALT[k])});
  $$(".langs button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.lang===lang)));
  $$(".hot").forEach(g=>g.setAttribute("aria-label",ui().hot[g.dataset.label]));
  renderList(); renderWeeks(); renderCalendar(); updateFound();
  if(sheet.open && current) fillSheet(current);
}
$$(".langs button").forEach(b=>b.addEventListener("click",()=>applyLang(b.dataset.lang)));

/* ---------- nav ---------- */
const nav=$(".nav"), menuBtn=$(".menu-btn"), menu=$("#menu");
menuBtn.addEventListener("click",()=>{const o=menu.classList.toggle("open");menuBtn.setAttribute("aria-expanded",String(o))});
menu.addEventListener("click",e=>{if(e.target.closest("a")){menu.classList.remove("open");menuBtn.setAttribute("aria-expanded","false")}});
document.addEventListener("click",e=>{if(!e.target.closest(".nav nav")){menu.classList.remove("open");menuBtn.setAttribute("aria-expanded","false")}});
addEventListener("scroll",()=>nav.classList.toggle("scrolled",scrollY>8),{passive:true});
const navLinks=$$("#menu a");
const spy=new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting) navLinks.forEach(a=>a.setAttribute("aria-current",String(a.getAttribute("href")==="#"+e.target.id)));
}),{rootMargin:"-45% 0px -50% 0px"});
$$("main section[id]").forEach(s=>spy.observe(s));

/* ---------- project sheet ---------- */
const sheet=$("#sheet"), body=$("#sheet-body");
let current=null, opener=null;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const ext='<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 5h5v5M19 5l-8 8M18 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4"/></svg>';

function fillSheet(p){
  const u=ui();
  const shots=(p.shots||[]).map(s=>`<figure><img src="${s.src}" alt="${esc(tx(s.cap))}" loading="lazy"><figcaption>${esc(tx(s.cap))}</figcaption></figure>`).join("");
  const did=p.did?`<h4 class="sr">${p.plan?u.plan:u.did}</h4><ul class="did">${p.did[lang].map(d=>`<li>${esc(d)}</li>`).join("")}</ul>`:"";
  const links=(p.links||[]).map(l=>`<a href="${l.href}" target="_blank" rel="noopener" class="${p.links.length>1?"ghost":""}">${esc(l.label||(l.kind==="code"?u.code:u.visit))}${ext}</a>`).join("");
  if(p.blocks){
    body.innerHTML=`<h3 id="sheet-title">${esc(tx(p.title))}</h3><p class="meta">${esc(tx(p.when))}</p>
    <div class="blocks">${p.blocks.map(b=>`<section class="blk blk-${b.h}"><h4>${u[b.h]}</h4>${b.items.map(i=>`<p><b>${esc(tx(i.t))}</b><span>${esc(tx(i.m))}</span></p>`).join("")}</section>`).join("")}</div>`;
    return;
  }
  body.innerHTML=`
    <h3 id="sheet-title">${esc(tx(p.title))}</h3>
    <p class="meta">${esc(tx(p.when))}</p>
    ${shots?`<div class="shots ${(p.shots.length>1)?"two":""}">${shots}</div>`:""}
    <div class="cols">
      <div><p class="summary">${esc(tx(p.summary))}</p>${did}</div>
      <dl>
        <dt>${u.role}</dt><dd>${esc(tx(p.role))}</dd>
        ${p.stack?`<dt>${u.stack}</dt><dd>${esc(p.stack)}</dd>`:""}
        ${p.note?`<dt class="sr"></dt><dd class="note">${esc(tx(p.note))}</dd>`:""}
      </dl>
    </div>
    ${links?`<div class="ext">${links}</div>`:""}`;
}
function openSheet(id,from){
  const p=PROJECTS.find(x=>x.id===id); if(!p) return;
  current=p; opener=from||document.activeElement;
  fillSheet(p); sheet.showModal(); sheet.scrollTop=0;
  history.replaceState(null,"","#"+id);
}
function closeSheet(){sheet.close()}
sheet.addEventListener("close",()=>{current=null;history.replaceState(null,"",location.pathname+location.search);opener&&opener.focus&&opener.focus()});
$("#sheet-close").addEventListener("click",closeSheet);
sheet.addEventListener("click",e=>{if(e.target===sheet) closeSheet()});

/* ---------- desk ---------- */
const hots=$$(".hot");
const seen=new Set(JSON.parse(sessionStorage.getItem("seen")||"[]"));
const TOTAL=new Set(hots.map(h=>h.dataset.open)).size;
function updateFound(){
  hots.forEach(h=>h.classList.toggle("seen",seen.has(h.dataset.open)));
  $("#found").textContent=ui().found(seen.size,TOTAL);
}
function activate(h){
  const id=h.dataset.open;
  seen.add(id); sessionStorage.setItem("seen",JSON.stringify([...seen])); updateFound();
  if(id==="camino"){document.getElementById("camino").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});return}
  openSheet(id,h);
}
const tip=$("#desk-tip"), wrap=$(".desk-wrap");
function showTip(h){
  if(!tip) return; tip.textContent=ui().hot[h.dataset.label];
  const r=h.getBoundingClientRect(), w=wrap.getBoundingClientRect();
  tip.style.left=(r.left+r.width/2-w.left)+"px"; tip.style.top=(r.top-w.top)+"px"; tip.classList.add("on");
}
const hideTip=()=>tip&&tip.classList.remove("on");
hots.forEach(h=>{
  h.addEventListener("pointerenter",()=>showTip(h)); h.addEventListener("pointerleave",hideTip);
  h.addEventListener("focus",()=>showTip(h)); h.addEventListener("blur",hideTip);
  h.addEventListener("click",()=>activate(h));
  h.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();activate(h)}});
});

/* ---------- list + filters ---------- */
const list=$("#list");
const drawn={
  shield:'<svg viewBox="0 0 48 48"><path d="M24 6l14 6v10c0 10-6 17-14 20-8-3-14-10-14-20V12Z" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M17 24l5 5 9-10" fill="none" stroke="#ff6a1a" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  rack:'<svg viewBox="0 0 48 48"><rect x="8" y="8" width="32" height="32" rx="4" fill="none" stroke="#fff" stroke-width="3"/><path d="M8 19h32M8 30h32" stroke="#fff" stroke-width="3"/><circle cx="14" cy="14" r="2" fill="#5ad18a"/><circle cx="14" cy="25" r="2" fill="#ff6a1a"/><circle cx="14" cy="35" r="2" fill="#5ad18a"/></svg>',
  router:'<svg viewBox="0 0 48 48"><rect x="6" y="26" width="36" height="12" rx="4" fill="none" stroke="#fff" stroke-width="3"/><path d="M14 26 10 10M34 26l4-16" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="14" cy="32" r="2" fill="#5ad18a"/><circle cx="21" cy="32" r="2" fill="#ff6a1a"/></svg>'
};
function deskCrop(id){
  const g=document.querySelector(`#desk .hot[data-open="${id}"]`); if(!g||!g.getBBox) return "";
  let b; try{b=g.getBBox()}catch(e){return ""}
  if(!b.width) return "";
  const c=g.cloneNode(true); c.removeAttribute("tabindex"); c.removeAttribute("role"); c.removeAttribute("class"); c.removeAttribute("aria-label");
  c.querySelectorAll(".pin").forEach(n=>n.remove());
  const w=Math.max(b.width,b.height*1.6)+36, h=w/1.6, x=b.x+b.width/2-w/2, y=b.y+b.height/2-h/2+4;
  return `<svg viewBox="${x} ${y} ${w} ${h}" preserveAspectRatio="xMidYMid meet">${c.outerHTML}</svg>`;
}
const arrow='<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-5-5 5 5-5 5"/></svg>';
let filter="all";
function renderList(){
  list.innerHTML=PROJECTS.filter(p=>p.list).map(p=>{
    const th=p.thumb?`<span class="thumb"><img src="${p.thumb}" alt="" loading="lazy"></span>`:`<span class="thumb crop" aria-hidden="true">${deskCrop(p.id)||drawn[p.drawn]||""}</span>`;
    return `<li data-cat="${p.cat}" ${filter!=="all"&&p.cat!==filter?"hidden":""}><button class="row" data-id="${p.id}">${th}<span><h4>${esc(tx(p.title))}</h4><p>${esc(tx(p.short))}</p></span><span class="go" aria-hidden="true">${arrow}</span></button></li>`;
  }).join("");
}
list.addEventListener("click",e=>{const b=e.target.closest(".row");if(b) openSheet(b.dataset.id,b)});
$$(".filters button").forEach(b=>b.addEventListener("click",()=>{
  filter=b.dataset.filter;
  $$(".filters button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));
  $$("#list li").forEach(li=>li.hidden=filter!=="all"&&li.dataset.cat!==filter);
}));

/* ---------- roadmap ---------- */
const today=new Date(); today.setHours(12,0,0,0);
const D=s=>new Date(s+"T12:00:00");
function fmtRange(w){
  const m=ui().months, a=D(w.s), b=D(w.e);
  return a.getMonth()===b.getMonth()?`${a.getDate()}–${b.getDate()} ${m[b.getMonth()]}`:`${a.getDate()} ${m[a.getMonth()]} – ${b.getDate()} ${m[b.getMonth()]}`;
}
function renderWeeks(){
  const ol=$("#weeks"); let cur=null;
  ol.innerHTML=WEEKS.map(w=>{
    const done=today>D(w.e), now=today>=D(w.s)&&today<=D(w.e);
    if(now) cur=w;
    const cls=[done?"done":"",now?"cur":"",w.exam?"exam":""].join(" ").trim();
    return `<li class="${cls}" ${now?'aria-current="step"':""}><span class="n">${w.n}</span><span class="d">${fmtRange(w)}</span><span class="t">${esc(tx(w.t))}</span></li>`;
  }).join("");
  const u=ui(), el=$("#path-now");
  if(cur) el.innerHTML=u.nowWeek(cur.n,esc(tx(cur.t)).toLowerCase());
  else el.textContent=today<D(WEEKS[0].s)?u.before:u.afterEnd;
}
function renderCalendar(){
  const g=$("#cal-grid"); if(!g) return;
  const ref=(today<D("2026-12-01")||today>D("2027-03-31"))?D("2026-12-03"):today;
  const y=ref.getFullYear(), mo=ref.getMonth();
  $("#cal-month").textContent=`${ui().months[mo].toUpperCase().replace(".","")} ${y}`;
  const first=(new Date(y,mo,1).getDay()+6)%7, days=new Date(y,mo+1,0).getDate();
  let out="";
  for(let d=1;d<=days;d++){
    const i=first+d-1, cx=104+(i%7)*15.4, cy=74+Math.floor(i/7)*14;
    const isToday=d===ref.getDate();
    if(isToday) out+=`<circle cx="${cx}" cy="${cy-3}" r="6.5" class="cal-today"/>`;
    out+=`<text x="${cx}" y="${cy}" class="cal-d" ${isToday?'fill="#fff" style="fill:#fff"':""}>${d}</text>`;
  }
  g.innerHTML=out;
}

applyLang(lang);
const hash=location.hash.slice(1);
if(PROJECTS.some(p=>p.id===hash)) openSheet(hash);
window.__openSheet=openSheet;
})();
