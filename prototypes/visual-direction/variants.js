const NAV=[["home","Home"],["experience","Experience"],["blog","Blog"],["controls","Controls"]];
const nav=p=>NAV.map(([k,l])=>`<a href="#" data-page="${k}" ${k===p?'aria-current="page"':""}>${l}</a>`).join("");
const logo=`<a href="#" data-page="home" class="logo" aria-label="Home">G<i></i>S</a>`;
const themeBtn=`<button class="btn quiet" data-act="theme">Theme</button>`;
const span=j=>`${nice(j.from)} to ${nice(j.to)}`;
const avail=`<span class="avail"><i></i>Available for work</span>`;
const search=`<label class="field search"><span class="sr">Search posts</span><input type="search" placeholder="Search posts"></label>`;
const lab=t=>`<p class="lab">${t}</p>`;
// Shared specimen: the same controls, styled by each direction's tokens.
const controls=()=>{const st=(k,ic,h,t)=>`<div class="note ${k}"><span class="ic" aria-hidden="true">${ic}</span><p><b>${h}</b> ${t}</p></div>`;
 return `<div class="ctl"><section>${lab("Buttons")}<div class="row"><button class="btn pri">Book a call</button><button class="btn">See the work</button><button class="btn quiet">View résumé</button><button class="btn" disabled>Unavailable</button></div><div class="row"><button class="btn pri focus">Focused</button><button class="btn focus">Focused</button></div></section>
 <section>${lab("Current selection")}<div class="tabs" role="tablist"><button role="tab" aria-selected="true">Experience</button><button role="tab">Education</button><button role="tab">Certifications</button></div><div class="row"><label class="ck"><input type="checkbox" checked>Remote</label><label class="ck"><input type="checkbox">On site</label><label class="ck"><input type="radio" name="r" checked>Contract</label><label class="ck"><input type="radio" name="r">Full time</label></div></section>
 <section>${lab("Form")}<label class="field">Your name<input value="Ada Lovelace"></label><label class="field">Project<input class="focus" value="Checkout rebuild"></label><label class="field err">Email<input value="ada@" aria-invalid="true"><span class="msg"><span class="ic">!</span>Enter a full email address, like ada@example.com.</span></label></section>
 <section>${lab("Status colors, beside the accent")}${st("info","i","Office hours moved.","Calls now start at 9:00.")}${st("ok","✓","Call booked.","A calendar invite is on its way.")}${st("warn","!","Two slots left","this week.")}${st("bad","×","Booking failed.","Pick another time and try again.")}</section>
 <section class="wide">${lab("Text")}<h2>Prompt injection is already a known vulnerability class.</h2><p class="prose">The next phase of AI is not just better autocomplete. It is <b>agentic systems</b>, where multiple specialized agents work together on long tasks across large codebases. These agents use tools, keep memory, and can act in production systems. <a href="#" data-noop>Read the full post</a>, or run <code>npm i @gopibabus/ui</code>. Illegible Il1 O0 rn m: 1,284 and 0.875.</p></section></div>`};
const head=(t,x)=>`<header class="ph"><h1>${t}</h1><p>${x}</p></header>`;
const XP="Who I've worked with, what I've studied, and the kind of problems I've helped solve over the past 10+ years.";
const BL="Articles on web application development, AI, cloud and more.";

// A: Ledger. Closest to Primer: bordered boxes, rows, compact, top tabs.
const VariantA=p=>{const box=(t,b,r="")=>`<section class="box"><header><h2>${t}</h2>${r}</header>${b}</section>`;
 const pages={
 home:()=>`<div class="hero"><div>${avail}<h1>Hi, I'm Gopibabu.</h1><p class="sub">Product engineer. AI integration and scalable systems.</p><p>${INTRO}</p><div class="row"><button class="btn pri">Book a call</button><button class="btn">See the work</button><button class="btn quiet">View résumé</button></div></div><section class="box"><header><h2>Tools I use most</h2></header>${ring(280)}</section></div>
 ${box("Clients",`<div class="pad">${matrix()}</div>`+`<ul class="rows two">${JOBS.map(j=>`<li><b>${j.name}</b><span>${j.role}</span><span class="mono">${j.months} mo</span></li>`).join("")}</ul>`,`<a href="#" data-page="experience">All experience</a>`)}
 ${box("What I do",`<ul class="rows svc">${SERVICES.map(([a,b])=>`<li><b>${a}</b><p>${b}</p></li>`).join("")}</ul>`)}
 <section class="box cta"><h2>Got an idea? Let's talk.</h2><button class="btn pri">Book a call</button></section>`,
 experience:()=>head("Experience",XP)+`<div class="split"><nav class="side" aria-label="Clients">${JOBS.map((j,i)=>`<a href="#" data-noop ${i?"":'aria-current="true"'}>${j.name}</a>`).join("")}</nav><div>${JOBS.map(j=>box(j.name,`<div class="pad"><p class="meta">${j.role}<span class="mono">${span(j)}</span></p><ul class="did">${j.did.map(d=>`<li>${d}</li>`).join("")}</ul>${strip(j.months,!j.to)}</div>`,j.to?"":`<span class="tag">Current</span>`)).join("")}</div></div>`,
 blog:()=>head("Blog",BL)+`<div class="row bar">${search}<div class="tabs"><button aria-selected="true">All ${POSTS.length}</button><button>AI</button><button>PHP</button></div></div><section class="box"><ul class="rows posts">${POSTS.map(o=>`<li><div><a href="#" data-noop>${o.t}</a><p>${o.x}</p></div><span class="tag">${o.c}</span><time class="mono">${dayNice(o.d)}</time></li>`).join("")}</ul></section>`,
 controls:()=>head("Controls","The same controls in every direction.")+controls()};
 return `<div class="A"><header class="top"><div class="in">${logo}<nav aria-label="Main">${nav(p)}</nav><span class="sp"></span>${themeBtn}<button class="btn pri">Book a call</button></div></header><main>${pages[p]()}</main></div>`};

