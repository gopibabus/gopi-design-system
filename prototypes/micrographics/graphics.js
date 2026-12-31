// PROTOTYPE. Each graphic: {name, kind, alt, draw(w) -> [height, svg]}. Drawn at real pixel width, so text never shrinks.
const OLD=[...JOBS].reverse(),START=mi("2016-08"),SPAN=mi(NOW)-START+1,TOTAL=Object.values(TOOLS).flat().length;
const PM0=mi("2025-10"),PMN=mi(NOW)-PM0+1;
const f=n=>Math.round(n*100)/100,dot=(x,y,r,c="k")=>`<circle class="${c}" cx="${f(x)}" cy="${f(y)}" r="${f(r)}"/>`;
const ln=(x,y,X,Y,c="l",w=1)=>`<path class="${c}" stroke-width="${w}" d="M${f(x)} ${f(y)}L${f(X)} ${f(Y)}"/>`;
const T=(x,y,s,a="start",c="")=>`<text x="${f(x)}" y="${f(y)}" text-anchor="${a}" class="${c}">${s}</text>`;
const pill=(x,y,w,h,c="k")=>`<rect class="${c}" x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${f(Math.min(w,h)/2)}"/>`;
const hatch=(x,y,w,h,g=6,c="l",sw=1.5,dir=1)=>{let d="";for(let i=-h;i<w;i+=g){let x1=i,y1=h,x2=i+h,y2=0;if(x1<0){y1=h+x1;x1=0}if(x2>w){y2=x2-w;x2=w}if(x2<=x1)continue;d+=dir>0?`M${f(x+x1)} ${f(y+y1)}L${f(x+x2)} ${f(y+y2)}`:`M${f(x+x1)} ${f(y+h-y1)}L${f(x+x2)} ${f(y+h-y2)}`}return `<path class="${c}" stroke-width="${sw}" d="${d}"/>`};
const yr=s=>s?s.slice(0,4):"now",upto=x=>Math.max(0,Math.min(1,x));
const ALT={
 get hero(){return S.variant==="A"?"Gopibabu, product engineering since August 2016.":"None. Decorative, hidden from screen readers."},
 time:`Client work from 2016 to today: ${OLD.map(j=>`${j.name}, ${j.months} months`).join("; ")}.`,
 tools:`${TOTAL} tools in five groups: ${Object.entries(TOOLS).map(([g,l])=>`${g} ${l.length}`).join(", ")}.`,
 posts:`${POSTS.length} posts since October 2025. The latest was on June 2, 2026.`,
 strip:"For each client, the number of months, such as 61 months.",
 spot:"None. Decorative, hidden from screen readers.",lost:"None. The page's own heading says the page was not found."};
const bitmap={ // 13 x 13 dot glyphs
 0:(x,y)=>(y===6&&x<11)||(x>6&&Math.abs(y-6)===12-x&&x<13)||(x===0&&y>3&&y<9),
 1:(x,y)=>{const a=Math.abs(x-6),b=Math.abs(y-6);return Math.sqrt(a)+Math.sqrt(b)<=2.45||(x>9&&y<3&&(x===11||y===1))},
 2:(x,y)=>{const n=v=>v<3||v>9;return n(x)&&n(y)&&!((x===1||x===11)&&(y===1||y===11))||((y===1||y===11||x===1||x===11)&&!(n(x)&&n(y)))},
 3:(x,y)=>[[2,3],[6,7],[10,11]].some(([a,b],i)=>y>=a-1&&y<=b&&x>=i&&x<=12-(2-i)&&!(y===a&&x>i+1&&x<10+i-1&&x%2))};
const DIG={4:["1001","1001","1001","1111","0001","0001","0001"],0:["1111","1001","1001","1001","1001","1001","1111"]};

