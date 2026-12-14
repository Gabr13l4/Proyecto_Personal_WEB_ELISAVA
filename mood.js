/* Mood cells: the sketchbook web of faces, redrawn flat like the glossary. Each face is a state; hover or tap it to wake it up. */
(()=>{const host=document.getElementById("mood-cells");if(!host)return;
const NS="http://www.w3.org/2000/svg",INK="#31263e",CORAL="#ff8552",LAV="#b9a4ff",PURPLE="#8765dd",PAPER="#fbf5f3",PEACH="#ffece3";
/* fill = face colour, ink = colour of the features on it */
const STATES={
  tired:{name:"Tired",line:"Heavy and slow, even after sleep.",mood:3,fill:LAV,ink:INK},
  calm:{name:"Calm",line:"Quiet inside. Nothing is pulling at you.",mood:4,fill:PAPER,ink:INK},
  foggy:{name:"Foggy",line:"Words and thoughts are hard to catch.",mood:3,fill:PAPER,ink:INK},
  anxious:{name:"Anxious",line:"Restless and on edge, for no clear reason.",mood:2,fill:PEACH,ink:INK},
  irritable:{name:"Irritable",line:"Short fuse. Everything is a bit too much.",mood:2,fill:CORAL,ink:INK},
  low:{name:"Down",line:"Flat or sad. Go gently today.",mood:1,fill:PURPLE,ink:PAPER},
  hopeful:{name:"Hopeful",line:"A bit of light. Today feels possible.",mood:5,fill:PEACH,ink:INK}};
const LAYOUTS={
  wide:{w:1000,h:390,faces:[["tired",125,200,108],["calm",335,108,78],["foggy",330,290,72],["anxious",520,205,96],["irritable",705,105,74],["low",712,288,80],["hopeful",885,190,100]],
    cells:[[30,60,22],[250,30,16],[245,200,24],[420,60,28],[430,350,20],[600,330,24],[610,70,18],[800,30,22],[810,200,20],[960,330,26],[975,60,16],[30,340,24],[190,355,14],[540,40,14],[880,350,14]]},
  tall:{w:420,h:860,faces:[["tired",130,120,100],["calm",318,215,76],["foggy",110,340,74],["anxious",290,425,90],["irritable",105,560,72],["low",305,640,78],["hopeful",160,760,92]],
    cells:[[330,50,24],[390,330,18],[30,235,16],[220,300,22],[30,450,20],[180,470,16],[390,520,22],[215,575,20],[30,665,18],[390,770,24],[300,840,14],[260,35,14]]}};
const el=(n,a={},p)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);p&&p.append(e);return e;};
const line=(g,d,c,w=8,cls="")=>el("path",{d,fill:"none",stroke:c,"stroke-width":w,"stroke-linecap":"round","stroke-linejoin":"round",class:cls},g);
const dot=(g,x,y,r,c,cls="")=>el("circle",{cx:x,cy:y,r,fill:c,class:cls},g);
const blush=g=>{el("ellipse",{cx:-52,cy:18,rx:14,ry:8,fill:CORAL,opacity:.45},g);el("ellipse",{cx:52,cy:18,rx:14,ry:8,fill:CORAL,opacity:.45},g);};
const nose=g=>dot(g,0,6,6,CORAL);  /* the orange dot from the sketch */
const star=(x,y,r)=>`M${x} ${y-r*2} C${x+r*.3} ${y-r*.5} ${x+r*.5} ${y-r*.3} ${x+r*2} ${y} C${x+r*.5} ${y+r*.3} ${x+r*.3} ${y+r*.5} ${x} ${y+r*2} C${x-r*.3} ${y+r*.5} ${x-r*.5} ${y+r*.3} ${x-r*2} ${y} C${x-r*.5} ${y-r*.3} ${x-r*.3} ${y-r*.5} ${x} ${y-r*2}Z`;
const FACES={
  tired:(g,c)=>{["-30","30"].forEach(x=>{const e=el("g",{transform:`translate(${x} -16)`},g);el("path",{d:"M-17 0 h34 a17 17 0 0 1 -34 0Z",fill:c,class:"mc-lid"},e);});
    line(g,"M-46 -34 h28 M18 -34 h28",c,6);nose(g);el("ellipse",{cx:0,cy:44,rx:10,ry:13,fill:c,class:"mc-yawn"},g);},
  calm:(g,c)=>{line(g,"M-46 -12 q16 -18 32 0 M14 -12 q16 -18 32 0",c,8,"mc-lid");blush(g);nose(g);line(g,"M-22 36 q22 20 44 0",c,8,"mc-mouth");},
  foggy:(g,c)=>{[-30,30].forEach(x=>{const s=el("g",{transform:`translate(${x} -14)`},g);el("path",{d:"M0 0 a5 5 0 1 1 6 -4 a11 11 0 1 1 -16 -2 a16 16 0 1 1 22 -8",fill:"none",stroke:c,"stroke-width":6,"stroke-linecap":"round",class:"mc-spin"},s);});
    nose(g);line(g,"M-28 44 q7 -9 14 0 t14 0 t14 0 t14 0",c,7,"mc-mouth");},
  anxious:(g,c)=>{[-30,30].forEach(x=>{dot(g,x,-14,17,PAPER);dot(g,x,-12,7,c,"mc-pupil");});line(g,"M-50 -44 l26 -10 M24 -54 l26 10",c,7);
    nose(g);line(g,"M-28 46 l9 -8 l9 8 l9 -8 l9 8 l9 -8 l9 8",c,7,"mc-wave");el("path",{d:"M64 -40 q-10 16 0 22 q10 -6 0 -22Z",fill:LAV,class:"mc-sweat"},g);},
  irritable:(g,c)=>{line(g,"M-52 -40 l32 12",c,9,"mc-brow");line(g,"M52 -40 l-32 12",c,9,"mc-brow");dot(g,-30,-12,7,c);dot(g,30,-12,7,c);
    el("circle",{cx:0,cy:6,r:6,fill:PAPER},g);el("rect",{x:-24,y:38,width:48,height:10,rx:5,fill:c,class:"mc-mouth"},g);},
  low:(g,c)=>{line(g,"M-46 -24 l26 8 M46 -24 l-26 8",c,7);dot(g,-30,-4,7,c);dot(g,30,-4,7,c);
    el("circle",{cx:0,cy:12,r:6,fill:CORAL},g);line(g,"M-22 50 q22 -20 44 0",c,8,"mc-mouth");el("path",{d:"M-34 8 q-8 14 0 20 q8 -6 0 -20Z",fill:LAV,class:"mc-tear"},g);},
  hopeful:(g,c)=>{[-30,30].forEach(x=>{dot(g,x,-14,11,c);dot(g,x+4,-18,4,PAPER);});blush(g);nose(g);
    el("path",{d:"M-26 30 h52 a26 24 0 0 1 -52 0Z",fill:c},g);el("path",{d:"M-12 46 a12 8 0 0 1 24 0 a26 24 0 0 1 -24 0Z",fill:CORAL},g);
    [[-74,-56,8],[70,-62,6],[80,4,5]].forEach(([x,y,r])=>el("path",{d:star(x,y,r),fill:CORAL,class:"mc-spark"},g));}};