// B: Specimen. Paper cards on a gray desk, large graphics, roomy.
const VariantB=p=>{const card=(c,b)=>`<section class="card ${c}">${b}</section>`;
 const pages={
 home:()=>`<div class="bento">${card("hero",`${avail}<h1>Hi, I'm Gopibabu. I build software people actually use.</h1><div class="row"><button class="btn pri">Book a call</button><button class="btn">See the work</button></div>`)}${card("rg",`<h2>The tools I use most</h2>${ring(300)}`)}
 ${card("mx",`<div class="hd"><h2>Ten years of client work</h2><p class="mono">One dot per quarter</p></div>${matrix({cell:14,r:4.5,label:140})}<dl><div><dt>Clients</dt><dd>${JOBS.length}</dd></div><div><dt>Longest</dt><dd>Tokio Marine HCC</dd></div><div><dt>Since</dt><dd>2016</dd></div></dl>`)}
 ${card("say",`<p>${INTRO}</p>`)}${SERVICES.map(([a,b])=>card("sv",`<h2>${a}</h2><p>${b}</p>`)).join("")}${card("end",`<h2>Got an idea? Let's talk.</h2><button class="btn pri">Book a call</button>`)}</div>`,
 experience:()=>head("Experience",XP)+`<div class="stack">${JOBS.map(j=>card("job",`<div class="l"><h2>${j.name}</h2><p>${j.role}</p><p class="num">${j.months}<small>months</small></p>${strip(j.months,!j.to)}<p class="mono">${span(j)}</p></div><div class="r">${j.did.map(d=>`<p>${d}</p>`).join("")}</div>`)).join("")}</div>`,
 blog:()=>{const[f,...r]=POSTS;return head("Blog",BL)+`<div class="bento">${card("feat",`<p class="mono">${f.c}</p><h2><a href="#" data-noop>${f.t}</a></h2><p>${f.x}</p><time class="mono">${dayNice(f.d)}</time>`)}${card("pb",`<h2>Posts per month</h2>${postBars()}${search}`)}${r.map(o=>card("po",`<p class="mono">${o.c}</p><h2><a href="#" data-noop>${o.t}</a></h2><time class="mono">${dayNice(o.d)}</time>`)).join("")}</div>`},
 controls:()=>head("Controls","The same controls in every direction.")+card("",controls())};
 return `<div class="B"><header class="top">${logo}<nav aria-label="Main">${nav(p)}</nav>${themeBtn}</header><main>${pages[p]()}</main></div>`};

// C: Sheet. One ruled drawing sheet: side rail, square corners, cells that share lines.
const VariantC=p=>{const pages={
 home:()=>`<section class="cell hero"><h1>Hi, I'm Gopi&shy;babu.</h1><p>${INTRO}</p></section><div class="flush"><button class="btn pri">Book a call</button><button class="btn">See the work</button><button class="btn">View résumé</button></div>
 <section class="cell">${matrix({cell:15,r:4.5,label:160})}</section>
 <div class="g4">${SERVICES.map(([a,b])=>`<section class="cell"><h2>${a}</h2><p>${b}</p></section>`).join("")}</div>
 <div class="g2"><section class="cell">${ring(300)}</section><section class="tools">${Object.entries(TOOLS).map(([g,l])=>`<div><b>${g}</b><p>${l.join(", ")}</p></div>`).join("")}</section></div>
 <section class="cell end"><h2>Got an idea? Let's talk.</h2></section><div class="flush one"><button class="btn pri">Book a call</button></div>`,
 experience:()=>`<section class="cell">${head("Experience",XP)}</section>${JOBS.map(j=>`<article class="tr"><div class="cell"><p class="mono">${nice(j.from)}<br>${nice(j.to)}</p></div><div class="cell"><h2>${j.name}</h2><p>${j.role}</p>${strip(j.months,!j.to)}</div><div class="cell">${j.did.map(d=>`<p>${d}</p>`).join("")}</div></article>`).join("")}`,
 blog:()=>`<div class="g2 bh"><section class="cell">${head("Blog",BL)}</section><section class="cell">${postBars()}</section></div>${search}${POSTS.map(o=>`<article class="tr post"><div class="cell"><time class="mono">${dayNice(o.d)}</time></div><div class="cell"><h2><a href="#" data-noop>${o.t}</a></h2></div><div class="cell"><p>${o.x}</p></div></article>`).join("")}`,
 controls:()=>`<section class="cell">${head("Controls","The same controls in every direction.")}</section>${controls()}`};
 return `<div class="C"><aside>${logo}<nav aria-label="Main">${nav(p)}</nav><div class="ft">${avail}${themeBtn}</div></aside><main>${pages[p]()}</main></div>`};
const VARIANTS={A:["Ledger",VariantA,"geist","blue"],B:["Specimen",VariantB,"hanken","violet"],C:["Sheet",VariantC,"inter","blue"]};