// ---------- A: Label. Printed-paper parts: dot matrix, ring, hatch, code strip, label grid ----------
const ball=(x,y,n,p,bg=true)=>{let s="";for(let i=0;i<n;i++)for(let j=0;j<n;j++){const u=(i+.5)/n*2-1,v=(j+.5)/n*2-1,d=Math.hypot(u,v),lit=upto(.5+.75*(u*-.55+v*.75)),on=d<.96;const r=on?p*(.12+.4*lit):p*.1;if(on||bg)s+=dot(x+i*p+p/2,y+j*p+p/2,r,on?"k":"o")}return s};
const code=(x,y,w,h)=>{const g=Math.max(2,w/260),u=(w-g*(SPAN-1)*0-5*10)/OLD.reduce((a,j)=>a+j.months,0);let s="",X=x;OLD.forEach(j=>{const W=j.months*u,n=Math.max(2,Math.round(W/11)),b=W/n;for(let i=0;i<n;i++)s+=pill(X+i*b,y,b*(.35+.35*(j.months/61)),h,!j.to&&i===n-1?"a":"k");X+=W+10});return s};
const A={
 hero:w=>{const sm=w<620,p=sm?7:8,n=20,m=p*n,x=sm?0:m+32,W=w-x,y=sm?m+36:0;let s=ball(0,0,n,p);
  if(sm){s+=T(w,26,"10","end","num")+T(w,46,"years","end")}else s+=T(w,22,"10 years","end","num");
  [["NAME","Gopibabu"],["WORK","Product engineering"],["SINCE","August 2016"]].forEach(([a,b],i)=>s+=T(x,y+12+i*20,a)+T(x+64,y+12+i*20,b,"start","st"));
  s+=hatch(x,y+72,W,14,7);s+=code(x,y+106,W,sm?26:32);s+=T(x,y+(sm?152:158),"2016")+T(w,y+(sm?152:158),"now","end");return[y+164,s]},
 time:w=>{const sm=w<560,lab=sm?0:160,q0=Math.floor(START/3),q1=Math.floor(mi(NOW)/3),n=q1-q0+1,c=(w-lab)/n,r=Math.min(5.5,c*.36),rh=sm?40:24;let s="";
  for(let q=q0;q<=q1;q++)if(q%4===0&&(!sm||q/4%2===0))s+=T(q/4===2026?Math.min(lab+(q-q0)*c,w-30):lab+(q-q0)*c,12,q/4);
  OLD.forEach((j,i)=>{const y=(sm?48:34)+i*rh;s+=sm?T(0,y-10,j.name,"start","st"):T(0,y+4,j.name,"start","st");for(let q=q0;q<=q1;q++){const on=q>=Math.floor(mi(j.from)/3)&&q<=Math.floor(mi(j.to||NOW)/3);s+=dot(lab+(q-q0)*c+c/2,y+(sm?4:0),on?r:1.2,on?(!j.to&&q===q1?"a":"k"):"o")}});
  const y=(sm?48:34)+6*rh;s+=ln(0,y,w,y,"r");[["CLIENTS","6"],["LONGEST","61 months"],["SINCE","2016"]].forEach(([a,b],i)=>s+=T(i*w/3,y+24,a)+T(i*w/3,y+52,b,"start",sm?"st":"big"));return[y+62,s]},
 tools:w=>{const sm=w<380,h=sm?270:330,cx=w/2,cy=h/2,R=sm?62:104,cl=sm?20:30,gs=Object.entries(TOOLS),slots=(TOTAL+5);let s="",k=0;
  [.3,.52,.76].forEach((q,i)=>{const n=[16,28,42][i];for(let j=0;j<n;j++){const a=j/n*2*Math.PI;s+=dot(cx+Math.cos(a)*R*q,cy+Math.sin(a)*R*q,1.3,"o")}});
  gs.forEach(([g,l])=>{const st=k,ai=g==="AI";l.forEach(()=>{const a=k++/slots*2*Math.PI-Math.PI/2;s+=dot(cx+Math.cos(a)*R,cy+Math.sin(a)*R,sm?5:6.5,ai?"a":"k")});
   const a=(st+(l.length-1)/2)/slots*2*Math.PI-Math.PI/2,C=Math.cos(a),S=Math.sin(a),d=C<0?-1:1,x=cx+C*(R+cl),y=cy+S*(R+cl);s+=`<path class="lc" d="M${f(cx+C*(R+12))} ${f(cy+S*(R+12))}L${f(x)} ${f(y)}h${d*(sm?4:10)}"/>`+T(x+d*(sm?8:15),y+4,`${g} ${l.length}`,d<0?"end":"start","st");k++});
  s+=T(cx,cy+9,TOTAL,"middle","num");return[h,s]},
 posts:w=>{const c=w/PMN,H=126;let s="";const m=Array(PMN).fill(0);POSTS.forEach(p=>m[mi(p.d.slice(0,7))-PM0]++);const bw=Math.min(16,c*.55);
  m.forEach((n,i)=>{const x=i*c;s+=n?pill(x,H-n*22-bw+4,bw,n*22+bw-4,i===8?"a":"k"):dot(x+bw/2,H-1.5,1.5,"o");if(n)s+=T(x+bw/2,H-n*22-bw-4,n,"middle","st");if(i%3===0)s+=T(x,H+22,MON[(PM0+i)%12])});return[H+30,s]},
 strip:(w,j)=>{const n=j.months,c=Math.min(7,w/61);let s="";for(let i=0;i<n;i++)s+=pill(i*c,0,c*.5,18,!j.to&&i===n-1?"a":"k");return[18,s]},
 spot:(w,i)=>{let s="";for(let x=0;x<13;x++)for(let y=0;y<13;y++){const on=bitmap[i](x,y);s+=dot(x*7+3.5,y*7+3.5,on?3:.9,on?"k":"o")}return[92,s]},
 lost:w=>{const p=Math.min(12,w/26);let s="";for(let x=0;x<Math.floor(w/p);x++)for(let y=0;y<11;y++){const k=Math.floor((x-1)/5),c=(x-1)%5,on=y>1&&y<9&&k>=0&&k<3&&c<4&&DIG[[4,0,4][k]][y-2][c]==="1";s+=dot(x*p+p/2,y*p+p/2,on?p*.42:p*.1,on?"k":"o")}s+=hatch(0,11*p+10,w,14,7);return[11*p+26,s]}};