/* flat bridge between two round cells: wide at the ends, pinched in the middle (the sketch's webbing, simplified) */
const bridge=(p,a,b,col)=>{const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,nx=-uy,ny=ux;
  const wa=Math.min(a[2],b[2])*.38,wm=Math.max(2.5,wa*.18);
  const s=[a[0]+ux*a[2]*.8,a[1]+uy*a[2]*.8],t=[b[0]-ux*b[2]*.8,b[1]-uy*b[2]*.8],m=[(s[0]+t[0])/2,(s[1]+t[1])/2];
  const P=(q,w,sg)=>`${(q[0]+nx*w*sg).toFixed(1)} ${(q[1]+ny*w*sg).toFixed(1)}`;
  el("path",{d:`M${P(s,wa,1)} Q${P(m,wm,1)} ${P(t,wa,1)} L${P(t,wa,-1)} Q${P(m,wm,-1)} ${P(s,wa,-1)}Z`,fill:col,class:"mc-bridge"},p);};
const caption=document.getElementById("mood-caption"),capName=caption.querySelector(".mc-name"),capLine=caption.querySelector(".mc-line");
const defaultCap=[capName.textContent,capLine.textContent];
let picked=null;
const show=k=>{const s=STATES[k];capName.textContent=s.name;capLine.textContent=s.line;caption.dataset.state=k;};
const reset=()=>{if(picked)return show(picked);capName.textContent=defaultCap[0];capLine.textContent=defaultCap[1];delete caption.dataset.state;};
function draw(){const L=host.clientWidth<620?LAYOUTS.tall:LAYOUTS.wide;host.innerHTML="";
  const svg=el("svg",{viewBox:`0 0 ${L.w} ${L.h}`,role:"group","aria-label":"Faces for different moods. Hover or tap one."},host);
  const webs=el("g",{},svg),cellsG=el("g",{},svg),facesG=el("g",{},svg);
  const nodes=L.faces.map(f=>[f[1],f[2],f[3]]);
  L.cells.forEach(c=>{nodes.map((n,i)=>[Math.hypot(n[0]-c[0],n[1]-c[1])-n[2],i]).sort((a,b)=>a[0]-b[0]).slice(0,2).forEach(([,i])=>bridge(webs,c,nodes[i],INK));});
  L.faces.forEach((f,i)=>{const n=L.faces[i+1];if(n&&Math.hypot(n[1]-f[1],n[2]-f[2])<(f[3]+n[3])*1.9)bridge(webs,[f[1],f[2],f[3]],[n[1],n[2],n[3]],INK);});
  L.cells.forEach((c,i)=>{const g=el("g",{class:"mc-cell",transform:`translate(${c[0]} ${c[1]})`},cellsG);const r=c[2],body=i%2?LAV:CORAL,cres=i%2?CORAL:PURPLE;
    const inner=el("g",{class:"mc-cell-in"},g);
    el("circle",{r,fill:body},inner);el("circle",{cx:-r*.12,cy:-r*.1,r:r*.56,fill:PAPER},inner);
    el("path",{d:`M${r*.05} ${-r*.42} a${r*.4} ${r*.4} 0 0 1 0 ${r*.8}`,fill:"none",stroke:cres,"stroke-width":r*.28,"stroke-linecap":"round"},inner);});
  L.faces.forEach(([k,x,y,r])=>{const st=STATES[k];const g=el("g",{class:"mc-face is-"+k,transform:`translate(${x} ${y})`,tabindex:0,role:"button","aria-label":st.name,"data-state":k},facesG);
    const inner=el("g",{class:"mc-in"},g);
    el("circle",{r,cx:r*.06,cy:r*.08,fill:INK,class:"mc-shadow"},inner);
    el("circle",{r,fill:st.fill,class:"mc-disc"},inner);
    el("ellipse",{cx:-r*.42,cy:-r*.5,rx:r*.16,ry:r*.09,fill:PAPER,opacity:st.fill===PAPER?0:.55,transform:`rotate(-35 ${-r*.42} ${-r*.5})`},inner);
    const fg=el("g",{transform:`scale(${(r/100).toFixed(3)})`},inner);const feat=el("g",{class:"mc-features"},fg);FACES[k](feat,st.ink);
    const on=()=>{g.classList.add("is-on");show(k);};
    const off=()=>{g.classList.remove("is-on");reset();};
    g.addEventListener("pointerenter",on);g.addEventListener("pointerleave",off);g.addEventListener("focus",on);g.addEventListener("blur",off);
    const pick=()=>{picked=k;facesG.querySelectorAll(".is-picked").forEach(o=>o.classList.remove("is-picked"));g.classList.add("is-picked");show(k);
      const range=document.getElementById("mood-range");if(range){const from=+range.value,to=st.mood,t0=performance.now();
        const row=range.closest(".zipper-row");row&&(row.classList.remove("mc-flash"),void row.offsetWidth,row.classList.add("mc-flash"));
        const step=now=>{const p=Math.min(1,(now-t0)/450),v=Math.round(from+(to-from)*p);if(+range.value!==v){range.value=v;range.dispatchEvent(new Event("input",{bubbles:true}));}if(p<1)requestAnimationFrame(step);else{range.value=to;range.dispatchEvent(new Event("input",{bubbles:true}));range.dispatchEvent(new Event("change",{bubbles:true}));}};
        requestAnimationFrame(step);}
      caption.querySelector(".mc-set").textContent=`Mood set to ${st.mood} of 5.`;};
    g.addEventListener("click",pick);g.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();pick();}});
    if(picked===k)g.classList.add("is-picked");});}
draw();let rw=host.clientWidth;new ResizeObserver(()=>{const w=host.clientWidth;if((w<620)!==(rw<620))draw();rw=w;}).observe(host);
})();
