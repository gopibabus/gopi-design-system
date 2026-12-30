// Micrographics drawn from the real public dates and tools. Round dots on purpose: square graded grids read as GitHub.
function matrix({cell=14,r=4,label=150,years=true,only=null}={}){ // jobs x quarters
  const q0=Math.floor(mi("2016-07")/3),q1=Math.floor(mi(NOW)/3),n=q1-q0+1,rows=[...JOBS].reverse(),top=years?22:4;
  const W=label+n*cell+4,H=top+rows.length*cell*1.5;let s="";
  if(years)for(let q=q0;q<=q1;q++)if(q%4===0)s+=`<text x="${label+(q-q0)*cell}" y="10" class="t">${q/4}</text>`;
  rows.forEach((j,i)=>{const y=top+i*cell*1.5+cell*.75;
    if(label)s+=`<text x="0" y="${y+4}" class="t ${only===j.name?"on":""}">${j.name}</text>`;
    for(let q=q0;q<=q1;q++){const on=q>=Math.floor(mi(j.from)/3)&&q<=Math.floor(mi(j.to||NOW)/3),cur=on&&!j.to&&q===q1;
      s+=`<circle cx="${label+(q-q0)*cell+r}" cy="${y}" r="${on?r:1.3}" class="${cur?"ac":on?"ink":"off"}"/>`}});
  return `<svg class="mg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Quarters worked for each client, 2016 to today">${s}</svg>`}
function ring(size=260){ // one dot per tool, grouped, with callouts
  const total=Object.values(TOOLS).flat().length,groups=Object.entries(TOOLS),slots=total+groups.length,c=size/2,R=size*.29;let k=0,s="";
  for(let i=0;i<72;i++){const a=i/72*2*Math.PI;s+=`<circle cx="${c+Math.cos(a)*R*.72}" cy="${c+Math.sin(a)*R*.72}" r="1" class="off"/>`}
  groups.forEach(([g,l])=>{const st=k;l.forEach(()=>{const a=k/slots*2*Math.PI-Math.PI/2;s+=`<circle cx="${c+Math.cos(a)*R}" cy="${c+Math.sin(a)*R}" r="${size*.021}" class="${g==="AI"?"ac":"ink"}"/>`;k++});
    const a=(st+(l.length-1)/2)/slots*2*Math.PI-Math.PI/2,x1=c+Math.cos(a)*(R+10),y1=c+Math.sin(a)*(R+10),x2=c+Math.cos(a)*(R+24),y2=c+Math.sin(a)*(R+24),right=Math.cos(a)>=0;
    s+=`<path d="M${x1} ${y1}L${x2} ${y2}h${right?8:-8}" class="ln"/><text x="${x2+(right?12:-12)}" y="${y2+4}" text-anchor="${right?"start":"end"}" class="t">${g} ${l.length}</text>`;k++});
  s+=`<text x="${c}" y="${c+6}" text-anchor="middle" class="big">${total}</text><text x="${c}" y="${c+22}" text-anchor="middle" class="t">tools</text>`;
  return `<svg class="mg" viewBox="${-size*.1} ${size*.1} ${size*1.2} ${size*.8}" role="img" aria-label="${total} tools in five groups">${s}</svg>`}
function strip(months,cur){ // one tick per month
  let s="";for(let i=0;i<months;i++)s+=`<i class="${cur&&i===months-1?"ac":""}"></i>`;
  return `<span class="strip" role="img" aria-label="${months} months">${s}</span>`}
function postBars(){ // posts per month
  const m={};POSTS.forEach(p=>{const k=p.d.slice(0,7);m[k]=(m[k]||0)+1});let s="",a=mi("2025-10"),b=mi(NOW);
  for(let i=a;i<=b;i++){const k=Math.floor(i/12)+"-"+String(i%12+1).padStart(2,"0"),n=m[k]||0,x=(i-a)*18;
    if(!n)s+=`<circle cx="${x+5}" cy="66" r="1.3" class="off"/>`;for(let j=0;j<n;j++)s+=`<circle cx="${x+5}" cy="${66-j*13}" r="4.5" class="${k==="2026-06"?"ac":"ink"}"/>`;
    if((i-a)%3===0)s+=`<text x="${x}" y="88" class="t">${MON[i%12]}</text>`}
  return `<svg class="mg" viewBox="0 0 272 94" role="img" aria-label="Posts per month since October 2025">${s}</svg>`}