// ---------- B: Halftone. One mark only: the round dot. Its size makes the picture. Edge to edge ----------
const half=(w,h,p,fn,max=.5)=>{let s="";const nx=Math.ceil(w/p),off=(w-nx*p)/2;for(let i=0;i<nx;i++)for(let j=0;j<Math.floor(h/p);j++){const x=off+(i+.5)*p,y=(j+.5)*p,v=fn(x,y);const a=v>9;s+=dot(x,y,a?p*.46:Math.max(p*.06,p*max*upto(v)),a?"a":v<.08?"o":"k")}return s};
const flower=(x,y,n,c,last)=>{let s="";for(let i=0;i<n;i++){const r=c*Math.sqrt(i+.5),a=i*2.39996;s+=dot(x+Math.cos(a)*r,y+Math.sin(a)*r,c*.68,last&&i===n-1?"a":"k")}return s};
const Bv={
 hero:w=>{const sm=w<620,p=sm?9:12,h=sm?252:324,R=h*.8,cx=w*(sm?.55:.66),cy=h*.98;return[h,half(w,h,p,(x,y)=>{const u=(x-cx)/R,v=(y-cy)/R,d=Math.hypot(u,v);if(d<1){const z=Math.sqrt(1-d*d);return .1+.95*upto(1-(u*-.55+v*-.6+z*.5))}return .5+.5*Math.sin(y*.045+Math.sin(x*.011)*1.6)>.72?.22:.03})]},
 time:w=>{const sm=w<680,cols=sm?2:6,c=sm?4.6:Math.min(8,w/118),Rm=c*Math.sqrt(61)+c;let s="";
  if(!sm){const rs=OLD.map(j=>c*Math.sqrt(j.months)+c),lw=OLD.map((j,i)=>Math.max(rs[i]*2,j.name.length*7.4)),gap=(w-48-lw.reduce((a,b)=>a+b))/5,base=Rm*2+24;let X=24;OLD.forEach((j,i)=>{s+=flower(X+rs[i],base-rs[i],j.months,c,!j.to)+T(X,base+28,j.name,"start","st")+T(X,base+46,`${j.months} months`);X+=lw[i]+gap});return[base+64,s]}
  OLD.forEach((j,i)=>{const X=8+(i%2)*(w/2+14),y=[56,176,312][i>>1],r=c*Math.sqrt(j.months)+c;s+=flower(X+r,y-r+30,j.months,c,!j.to)+T(X,y+50,j.name.replace("The ",""),"start","st")+T(X,y+67,`${j.months} months`)});return[396,s]},
 tools:w=>{const gs=Object.entries(TOOLS),c=Math.min(64,(w-24)/5),r=Math.min(17,c*.29),st=r*2+4,h=8*st+50,x0=(w-c*5)/2;let s="";gs.forEach(([g,l],i)=>{for(let j=0;j<8;j++)s+=dot(x0+c*(i+.5),h-44-j*st-r,j<l.length?r:2,j<l.length?(g==="AI"?"a":"k"):"o");s+=T(x0+c*(i+.5),h-16,g,"middle","st")});return[h,s]},
 posts:w=>{const lab=w<340?30:40,c=(w-lab)/31,rh=Math.min(15,Math.max(11,c)),set={};POSTS.forEach(p=>set[p.d]=(set[p.d]||0)+1);let s="";for(let m=0;m<PMN;m++){const M=(PM0+m)%12,Y=Math.floor((PM0+m)/12),y=m*rh+14,days=new Date(Y,M+1,0).getDate();if(m%3===0)s+=T(0,y+4,MON[M]);for(let d=1;d<=days;d++){const k=`${Y}-${String(M+1).padStart(2,0)}-${String(d).padStart(2,0)}`,n=set[k];s+=dot(lab+(d-.5)*c,y,n?Math.min(c,rh)*(n>1?.72:.5):1.1,n?(k==="2026-06-02"?"a":"k"):"o")}}return[PMN*rh+12,s]},
 strip:(w,j)=>{const c=Math.min(9,w/31),n=j.months;let s="";for(let i=0;i<n;i++)s+=dot((i%31)*c+c/2,Math.floor(i/31)*c+c/2,c*.38,!j.to&&i===n-1?"a":"k");return[Math.ceil(n/31)*c,s]},
 spot:(w,i)=>{const h=168,cx=w/2,cy=h/2,fn=[
  (x,y)=>upto((x/w)*1.05)*(Math.abs(y-cy)<h*.36?1:0)+.03,
  (x,y)=>{const d=Math.hypot(x-cx,y-cy);return (.5+.5*Math.cos(d*.115))*upto(1.15-d/150)},
  (x,y)=>{const gx=Math.abs((x-cx+27)%54-27)<0?0:0,u=((x-cx)%56+84)%56-28,v=((y-cy)%56+84)%56-28;return upto(1.15-Math.hypot(u,v)/22)+(Math.abs(u)<5||Math.abs(v)<5?.28:0)},
  (x,y)=>{const b=((y+6)%46)/46;return b<.72?(1-b)*1.05:.02}][i];return[h,half(w,h,9,fn)]},
 lost:w=>{const h=216,p=w<400?7:9,u=Math.min(24,w/18),x0=(w-u*14)/2,y0=(h-u*7)/2;return[h,half(w,h,p,(x,y)=>{const c=Math.floor((x-x0)/u),r=Math.floor((y-y0)/u),k=Math.floor(c/5),q=c%5;const on=c>=0&&r>=0&&r<7&&k<3&&q<4&&DIG[[4,0,4][k]]?.[r][q]==="1";return on?1-.75*upto((x-x0)/(u*14)-.35):.03})]}};

