const q=new URLSearchParams(location.search),K=Object.keys(VARIANTS);
const S={variant:K.includes(q.get("variant"))?q.get("variant"):"A",page:q.get("page")||"home",sans:q.get("sans")||"geist",accent:q.get("accent")||"blue",theme:q.get("theme")||"light"};
const OPT={page:NAV.map(n=>n[0]),sans:["geist","inter","hanken"],accent:["blue","violet","teal","orange"],theme:["light","dark"]};
for(const k in OPT)if(!OPT[k].includes(S[k]))S[k]=OPT[k][0];
function draw(top){history.replaceState(null,"","?"+new URLSearchParams(S));Object.assign(document.documentElement.dataset,{sans:S.sans,accent:S.accent,theme:S.theme});
 app.innerHTML=VARIANTS[S.variant][1](S.page);
 bar.innerHTML=`<button data-d="-1" aria-label="Previous direction">←</button><b>${S.variant} (${VARIANTS[S.variant][0]})</b><button data-d="1" aria-label="Next direction">→</button>`+Object.entries(OPT).map(([k,o])=>`<label>${k}<select data-k="${k}">${o.map(v=>`<option ${v===S[k]?"selected":""}>${v}</option>`).join("")}</select></label>`).join("");
 if(top)scrollTo(0,0)}
const step=d=>{S.variant=K[(K.indexOf(S.variant)+d+K.length)%K.length];draw(1)};
bar.onclick=e=>{const b=e.target.closest("[data-d]");if(b)step(+b.dataset.d)};
bar.onchange=e=>{S[e.target.dataset.k]=e.target.value;draw(e.target.dataset.k==="page")};
app.onclick=e=>{const a=e.target.closest("[data-page],[data-act],[data-noop]");if(!a)return;e.preventDefault();if(a.dataset.page){S.page=a.dataset.page;draw(1)}if(a.dataset.act){S.theme=S.theme==="light"?"dark":"light";draw()}};
addEventListener("keydown",e=>{if(e.target.closest("input,textarea,select,[contenteditable]")||e.metaKey||e.altKey||e.ctrlKey)return;if(e.key==="ArrowLeft")step(-1);if(e.key==="ArrowRight")step(1)});
draw();
