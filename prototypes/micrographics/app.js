const NAMES={A:"Label",B:"Halftone",C:"Gauge"},q=new URLSearchParams(location.search);
const OPT={variant:["A","B","C"],page:["home","parts"],theme:["light","dark","light-hc","dark-hc"],width:["full","phone"]},S={};
for(const k in OPT)S[k]=OPT[k].includes(q.get(k))?q.get(k):OPT[k][0];
const g=(id,i="",alt)=>`<div class="g" data-g="${id}" data-i="${i}" ${alt?`role="img" aria-label="${ALT[id]}"`:'aria-hidden="true"'}></div>`;
const cap=(a,b)=>`<div class="cap"><h2>${a}</h2><span class="mono">${b}</span></div>`;
const home=v=>{const bl=v==="A"?"":"bleed",hero=`<section class="cell hero"><h1>Hi, I'm Gopi&shy;babu.</h1><p>${INTRO}</p></section>`;
 return hero+`<section class="cell ${bl}">${g("hero","",v==="A")}</section>
 <div class="flush"><button class="btn pri">Book a call</button><button class="btn">See the work</button><button class="btn">View résumé</button></div>
 <section class="cell ${bl}">${v==="C"?g("time","",1):cap("Ten years of client work",v==="A"?"One dot per quarter":"One dot per month")+g("time","",1)}</section>
 <div class="g4">${SERVICES.map(([a,b],i)=>`<section class="cell">${g("spot",i)}<h2>${a}</h2><p>${b}</p></section>`).join("")}</div>
 <div class="g2"><section class="cell">${cap("Tools I use most","")}${g("tools","",1)}</section><section class="cell">${cap("Writing",v==="A"?"Posts per month":"Every day since October 2025")}${g("posts","",1)}</section></div>
 ${JOBS.map((j,i)=>`<div class="job"><b>${j.name}</b>${g("strip",i)}<span class="mono">${j.months} months</span></div>`).join("")}
 <section class="cell end"><h2>Got an idea? Let's talk.</h2></section><div class="flush one"><button class="btn pri">Book a call</button></div>`};
const PARTS=[["hero","Banner","Fixed art","Top of a page"],["time","Timeline","Real data","Client history"],["tools","Group count","Real data","Tools, skills, categories"],["posts","Activity","Real data","Posts over time"],["strip","Length strip","Real data","Beside a row of text"],["spot","Spot","Fixed art","Services, empty states, blog covers"],["lost","Not found","Fixed art","The 404 page"]];
const parts=()=>`<section class="cell"><header class="ph"><h1>Parts</h1><p>Every Micrographic at full width and at phone width (280px).</p></header></section>`+PARTS.map(([id,n,k,u])=>`<section class="kit"><div><h2>${n}</h2><p>${id==="hero"&&S.variant==="A"?"Real data":k}. ${u}.</p><p>Text alternative: ${ALT[id]}</p></div><div>${id==="spot"?`<div class="g4" style="gap:16px">${[0,1,2,3].map(i=>g(id,i)).join("")}</div>`:g(id,id==="strip"?0:"")}</div><div class="narrow">${g(id,id==="strip"?0:id==="spot"?1:"")}</div></section>`).join("");
const app=document.getElementById("app"),bar=document.getElementById("bar");
const paint=e=>{const w=Math.floor(e.clientWidth);if(!w||+e.dataset.w===w)return;e.dataset.w=w;const id=e.dataset.g,i=e.dataset.i,[h,s]=G[S.variant][id](w,id==="strip"?JOBS[+i]:+i);e.innerHTML=`<svg width="${w}" height="${Math.ceil(h)}" viewBox="0 0 ${w} ${Math.ceil(h)}">${s}</svg>`};
const ro=new ResizeObserver(es=>es.forEach(e=>paint(e.target)));
function draw(top){try{history.replaceState(null,"","?"+new URLSearchParams(S))}catch{}
 Object.assign(document.documentElement.dataset,{theme:S.theme,width:S.width});ro.disconnect();
 app.innerHTML=`<div class="C v${S.variant}"><aside><a class="logo" href="#">G<i></i>S</a><nav aria-label="Main">${[["home","Home"],["parts","Parts"]].map(([k,l])=>`<a href="#" data-page="${k}" ${S.page===k?'aria-current="page"':""}>${l}</a>`).join("")}</nav><div class="ft"><span class="avail"><i></i>Available for work</span></div></aside><main>${S.page==="home"?home(S.variant):parts()}</main></div>`;
 app.querySelectorAll(".g").forEach(e=>{paint(e);ro.observe(e)});
 bar.innerHTML=`<button data-d="-1" aria-label="Previous style">←</button><b>${S.variant} (${NAMES[S.variant]})</b><button data-d="1" aria-label="Next style">→</button>`+["page","theme","width"].map(k=>`<label>${k}<select data-k="${k}">${OPT[k].map(v=>`<option ${v===S[k]?"selected":""}>${v}</option>`).join("")}</select></label>`).join("");if(top)scrollTo(0,0)}
const step=d=>{S.variant="ABC"[("ABC".indexOf(S.variant)+d+3)%3];draw()};
bar.onclick=e=>{const b=e.target.closest("[data-d]");if(b)step(+b.dataset.d)};bar.onchange=e=>{S[e.target.dataset.k]=e.target.value;draw()};
app.onclick=e=>{const a=e.target.closest("a");if(!a)return;e.preventDefault();if(a.dataset.page){S.page=a.dataset.page;draw(1)}};
addEventListener("keydown",e=>{if(e.target.closest("input,select")||e.metaKey||e.altKey||e.ctrlKey)return;if(e.key==="ArrowLeft")step(-1);if(e.key==="ArrowRight")step(1)});
draw();