// ---------- C: Gauge. One mark only: the straight stroke. Rulers, ticks, hatch, dimension lines ----------
const dim=(x,X,y)=>ln(x,y,X,y,"lc")+ln(x,y-5,x,y+5,"lc")+ln(X,y-5,X,y+5,"lc");
const Cv={
 hero:w=>{const sm=w<620,h=sm?220:300,g=sm?6:8,n=Math.floor(w/g),R=h*.42,cx=w*(sm?.5:.66),cy=h/2;let s="";for(let i=0;i<=n;i++){const x=i*g+.5,u=(x-cx)/R;s+=ln(x,0,x,h,"r",1);if(Math.abs(u)<1){const c=R*Math.sqrt(1-u*u),t=.12+.8*upto((u+.9)/1.8);s+=ln(x,cy-c,x,cy+c,"l",g*t)}}const X=Math.round(cx/g)*g+.5;s+=ln(X,0,X,h,"la",sm?2:3);return[h,s]},
 time:w=>{const sm=w<680,pad=sm?20:32,u=(w-pad*2)/SPAN,X=m=>pad+(m-START)*u;let s="";for(let m=START;m<=mi(NOW)+1;m++){const y=m%12===0,q=m%3===0;if(sm&&!q)continue;s+=ln(X(m),0,X(m),y?22:q?12:7,y?"l":"lo");if(y&&m<mi(NOW)&&(!sm||m/12%2===0))s+=sm?T(X(m),38,m/12,m/12===2026?"end":"middle"):T(X(m)+5,26,m/12)}
  const top=sm?60:52,rh=sm?46:36;OLD.forEach((j,i)=>{const a=X(mi(j.from)),b=X(mi(j.to||NOW)+1),y=top+i*rh,W=b-a;s+=hatch(a,y,W,16,[4,6,8,5,7,4][i],"l",1.25,i%2?-1:1)+ln(a,y-4,a,y+20,"l",1.5)+ln(b,y-4,b,y+20,j.to?"l":"la",j.to?1.5:3);
   if(sm){const e=a>w/2;s+=T(e?w-pad:a,y+34,`${j.name}, ${j.months}`,e?"end":"start","st")}else{const e=i===5;s+=T(e?a-10:b+10,y+13,`${j.name}, ${j.months} months`,e?"end":"start","st")}});return[top+6*rh+4,s]},
 tools:w=>{const sm=w<420,gs=Object.entries(TOOLS),rh=sm?48:54,g=Math.min(34,(w-150)/8);let s="";gs.forEach(([n,l],i)=>{const y=i*rh+8,ai=n==="AI";s+=T(0,y+22,n,"start","st");for(let k=0;k<=l.length;k++)s+=ln(70+k*g,y,70+k*g,y+18,ai?"la":"l",1.5);s+=hatch(70,y+3,l.length*g,12,6,ai?"la":"lo",1);s+=dim(70,70+l.length*g,y+30);s+=T(70+l.length*g+12,y+22,l.length,"start","num")});return[5*rh,s]},
 posts:w=>{const a=new Date(2025,9,1),days=Math.round((new Date(2026,11,31)-a)/864e5)+1,u=w/days,H=120,set={};POSTS.forEach(p=>set[p.d]=(set[p.d]||0)+1);let s="";for(let i=0;i<days;i++){const d=new Date(2025,9,1+i),k=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,0)}-${String(d.getDate()).padStart(2,0)}`,n=set[k],x=i*u+.5;if(d.getDate()===1){s+=ln(x,H,x,H-14,"lc");if(d.getMonth()%3===0)s+=T(x,H+20,MON[d.getMonth()])}else if(!n&&u*4>=4&&i%Math.ceil(4/u)===0)s+=ln(x,H,x,H-5,"lo");if(n)s+=ln(x,H,x,H-34-n*26,k==="2026-06-02"?"la":"l",2.5)}return[H+28,s]},
 strip:(w,j)=>{const c=Math.min(6,w/62);let s="";for(let i=0;i<=j.months;i++)s+=ln(i*c+1,18,i*c+1,i%12===0?0:9,!j.to&&i===j.months?"la":"l",!j.to&&i===j.months?2.5:1.25);return[18,s]},
 spot:(w,i)=>{w=Math.min(w,260);const h=130;let s="";
  if(i===0){const a=w*.22,b=w*.78;s+=hatch(a,30,b-a,46,7,"l",1.25)+ln(a,6,a,h-34,"l",3)+ln(b,6,b,h-34,"l",3)+ln(0,h-34,w,h-34,"l",1.5);for(let k=0;k<=24;k++)s+=ln(k*(w-1)/24+.5,h-34,k*(w-1)/24+.5,h-34+(k%4?7:14),"l",1.25);s+=dim(a,b,h-8)}
  if(i===1){for(let k=0;k<15;k++){const y=6+k*(h-12)/14;s+=ln(0,y,w*.44,h/2+(k-7)*1.6,"l",1.25)+ln(w*.56,h/2+(k-7)*1.6,w,6+Math.round(k/3.5)*(h-12)/4,"l",1.25)}s+=ln(w*.44,h/2-18,w*.44,h/2+18,"l",2.5)+ln(w*.56,h/2-18,w*.56,h/2+18,"l",2.5)}
  if(i===2){const bw=w*.26,bh=40;[[0,0],[w-bw,0],[w/2-bw/2,h-bh-1]].forEach(([x,y],k)=>{s+=hatch(x+1,y+1,bw-2,bh-2,6,"l",1.25,k===1?-1:1)+`<rect class="l" stroke-width="1.5" x="${x+1}" y="${y+1}" width="${bw-2}" height="${bh-2}"/>`});s+=ln(bw,20,w-bw,20,"l",1.5)+ln(w/2,20,w/2,h-bh,"l",1.5)}
  if(i===3){for(let k=0;k<4;k++)s+=hatch(k*w*.07,k*33+1,w*.79,24,[4,6,8,11][k],"l",1.25)+ln(k*w*.07,k*33+26,k*w*.07+w*.79,k*33+26,"l",1.5)}
  return[h,s]},
 lost:w=>{const h=150,g=8,a=w*.36,b=w*.64;let s="";for(let x=.5;x<w;x+=g){if(x>a&&x<b)continue;const k=Math.round(x/g);s+=ln(x,h-30,x,h-30-(k%10===0?70:k%5===0?46:26),"l",1.5)}s+=`<path class="l" stroke-width="1.5" d="M${a} ${h-120}l-8 40l16 14l-12 48M${b} ${h-120}l-8 40l16 14l-12 48"/>`+dim(a+6,b-6,h-10)+T(w/2,h-50,"404","middle","num");return[h,s]}};
const G={A,B:Bv,C:Cv};
