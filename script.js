/* One daily check-in: old 4-slider check-ins and old "daily wellbeing" logs are merged into one record per day.
   New order: [energy, mood, sleep, focus, digestion]. Old "inner weather" becomes mood; other old sliders had no match. */
(()=>{try{const JK="in-common-journal-v1",WK="in-common-wellbeing-v1";const jr=JSON.parse(localStorage.getItem(JK)||"{}")||{},w=JSON.parse(localStorage.getItem(WK)||"[]")||[];let ch=false;
for(const d in jr){const e=jr[d];if(e&&Array.isArray(e.checkin)&&!e.v2){e.checkin=[e.checkin[0]??null,e.checkin[1]??null,null,null,null];e.v2=1;ch=true;}}
if(Array.isArray(w))w.forEach(l=>{if(!l||l.merged||!l.date)return;const s=l.scores||{},e=jr[l.date]=jr[l.date]||{},c=Array.isArray(e.checkin)&&e.v2?e.checkin:[null,null,null,null,null],nv=[s["energy-score"],s["mood-score"],s["sleep-score"],s["focus-score"],s["digestion-score"]];e.checkin=c.map((v,i)=>typeof nv[i]==="number"?nv[i]:v);e.v2=1;if(l.note)e.note=e.note?(e.note.includes(l.note)?e.note:e.note+"\n"+l.note):l.note;l.merged=1;ch=true;});
if(ch){localStorage.setItem(JK,JSON.stringify(jr));localStorage.setItem(WK,JSON.stringify(w));}}catch{}})();
const modes = {
  celiac: {
    kicker: "CELIAC DISEASE",
    title: "Gluten damages the gut.",
    copy: "See what happens to the gut, find gluten-free places near you, and learn the words you will hear.",
    action: "Start with celiac", target: "#villi-band",
    color: "coral",
  },
  both: {
    kicker: "WHAT THEY SHARE",
    title: "The same immune system, the same gut.",
    copy: "Shared genes, symptoms that add up, and why the gut matters for thyroid medication.",
    action: "See what they share", target: "#link-band",
    color: "coral",
  },
  hashimoto: {
    kicker: "HASHIMOTO’S",
    title: "The thyroid slows down.",
    copy: "See how the thyroid works, track how you feel, and keep medication and lab results in one place.",
    action: "Start with Hashimoto’s", target: "#thyroid-band",
    color: "lavender",
  },
};

const modeButtons = document.querySelectorAll(".mode-button");
const modeKicker = document.querySelector("#mode-kicker");
const modeTitle = document.querySelector("#mode-title");
const modeCopy = document.querySelector("#mode-copy");
const modeLink = document.querySelector("#mode-link");

modeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const mode = modes[button.dataset.mode];
    if (!mode) return;

    modeButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });

    modeKicker.textContent = mode.kicker;
    modeTitle.textContent = mode.title;
    modeCopy.textContent = mode.copy;
    modeLink.textContent = mode.action;
    modeLink.append(document.createTextNode(" "));
    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↗";
    modeLink.append(arrow);
    modeKicker.dataset.tone = mode.color; modeLink.href = mode.target; modeLink.querySelector("span").textContent = "↓";
  });
});

const questionButton = document.querySelector("#question-button");
const researchQuestion = document.querySelector("#research-question");

questionButton&&questionButton.addEventListener("click", () => {
  const expanded = questionButton.getAttribute("aria-expanded") === "true";
  questionButton.setAttribute("aria-expanded", String(!expanded));
  researchQuestion.hidden = expanded;
  questionButton.querySelector("span").textContent = expanded ? "＋" : "−";
});

const toolTabs = [...document.querySelectorAll(".tool-tab")];
const toolPanels = [...document.querySelectorAll(".tool-panel")];

function selectTool(tool, moveFocus = false) {
  toolTabs.forEach((tab) => {
    const selected = tab.dataset.tool === tool;
    tab.classList.toggle("is-selected", selected);
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
    if (selected && moveFocus) tab.focus();
  });

  toolPanels.forEach((panel) => {
    panel.hidden = panel.dataset.panel !== tool;
  });
}

toolTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectTool(tab.dataset.tool));
  tab.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % toolTabs.length;
    if (event.key === "ArrowLeft") next = (index - 1 + toolTabs.length) % toolTabs.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = toolTabs.length - 1;
    selectTool(toolTabs[next].dataset.tool, true);
  });
});
selectTool("tracker");

document.querySelectorAll(".range-row input, .med-score-grid input").forEach((range) => {
  range.addEventListener("input", () => { range.parentElement.querySelector("output").value = range.value; });
});
const journalKey="in-common-journal-v1";
let journalEntries={};
try{journalEntries=JSON.parse(localStorage.getItem(journalKey)||"{}");}catch{journalEntries={};}
const sliderIds=["energy-range","mood-range","sleep-range","focus-range","digestion-range"];
const journalGrid=document.querySelector("#journal-grid"),journalNote=document.querySelector("#journal-note");
const journalStatus=document.querySelector("#journal-status"),journalTitle=document.querySelector("#journal-date-title");
const trackerFeedback=document.querySelector("#tracker-feedback");
const localDateString=(date=new Date())=>{const y=date.getFullYear(),m=String(date.getMonth()+1).padStart(2,"0"),d=String(date.getDate()).padStart(2,"0");return y+"-"+m+"-"+d;};
let journalDate=localDateString();
const reflections=["Taking things one breath at a time.","Making space for a slower moment.","You’re finding your balance.","There’s a little more room to breathe.","A bright moment is here."];
function persistJournal(){try{localStorage.setItem(journalKey,JSON.stringify(journalEntries));}catch{trackerFeedback.textContent="This browser could not save the entry. Check its storage settings.";}}
function updateZipper({save=true,feedback=false}={}){const vals=sliderIds.map(id=>Number(document.querySelector("#"+id).value));sliderIds.forEach(id=>document.querySelector("#"+id).nextElementSibling.value=document.querySelector("#"+id).value);const avg=vals.reduce((a,b)=>a+b,0)/vals.length,reflection=reflections[Math.round(avg)-1];document.querySelector("#zipper-pull").style.left=(12+(avg-1)*19)+"%";document.querySelector("#zipper-reading").textContent=reflection;journalEntries[journalDate]={...(journalEntries[journalDate]||{}),checkin:vals,v2:1,reflection};if(save)persistJournal();if(feedback)trackerFeedback.textContent="Check-in saved for "+new Date(journalDate+"T12:00:00").toLocaleDateString("en",{month:"long",day:"numeric"})+".";}
function loadJournalDate(date){journalDate=date;const entry=journalEntries[date]||{};journalNote.value=entry.note||"";journalTitle.textContent=new Date(date+"T12:00:00").toLocaleDateString("en",{month:"long",day:"numeric"})+(date===localDateString()?" · today":" · note");journalStatus.textContent=entry.reflection||"Select a day to add a note.";if(Array.isArray(entry.checkin)){sliderIds.forEach((id,index)=>document.querySelector("#"+id).value=entry.checkin[index]||3);updateZipper({save:false});}else{sliderIds.forEach(id=>document.querySelector("#"+id).value=3);updateZipper({save:false});if(journalEntries[date]){delete journalEntries[date].checkin;delete journalEntries[date].reflection;delete journalEntries[date].v2;if(!Object.keys(journalEntries[date]).length)delete journalEntries[date];}document.querySelector("#zipper-reading").textContent="Your check-in will appear here.";document.querySelector("#zipper-pull").style.left="50%";}trackerFeedback.textContent=entry.checkin?"Saved in this browser.":"Changes save automatically in this browser.";renderCalendar();window.__journalDate=date;document.dispatchEvent(new CustomEvent("journaldate",{detail:date}));}
sliderIds.forEach(id=>document.querySelector("#"+id).addEventListener("input",()=>updateZipper({feedback:true})));
let calView=null,calViewFor=null;
const calNav=document.createElement("div");calNav.className="cal-nav";calNav.innerHTML='<button type="button" class="cal-prev" aria-label="Previous month"><svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M7.5 2.5 4 6l3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button><span class="cal-month" aria-live="polite"></span><button type="button" class="cal-next" aria-label="Next month"><svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M4.5 2.5 8 6 4.5 9.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>';journalGrid.before(calNav);
const calShift=k=>{const v=calView||new Date(journalDate+"T12:00:00");calView=new Date(v.getFullYear(),v.getMonth()+k,1);calViewFor=journalDate;renderCalendar();};
calNav.querySelector(".cal-prev").addEventListener("click",()=>calShift(-1));calNav.querySelector(".cal-next").addEventListener("click",()=>calShift(1));
function renderCalendar(){if(calViewFor!==journalDate)calView=null;const d=calView||new Date(journalDate+"T12:00:00"),y=d.getFullYear(),m=d.getMonth(),offset=(new Date(y,m,1).getDay()+6)%7,days=new Date(y,m+1,0).getDate();journalGrid.replaceChildren();const now=new Date();calNav.querySelector(".cal-month").textContent=new Date(y,m,15).toLocaleDateString("en",{month:"long",year:"numeric"});calNav.querySelector(".cal-next").disabled=(y>now.getFullYear()||(y===now.getFullYear()&&m>=now.getMonth()));for(let i=0;i<offset;i++){const blank=document.createElement("span");blank.setAttribute("aria-hidden","true");journalGrid.append(blank);}for(let n=1;n<=days;n++){const date=localDateString(new Date(y,m,n)),button=document.createElement("button");button.type="button";button.textContent=n;button.setAttribute("aria-label",new Date(date+"T12:00:00").toLocaleDateString("en",{month:"long",day:"numeric"}));button.setAttribute("aria-pressed",String(date===journalDate));if(journalEntries[date]?.note||journalEntries[date]?.checkin)button.classList.add("has-entry");if(date===journalDate)button.classList.add("is-current");button.addEventListener("click",()=>loadJournalDate(date));journalGrid.append(button);}}
journalNote.addEventListener("input",event=>{journalEntries[journalDate]={...(journalEntries[journalDate]||{}),note:event.target.value};persistJournal();journalStatus.textContent=event.target.value?"Note saved in this browser.":"Select a day to add a note.";renderCalendar();});
document.querySelector("#save-checkin").addEventListener("click",()=>{updateZipper({feedback:true});renderCalendar();});
const medicationKey="in-common-medication-periods-v1";let medicationPeriods=JSON.parse(localStorage.getItem(medicationKey)||"[]");
function renderMedicationTimeline(){const container=document.querySelector("#med-history-list");container.replaceChildren();if(!medicationPeriods.length){const empty=document.createElement("p");empty.className="journal-status";empty.textContent="Your saved periods will appear here.";container.append(empty);return;}medicationPeriods.forEach(item=>{const entry=document.createElement("article");entry.className="med-entry";const title=document.createElement("b");title.textContent=item.name;const details=document.createElement("span");details.textContent=" · "+item.start+(item.end?" – "+item.end:" – ongoing")+" · "+item.dose+" · "+item.days.join(", ");entry.append(title,details);if(item.question){const note=document.createElement("div");note.textContent="Note: "+item.question;entry.append(note);}container.append(entry);});}
document.querySelector("#routine-form").addEventListener("submit",e=>{e.preventDefault();medicationPeriods.push({name:document.querySelector("#med-name").value.trim(),start:document.querySelector("#med-start").value,end:document.querySelector("#med-end").value,dose:document.querySelector("#med-dose").value.trim()||"As prescribed",days:[...document.querySelectorAll("[name=med-day]:checked")].map(x=>x.value),question:document.querySelector("#med-question").value.trim()});localStorage.setItem(medicationKey,JSON.stringify(medicationPeriods));renderMedicationTimeline();document.querySelector("#routine-feedback").textContent="Medication period saved in this browser.";e.currentTarget.reset();});
const wellbeingKey="in-common-wellbeing-v1";
let wellbeingLogs=[];try{wellbeingLogs=JSON.parse(localStorage.getItem(wellbeingKey)||"[]");if(!Array.isArray(wellbeingLogs))wellbeingLogs=[];}catch{wellbeingLogs=[];}
const wellbeingInputs=[...document.querySelectorAll(".med-score-grid input")],wellbeingNote=document.querySelector("#med-daily-note"),wellbeingHistory=document.querySelector("#wellbeing-history"),wellbeingFeedback=document.querySelector("#med-day-feedback");
function renderWellbeingHistory(){wellbeingHistory.replaceChildren();if(!wellbeingLogs.length){const empty=document.createElement("p");empty.className="journal-status";empty.textContent="Your saved daily logs will appear here.";wellbeingHistory.append(empty);return;}[...wellbeingLogs].sort((a,b)=>b.date.localeCompare(a.date)).forEach(log=>{const card=document.createElement("article");card.className="wellbeing-entry";const title=document.createElement("b");title.textContent=new Date(log.date+"T12:00:00").toLocaleDateString("en",{month:"long",day:"numeric",year:"numeric"});const scores=document.createElement("p");scores.textContent=wellbeingInputs.map(input=>input.id.replace("-score","")+": "+(log.scores?.[input.id]??"–")).join(" · ");card.append(title,scores);if(log.note){const note=document.createElement("p");note.textContent=log.note;card.append(note);}wellbeingHistory.append(card);});}
function saveWellbeingLog(feedback=false){const date=localDateString(),entry={date,scores:Object.fromEntries(wellbeingInputs.map(input=>[input.id,Number(input.value)])),note:wellbeingNote.value.trim()};const index=wellbeingLogs.findIndex(log=>log.date===date);if(index>=0)wellbeingLogs[index]=entry;else wellbeingLogs.push(entry);wellbeingLogs.sort((a,b)=>a.date.localeCompare(b.date));try{localStorage.setItem(wellbeingKey,JSON.stringify(wellbeingLogs));}catch{wellbeingFeedback.textContent="This browser could not save the log. Check its storage settings.";return;}renderWellbeingHistory();if(feedback)wellbeingFeedback.textContent="Today’s log saved in this browser.";}
const todayWellbeing=wellbeingLogs.find(log=>log.date===localDateString());if(todayWellbeing){wellbeingInputs.forEach(input=>{if(todayWellbeing.scores?.[input.id]!=null)input.value=todayWellbeing.scores[input.id];input.parentElement.querySelector("output").value=input.value;});wellbeingNote.value=todayWellbeing.note||"";wellbeingFeedback.textContent="Today’s log restored from this browser.";}else{wellbeingFeedback.textContent="Changes save automatically in this browser.";}
wellbeingInputs.forEach(input=>input.addEventListener("input",()=>saveWellbeingLog()));
wellbeingNote.addEventListener("input",()=>saveWellbeingLog());
document.querySelector("#save-med-day").addEventListener("click",()=>saveWellbeingLog(true));
renderWellbeingHistory();
renderMedicationTimeline();loadJournalDate(journalDate);

/* Lab results: a small, private log of thyroid-related blood tests, kept in this browser */
(()=>{const form=document.querySelector("#lab-form");if(!form)return;
const KEY="inCommonLabs";const info={
  tsh:{name:"TSH",text:"Thyroid-stimulating hormone, made by the pituitary gland. It rises when the thyroid isn’t making enough hormone, which is why it’s usually the main number watched when thyroid medication is adjusted."},
  ft4:{name:"Free T4",text:"The main hormone the thyroid makes, and the one levothyroxine replaces. Measured in its free, active form."},
  ft3:{name:"Free T3",text:"The more active thyroid hormone, mostly made from T4 inside the body. Not every check-up includes it."},
  tpo:{name:"Anti-TPO",text:"Antibodies against thyroid peroxidase. Raised levels are the typical sign of Hashimoto’s autoimmunity. They describe the condition rather than guide the dose."},
  ferritin:{name:"Ferritin",text:"Your iron stores. Low iron is common with celiac disease and can cause tiredness that feels a lot like thyroid symptoms."},
  vitd:{name:"Vitamin D",text:"Often low in people with autoimmune conditions; absorption can drop while celiac disease is active."},
  b12:{name:"Vitamin B12",text:"Needed for nerves and energy. Celiac disease and other autoimmune conditions can make it harder to absorb."}};
const testSel=form.querySelector("#lab-test"),unitEl=form.querySelector("#lab-unit"),valueEl=form.querySelector("#lab-value"),dateEl=form.querySelector("#lab-date"),lowEl=form.querySelector("#lab-low"),highEl=form.querySelector("#lab-high"),feedback=form.querySelector("#lab-feedback"),chart=document.querySelector("#lab-chart"),list=document.querySelector("#lab-list"),explainer=document.querySelector("#lab-explainer"),chips=[...document.querySelectorAll(".lab-chip")];
let entries=[];try{entries=JSON.parse(localStorage.getItem(KEY))||[];}catch{entries=[];}
let active="tsh";const NS="http://www.w3.org/2000/svg";
const unitOf=t=>testSel.querySelector('option[value="'+t+'"]').dataset.unit;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(entries));return true;}catch{return false;}};
dateEl.value=new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);
testSel.addEventListener("change",()=>{unitEl.textContent=unitOf(testSel.value);setActive(testSel.value);});
chips.forEach(c=>c.addEventListener("click",()=>{setActive(c.dataset.test);testSel.value=c.dataset.test;unitEl.textContent=unitOf(c.dataset.test);}));
function setActive(t){active=t;chips.forEach(c=>{const on=c.dataset.test===t;c.classList.toggle("is-active",on);c.setAttribute("aria-pressed",String(on));});render();}
form.addEventListener("submit",e=>{e.preventDefault();const v=parseFloat(valueEl.value);if(!isFinite(v)){feedback.textContent="Enter a number for the result.";valueEl.focus();return;}if(!dateEl.value){feedback.textContent="Add the date of the test.";dateEl.focus();return;}const low=parseFloat(lowEl.value),high=parseFloat(highEl.value);entries.push({id:Date.now(),test:testSel.value,value:v,date:dateEl.value,low:isFinite(low)?low:null,high:isFinite(high)?high:null});entries.sort((a,b)=>a.date.localeCompare(b.date));feedback.textContent=save()?"Result saved in this browser.":"This browser couldn’t save the result.";valueEl.value="";setActive(testSel.value);});
valueEl.addEventListener("input",()=>{feedback.textContent="";});
function el(tag,attrs){const n=document.createElementNS(NS,tag);for(const k in attrs)n.setAttribute(k,attrs[k]);return n;}
function fmtDate(d){return new Date(d+"T12:00:00").toLocaleDateString("en",{day:"numeric",month:"short",year:"numeric"});}
function render(){const P0=window.hashiPeriod||{},data=entries.filter(e=>e.test===active&&(!P0.from||e.date>=P0.from)&&(!P0.to||e.date<=P0.to)),unit=unitOf(active);explainer.textContent=info[active].text;
  chart.replaceChildren();list.replaceChildren();
  if(!data.length){const empty=document.createElement("p");empty.className="lab-empty";empty.textContent=entries.some(e=>e.test===active)?"No "+info[active].name+" results in this period. Try a longer period.":"No "+info[active].name+" results yet. Add one to start your line.";chart.append(empty);return;}
  const W=Math.max(300,Math.round(chart.clientWidth-12)||560),H=230,P={l:44,r:18,t:22,b:34};const svg=el("svg",{viewBox:"0 0 "+W+" "+H,class:"lab-svg"});
  const last=[...data].reverse().find(e=>e.low!=null&&e.high!=null);
  const vals=data.map(e=>e.value).concat(last?[last.low,last.high]:[]);let min=Math.min(...vals),max=Math.max(...vals);if(min===max){min-=1;max+=1;}const pad=(max-min)*.15;min=Math.max(0,min-pad);max+=pad;
  const times=data.map(e=>new Date(e.date+"T12:00:00").getTime());let t0=Math.min(...times),t1=Math.max(...times);if(t0===t1){t0-=86400000*15;t1+=86400000*15;}
  const x=t=>P.l+(t-t0)/(t1-t0)*(W-P.l-P.r),y=v=>H-P.b-(v-min)/(max-min)*(H-P.t-P.b);
  if(last){svg.append(el("rect",{x:P.l,y:y(last.high),width:W-P.l-P.r,height:Math.max(1,y(last.low)-y(last.high)),class:"lab-band"}));const lb=el("text",{x:W-P.r,y:y(last.high)-6,class:"lab-band-label","text-anchor":"end"});lb.textContent="your lab’s range";svg.append(lb);}
  [min,(min+max)/2,max].forEach(v=>{svg.append(el("line",{x1:P.l,x2:W-P.r,y1:y(v),y2:y(v),class:"lab-grid"}));const tx=el("text",{x:P.l-8,y:y(v)+4,class:"lab-axis","text-anchor":"end"});tx.textContent=+v.toFixed(v<10?1:0);svg.append(tx);});
  if(data.length>1)svg.append(el("polyline",{points:data.map((e,i)=>x(times[i])+","+y(e.value)).join(" "),class:"lab-line"}));
  data.forEach((e,i)=>{const outside=e.low!=null&&e.high!=null&&(e.value<e.low||e.value>e.high);const c=el("circle",{cx:x(times[i]),cy:y(e.value),r:6,class:"lab-dot"+(outside?" is-outside":"")});const tt=el("title",{});tt.textContent=fmtDate(e.date)+": "+e.value+" "+unit;c.append(tt);svg.append(c);});
  [data[0],data[data.length-1]].forEach((e,i)=>{if(i===1&&data.length===1)return;const tx=el("text",{x:x(new Date(e.date+"T12:00:00").getTime()),y:H-10,class:"lab-axis","text-anchor":i?"end":"start"});tx.textContent=fmtDate(e.date);svg.append(tx);});
  chart.append(svg);
  [...data].reverse().forEach(e=>{const li=document.createElement("li");const outside=e.low!=null&&e.high!=null&&(e.value<e.low||e.value>e.high);const d=document.createElement("span");d.className="lab-date";d.textContent=fmtDate(e.date);const v=document.createElement("b");v.textContent=e.value+" "+unit;const r=document.createElement("span");r.className="lab-range-text"+(outside?" is-outside":"");r.textContent=e.low!=null&&e.high!=null?(outside?"outside ":"within ")+e.low+"–"+e.high:"no range added";const del=document.createElement("button");del.type="button";del.className="lab-delete";del.setAttribute("aria-label","Delete result from "+fmtDate(e.date));del.textContent="×";del.addEventListener("click",()=>{entries=entries.filter(x=>x.id!==e.id);save();render();});li.append(d,v,r,del);list.append(li);});
}
window.inCommonLabs={all:()=>entries.slice(),unitOf,name:t=>info[t].name};document.addEventListener("periodchange",render);render();if(window.ResizeObserver){let w=0;new ResizeObserver(()=>{const nw=Math.round(chart.clientWidth);if(nw&&Math.abs(nw-w)>8){w=nw;render();}}).observe(chart);}})();

const threads = {
  symptoms: {
    kicker: "A SHARED SIGNAL",
    title: "Fatigue. Brain fog. More questions.",
    copy: "When energy or focus shifts, several parts of daily life can be worth looking at together. A pattern is a place to start a conversation, not a diagnosis.",
    prompt: "What changed around the same time I started feeling different?",
  },
  food: {
    kicker: "FOOD + DAILY LIFE",
    title: "Choices take more than a label.",
    copy: "Your project notes call for bringing dining and packaged-food questions into one place, so information is easier to review when you need it.",
    prompt: "How is this prepared, and what information can I verify before choosing?",
  },
  routine: {
    kicker: "MEDICATION + MEALS",
    title: "A routine can raise questions.",
    copy: "Your notes flag a possible overlap between levothyroxine timing and celiac-related absorption. Capture the routine you were given and questions for your clinician or pharmacist.",
    prompt: "Which timing instructions should I follow, and what should I discuss before changing anything?",
  },
};

const threadButtons = document.querySelectorAll(".thread-button");
threadButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const thread = threads[button.dataset.thread];
    if (!thread) return;

    threadButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });

    document.querySelector("#thread-kicker").textContent = thread.kicker;
    document.querySelector("#thread-title").textContent = thread.title;
    document.querySelector("#thread-copy").textContent = thread.copy;
    document.querySelector("#thread-prompt").textContent = thread.prompt; 
  });
});



const mapStatus=document.querySelector("#place-status"),mapHint=document.querySelector("#map-hint"),mapResults=document.querySelector("#place-list"),mapCount=document.querySelector("#place-count"),mapSearchInput=document.querySelector("#place-search"),searchAreaButton=document.querySelector("#search-area"),placeFilters=[...document.querySelectorAll(".gf-place-filters .place-filter")];
let activePlaceFilter="all",mappedPlaces=[],placeMarkers=new Map(),overpassCache=new Map(),geocodeCache=new Map(),mapSearchController=null,isSearching=false,lastGeocodeAt=0;
const MIN_SEARCH_ZOOM=11,AUTO_SEARCH_ZOOM=12,START_VIEW={center:[41.3874,2.1686],zoom:12};
const glutenMap=L.map("gluten-map",{worldCopyJump:true,minZoom:2,maxZoom:19,scrollWheelZoom:false,maxBounds:[[-85,-200],[85,200]],maxBoundsViscosity:.8}).setView(START_VIEW.center,START_VIEW.zoom);
const esriCanvas="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/";
L.tileLayer(esriCanvas+"World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}",{maxZoom:19,maxNativeZoom:16,className:"gf-base",attribution:'Basemap &copy; <a href="https://www.esri.com" target="_blank" rel="noopener">Esri</a> · Places &copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'}).addTo(glutenMap);
L.tileLayer(esriCanvas+"World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}",{maxZoom:19,maxNativeZoom:16,className:"gf-labels",pane:"overlayPane"}).addTo(glutenMap);
glutenMap.on("focus",()=>glutenMap.scrollWheelZoom.enable());glutenMap.on("blur",()=>glutenMap.scrollWheelZoom.disable());
const LocateControl=L.Control.extend({options:{position:"topleft"},onAdd(){const button=L.DomUtil.create("button","gf-locate-button");button.type="button";button.title="Show places near me";button.setAttribute("aria-label","Show gluten-free places near me");button.innerHTML='<span aria-hidden="true">◎</span>';L.DomEvent.disableClickPropagation(button);L.DomEvent.on(button,"click",locateUser);return button;}});
new LocateControl().addTo(glutenMap);
let userMarker=null;
function locateUser(){if(!navigator.geolocation){setMapStatus("Your browser can’t share its location. Search a city instead.");return;}setMapStatus("Finding your location…");navigator.geolocation.getCurrentPosition(position=>{const coords=[position.coords.latitude,position.coords.longitude];if(userMarker)userMarker.setLatLng(coords);else userMarker=L.circleMarker(coords,{radius:8,color:"#fff",weight:3,fillColor:"#2f80ed",fillOpacity:1,interactive:false}).addTo(glutenMap);glutenMap.setView(coords,14);},()=>setMapStatus("Location is off or blocked. Search a city instead."),{enableHighAccuracy:false,timeout:10000,maximumAge:300000});}
let autoSearchTimer=null,loadedBounds=null;
glutenMap.on("moveend",()=>{clearTimeout(autoSearchTimer);if(glutenMap.getZoom()<AUTO_SEARCH_ZOOM){if(!isSearching)setMapStatus("Zoom in to a city or neighborhood to see gluten-free places.");return;}if(loadedBounds&&loadedBounds.contains(glutenMap.getBounds()))return;autoSearchTimer=setTimeout(searchGlutenFreeArea,600);});
const glutenMarkers=(L.markerClusterGroup?L.markerClusterGroup({showCoverageOnHover:false,maxClusterRadius:70,spiderfyOnMaxZoom:true,iconCreateFunction:cluster=>{const n=cluster.getChildCount(),size=n<10?34:n<50?40:48;return L.divIcon({className:"gf-cluster-wrap",html:'<span class="gf-cluster" style="width:'+size+"px;height:"+size+'px">'+n+"</span>",iconSize:[size,size]});}}):L.layerGroup()).addTo(glutenMap);
let hintTimer=null;
function setMapStatus(message){mapStatus.textContent=message;mapHint.textContent=message;mapHint.classList.add("is-visible");clearTimeout(hintTimer);hintTimer=setTimeout(()=>{if(!isSearching)mapHint.classList.remove("is-visible");},3500);}
function tagType(tags){if(tags.amenity){const names={restaurant:"Restaurant",cafe:"Café",fast_food:"Fast food",food_court:"Food court",bakery:"Bakery",pub:"Pub"};return names[tags.amenity]||tags.amenity.replaceAll("_"," ");}if(tags.shop){const names={supermarket:"Supermarket",convenience:"Grocery shop",bakery:"Bakery",health_food:"Health food shop"};return names[tags.shop]||tags.shop.replaceAll("_"," ");}return "Food & drink";}
function gfLevel(value){if(value==="only")return "Dedicated gluten-free";if(value==="yes")return "Gluten-free options";if(value==="limited")return "Limited gluten-free options";return "Gluten-free information";}
function placeCoords(item){return item.type==="node"?[item.lat,item.lon]:item.center?[item.center.lat,item.center.lon]:null;}
function gfPinIcon(dedicated,gf){const cls="gf-pin"+(dedicated?" is-dedicated":gf==="limited"?" is-limited":"");return L.divIcon({className:"gf-pin-wrap",html:'<span class="'+cls+'"><span>GF</span></span>',iconSize:[30,38],iconAnchor:[15,37],popupAnchor:[0,-34]});}
function placeAddress(tags){const street=[tags["addr:street"],tags["addr:housenumber"]].filter(Boolean).join(" ");return [street,tags["addr:city"]].filter(Boolean).join(", ");}
function safeWebsite(url){if(!url)return null;const full=/^https?:\/\//i.test(url)?url:"https://"+url;try{const parsed=new URL(full);return /^https?:$/.test(parsed.protocol)?parsed.href:null;}catch{return null;}}
function buildPlacePopup(item,coords,name,kind,gf){const tags=item.tags||{},popup=document.createElement("div");popup.className="gf-popup";const title=document.createElement("strong");title.textContent=name;const badge=document.createElement("span");badge.className="gf-popup-badge"+(gf==="only"?" is-dedicated":"");badge.textContent=gfLevel(gf);const description=document.createElement("p");description.textContent=kind;popup.append(title,badge,description);const address=placeAddress(tags);if(address){const line=document.createElement("p");line.className="gf-popup-meta";line.textContent=address;popup.append(line);}if(tags.opening_hours){const hours=document.createElement("p");hours.className="gf-popup-meta";hours.textContent="Hours: "+tags.opening_hours;popup.append(hours);}const links=document.createElement("div");links.className="gf-popup-links";const directions=document.createElement("a");directions.href="https://www.openstreetmap.org/directions?to="+coords[0]+"%2C"+coords[1]+"#map=17/"+coords[0]+"/"+coords[1];directions.target="_blank";directions.rel="noopener";directions.textContent="Directions ↗";links.append(directions);const website=safeWebsite(tags.website||tags["contact:website"]);if(website){const site=document.createElement("a");site.href=website;site.target="_blank";site.rel="noopener nofollow";site.textContent="Website ↗";links.append(site);}const osm=document.createElement("a");osm.href=osmUrl(item);osm.target="_blank";osm.rel="noopener";osm.textContent="OSM entry ↗";links.append(osm);popup.append(links);return popup;}
function placeLabel(item){return item.tags?.["name:en"]||item.tags?.name||tagType(item.tags||{});}
function osmUrl(item){return "https://www.openstreetmap.org/"+encodeURIComponent(item.type)+"/"+encodeURIComponent(item.id);}
function filteredPlaces(){return mappedPlaces.filter(item=>{const tags=item.tags||{},gf=tags["diet:gluten_free"]||"";if(activePlaceFilter==="dedicated"&&gf!=="only")return false;if(activePlaceFilter==="dining"&&!tags.amenity)return false;if(activePlaceFilter==="shopping"&&!tags.shop)return false;return true;});}
function selectMapPlace(item){const id=item.type+"/"+item.id;mapResults.querySelectorAll(".place-card").forEach(card=>card.classList.toggle("is-selected",card.dataset.osmId===id));const marker=placeMarkers.get(id);if(marker){if(glutenMarkers.zoomToShowLayer)glutenMarkers.zoomToShowLayer(marker,()=>marker.openPopup());else{glutenMap.setView(marker.getLatLng(),Math.max(glutenMap.getZoom(),15));marker.openPopup();}}}
function renderMappedPlaces(){let openId=null;placeMarkers.forEach((m,id)=>{if(m.isPopupOpen&&m.isPopupOpen())openId=id;});renderMappedPlacesInner();const reopen=openId&&placeMarkers.get(openId);if(reopen){if(glutenMarkers.zoomToShowLayer)glutenMarkers.zoomToShowLayer(reopen,()=>reopen.openPopup());else reopen.openPopup();}}
function renderMappedPlacesInner(){glutenMarkers.clearLayers();placeMarkers.clear();mapResults.replaceChildren();const results=filteredPlaces();mapCount.textContent=results.length+" "+(results.length===1?"place":"places");if(!results.length){const empty=document.createElement("p");empty.className="place-empty";empty.textContent=mappedPlaces.length?"No places match these filters.":"Search an area to find places tagged with gluten-free options.";mapResults.append(empty);return;}results.forEach((item,index)=>{const tags=item.tags||{},coords=placeCoords(item);if(!coords)return;const id=item.type+"/"+item.id,gf=tags["diet:gluten_free"]||"",dedicated=gf==="only",name=placeLabel(item),kind=tagType(tags),marker=L.marker(coords,{icon:gfPinIcon(dedicated,gf),title:name,riseOnHover:true,zIndexOffset:dedicated?500:0});marker.bindPopup(buildPlacePopup(item,coords,name,kind,gf));marker.addTo(glutenMarkers);placeMarkers.set(id,marker);marker.on("click",()=>{const card=mapResults.querySelector('[data-osm-id="'+CSS.escape(id)+'"]');mapResults.querySelectorAll(".place-card").forEach(other=>other.classList.toggle("is-selected",other===card));});const card=document.createElement("article");card.className="place-card";card.dataset.osmId=id;const button=document.createElement("button");button.type="button";button.className="place-select";const number=document.createElement("span");number.className="place-number";number.textContent=String(index+1).padStart(2,"0");const copy=document.createElement("span");copy.className="place-copy";const titleEl=document.createElement("b");titleEl.textContent=name;const subtitle=document.createElement("small");subtitle.textContent=kind;copy.append(titleEl,subtitle);const arrow=document.createElement("span");arrow.className="place-arrow";arrow.textContent="↗";button.append(number,copy,arrow);button.addEventListener("click",()=>selectMapPlace(item));const badge=document.createElement("span");badge.className="gf-tag-badge"+(dedicated?" is-dedicated":"");badge.textContent="✧ "+gfLevel(gf);const source=document.createElement("a");source.className="gf-osm-link";source.href=osmUrl(item);source.target="_blank";source.rel="noopener";source.textContent="View OpenStreetMap entry ↗";card.append(button,badge,source);mapResults.append(card);});}
function overpassEndpointFor(lat,lon){if(lon< -30){if(lat>=18)return "https://ovp.dresel.systems/api-na/interpreter";if(lat>=7)return "https://ovp.dresel.systems/api-ca/interpreter";return "https://ovp.dresel.systems/api-sa/interpreter";}if(lon>110&&lat< -10)return "https://ovp.dresel.systems/api-oc/interpreter";if(lon>65)return "https://ovp.dresel.systems/api-as/interpreter";if(lat<35&&lon>=-20&&lon<=55)return "https://ovp.dresel.systems/api-af/interpreter";return "https://ovp.dresel.systems/api/interpreter";}
let searchQueued=false;
async function searchGlutenFreeArea(){if(isSearching){searchQueued=true;return;}if(glutenMap.getZoom()<MIN_SEARCH_ZOOM){setMapStatus("Zoom in closer to a city or neighborhood before searching for places.");return;}const bounds=glutenMap.getBounds().pad(.3),center=bounds.getCenter(),endpoint=overpassEndpointFor(center.lat,center.lng),south=Math.max(-85,bounds.getSouth()),west=bounds.getWest(),north=Math.min(85,bounds.getNorth()),east=bounds.getEast(),bbox=[south,west,north,east].map(v=>Number(v.toFixed(4))).join(","),cacheKey=endpoint+"|"+bbox,cached=overpassCache.get(cacheKey);if(cached){mappedPlaces=cached;loadedBounds=bounds;renderMappedPlaces();setMapStatus(mappedPlaces.length?"Showing mapped gluten-free options in this area.":"No gluten-free tags found here yet. Try another area.");return;}if(mapSearchController)mapSearchController.abort();mapSearchController=new AbortController();isSearching=true;searchAreaButton.disabled=true;searchAreaButton.textContent="Searching this area…";setMapStatus("Looking for mapped gluten-free options in this area…");const searchTimer=setTimeout(()=>mapSearchController?.abort(),25000);const query='[out:json][timeout:20];(nwr["diet:gluten_free"~"^(yes|only|limited)$"]('+bbox+'););out center tags;';try{const postQuery=url=>fetch(url,{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded;charset=UTF-8"},body:new URLSearchParams({data:query}),signal:mapSearchController.signal});let response;try{response=await postQuery(endpoint);if(!response.ok&&response.status!==429)throw new Error("primary failed");}catch(primaryError){if(primaryError.name==="AbortError")throw primaryError;response=await postQuery("https://overpass-api.de/api/interpreter");}if(!response.ok)throw new Error(response.status===429?"The map service is busy. Please wait a little and try again.":"The map service could not complete the search.");let data;try{data=JSON.parse(await response.text());}catch{throw new Error("The map service is busy. Please wait a little and try again.");}mappedPlaces=(data.elements||[]).filter(item=>placeCoords(item));overpassCache.set(cacheKey,mappedPlaces);loadedBounds=bounds;renderMappedPlaces();setMapStatus(mappedPlaces.length?"Found "+mappedPlaces.length+" mapped gluten-free "+(mappedPlaces.length===1?"place":"places")+" in this area.":"No gluten-free tags found here yet. Try another area.");}catch(error){if(error.name==="AbortError")setMapStatus("The map search timed out. Please try again.");else setMapStatus(/^(The map service|Place search)/.test(error.message||"")?error.message:"Map data could not be loaded. Please try again.");}finally{clearTimeout(searchTimer);isSearching=false;searchAreaButton.disabled=false;searchAreaButton.innerHTML='Search this area <span aria-hidden="true">⌕</span>';if(searchQueued){searchQueued=false;searchGlutenFreeArea();}}}
document.querySelector("#place-search-form").addEventListener("submit",async event=>{event.preventDefault();const query=mapSearchInput.value.trim();if(!query)return;let result=geocodeCache.get(query.toLowerCase());if(!result){const wait=Math.max(0,1000-(Date.now()-lastGeocodeAt));if(wait)await new Promise(resolve=>setTimeout(resolve,wait));lastGeocodeAt=Date.now();setMapStatus("Finding "+query+"…");try{const url="https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&accept-language=en&q="+encodeURIComponent(query);const response=await fetch(url,{headers:{Accept:"application/json"}});if(!response.ok)throw new Error("Place search is temporarily unavailable. Try panning the map instead.");const results=await response.json();if(!results.length){setMapStatus("No matching place found. Try another city or search the map directly.");return;}result=results[0];geocodeCache.set(query.toLowerCase(),result);}catch(error){setMapStatus(/^(The map service|Place search)/.test(error.message||"")?error.message:"Place search is temporarily unavailable. Try panning the map instead.");return;}}const lat=Number(result.lat),lon=Number(result.lon),name=result.name||query;glutenMap.setView([lat,lon],13);setMapStatus("Searching around "+name+"…");});
searchAreaButton.addEventListener("click",searchGlutenFreeArea);
placeFilters.forEach(button=>button.addEventListener("click",()=>{activePlaceFilter=button.dataset.placeFilter;placeFilters.forEach(filter=>{const selected=filter===button;filter.classList.toggle("is-active",selected);filter.setAttribute("aria-pressed",String(selected));});renderMappedPlaces();}));
setTimeout(()=>{glutenMap.invalidateSize();searchGlutenFreeArea();},150);
if(window.ResizeObserver)new ResizeObserver(()=>glutenMap.invalidateSize()).observe(document.querySelector("#gluten-map"));


/* My story: reveal cards (hover on desktop, tap/keyboard everywhere) */
document.querySelectorAll(".story-card,.voice-note").forEach(card=>card.addEventListener("click",()=>{card.setAttribute("aria-expanded",String(card.getAttribute("aria-expanded")!=="true"));}));

/* My story: line draws itself as you scroll — thyroid near the top, wheat ear near the bottom.
   The path is rebuilt in real pixels so the shapes never stretch. */
(()=>{const timeline=document.querySelector(".story-timeline"),svg=document.querySelector(".story-line");if(!timeline||!svg)return;const guide=svg.querySelector(".story-line-guide"),line=svg.querySelector(".story-line-draw"),labelThyroid=document.querySelector(".motif-thyroid"),labelWheat=document.querySelector(".motif-wheat"),reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let length=0;
const f=n=>Math.round(n*10)/10;
function buildPath(W,H){const cx=W/2,s=Math.max(.38,Math.min(1,W/170)),pt=(x,y)=>f(cx+x*s)+" "+f(y);
  const tTop=Math.max(110,H*.11),tH=150*s,wTop=H*.7,wH=(50*4+14)*s;let d="M"+f(cx)+" 0 V"+f(tTop+95*s);
  // thyroid: butterfly-shaped lobes joined by the isthmus, the line runs through like the trachea
  const T=(x,y)=>pt(x,tTop+y*s),C=(a,b,c)=>" C"+T(...a)+" "+T(...b)+" "+T(...c);
  d+=C([-12,92],[-20,70],[-24,30])+C([-27,0],[-34,-18],[-40,-14])+C([-50,-8],[-62,60],[-58,105])+C([-55,140],[-30,150],[-16,128])+C([-10,118],[-6,112],[0,112])+C([6,112],[10,118],[16,128])+C([30,150],[55,140],[58,105])+C([62,60],[50,-8],[40,-14])+C([34,-18],[27,0],[24,30])+C([20,70],[12,92],[0,95])+" V"+f(tTop+tH);
  // gentle waves between the two shapes
  const y1=tTop+tH,y2=wTop,amp=Math.min(60,W*.32),n=Math.max(2,Math.round((y2-y1)/220));d+=" V"+f(y1);for(let i=0;i<n;i++){const a=y1+(y2-y1)*i/n,b=y1+(y2-y1)*(i+1)/n,side=i%2?1:-1;d+=" C"+f(cx+side*amp)+" "+f(a+(b-a)*.25)+" "+f(cx+side*amp)+" "+f(a+(b-a)*.75)+" "+f(cx)+" "+f(b);}
  // wheat ear: tip grain, then four pairs of grains pointing up, then the stalk
  const Wp=(x,y)=>pt(x,wTop+y*s);d+=" C"+Wp(-9,-4)+" "+Wp(-9,-22)+" "+Wp(0,-34)+" C"+Wp(9,-22)+" "+Wp(9,-4)+" "+Wp(0,0);
  for(let k=0;k<4;k++){const b=14+k*50;d+=" V"+f(wTop+b*s)+" C"+Wp(-26,b-8)+" "+Wp(-36,b-38)+" "+Wp(-27,b-62)+" C"+Wp(-11,b-50)+" "+Wp(-1,b-27)+" "+Wp(0,b)+" C"+Wp(26,b-8)+" "+Wp(36,b-38)+" "+Wp(27,b-62)+" C"+Wp(11,b-50)+" "+Wp(1,b-27)+" "+Wp(0,b);}
  d+=" V"+f(H);return {d,thyroidBottom:tTop+tH,wheatBottom:wTop+wH};}
function layout(){const W=svg.getBoundingClientRect().width,H=timeline.offsetHeight;if(!W||!H)return;svg.setAttribute("viewBox","0 0 "+f(W)+" "+f(H));svg.setAttribute("preserveAspectRatio","xMidYMin meet");const built=buildPath(W,H);guide.setAttribute("d",built.d);line.setAttribute("d",built.d);length=line.getTotalLength();line.style.strokeDasharray=length;if(labelThyroid)labelThyroid.style.top=f(built.thyroidBottom+10)+"px";if(labelWheat)labelWheat.style.top=f(built.wheatBottom+10)+"px";update();}
function update(){ticking=false;if(reduce){line.style.strokeDashoffset=0;return;}const rect=timeline.getBoundingClientRect(),start=window.innerHeight*.75,progress=Math.min(1,Math.max(0,(start-rect.top)/rect.height));line.style.strokeDashoffset=String(length*(1-progress));}
let ticking=false;window.addEventListener("scroll",()=>{if(!ticking){ticking=true;requestAnimationFrame(update);}},{passive:true});
let resizeTimer=null;window.addEventListener("resize",()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(layout,120);});
if(window.ResizeObserver)new ResizeObserver(()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(layout,120);}).observe(timeline);
layout();})();

/* Page thread: continues the story line through Celiac, Hashimoto's and In Common,
   with a node beside each section label. Drawn as you scroll. */
(()=>{const main=document.querySelector("main"),svg=document.querySelector(".page-thread");if(!main||!svg)return;
const guide=svg.querySelector(".thread-guide"),draw=svg.querySelector(".thread-draw"),nodesG=svg.querySelector(".thread-nodes"),reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches,NS="http://www.w3.org/2000/svg";
let samples=[],length=0,nodes=[];
const f=n=>Math.round(n*10)/10;
const box=el=>{const r=el.getBoundingClientRect(),m=main.getBoundingClientRect();return {top:r.top-m.top,bottom:r.bottom-m.top,left:r.left-m.left,right:r.right-m.left,width:r.width,height:r.height};};
function gutterX(wrap){const b=box(wrap);return b.left<60?Math.max(10,b.left*.38):Math.max(10,b.left/2);}
function layout(){
  const storyT=document.querySelector(".story-timeline"),celiac=document.querySelector(".celiac-wrap"),celEye=document.querySelector(".celiac-eyebrow"),celEnd=document.querySelector(".gf-glossary")||document.querySelector(".celiac-discovery"),tools=document.querySelector(".tools-wrap"),toolEye=document.querySelector(".tools-eyebrow"),toolEnd=document.querySelector("#hashimoto .next-scroll-link"),inter=document.querySelector(".intersection-wrap"),interEye=document.querySelector(".intersection-eyebrow");
  if(!storyT||!celiac||!celEye||!celEnd||!tools||!toolEye||!toolEnd||!inter||!interEye)return;
  const W=main.clientWidth,H=main.scrollHeight;svg.setAttribute("viewBox","0 0 "+W+" "+H);svg.style.height=H+"px";
  const st=box(storyT),sl=box(document.querySelector(".story-line")||storyT),start={x:sl.left+sl.width/2,y:st.bottom};
  const mid=(e)=>{const b=box(e);return b.top+b.height/2;};
  const xC=gutterX(celiac),yC=mid(celEye),yCend=box(celEnd).bottom+30;
  const xH=gutterX(tools),yH=mid(toolEye),yHend=box(toolEnd).bottom+24;
  const xI=gutterX(inter),yI=mid(interEye);
  const swoopX=Math.min(W*.62,W-60);
  let d="M"+f(start.x)+" "+f(start.y);
  // from the wheat stalk, sweep out to the Celiac label
  d+=" C"+f(start.x)+" "+f(start.y+(yC-start.y)*.55)+" "+f(xC)+" "+f(yC-(yC-start.y)*.45)+" "+f(xC)+" "+f(yC);
  // down the left margin beside the map
  d+=" V"+f(yCend);
  // a wide, soft swoop through the colour fade into Hashimoto's
  const span=yH-yCend;
  d+=" C"+f(xC)+" "+f(yCend+span*.35)+" "+f(swoopX)+" "+f(yCend+span*.15)+" "+f(swoopX)+" "+f(yCend+span*.5);
  d+=" C"+f(swoopX)+" "+f(yCend+span*.85)+" "+f(xH)+" "+f(yH-span*.35)+" "+f(xH)+" "+f(yH);
  // down beside the tools, then a smaller swoop to In Common
  d+=" V"+f(yHend);
  const span2=yI-yHend,swoop2=Math.min(W*.4,W-60);
  d+=" C"+f(xH)+" "+f(yHend+span2*.4)+" "+f(swoop2)+" "+f(yHend+span2*.1)+" "+f(swoop2)+" "+f(yHend+span2*.5);
  d+=" C"+f(swoop2)+" "+f(yHend+span2*.9)+" "+f(xI)+" "+f(yI-span2*.4)+" "+f(xI)+" "+f(yI);
  guide.setAttribute("d",d);draw.setAttribute("d",d);length=draw.getTotalLength();draw.style.strokeDasharray=length;
  samples=[];const steps=400;for(let i=0;i<=steps;i++){const l=length*i/steps,p=draw.getPointAtLength(l);samples.push([l,p.y]);}
  nodesG.replaceChildren();nodes=[[xC,yC,"CELIAC"],[xH,yH,"HASHIMOTO’S"],[xI,yI,"IN COMMON"]].map(([x,y,lab])=>{if(document.documentElement.classList.contains("v2")){const t=document.createElementNS(NS,"text");t.setAttribute("class","thread-label");t.setAttribute("x",f(x+5));t.setAttribute("y",f(y+24));t.setAttribute("transform","rotate(90 "+f(x+5)+" "+f(y+24)+")");t.textContent=lab;nodesG.append(t);}const halo=document.createElementNS(NS,"circle");halo.setAttribute("class","thread-node-halo");halo.setAttribute("cx",f(x));halo.setAttribute("cy",f(y));halo.setAttribute("r",W<650?11:15);const dot=document.createElementNS(NS,"circle");dot.setAttribute("class","thread-node");dot.setAttribute("cx",f(x));dot.setAttribute("cy",f(y));dot.setAttribute("r",W<650?4.5:6);nodesG.append(halo,dot);return {y,halo,dot};});
  update();
}
function lengthAtY(y){if(!samples.length)return 0;if(y<=samples[0][1])return 0;let best=0;for(const [l,py] of samples){if(py<=y)best=l;else break;}return best;}
function update(){ticking=false;if(!length)return;const target=window.scrollY+window.innerHeight*.72-(main.getBoundingClientRect().top+window.scrollY);const l=reduce?length:lengthAtY(target);draw.style.strokeDashoffset=String(length-l);nodes.forEach(n=>{const lit=reduce||target>=n.y;n.dot.classList.toggle("is-lit",lit);n.halo.classList.toggle("is-lit",lit);});}
let ticking=false;window.addEventListener("scroll",()=>{if(!ticking){ticking=true;requestAnimationFrame(update);}},{passive:true});
let t=null;const relayout=()=>{clearTimeout(t);t=setTimeout(layout,150);};window.addEventListener("resize",relayout);if(window.ResizeObserver){const ro=new ResizeObserver(relayout);ro.observe(main);document.querySelectorAll("main > section, .tool-panel, .gf-place-list").forEach(el=>ro.observe(el));}document.querySelectorAll(".tool-tab").forEach(tab=>tab.addEventListener("click",relayout));[800,2500].forEach(ms=>setTimeout(layout,ms));
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(layout);window.addEventListener("load",layout);layout();})();

/* Back-to-home button: visible once the hero is out of view */
(()=>{const fab=document.querySelector("#home-fab"),hero=document.querySelector("#top");if(!fab||!hero)return;const show=v=>fab.classList.toggle("is-visible",v);if("IntersectionObserver" in window){new IntersectionObserver(([e])=>show(!e.isIntersecting),{threshold:0}).observe(hero);}else{window.addEventListener("scroll",()=>show(window.scrollY>window.innerHeight*.8),{passive:true});}})();

/* ==========================================================
   Hashimoto's tools: time periods
   - one shared period (7 / 30 / 90 days, all, custom) for all three tools
   - check-ins and daily logs can be saved for a whole from–to period
   - history views, a medication timeline and a printable summary
   ========================================================== */
(()=>{const bar=document.querySelector(".period-bar");if(!bar)return;
const iso=d=>localDateString(d),parse=s=>new Date(s+"T12:00:00"),addDays=(s,n)=>{const d=parse(s);d.setDate(d.getDate()+n);return iso(d);};
const fmt=(s,y=true)=>parse(s).toLocaleDateString("en",y?{day:"numeric",month:"short",year:"numeric"}:{day:"numeric",month:"short"});
const daysBetween=(a,b)=>{const out=[];let d=a;while(d<=b&&out.length<1000){out.push(d);d=addDays(d,1);}return out;};
const today=iso(new Date());
const btns=[...bar.querySelectorAll(".period-btn")],custom=bar.querySelector("#period-custom"),pFrom=bar.querySelector("#period-from"),pTo=bar.querySelector("#period-to"),rangeLabel=bar.querySelector("#period-range");
function earliest(){const dates=[...Object.keys(journalEntries),...wellbeingLogs.map(l=>l.date),...medicationPeriods.map(m=>m.start).filter(Boolean),...(window.inCommonLabs?window.inCommonLabs.all().map(e=>e.date):[])].sort();return dates[0]||addDays(today,-29);}
function setPeriod(key){let from,to=today;if(key==="custom"){from=pFrom.value||addDays(today,-29);to=pTo.value||today;if(from>to)[from,to]=[to,from];}else if(key==="all"){from=earliest();}else{from=addDays(today,-(Number(key)-1));}
  window.hashiPeriod={key,from,to};btns.forEach(b=>{const on=b.dataset.period===key;b.classList.toggle("is-active",on);b.setAttribute("aria-pressed",String(on));});custom.hidden=key!=="custom";if(key==="custom"){pFrom.value=from;pTo.value=to;}rangeLabel.textContent=fmt(from)+" – "+fmt(to);document.dispatchEvent(new Event("periodchange"));}
btns.forEach(b=>b.addEventListener("click",()=>setPeriod(b.dataset.period)));[pFrom,pTo].forEach(i=>i.addEventListener("change",()=>setPeriod("custom")));
const inP=d=>{const P=window.hashiPeriod;return d>=P.from&&d<=P.to;};
function groupNotes(pairs){pairs=pairs.slice().sort((a,b)=>a[0].localeCompare(b[0]));const out=[];pairs.forEach(([d,n])=>{const last=out[out.length-1];if(last&&last.note===n&&addDays(last.to,1)===d)last.to=d;else out.push({from:d,to:d,note:n});});return out.map(g=>({label:g.from===g.to?fmt(g.from,false):fmt(g.from,false)+" – "+fmt(g.to,false),note:g.note,to:g.to}));}

/* "one day / a period" pickers */
document.querySelectorAll(".span-pick").forEach(pick=>{const dates=pick.querySelector(".span-dates"),from=pick.querySelector(".span-from"),to=pick.querySelector(".span-to");pick.querySelectorAll("input[type=radio]").forEach(r=>r.addEventListener("change",()=>{const range=pick.querySelector("input[value=range]").checked;dates.hidden=!range;if(range){if(!to.value)to.value=today;if(!from.value)from.value=addDays(to.value,-6);}}));});
function pickedRange(scope){const pick=document.querySelector('.span-pick[data-scope="'+scope+'"]');if(!pick||!pick.querySelector("input[value=range]").checked)return null;let a=pick.querySelector(".span-from").value,b=pick.querySelector(".span-to").value;if(!a||!b)return "invalid";if(a>b)[a,b]=[b,a];return daysBetween(a,b);}

/* Check-ins: save for a whole period */
document.querySelector("#save-checkin").addEventListener("click",()=>{const days=pickedRange("checkin");if(!days)return renderAll();if(days==="invalid"){trackerFeedback.textContent="Choose both dates for the period.";return;}const vals=sliderIds.map(id=>Number(document.querySelector("#"+id).value)),reflection=document.querySelector("#zipper-reading").textContent;days.forEach(d=>{journalEntries[d]={...(journalEntries[d]||{}),checkin:vals,v2:1,reflection};});persistJournal();trackerFeedback.textContent="Check-in saved for "+days.length+" days ("+fmt(days[0],false)+" – "+fmt(days[days.length-1])+").";renderCalendar();renderAll();});
sliderIds.forEach(id=>document.querySelector("#"+id).addEventListener("change",()=>renderAll()));
journalNote.addEventListener("change",()=>renderAll());

/* Daily logs: save for a whole period */
document.querySelector("#save-med-day").addEventListener("click",()=>{const days=pickedRange("wellbeing");if(!days)return renderAll();if(days==="invalid"){wellbeingFeedback.textContent="Choose both dates for the period.";return;}const scores=Object.fromEntries(wellbeingInputs.map(i=>[i.id,Number(i.value)])),note=wellbeingNote.value.trim();days.forEach(d=>{const idx=wellbeingLogs.findIndex(l=>l.date===d),entry={date:d,scores,note};if(idx>=0)wellbeingLogs[idx]=entry;else wellbeingLogs.push(entry);});wellbeingLogs.sort((a,b)=>a.date.localeCompare(b.date));try{localStorage.setItem(wellbeingKey,JSON.stringify(wellbeingLogs));}catch{}wellbeingFeedback.textContent="Log saved for "+days.length+" days ("+fmt(days[0],false)+" – "+fmt(days[days.length-1])+").";renderAll();});

/* Heat strip: rows = measures, columns = days in the period */
function heat(container,rows,valueAt){container.replaceChildren();const P=window.hashiPeriod,days=daysBetween(P.from,P.to);const any=days.some(d=>rows.some(r=>valueAt(d,r.key)!=null));if(!any){const p=document.createElement("p");p.className="heat-empty";p.textContent="Nothing saved in this period yet.";container.append(p);return;}
  const grid=document.createElement("div");grid.className="heat-grid";grid.style.setProperty("--days",days.length);
  rows.forEach(r=>{const label=document.createElement("span");label.className="heat-label";label.textContent=r.label;grid.append(label);const strip=document.createElement("div");strip.className="heat-strip";days.forEach(d=>{const v=valueAt(d,r.key),c=document.createElement("span");c.className="heat-cell";if(v!=null){c.style.setProperty("--v",(v-1)/4);c.classList.add("has-value");c.title=fmt(d)+" · "+r.label+": "+v+"/5";}else c.title=fmt(d)+" · no entry";strip.append(c);});grid.append(strip);});
  const axis=document.createElement("div");axis.className="heat-axis";axis.innerHTML="<span></span>";const a=document.createElement("span");a.textContent=fmt(days[0],false);const b=document.createElement("span");b.textContent=fmt(days[days.length-1],false);const ab=document.createElement("div");ab.className="heat-axis-dates";ab.append(a,b);axis.append(ab);
  container.append(grid,axis);
  const legend=document.createElement("p");legend.className="heat-legend";legend.innerHTML='<span class="heat-cell has-value" style="--v:0"></span> low <span class="heat-cell has-value" style="--v:.5"></span> <span class="heat-cell has-value" style="--v:1"></span> high · empty = no entry';container.append(legend);}

const checkinRows=[{key:0,label:"Energy"},{key:1,label:"Mood"},{key:2,label:"Sleep"},{key:3,label:"Focus"},{key:4,label:"Digestion"}];
function renderCheckins(){heat(document.querySelector("#checkin-heat"),checkinRows,(d,k)=>journalEntries[d]?.checkin?.[k]??null);const notes=document.querySelector("#checkin-notes");notes.replaceChildren();groupNotes(Object.keys(journalEntries).filter(d=>inP(d)&&journalEntries[d].note).map(d=>[d,journalEntries[d].note])).reverse().slice(0,8).forEach(g=>{const li=document.createElement("li");const b=document.createElement("b");b.textContent=g.label;const t=document.createElement("span");t.textContent=g.note;li.append(b,t);notes.append(li);});}

const wellRows=wellbeingInputs.map(i=>({key:i.id,label:i.id.replace("-score","").replace(/^./,c=>c.toUpperCase())}));
renderWellbeingHistory=function(){wellbeingHistory.replaceChildren();const box=document.createElement("div");box.className="heat";wellbeingHistory.append(box);const byDate=Object.fromEntries(wellbeingLogs.map(l=>[l.date,l]));heat(box,wellRows,(d,k)=>byDate[d]?.scores?.[k]??null);const notes=document.createElement("ul");notes.className="period-notes";groupNotes(wellbeingLogs.filter(l=>inP(l.date)&&l.note).map(l=>[l.date,l.note])).reverse().slice(0,8).forEach(g=>{const li=document.createElement("li");const b=document.createElement("b");b.textContent=g.label;const t=document.createElement("span");t.textContent=g.note;li.append(b,t);notes.append(li);});wellbeingHistory.append(notes);};

renderMedicationTimeline=function(){const container=document.querySelector("#med-history-list");container.replaceChildren();const P=window.hashiPeriod,shown=medicationPeriods.filter(m=>m.start&&m.start<=P.to&&(!m.end||m.end>=P.from));if(!shown.length){const empty=document.createElement("p");empty.className="journal-status";empty.textContent=medicationPeriods.length?"No medication periods overlap this time.":"Your saved periods will appear here.";container.append(empty);return;}
  const total=daysBetween(P.from,P.to).length;const tl=document.createElement("div");tl.className="med-gantt";
  shown.forEach(m=>{const s=m.start<P.from?P.from:m.start,e=!m.end||m.end>P.to?P.to:m.end;const left=(daysBetween(P.from,s).length-1)/total*100,width=Math.max(1.5,daysBetween(s,e).length/total*100);const row=document.createElement("div");row.className="med-row";const name=document.createElement("span");name.className="med-row-name";name.textContent=m.name;const track=document.createElement("div");track.className="med-track";const barEl=document.createElement("span");barEl.className="med-bar"+(m.end?"":" is-ongoing");barEl.style.left=left+"%";barEl.style.width=width+"%";barEl.title=m.name+" · "+fmt(m.start)+" – "+(m.end?fmt(m.end):"ongoing");track.append(barEl);const meta=document.createElement("span");meta.className="med-row-meta";meta.textContent=fmt(m.start,false)+" – "+(m.end?fmt(m.end,false):"ongoing")+" · "+m.dose+(m.days?.length&&m.days.length<7?" · "+m.days.join(", "):"");row.append(name,track,meta);if(m.question){const q=document.createElement("span");q.className="med-row-note";q.textContent="Note: "+m.question;row.append(q);}tl.append(row);});
  const axis=document.createElement("div");axis.className="heat-axis-dates med-axis";const a=document.createElement("span");a.textContent=fmt(P.from,false);const b=document.createElement("span");b.textContent=fmt(P.to,false);axis.append(a,b);container.append(tl,axis);};

/* Summary for the doctor */
const summary=document.querySelector("#period-summary"),openBtn=document.querySelector("#open-summary"),body=document.querySelector("#summary-body");
const avg=a=>a.length?Math.round(a.reduce((x,y)=>x+y,0)/a.length*10)/10:null;
function buildSummary(PP){const P=PP||window.hashiPeriod;document.querySelector("#summary-dates").textContent=fmt(P.from)+" – "+fmt(P.to);body.replaceChildren();const lines=["In Common summary "+fmt(P.from)+" – "+fmt(P.to),""];
  const block=(title,items,empty)=>{const sec=document.createElement("div");sec.className="summary-block";const h=document.createElement("h4");h.textContent=title;sec.append(h);lines.push(title.toUpperCase());if(!items.length){const p=document.createElement("p");p.className="summary-empty";p.textContent=empty;sec.append(p);lines.push("  "+empty);}else{const ul=document.createElement("ul");items.forEach(t=>{const li=document.createElement("li");li.textContent=t;ul.append(li);lines.push("  • "+t);});sec.append(ul);}lines.push("");body.append(sec);};
  const cDays=Object.keys(journalEntries).filter(d=>inP(d)&&journalEntries[d].checkin);const cItems=cDays.length?[cDays.length+(cDays.length===1?" day":" days")+" with a check-in (1 = low, 5 = high)"].concat(checkinRows.map(r=>r.label+": average "+(avg(cDays.map(d=>journalEntries[d].checkin[r.key]).filter(v=>typeof v==="number"))??"–"))):[];groupNotes(Object.keys(journalEntries).filter(d=>inP(d)&&journalEntries[d].note).map(d=>[d,journalEntries[d].note])).forEach(g=>cItems.push(g.label+": "+g.note));block("Daily check-ins",cItems,"No check-ins in this period.");

  const meds=medicationPeriods.filter(m=>m.start&&m.start<=P.to&&(!m.end||m.end>=P.from)).map(m=>m.name+": "+fmt(m.start)+" – "+(m.end?fmt(m.end):"ongoing")+", "+m.dose+(m.days?.length&&m.days.length<7?" ("+m.days.join(", ")+")":"")+(m.question?". "+m.question:""));block("Medication periods",meds,"No medication periods in this period.");
  const labs=window.inCommonLabs?window.inCommonLabs.all().filter(e=>inP(e.date)).sort((a,b)=>a.test.localeCompare(b.test)||a.date.localeCompare(b.date)).map(e=>window.inCommonLabs.name(e.test)+" "+fmt(e.date,false)+": "+e.value+" "+window.inCommonLabs.unitOf(e.test)+(e.low!=null&&e.high!=null?" (lab range "+e.low+"–"+e.high+(e.value<e.low||e.value>e.high?", outside":"")+")":"")):[];block("Lab results",labs,"No lab results in this period.");
  lines.push("Made with In Common. A personal record, not a diagnosis.");summary.dataset.text=lines.join("\n");}
window.__inCommonSummary=P=>{buildSummary(P);return summary.dataset.text||"";};
openBtn.addEventListener("click",()=>{const open=summary.hidden;summary.hidden=!open;openBtn.setAttribute("aria-expanded",String(open));if(open){buildSummary();summary.scrollIntoView({behavior:"smooth",block:"start"});}});
document.querySelector("#summary-print").addEventListener("click",()=>{buildSummary();window.print();});
document.querySelector("#summary-copy").addEventListener("click",async()=>{buildSummary();const fb=document.querySelector("#summary-feedback");try{await navigator.clipboard.writeText(summary.dataset.text);fb.textContent="Summary copied. Paste it into an email or notes.";}catch{fb.textContent="Copying isn’t allowed here. Use Print instead.";}});

function renderAll(){renderCheckins();renderWellbeingHistory();renderMedicationTimeline();if(!summary.hidden)buildSummary();}
document.addEventListener("periodchange",renderAll);
const routineForm=document.querySelector("#routine-form");routineForm.addEventListener("submit",()=>setTimeout(renderAll,0));
setPeriod("30");})();
/* Button labels follow the "one day / a period" choice */
(()=>{const ds=x=>{const y=x.getFullYear(),m=String(x.getMonth()+1).padStart(2,"0"),d=String(x.getDate()).padStart(2,"0");return y+"-"+m+"-"+d;};const map={checkin:["#save-checkin",()=>{const d=window.__journalDate;return !d||d===ds(new Date())?"Save today’s check-in":"Save check-in for "+new Date(d+"T12:00:00").toLocaleDateString("en",{month:"short",day:"numeric"});}],wellbeing:["#save-med-day","Save today’s log"]};document.querySelectorAll(".span-pick").forEach(pick=>{const [sel,dayLabel]=map[pick.dataset.scope]||[];const btn=sel&&document.querySelector(sel);if(!btn)return;const update=()=>{const range=pick.querySelector("input[value=range]").checked;btn.innerHTML=(range?"Save for this period":(typeof dayLabel==="function"?dayLabel():dayLabel))+' <span aria-hidden="true">↗</span>';};pick.querySelectorAll("input[type=radio]").forEach(r=>r.addEventListener("change",update));if(pick.dataset.scope==="checkin")document.addEventListener("journaldate",update);});})();
/* In Common extras: symptom sorter, 1-in-62 dots, absorption, visit checklist */
(()=>{const root=document.querySelector(".overlap-extras");if(!root)return;
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;

/* One in 62: a crowd of little people, one lights up */
const grid=root.querySelector("#dot-grid");
if(grid){grid.innerHTML=Array.from({length:62},(_,i)=>{const h=(.82+.3*((i*37)%9)/9).toFixed(2);return `<span class="nb-person${i===40?" is-one":""}" style="--i:${i};--h:${h}"><svg viewBox="0 0 20 44" aria-hidden="true"><circle cx="10" cy="7" r="6"/><path d="M1 44 V23 a9 9 0 0 1 18 0 V44Z"/></svg></span>`;}).join("");
  const lit=()=>{grid.classList.add("is-in");setTimeout(()=>grid.classList.add("is-lit"),reduce?0:62*18+500);};
  if(reduce||!("IntersectionObserver" in window))lit();else{const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){lit();io.disconnect();}},{threshold:.4});io.observe(grid);}}
})();
/* Celiac explainer: full-width villi, three states */
(()=>{const band=document.querySelector("#villi-band"),svg=band&&band.querySelector("#absorb-svg");if(!svg)return;
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches,NS="http://www.w3.org/2000/svg";
const fill=band.querySelector("#absorb-fill"),pct=band.querySelector("#absorb-pct"),cap=band.querySelector("#absorb-caption");
const states={
 healthy:{h:.38,k:[.9,.2],p:.8,g:0,w:"82%",t:"high",c:"Tall, finger-like villi give food and medicine a large surface to pass through."},
 gluten:{h:.09,k:[.55,.9],p:.3,g:.45,w:"32%",t:"low",c:"Gluten (gold) sets off an immune attack that flattens the villi. Much less gets through, including iron, vitamins and levothyroxine."},
 healing:{h:.27,k:[.7,.45],p:.6,g:0,w:"60%",t:"recovering",c:"Without gluten the attack stops and the villi slowly grow back. This usually takes months, sometimes a couple of years."}};
let gut="healthy",W=0,H=0,base=0,blood=0,step=34,villi,dots,parts=[],hs=[],ts=[];
const targets=()=>{const s=states[gut];ts=hs.map((_,i)=>Math.max(7,H*s.h*(s.k[0]+s.k[1]*((i*37)%7)/7)));};
function path(){let d=`M0 ${H} L0 ${base}`;hs.forEach((hh,i)=>{const x=i*step,r=step*.32;d+=` L${x+step*.18} ${base} L${x+step*.18} ${base-Math.max(hh,r)+r} A${r} ${r} 0 0 1 ${x+step*.82} ${base-Math.max(hh,r)+r} L${x+step*.82} ${base}`;});return d+` L${W} ${base} L${W} ${H} Z`;}
function build(){W=Math.round(svg.clientWidth);H=Math.round(svg.clientHeight);if(!W||!H)return;base=Math.round(H*.72);blood=Math.round(H*.87);step=innerWidth<650?26:34;
  svg.setAttribute("viewBox",`0 0 ${W} ${H}`);const cp=band.querySelector(".explain-copy");const lx=cp?parseFloat(getComputedStyle(cp).paddingLeft)||22:22;
  svg.innerHTML=`<defs><linearGradient id="villi-grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cbbcff"/><stop offset=".7" stop-color="#a48cf0"/><stop offset="1" stop-color="#8765dd"/></linearGradient></defs><text x="${lx}" y="18" fill="#6b5e78" font-size="11" font-weight="700" letter-spacing="1.6">INSIDE THE GUT</text><path id="villi-path" fill="url(#villi-grad)"/><rect x="0" y="${blood-4}" width="${W}" height="8" rx="4" fill="#ff8552" fill-opacity=".35"/><text x="${lx}" y="${Math.min(H-6,blood+24)}" fill="#fbf5f3" fill-opacity=".85" font-size="11" font-weight="700" letter-spacing="1.6">BLOODSTREAM</text><g id="villi-dots"></g>`;
  villi=svg.querySelector("#villi-path");dots=svg.querySelector("#villi-dots");parts=[];
  const n=Math.ceil(W/step);hs=new Array(n).fill(0);targets();hs=ts.slice();villi.setAttribute("d",path());if(reduce)still();}
function still(){dots.innerHTML="";const s=states[gut];[.1,.26,.42,.58,.74,.9].forEach((f,i)=>{const ab=i%3===1||(s.p>.5&&i%3===2);dot(W*f,ab?blood:H*.15,ab?"#ff8552":"#31263e");});if(s.g)[.18,.5,.82].forEach(f=>glu(W*f,H*.22));}
function dot(x,y,c){const e=dots.appendChild(document.createElementNS(NS,"circle"));e.setAttribute("r","5");e.setAttribute("cx",x);e.setAttribute("cy",y);e.setAttribute("fill",c);return e;}
function glu(x,y){const e=dots.appendChild(document.createElementNS(NS,"path"));e.setAttribute("d","M0 -8 L6 0 L0 8 L-6 0Z");e.setAttribute("fill","#e0a93b");e.setAttribute("transform",`translate(${x} ${y})`);return e;}
function setGut(g){gut=g;const s=states[g];targets();if(reduce&&villi){hs=ts.slice();villi.setAttribute("d",path());still();}fill.style.width=s.w;pct.textContent=s.t;cap.textContent=s.c;
  band.querySelectorAll(".absorb-btn").forEach(b=>{const on=b.dataset.gut===g;b.classList.toggle("is-active",on);b.setAttribute("aria-pressed",String(on));});}
band.querySelectorAll(".absorb-btn").forEach(b=>b.addEventListener("click",()=>setGut(b.dataset.gut)));
let last=0,spawn=0,running=false,raf;
function frame(t){const dt=Math.min(50,t-(last||t));last=t;spawn-=dt;const s=states[gut];
  let moved=false;hs=hs.map((h,i)=>{const d=ts[i]-h;if(Math.abs(d)>.3){moved=true;return h+d*Math.min(1,dt/420);}return ts[i];});if(moved)villi.setAttribute("d",path());
  if(spawn<=0){spawn=Math.max(240,860*360/W);const isG=Math.random()<s.g,y=H*(.1+Math.random()*.2);
    parts.push(isG?{g:1,x:-8,y,el:glu(-8,y)}:{x:-8,y,dropX:W*(.06+Math.random()*.88),absorb:Math.random()<s.p,ph:0,el:dot(-8,y,"#31263e")});}
  const v=dt*.11;parts=parts.filter(p=>{
    if(p.g){p.x+=v*.9;p.el.setAttribute("transform",`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${(p.x*.6)%360})`);}
    else{if(p.ph===0){p.x+=v;if(p.absorb&&p.x>=p.dropX)p.ph=1;}else if(p.ph===1){p.y+=v*1.5;if(p.y>=blood){p.y=blood;p.ph=2;p.el.setAttribute("fill","#ff8552");}}else p.x+=v*1.7;
      p.el.setAttribute("cx",p.x.toFixed(1));p.el.setAttribute("cy",p.y.toFixed(1));}
    if(p.x>W+10){p.el.remove();return false;}return true;});
  raf=requestAnimationFrame(frame);}
const start=()=>{if(running||reduce)return;running=true;last=0;raf=requestAnimationFrame(frame);},stop=()=>{running=false;cancelAnimationFrame(raf);};
build();setGut("healthy");
new ResizeObserver(()=>{if(Math.round(svg.clientWidth)!==W)build();}).observe(svg);
if(!reduce){if("IntersectionObserver" in window)new IntersectionObserver(e=>e[0].isIntersecting?start():stop()).observe(svg);else start();}
})();
/* Hashimoto explainer: thyroid, hormone stream, immune cells, levothyroxine */
(()=>{const band=document.querySelector("#thyroid-band"),svg=band&&band.querySelector("#thyroid-svg");if(!svg)return;
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches,NS="http://www.w3.org/2000/svg";
const fill=band.querySelector("#thy-fill"),pct=band.querySelector("#thy-pct"),cap=band.querySelector("#thy-caption");
const states={
 healthy:{rate:110,scale:1,immune:0,pill:0,w:"80%",t:"steady",c:"A healthy thyroid releases a steady stream of hormone into the blood, and the body keeps its usual pace."},
 hashi:{rate:520,scale:.8,immune:1,pill:0,w:"28%",t:"low",c:"Immune cells gather in the thyroid and slowly damage it. It makes less hormone, and everything can start to feel slower."},
 treated:{rate:520,scale:.8,immune:1,pill:1,w:"76%",t:"topped up",c:"The immune attack continues, but a daily levothyroxine tablet tops the hormone back up. Blood tests show whether the dose is right."}};
let mode="healthy",W=0,H=0,cx=0,cy=0,S=1,g,lobes,spots,dots,cells=[],parts=[],curScale=1;
function el(t,a,p){const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);(p||dots).appendChild(e);return e;}
function build(){W=Math.round(svg.clientWidth);H=Math.round(svg.clientHeight);if(!W||!H)return;cx=W/2;cy=H*.48;S=Math.min(1.5,H/300);
  svg.setAttribute("viewBox",`0 0 ${W} ${H}`);const lx=Math.max(22,(W-1120)/2);
  svg.innerHTML=`<defs><radialGradient id="thy-grad" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#cbbcff"/><stop offset="1" stop-color="#8765dd"/></radialGradient></defs>
  <line x1="0" y1="${cy}" x2="${W}" y2="${cy}" stroke="#ff8552" stroke-opacity=".14" stroke-width="${46*S}" stroke-linecap="round"/>
  <text x="${lx}" y="${cy-30*S}" fill="#b6a8c4" font-size="11" font-weight="700" letter-spacing="1.6">${W<560?"←":"← TO THE BODY"}</text>
  <text x="${W-lx}" y="${cy-30*S}" fill="#b6a8c4" font-size="11" font-weight="700" letter-spacing="1.6" text-anchor="end">${W<560?"→":"TO THE BODY →"}</text>
  <g id="thy-dots"></g>
  <g id="thy-gland" style="transform:translate(${cx}px,${cy}px) scale(${S*curScale});transition:transform 1s ease">
    <g id="thy-lobes"><ellipse cx="-44" cy="-6" rx="36" ry="62" transform="rotate(-14 -44 -6)" fill="url(#thy-grad)"/><ellipse cx="44" cy="-6" rx="36" ry="62" transform="rotate(14 44 -6)" fill="url(#thy-grad)"/><rect x="-26" y="12" width="52" height="26" rx="13" fill="#a48cf0"/></g>
    <g id="thy-spots" style="transition:opacity 1s ease">${[[-52,-30,9],[-38,18,7],[48,-22,8],[40,26,10],[-56,4,6],[56,0,6],[0,24,6]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#31263e" fill-opacity=".35"/>`).join("")}</g>
  </g>
  <text x="${cx}" y="${cy+82*S}" fill="#d5c9df" font-size="11" font-weight="700" letter-spacing="1.6" text-anchor="middle">THYROID</text>
  <g id="thy-cells"></g>`;
  g=svg.querySelector("#thy-gland");spots=svg.querySelector("#thy-spots");dots=svg.querySelector("#thy-dots");parts=[];
  const cg=svg.querySelector("#thy-cells");cells=Array.from({length:14},(_,i)=>{const side=i%2?1:-1,a=(i/14)*Math.PI*2;
    const hx=cx+side*44*S+Math.cos(a)*30*S,hy=cy-6*S+Math.sin(a)*52*S,ox=side>0?W+30:-30,oy=cy+(Math.random()-.5)*H*.8;
    const e=el("circle",{r:String(7*Math.min(S,1.2)),fill:"rgba(203,188,255,.25)",stroke:"#cbbcff","stroke-width":"2"},cg);return{hx,hy,ox,oy,x:ox,y:oy,ph:Math.random()*6,el:e};});
  apply(true);if(reduce)still();}
function apply(instant){const s=states[mode];curScale=s.scale;if(g)g.style.transform=`translate(${cx}px,${cy}px) scale(${S*curScale})`;if(spots)spots.style.opacity=s.immune?1:0;
  if(instant||reduce)cells.forEach(c=>{c.x=s.immune?c.hx:c.ox;c.y=s.immune?c.hy:c.oy;c.el.setAttribute("cx",c.x);c.el.setAttribute("cy",c.y);});}
function still(){dots.innerHTML="";const s=states[mode],n=s.rate<200||s.pill?6:2;for(let i=0;i<n;i++){const side=i%2?1:-1;el("circle",{r:"4.5",fill:"#ff8552",cx:cx+side*(90+i*40)*Math.min(S,1.4),cy:cy+((i%3)-1)*12});}
  if(s.pill)el("rect",{x:Math.max(22,(W-1120)/2),y:cy+60*S,width:"22",height:"10",rx:"5",fill:"#fbf5f3"});}
function setMode(m){mode=m;const s=states[m];apply(false);if(reduce)still();fill.style.width=s.w;pct.textContent=s.t;cap.textContent=s.c;
  band.querySelectorAll(".thy-btn").forEach(b=>{const on=b.dataset.thy===m;b.classList.toggle("is-active",on);b.setAttribute("aria-pressed",String(on));});}
band.querySelectorAll(".thy-btn").forEach(b=>b.addEventListener("click",()=>setMode(b.dataset.thy)));
let last=0,emit=0,pillT=0,running=false,raf;
function hormone(x,y,dir){parts.push({k:"h",x,y,vx:dir*(.07+Math.random()*.05),vy:(Math.random()-.5)*.03,el:el("circle",{r:"4.5",fill:"#ff8552"})});}
function frame(t){const dt=Math.min(50,t-(last||t));last=t;const s=states[mode];emit-=dt;pillT-=dt;
  if(emit<=0){emit=s.rate*(.7+Math.random()*.6);const dir=Math.random()<.5?-1:1;hormone(cx+dir*44*S*curScale,cy+(Math.random()-.5)*60*S*curScale,dir);}
  if(s.pill&&pillT<=0){pillT=1900;const y=cy+(30+Math.random()*30)*S;parts.push({k:"p",x:-24,y,el:el("rect",{width:"22",height:"10",rx:"5",fill:"#fbf5f3"})});}
  parts=parts.filter(p=>{
    if(p.k==="p"){p.x+=dt*.12;p.el.setAttribute("x",p.x.toFixed(1));p.el.setAttribute("y",(p.y-5).toFixed(1));
      if(p.x>=W*.22){p.el.remove();for(let i=0;i<6;i++){const dir=i%2?1:-1;parts.push({k:"h",x:p.x,y:p.y,vx:dir*(.05+Math.random()*.06),vy:-(.01+Math.random()*.03),el:el("circle",{r:"4.5",fill:"#ff8552"})});}return false;}return true;}
    p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=(cy-p.y)*.000004*dt;const far=Math.abs(p.x-cx)/(W/2);
    p.el.setAttribute("cx",p.x.toFixed(1));p.el.setAttribute("cy",p.y.toFixed(1));p.el.setAttribute("opacity",Math.max(0,1-far*far).toFixed(2));
    if(p.x<-10||p.x>W+10){p.el.remove();return false;}return true;});
  cells.forEach(c=>{const tx=s.immune?c.hx:c.ox,ty=s.immune?c.hy:c.oy;c.ph+=dt*.003;c.x+=(tx-c.x)*Math.min(1,dt/700);c.y+=(ty-c.y)*Math.min(1,dt/700);
    c.el.setAttribute("cx",(c.x+Math.sin(c.ph)*3).toFixed(1));c.el.setAttribute("cy",(c.y+Math.cos(c.ph*1.3)*3).toFixed(1));});
  raf=requestAnimationFrame(frame);}
const start=()=>{if(running||reduce)return;running=true;last=0;raf=requestAnimationFrame(frame);},stop=()=>{running=false;cancelAnimationFrame(raf);};
build();setMode("healthy");
new ResizeObserver(()=>{if(Math.round(svg.clientWidth)!==W)build();}).observe(svg);
if(!reduce){if("IntersectionObserver" in window)new IntersectionObserver(e=>e[0].isIntersecting?start():stop()).observe(svg);else start();}
})();
/* In Common explainer: gut and thyroid linked through the immune system */
(()=>{const band=document.querySelector("#link-band"),svg=band&&band.querySelector("#link-svg");if(!svg)return;
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches,NS="http://www.w3.org/2000/svg";
const cap=band.querySelector("#link-caption"),legend=band.querySelector("#link-legend");
const modes={
 genes:{label:"SHARED GENES",c:"The same immune genes (HLA-DQ2, HLA-DQ8) sit behind both conditions, which is why one often follows the other.",l:'<span><i class="lg-gene"></i>Shared immune genes</span>'},
 immune:{label:"IMMUNE SYSTEM",c:"In both conditions immune cells leave the same source and attack healthy tissue: the gut on one side, the thyroid on the other.",l:'<span><i class="lg-immune"></i>Immune cells</span>'},
 absorb:{label:"GUT → THYROID",c:"Levothyroxine, iron and selenium all pass through the gut. When it is inflamed some are lost on the way, so the thyroid side gets less.",l:'<span><i class="lg-nutrient"></i>Levothyroxine &amp; nutrients</span><span><i class="lg-lost"></i>Lost on the way</span>'}};
let mode="genes",W=0,H=0,S=1,L,R,C,dots,helix,centreLabel,gutG,thyG,parts=[],tHelix=0;
const q=(a,c,b,t)=>({x:(1-t)*(1-t)*a.x+2*(1-t)*t*c.x+t*t*b.x,y:(1-t)*(1-t)*a.y+2*(1-t)*t*c.y+t*t*b.y});
function el(t,a,p){const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);(p||dots).appendChild(e);return e;}
function build(){W=Math.round(svg.clientWidth);H=Math.round(svg.clientHeight);if(!W||!H)return;S=Math.min(1.25,W/900,H/330);S=Math.max(S,.5);
  const cy=H*.5;L={x:Math.max(100*S+10,W*.2),y:cy};R={x:Math.min(W-80*S-10,W*.8),y:cy};C={x:W/2,y:cy};
  svg.setAttribute("viewBox",`0 0 ${W} ${H}`);
  const arcUp=(a,b)=>`M${a.x} ${a.y} Q${(a.x+b.x)/2} ${a.y-H*.64} ${b.x} ${b.y}`;
  let villi="";for(let i=0;i<7;i++){const x=-63+i*18;villi+=`<path d="M${x} 22 L${x} ${-18-(i%3)*6} a6 6 0 0 1 12 0 L${x+12} 22Z" fill="url(#lk-grad)"/>`;}
  svg.innerHTML=`<defs><radialGradient id="lk-grad" cx=".5" cy=".3" r=".8"><stop offset="0" stop-color="#cbbcff"/><stop offset="1" stop-color="#8765dd"/></radialGradient><radialGradient id="lk-glow"><stop offset="0" stop-color="#ff8552" stop-opacity=".28"/><stop offset="1" stop-color="#ff8552" stop-opacity="0"/></radialGradient></defs>
  <path d="M${C.x} ${C.y} Q${(C.x+L.x)/2} ${C.y+H*.2} ${L.x} ${L.y}" fill="none" stroke="#cbbcff" stroke-opacity=".22" stroke-width="2" stroke-dasharray="3 7"/>
  <path d="M${C.x} ${C.y} Q${(C.x+R.x)/2} ${C.y+H*.2} ${R.x} ${R.y}" fill="none" stroke="#cbbcff" stroke-opacity=".22" stroke-width="2" stroke-dasharray="3 7"/>
  <path id="lk-arc" d="${arcUp(L,R)}" fill="none" stroke="#ff8552" stroke-opacity="0" stroke-width="2" stroke-dasharray="3 7" style="transition:stroke-opacity .6s"/>
  <circle cx="${C.x}" cy="${C.y}" r="${80*S}" fill="url(#lk-glow)"/>
  <circle cx="${C.x}" cy="${C.y}" r="${38*S}" fill="#45385a" stroke="#cbbcff" stroke-opacity=".5" stroke-width="1.5"/>
  <g id="lk-helix"></g>
  <text id="lk-clabel" x="${C.x}" y="${W<560?C.y-38*S-14:C.y+38*S+22}" fill="#d5c9df" font-size="11" font-weight="700" letter-spacing="1.6" text-anchor="middle"></text>
  <g id="lk-gut" transform="translate(${L.x} ${L.y}) scale(${S*1.35})"><rect x="-72" y="14" width="144" height="20" rx="10" fill="#8765dd"/>${villi}</g>
  <text x="${L.x}" y="${L.y+50*S+24}" fill="#d5c9df" font-size="11" font-weight="700" letter-spacing="1.6" text-anchor="middle">${W<560?"GUT":"CELIAC · GUT"}</text>
  <g id="lk-thy" transform="translate(${R.x} ${R.y}) scale(${S*.85})"><ellipse cx="-44" cy="-6" rx="36" ry="62" transform="rotate(-14 -44 -6)" fill="url(#lk-grad)"/><ellipse cx="44" cy="-6" rx="36" ry="62" transform="rotate(14 44 -6)" fill="url(#lk-grad)"/><rect x="-26" y="12" width="52" height="26" rx="13" fill="#a48cf0"/></g>
  <text x="${R.x}" y="${R.y+62*S+24}" fill="#d5c9df" font-size="11" font-weight="700" letter-spacing="1.6" text-anchor="middle">${W<560?"THYROID":"HASHIMOTO’S · THYROID"}</text>
  <g id="lk-dots"></g>`;
  dots=svg.querySelector("#lk-dots");helix=svg.querySelector("#lk-helix");centreLabel=svg.querySelector("#lk-clabel");parts=[];
  drawHelix(0);setMode(mode,true);if(reduce)still();}
function drawHelix(t){if(!helix)return;const r=30*S,on=mode==="genes";let a="",b="",rungs="";for(let i=0;i<=20;i++){const y=C.y-r+i*(2*r/20),ph=i*.45+t,x1=C.x+Math.sin(ph)*r*.55,x2=C.x-Math.sin(ph)*r*.55;a+=(i?"L":"M")+x1.toFixed(1)+" "+y.toFixed(1);b+=(i?"L":"M")+x2.toFixed(1)+" "+y.toFixed(1);if(i%3===1)rungs+=`<line x1="${x1.toFixed(1)}" y1="${y.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#cbbcff" stroke-opacity=".45" stroke-width="1.5"/>`;}
  helix.innerHTML=on?`${rungs}<path d="${a}" fill="none" stroke="#cbbcff" stroke-width="2"/><path d="${b}" fill="none" stroke="#ff8552" stroke-width="2"/>`:`<circle cx="${C.x}" cy="${C.y}" r="${12*S}" fill="none" stroke="#cbbcff" stroke-width="2"/><circle cx="${C.x}" cy="${C.y}" r="${5*S}" fill="#cbbcff"/>`;}
function still(){dots.innerHTML="";const sides=[L,R];if(mode==="absorb"){[.25,.5,.75].forEach((t,i)=>{const p=q(L,{x:(L.x+R.x)/2,y:L.y-H*.64},R,t);el("circle",{cx:p.x,cy:p.y,r:"5",fill:i===1?"none":"#ff8552",stroke:"#ff8552","stroke-dasharray":i===1?"2 2":"0"});});return;}
  sides.forEach(s=>[.35,.7].forEach(t=>{const p=q(C,{x:(C.x+s.x)/2,y:C.y+H*.2},s,t);el("circle",mode==="genes"?{cx:p.x,cy:p.y,r:"4",fill:"#cbbcff"}:{cx:p.x,cy:p.y,r:"6",fill:"rgba(203,188,255,.25)",stroke:"#cbbcff","stroke-width":"2"});}));}
function setMode(m,quiet){mode=m;const md=modes[m];if(centreLabel)centreLabel.textContent=md.label;cap.textContent=md.c;legend.innerHTML=md.l;
  const arc=svg.querySelector("#lk-arc");if(arc)arc.setAttribute("stroke-opacity",m==="absorb"?".35":"0");
  dots&&(dots.innerHTML="");parts=[];drawHelix(tHelix);if(reduce&&dots)still();
  band.querySelectorAll(".link-btn").forEach(b=>{const on=b.dataset.link===m;b.classList.toggle("is-active",on);b.setAttribute("aria-pressed",String(on));});}
band.querySelectorAll(".link-btn").forEach(b=>b.addEventListener("click",()=>setMode(b.dataset.link)));
let last=0,spawn=0,running=false,raf;
function frame(t){const dt=Math.min(50,t-(last||t));last=t;spawn-=dt;
  if(mode==="genes"){tHelix+=dt*.002;drawHelix(tHelix);}
  if(spawn<=0){
    if(mode==="absorb"){spawn=520;parts.push({k:"a",t:0,lost:Math.random()<.4,el:el("circle",{r:"5",fill:"#ff8552"})});}
    else{spawn=mode==="genes"?200:260;const side=Math.random()<.5?L:R;parts.push({k:mode,t:0,side,j:(Math.random()-.5)*14,el:mode==="genes"?el("circle",{r:"5",fill:"#cbbcff"}):el("circle",{r:String(6*Math.max(S,.8)),fill:"rgba(203,188,255,.25)",stroke:"#cbbcff","stroke-width":"2"})});}}
  parts=parts.filter(p=>{p.t+=dt/(p.k==="a"?3600:2400);
    if(p.k==="a"){const pos=q(L,{x:(L.x+R.x)/2,y:L.y-H*.64},R,Math.min(p.t,1));p.el.setAttribute("cx",pos.x.toFixed(1));p.el.setAttribute("cy",pos.y.toFixed(1));
      if(p.lost&&p.t>.45){const f=Math.max(0,1-(p.t-.45)*6);p.el.setAttribute("opacity",f.toFixed(2));p.el.setAttribute("cy",(pos.y+(p.t-.45)*120).toFixed(1));if(f<=0){p.el.remove();return false;}}
      if(p.t>=1){p.el.remove();return false;}return true;}
    const tt=Math.min(p.t,1),pos=q(C,{x:(C.x+p.side.x)/2,y:C.y+H*.2+p.j},p.side,tt);
    let x=pos.x,y=pos.y;if(p.k==="immune"&&p.t>1){const a=p.t*6+p.j;x=p.side.x+Math.cos(a)*34*S;y=p.side.y+Math.sin(a)*22*S;}
    p.el.setAttribute("cx",x.toFixed(1));p.el.setAttribute("cy",y.toFixed(1));
    const life=p.k==="immune"?2.2:1;if(p.t>life-.15)p.el.setAttribute("opacity",Math.max(0,(life-p.t)/.15).toFixed(2));
    if(p.t>=life){p.el.remove();return false;}return true;});
  raf=requestAnimationFrame(frame);}
const start=()=>{if(running||reduce)return;running=true;last=0;raf=requestAnimationFrame(frame);},stop=()=>{running=false;cancelAnimationFrame(raf);};
build();
new ResizeObserver(()=>{if(Math.round(svg.clientWidth)!==W)build();}).observe(svg);
if(!reduce){if("IntersectionObserver" in window)new IntersectionObserver(e=>e[0].isIntersecting?start():stop()).observe(svg);else start();}
})();
/* Celiac glossary: illustrated kitchen + doctor scenes with numbered pins */
(()=>{const root=document.querySelector("#gf-glossary");if(!root)return;
const cats={food:"FOOD & KITCHEN",body:"BODY & TESTS",other:"LOOKS SIMILAR, BUT ISN’T CELIAC"};
const terms=[
["kitchen",60,60.8,"food","Gluten","A protein found in wheat, barley and rye (and spelt, kamut and triticale). It is what triggers the immune reaction in celiac disease."],
["kitchen",39.7,69.6,"food","Cross-contact","When gluten-free food picks up gluten from something else: a shared toaster, fryer oil, a knife, a chopping board or flour in the air. Often called cross-contamination. Even crumbs can matter."],
["kitchen",94.8,49,"food","Dedicated gluten-free","A kitchen, fryer, bakery or factory line that never handles gluten. It carries the lowest risk of cross-contact."],
["kitchen",60.6,31.3,"food","“May contain”","A precautionary label meaning a product could have picked up gluten during production. It is voluntary and used differently by different brands."],
["kitchen",63.2,17.5,"food","20 ppm","The legal limit for a “gluten-free” label in the EU, UK and US: less than 20 parts per million of gluten."],
["kitchen",31.6,12.9,"food","Hidden gluten","Gluten in places you might not expect: soy sauce, malt (made from barley), beer, stock cubes, sauces, soups, sweets and some medicines."],
["kitchen",21.6,15,"food","Oats","Naturally free of gluten but often contaminated with wheat on farms and in mills. Choose oats labelled gluten-free. A small number of people react to oats themselves."],
["kitchen",40.3,10.8,"food","Crossed grain symbol","A licensed logo used by coeliac societies across Europe to mark products tested as gluten-free."],
["doctor",14.2,24.6,"body","Villi","Tiny finger-like folds lining the small intestine that absorb nutrients. In active celiac disease they become inflamed and flattened."],
["doctor",71,70,"body","tTG-IgA","The main blood test for celiac disease. It looks for antibodies the body makes in response to gluten, usually checked together with total IgA."],
["doctor",83.2,49.2,"body","Endoscopy & biopsy","A thin camera passed into the small intestine to take tiny samples, so the villi can be checked under a microscope. Often used to confirm the diagnosis in adults."],
["doctor",61.3,68.3,"body","Gluten challenge","Eating gluten again for several weeks before testing, if you had already stopped. Tests can miss celiac disease on a gluten-free diet. Only do it with medical guidance."],
["doctor",24.2,82.9,"body","Dermatitis herpetiformis","An itchy, blistering skin rash that is the skin form of celiac disease. It also improves on a gluten-free diet."],
["doctor",56.8,22.9,"body","Malabsorption","When the gut cannot take in enough nutrients, such as iron, B12, folate, calcium or vitamin D, or medicines like levothyroxine."],
["doctor",69.4,8.3,"other","Gluten sensitivity","Non-coeliac gluten sensitivity: symptoms after eating gluten, but without the antibodies or gut damage of celiac disease."],
["doctor",96.1,8.3,"other","Wheat allergy","An allergic reaction to wheat proteins that can cause hives, swelling or breathing problems. A different mechanism from celiac disease."]];
const card=root.querySelector("#gl-card"),scenes=root.querySelector(".gl-scenes"),$=id=>root.querySelector(id);
const pins=terms.map(([scene,x,y,cat,t],i)=>{const b=document.createElement("button");b.type="button";b.className="gl-pin";b.style.left=x+"%";b.style.top=y+"%";b.textContent=i+1;b.setAttribute("aria-label",`${i+1}. ${t.replace(/[“”]/g,"")}`);b.addEventListener("click",()=>show(i,true));root.querySelector(`.gl-scene[data-scene="${scene}"]`).append(b);return b;});
let cur=0;
function show(i,user){cur=(i+terms.length)%terms.length;const [scene,,,cat,t,d]=terms[cur];
  $("#gl-num").textContent=cur+1;$("#gl-cat").textContent=cats[cat];$("#gl-term").textContent=t;$("#gl-def").textContent=d;$("#gl-count").textContent=`${cur+1} / ${terms.length}`;
  card.dataset.cat=cat;pins.forEach((p,k)=>{p.classList.toggle("is-active",k===cur);p.setAttribute("aria-pressed",String(k===cur));});
  const mobile=matchMedia("(max-width:760px)").matches,anchor=mobile?root.querySelector(`.gl-scene[data-scene="${scene}"]`):scenes;
  if(anchor.nextElementSibling!==card)anchor.after(card);
  if(user){card.classList.remove("is-pop");void card.offsetWidth;card.classList.add("is-pop");if(mobile)card.scrollIntoView({block:"nearest",behavior:"smooth"});}}
const allBody=root.querySelector("#gl-all-body");
if(allBody){allBody.innerHTML=Object.keys(cats).map(c=>`<section class="gl-group"><h5>${cats[c]}</h5><dl>${terms.map((t,i)=>t[3]===c?`<div><dt><button type="button" class="gl-jump" data-i="${i}" title="Show on the illustration"><span>${i+1}</span>${t[4]}</button></dt><dd>${t[5]}</dd></div>`:"").join("")}</dl></section>`).join("");
  allBody.addEventListener("click",e=>{const b=e.target.closest(".gl-jump");if(!b)return;show(+b.dataset.i,false);const sc=root.querySelector(`.gl-scene[data-scene="${terms[+b.dataset.i][0]}"]`);sc.scrollIntoView({behavior:"smooth",block:"center"});});}
$("#gl-prev").addEventListener("click",()=>show(cur-1,true));$("#gl-next").addEventListener("click",()=>show(cur+1,true));
show(0,false);})();
/* In Common: living with both — symptoms that add up or pull apart */
(()=>{const root=document.querySelector("#both-explorer");if(!root)return;
const items=[
{n:"Weight",k:"pull",ax:["Lose","Gain"],h:[.7,"A slower metabolism makes weight easier to gain and harder to lose."],c:[-.7,"Poor absorption can make it hard to keep weight on. Many people gain once they go gluten-free and the gut heals."],r:"The two can cancel each other out, so the scale may look “normal” while both are active, then swing when one is treated.",help:"Watch the trend, not single days. A change after going gluten-free or a new dose is common and worth mentioning."},
{n:"Energy",k:"adds",ax:["Drained","Energised"],h:[-.6,"Low thyroid hormone slows the whole body down."],c:[-.55,"Low iron, B12 and folate from poor absorption add their own tiredness."],r:"Tiredness stacks. It is real, not laziness, and it often lifts once both are treated and nutrients are topped up.",help:"Ask for ferritin, B12, folate and vitamin D alongside your thyroid tests."},
{n:"Digestion",k:"pull",ax:["Constipation","Diarrhoea"],h:[-.6,"A slower gut often means constipation."],c:[.6,"Gluten damage often causes diarrhoea, bloating or pain, though some people get constipation instead."],r:"The signals can alternate or blur together, so it is hard to tell which condition is speaking.",help:"A short note of what, when and what you ate helps your doctor untangle it."},
{n:"Iron",k:"adds",ax:["Low","Healthy"],h:[-.35,"Hypothyroidism is linked with anaemia, and low iron can slow thyroid hormone production."],c:[-.75,"Iron is absorbed in the very part of the gut that celiac disease affects most."],r:"Low iron is very common with both, and it can make the thyroid side harder to settle.",help:"If iron tablets don’t seem to work, mention celiac disease. Take them at least 4 hours apart from levothyroxine."},
{n:"Mood & focus",k:"adds",ax:["Foggy, low","Clear"],h:[-.55,"Low thyroid hormone is linked with low mood and brain fog."],c:[-.45,"Nutrient gaps and inflammation can affect mood and concentration."],r:"Brain fog can feel stronger with both. It usually clears as levels settle. You are not imagining it.",help:"Note the days it is worst. Patterns are easier to discuss than a general “I feel off”."},
{n:"Bones",k:"adds",ax:["Weaker","Stronger"],h:[-.3,"Too high a levothyroxine dose over a long time can thin the bones."],c:[-.7,"Less calcium and vitamin D are absorbed while the villi are damaged."],r:"Bone strength is worth keeping an eye on, especially if celiac disease went undiagnosed for years.",help:"Ask whether vitamin D, calcium or a bone density scan makes sense for you."},
{n:"Hair & skin",k:"adds",ax:["Dry, thinning","Healthy"],h:[-.55,"Dry skin and thinning hair are classic signs of low thyroid hormone."],c:[-.4,"Low iron and zinc can thin hair, and celiac disease has its own itchy rash."],r:"Hair changes can have two causes at once, which also means two things that can be fixed.",help:"Hair often takes a few months to recover after levels improve. Be patient with it."},
{n:"Feeling cold",k:"adds",ax:["Always cold","Comfortable"],h:[-.7,"Thyroid hormone sets how much heat the body makes."],c:[-.3,"Anaemia from low iron can make you feel cold too."],r:"Two reasons to reach for a jumper. Worth mentioning if it is new or getting worse.",help:"Feeling cold despite a “normal” TSH can be a reason to check iron as well."}];
const list=root.querySelector(".both-list"),$=id=>root.querySelector(id);
list.innerHTML=items.map((it,i)=>`<button type="button" role="tab" class="both-tab${i?"":" is-active"}" aria-selected="${!i}" data-i="${i}"><span>${it.n}</span><small>${it.k==="pull"?"pulls apart":"adds up"}</small></button>`).join("");
const setBar=(row,v)=>{const bar=root.querySelector(`.tug-row.${row} .tug-bar`);bar.style.left=v<0?`${50+v*50}%`:"50%";bar.style.width=`${Math.abs(v)*50}%`;};
function show(i){const it=items[i];$("#both-title").textContent=it.n;$("#both-tag").textContent=it.k==="pull"?"PULL IN OPPOSITE DIRECTIONS":"ADDS UP";
  $("#tug-left").textContent="← "+it.ax[0];$("#tug-right").textContent=it.ax[1]+" →";$("#both-h").textContent=it.h[1];$("#both-c").textContent=it.c[1];$("#both-result").textContent=it.r;$("#both-help").textContent=it.help;
  setBar("is-h",it.h[0]);setBar("is-c",it.c[0]);const sum=Math.max(-1,Math.min(1,it.h[0]+it.c[0]));
  root.classList.toggle("is-pull",it.k==="pull");setBar("is-both",it.k==="pull"?0:sum);
  root.querySelector(".tug-mark").style.left=`${50+sum*50}%`;
  list.querySelectorAll(".both-tab").forEach((b,j)=>{b.classList.toggle("is-active",j===i);b.setAttribute("aria-selected",String(j===i));});}
list.addEventListener("click",e=>{const b=e.target.closest(".both-tab");if(b)show(+b.dataset.i);});
show(0);})();
/* Home menu: hover dropdowns, touch/keyboard toggles, and links that open the right tool */
(()=>{const menu=document.querySelector("#site-menu"),toggle=document.querySelector(".menu-toggle");if(!menu)return;
const mobile=()=>matchMedia("(max-width:680px)").matches;
const closeAll=()=>menu.querySelectorAll(".menu-item.is-open").forEach(li=>li.classList.remove("is-open"));
const closeMenu=()=>{menu.classList.remove("is-open");toggle&&toggle.setAttribute("aria-expanded","false");closeAll();};
toggle&&toggle.addEventListener("click",()=>{const open=!menu.classList.contains("is-open");menu.classList.toggle("is-open",open);toggle.setAttribute("aria-expanded",String(open));});
/* Hover intent: open on enter, close only after a short delay so moving to the list never loses it */
menu.querySelectorAll(".has-sub").forEach(li=>{let t;
  li.addEventListener("pointerenter",e=>{if(e.pointerType==="touch"||mobile())return;clearTimeout(t);menu.querySelectorAll(".has-sub.is-open").forEach(o=>{if(o!==li)o.classList.remove("is-open");});li.classList.add("is-open");});
  li.addEventListener("pointerleave",e=>{if(e.pointerType==="touch"||mobile())return;clearTimeout(t);t=setTimeout(()=>li.classList.remove("is-open"),420);});});
/* On touch screens the first tap on a section opens its sub-menu instead of jumping */
menu.querySelectorAll(".has-sub>.menu-link").forEach(a=>a.addEventListener("click",e=>{const li=a.parentElement;if(!mobile()&&matchMedia("(hover:none)").matches&&!li.classList.contains("is-open")){e.preventDefault();closeAll();li.classList.add("is-open");}}));
document.addEventListener("click",e=>{if(!e.target.closest(".topbar"))closeMenu();});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeMenu();document.activeElement&&menu.contains(document.activeElement)&&document.activeElement.blur();}});
menu.addEventListener("click",e=>{const a=e.target.closest("a");if(!a)return;
  if(a.dataset.tool){e.preventDefault();const tab=document.querySelector(`.tool-tab[data-tool="${a.dataset.tool}"]`);tab&&tab.click();const target=document.querySelector("#hashimoto-tools")||document.querySelector(".tool-tabs");window.scrollTo({top:target.getBoundingClientRect().top+scrollY-28,behavior:"smooth"});history.replaceState(null,"",a.getAttribute("href"));}
  else if(a.dataset.summary){e.preventDefault();const sum=document.querySelector("#period-summary"),btn=document.querySelector("#open-summary");if(sum&&sum.hidden&&btn)btn.click();else sum&&sum.scrollIntoView({behavior:"smooth",block:"start"});}
  closeMenu();a.blur();});
})();
/* Landing keywords: Symptoms / Medication open the right Hashimoto's tool */
document.querySelectorAll(".hero-keys a[data-tool],.hero-words a[data-tool]").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();const tab=document.querySelector(`.tool-tab[data-tool="${a.dataset.tool}"]`);tab&&tab.click();const t=document.querySelector("#hashimoto-tools");t&&window.scrollTo({top:t.getBoundingClientRect().top+scrollY-28,behavior:"smooth"});}));
/* Landing: the orange line draws itself on load (thyroid, then a wheat ear) */
(()=>{const svg=document.querySelector(".hero-thread"),path=svg&&svg.querySelector(".ht-draw");if(!path)return;
const L=path.getTotalLength();path.style.strokeDasharray=L;
if(matchMedia("(prefers-reduced-motion: reduce)").matches){path.style.strokeDashoffset=0;svg.classList.add("is-drawn");return;}
path.style.strokeDashoffset=L;const dur=2800,t0=performance.now();
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function f(t){const k=Math.min(1,(t-t0)/dur);path.style.strokeDashoffset=String(L*(1-ease(k)));if(k<1)requestAnimationFrame(f);else svg.classList.add("is-drawn");}
setTimeout(()=>requestAnimationFrame(f),300);})();
/* Space theme: paper cut-out stars on the landing + a quiet starfield behind every section */
(()=>{const four=c=>`<svg viewBox="0 0 100 100"><path d="M50 3 C55 33 66 44 97 50 C66 56 55 67 50 97 C45 67 34 56 3 50 C34 44 45 33 50 3Z" fill="${c}"/></svg>`;
const five=c=>`<svg viewBox="0 0 100 100"><path d="M50 4 L61.5 36.5 L96 37.8 L68.8 59 L78.4 92 L50 72.6 L21.6 92 L31.2 59 L4 37.8 L38.5 36.5Z" fill="${c}" stroke="${c}" stroke-width="6" stroke-linejoin="round"/></svg>`;
const hole=c=>`<svg viewBox="0 0 100 100"><path fill-rule="evenodd" d="M50 3 C55 33 66 44 97 50 C66 56 55 67 50 97 C45 67 34 56 3 50 C34 44 45 33 50 3Z M50 34 C52 45 55 48 66 50 C55 52 52 55 50 66 C48 55 45 52 34 50 C45 48 48 45 50 34Z" fill="${c}"/></svg>`;
document.body.classList.add("cutout");
/* landing stars */
const hero=document.querySelector(".hero");
if(hero){hero.insertAdjacentHTML("beforeend",`<span class="cut-star cs-a" aria-hidden="true">${five("#b9a4ff")}</span>`);
  const em=document.querySelector(".hero-big em");if(em)em.insertAdjacentHTML("beforeend",`<span class="cut-star in-title" aria-hidden="true">${four("#ff8552")}</span>`);}
/* starfield behind each section (seeded, so it looks the same every visit) */
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646;};
const sections=[[".hero",0,"dark"],[".story-section",1,"dark"],[".celiac-section",2,"light"],[".tool-section",3,"dark"],[".intersection-section",4,"dark"]];
const buildSpace=()=>sections.forEach(([sel,k,tone])=>{const s=document.querySelector(sel);if(!s)return;seed=7+k*7919;s.querySelector(":scope > .space-layer")?.remove();
  const layer=document.createElement("div");layer.className="space-layer is-"+tone;layer.setAttribute("aria-hidden","true");
  const dark=tone==="dark",cols=dark?["#fbf5f3","#b9a4ff","#ff8552"]:["#b9a4ff","#ff8552","#8765dd"];
  let html="";const h=Math.min(s.offsetHeight,6000);const dots=Math.round(h/18);
  for(let i=0;i<dots;i++){const sz=(rnd()<.85?1.5:2.6).toFixed(1);html+=`<i class="sp-dot" style="left:${(rnd()*100).toFixed(2)}%;top:${(rnd()*100).toFixed(2)}%;width:${sz}px;height:${sz}px;opacity:${(dark?.25+rnd()*.5:.12+rnd()*.2).toFixed(2)}"></i>`;}
  const sparks=Math.min(16,Math.max(4,Math.round(h/260)));
  for(let i=0;i<sparks;i++){const sz=Math.round(8+rnd()*16),c=cols[Math.floor(rnd()*cols.length)];const sx=rnd()<.5?(.5+rnd()*4.5):(95+rnd()*4);html+=`<span class="sp-star${rnd()<.3?" is-tw":""}" style="left:${sx.toFixed(1)}%;top:${(2+rnd()*96).toFixed(1)}%;width:${sz}px;height:${sz}px;transform:rotate(${Math.round(rnd()*40-20)}deg);opacity:${dark?.75:.55};animation-delay:-${(rnd()*6).toFixed(1)}s">${four(c)}</span>`;}
  if(sel!==".hero"){const big=Math.round(46+rnd()*40),side=k%2?"left":"right",c=cols[k%cols.length];html+=`<span class="sp-big" style="${side}:-${Math.round(big*.35)}px;top:${(8+rnd()*30).toFixed(1)}%;width:${big}px;height:${big}px;transform:rotate(${Math.round(rnd()*50-25)}deg)">${k%3===0?five(c):four(c)}</span>`;}
  layer.innerHTML=html;s.prepend(layer);});
/* build only once images and fonts are in, so the section heights (and the star count) are always the same */
const go=()=>(document.fonts?document.fonts.ready:Promise.resolve()).then(()=>requestAnimationFrame(buildSpace));
if(document.readyState==="complete")go();else addEventListener("load",go,{once:true});
})();
/* Constellations: wheat, thyroid and pill drawn as star patterns in free space */
(()=>{const C={
 wheat:{w:200,h:270,label:"THE WHEAT EAR",pts:[[100,258],[100,200],[100,150],[100,110],[100,70],[100,32],[100,10],[68,128],[132,128],[68,88],[132,88],[72,50],[128,50],[138,184]],
   lines:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[7,2],[8,2],[9,3],[10,3],[11,4],[12,4],[1,13]],big:[6,7,10,13]},
 thyroid:{w:250,h:170,label:"THE THYROID",pts:[[112,40],[80,16],[44,32],[32,80],[48,126],[86,138],[112,112],[138,112],[164,138],[202,126],[218,80],[206,32],[170,16],[138,40]],
   lines:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,0],[6,7],[7,8],[8,9],[9,10],[10,11],[11,12],[12,13],[13,7]],big:[1,3,10,12]},
 pill:{w:230,h:120,label:"THE PILL",pts:[[42,30],[115,30],[188,30],[214,60],[188,90],[115,90],[42,90],[16,60]],
   lines:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,0],[1,5]],big:[3,7]}};
const star=(x,y,r)=>`<path d="M${x} ${y-r*2.2} C${x+r*.35} ${y-r*.6} ${x+r*.6} ${y-r*.35} ${x+r*2.2} ${y} C${x+r*.6} ${y+r*.35} ${x+r*.35} ${y+r*.6} ${x} ${y+r*2.2} C${x-r*.35} ${y+r*.6} ${x-r*.6} ${y+r*.35} ${x-r*2.2} ${y} C${x-r*.6} ${y-r*.35} ${x-r*.35} ${y-r*.6} ${x} ${y-r*2.2}Z"/>`;
function build(key,where,cls,first){const c=C[key],host=document.querySelector(where);if(!host)return;
  const lines=c.lines.map(([a,b])=>`<line x1="${c.pts[a][0]}" y1="${c.pts[a][1]}" x2="${c.pts[b][0]}" y2="${c.pts[b][1]}"/>`).join("");
  const stars=c.pts.map((p,i)=>c.big.includes(i)?star(p[0],p[1],3.4):`<circle cx="${p[0]}" cy="${p[1]}" r="${(1.8+((i*7)%4)*.4).toFixed(1)}"/>`).join("");
  const el=document.createElement("div");el.className="constellation "+cls;el.setAttribute("aria-hidden","true");
  el.innerHTML=`<svg viewBox="-10 -10 ${c.w+20} ${c.h+40}" width="${c.w}" height="${c.h+30}"><g class="cn-lines">${lines}</g><g class="cn-stars">${stars}</g><text x="${c.w/2}" y="${c.h+24}" text-anchor="middle">${c.label}</text></svg>`;
  first?host.prepend(el):host.appendChild(el);
  el.querySelectorAll("line").forEach(l=>{const L=Math.hypot(l.x2.baseVal.value-l.x1.baseVal.value,l.y2.baseVal.value-l.y1.baseVal.value);l.style.strokeDasharray=L;l.style.strokeDashoffset=L;});
  const go=()=>el.classList.add("is-drawn");
  if(matchMedia("(prefers-reduced-motion: reduce)").matches||!("IntersectionObserver" in window))go();else{const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){go();io.disconnect();}},{threshold:.4});io.observe(el);}}
build("wheat",".hero-bigtitle","cn-hero");
build("thyroid",".story-heading","cn-story",true);
build("pill",".intersection-wrap","cn-common");
})();
/* v2 guide: the author's character walks along the page and gives a tip per section.
   The sprite sheet has a black background; it is removed here in the browser
   (flood fill from the edges, then a 2px grow so the black outlines stay). */
(()=>{if(!document.documentElement.classList.contains("v2"))return;
const img=new Image();img.src="assets/guide/character-sheet.jpg";
img.onload=()=>{const W=img.naturalWidth,H=930,cv=document.createElement("canvas");cv.width=W;cv.height=H;const cx=cv.getContext("2d");cx.drawImage(img,0,0);
  const id=cx.getImageData(0,0,W,H),d=id.data,N=W*H,bg=new Uint8Array(N),dark=i=>Math.max(d[i*4],d[i*4+1],d[i*4+2])<46;
  const st=[];for(let x=0;x<W;x++){st.push(x,(H-1)*W+x);}for(let y=0;y<H;y++){st.push(y*W,y*W+W-1);}
  while(st.length){const p=st.pop();if(bg[p]||!dark(p))continue;bg[p]=1;const x=p%W;if(x>0)st.push(p-1);if(x<W-1)st.push(p+1);if(p>=W)st.push(p-W);if(p<N-W)st.push(p+W);}
  /* enclosed black gaps (e.g. between arm and body): big dark blobs that the edge fill could not reach */
  const hole=new Uint8Array(N),seen=new Uint8Array(N);for(let p0=0;p0<N;p0++){if(bg[p0]||seen[p0]||!dark(p0))continue;const comp=[];const q=[p0];seen[p0]=1;let x0=W,x1=0,y0=H,y1=0;
    while(q.length){const p=q.pop();comp.push(p);const x=p%W,y=(p/W)|0;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;
      const nb=[x>0?p-1:-1,x<W-1?p+1:-1,p>=W?p-W:-1,p<N-W?p+W:-1];for(const n of nb){if(n>=0&&!seen[n]&&!bg[n]&&dark(n)){seen[n]=1;q.push(n);}}}
    if(comp.length>500&&Math.min(x1-x0,y1-y0)>6&&Math.max(x1-x0,y1-y0)>45)comp.forEach(p=>{bg[p]=1;hole[p]=1;});}
  /* close narrow notches in the silhouette (e.g. the parting in the fringe) so they stay black */
  const R=7,box=(src,erode)=>{const t=new Uint8Array(N),o=new Uint8Array(N);
    for(let y=0;y<H;y++){let s=0;const b=y*W;for(let x=-R;x<W;x++){const add=x+R<W?src[b+x+R]:0,sub=x-R-1>=0?src[b+x-R-1]:0;s+=add-sub;if(x>=0){const n=Math.min(W-1,x+R)-Math.max(0,x-R)+1;t[b+x]=erode?(s===n?1:0):(s>0?1:0);}}}
    for(let x=0;x<W;x++){let s=0;for(let y=-R;y<H;y++){const add=y+R<H?t[(y+R)*W+x]:0,sub=y-R-1>=0?t[(y-R-1)*W+x]:0;s+=add-sub;if(y>=0){const n=Math.min(H-1,y+R)-Math.max(0,y-R)+1;o[y*W+x]=erode?(s===n?1:0):(s>0?1:0);}}}
    return o;};
  const solid=new Uint8Array(N);for(let p=0;p<N;p++)solid[p]=bg[p]?0:1;
  const closed=box(box(solid,false),true);
  /* only at the top of each head: find each column's first solid row, take the highest nearby, allow 70px below it */
  const colTop=new Int32Array(W).fill(H);for(let x=0;x<W;x++){for(let y=0;y<H;y++)if(solid[y*W+x]){colTop[x]=y;break;}}
  const headTop=new Int32Array(W);for(let x=0;x<W;x++){let m=H;for(let k=Math.max(0,x-40);k<=Math.min(W-1,x+40);k++)if(colTop[k]<m)m=colTop[k];headTop[x]=m;}
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const p=y*W+x;if(closed[p]&&!hole[p]&&y<headTop[x]+70)bg[p]=0;}
  const keep=new Uint8Array(N);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const p=y*W+x;if(!bg[p]){for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){const yy=y+dy,xx=x+dx;if(yy>=0&&yy<H&&xx>=0&&xx<W)keep[yy*W+xx]=1;}}}
  for(let p=0;p<N;p++)if(!keep[p])d[p*4+3]=0;cx.putImageData(id,0,0);
  /* split into figures by empty columns */
  const col=new Uint8Array(W);for(let x=0;x<W;x++){for(let y=0;y<H;y++)if(keep[y*W+x]){col[x]=1;break;}}
  const segs=[];let s=-1;for(let x=0;x<=W;x++){if(x<W&&col[x]){if(s<0)s=x;}else if(s>=0){if(x-s>40)segs.push([s,x]);s=-1;}}
  const frames=segs.map(([a,b])=>{let t=H,bt=0;for(let y=0;y<H;y++)for(let x=a;x<b;x++)if(keep[y*W+x]){if(y<t)t=y;if(y>bt)bt=y;break;}
    const fc=document.createElement("canvas");fc.width=b-a;fc.height=bt-t+1;fc.getContext("2d").drawImage(cv,a,t,b-a,bt-t+1,0,0,b-a,bt-t+1);return fc.toDataURL("image/png");});
  if(frames.length<6)return;build(frames[0],frames.slice(2,6));
  /* the character's face, used as the account picture */
  const fi=new Image();fi.onload=()=>{const s=Math.round(fi.width*.86),c=document.createElement("canvas");c.width=c.height=160;
    c.getContext("2d").drawImage(fi,Math.round((fi.width-s)/2),Math.round(fi.height*.02),s,s,0,0,160,160);
    window.__guideFace=c.toDataURL("image/png");document.dispatchEvent(new CustomEvent("guideface"));};fi.src=frames[0];};
function build(front,walk){
  const g=document.createElement("div");g.className="guide";g.innerHTML=`<div class="guide-bubble" role="status" aria-live="polite"><p id="guide-text"></p><button type="button" class="guide-x" aria-label="Hide the tip">×</button></div><button type="button" class="guide-body" aria-label="Show a tip"><img alt="" src="${front}"></button>`;
  document.body.append(g);const pic=g.querySelector("img"),text=g.querySelector("#guide-text"),bubble=g.querySelector(".guide-bubble");
  walk.forEach(src=>{const i=new Image();i.src=src;});
  /* walk while scrolling, stand when still */
  /* steady 16 frames per second while the page is scrolling */
  let lastY=scrollY,f=0,timer,anim=null;const FPS=5;
  const step=()=>{f=(f+1)%walk.length;pic.src=walk[f];};
  addEventListener("scroll",()=>{const dy=scrollY-lastY;lastY=scrollY;if(dy)g.classList.toggle("is-back",dy<0);
    if(!anim){g.classList.add("is-walking");step();anim=setInterval(step,1000/FPS);}
    clearTimeout(timer);timer=setTimeout(()=>{clearInterval(anim);anim=null;pic.src=front;g.classList.remove("is-walking","is-back");},300);},{passive:true});
  /* position: walks from left to right as the page scrolls; can be picked up, dragged and dropped */
  const body=g.querySelector(".guide-body");let offset=0,gx=0,gy=0,dragging=false,moved=false,sx=0,sy=0,ox=0,oy=0,falling=null;
  const reserve=()=>innerWidth<=760?70:130,w=()=>body.offsetWidth||60;
  const baseX=()=>{const max=Math.max(1,document.documentElement.scrollHeight-innerHeight),p=Math.min(1,Math.max(0,scrollY/max));return 10+p*Math.max(0,innerWidth-w()-20-reserve());};
  const clampX=x=>Math.min(Math.max(4,x),innerWidth-w()-4);
  const place=()=>{g.style.transform=`translate(${gx.toFixed(1)}px,${(-gy).toFixed(1)}px)`;g.classList.toggle("is-right",gx+w()/2>innerWidth/2);};
  const follow=()=>{if(dragging||falling)return;gx=clampX(baseX()+offset);place();};
  addEventListener("scroll",()=>requestAnimationFrame(follow),{passive:true});addEventListener("resize",follow);
  body.addEventListener("pointerdown",e=>{dragging=true;moved=false;sx=e.clientX;sy=e.clientY;ox=gx;oy=gy;if(falling){cancelAnimationFrame(falling);falling=null;}
    try{body.setPointerCapture(e.pointerId);}catch{}g.classList.add("is-held");e.preventDefault();});
  body.addEventListener("pointermove",e=>{if(!dragging)return;const dx=e.clientX-sx,dy=e.clientY-sy;if(Math.abs(dx)+Math.abs(dy)>4)moved=true;
    gx=clampX(ox+dx);gy=Math.min(Math.max(0,oy-dy),innerHeight-(body.offsetHeight||150)-4);if(Math.abs(dx)>2)g.classList.toggle("is-back",dx<0);place();});
  const drop=()=>{if(!dragging)return;dragging=false;offset=gx-baseX();
    let v=0;const fall=()=>{v+=1.4;gy=Math.max(0,gy-v);place();if(gy>0)falling=requestAnimationFrame(fall);else{falling=null;g.classList.remove("is-held","is-back");g.classList.add("is-landed");setTimeout(()=>g.classList.remove("is-landed"),260);}};
    if(gy>0)falling=requestAnimationFrame(fall);else g.classList.remove("is-held","is-back");};
  body.addEventListener("pointerup",drop);body.addEventListener("pointercancel",drop);
  follow();
  /* tips per section */
  const tips=[["#top","Hi. I’m tired too. Scroll and I’ll walk you through it."],["#my-story","This is where it started. Tap a card to open it."],["#villi-band","Celiac: gluten hurts the gut. Try the buttons above the animation."],["#gf-map","Hungry? Search a city and find gluten-free places."],["#gf-glossary","New words? Tap the numbers on the drawing."],["#thyroid-band","Hashimoto’s: the thyroid slows down. Kind of like me."],["#hashimoto-tools","Track how you feel. Everything stays on your device."],["#link-band","Here’s what the two have in common."],["#both-explorer","Pick a symptom to see if it adds up or pulls apart."],["#visit-checklist","Seeing a doctor soon? Plan it here, and note what they say."],["#outro","You made it to the end. Be gentle with yourself today."]];
  let hideT,closed=false,greeted=false;const phone=()=>matchMedia("(max-width:760px)").matches;
  /* on phones only the greeting opens by itself; later tips light a small dot and open on tap */
  const say=t=>{if(closed||text.textContent===t)return;text.textContent=t;
    if(phone()&&greeted){g.classList.add("has-tip");return;}greeted=true;bubble.classList.add("is-on");clearTimeout(hideT);hideT=setTimeout(()=>bubble.classList.remove("is-on"),phone()?4500:6500);};
  const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){const t=tips.find(x=>document.querySelector(x[0])===e.target);t&&say(t[1]);}});},{rootMargin:"-35% 0px -55% 0px"});
  tips.forEach(([sel])=>{const el=document.querySelector(sel);el&&io.observe(el);});
  g.querySelector(".guide-x").addEventListener("click",()=>{closed=true;bubble.classList.remove("is-on");});
  g.querySelector(".guide-body").addEventListener("click",()=>{if(moved){moved=false;return;}g.classList.remove("has-tip");closed=false;bubble.classList.add("is-on");clearTimeout(hideT);hideT=setTimeout(()=>bubble.classList.remove("is-on"),6500);});
  setTimeout(()=>say(tips[0][1]),900);}
})();
/* ==========================================================
   ACCOUNTS (prototype): sign up / log in, and every tool's data
   is saved to the account. Everything stays in this browser.
   ========================================================== */
(()=>{const btn=document.querySelector("#profile-btn");if(!btn)return;
const ACC="in-common-accounts-v1",SES="in-common-session-v1",GUEST="in-common-guest-backup-v1";
const KEYS=["in-common-journal-v1","in-common-wellbeing-v1","in-common-medication-periods-v1","inCommonLabs","in-common-visit-plan-v1","in-common-visits-v1"];
const ls={get:k=>{try{return localStorage.getItem(k);}catch{return null;}},set:(k,v)=>{try{localStorage.setItem(k,v);}catch{}},del:k=>{try{localStorage.removeItem(k);}catch{}}};
const db=()=>{try{return JSON.parse(ls.get(ACC))||{users:{}};}catch{return {users:{}};}},save=d=>ls.set(ACC,JSON.stringify(d));
const snapshot=()=>{const o={};KEYS.forEach(k=>{const v=ls.get(k);if(v!==null)o[k]=v;});return o;};
const hasLocal=()=>KEYS.some(k=>ls.get(k)!==null);
const hash=async(s)=>{const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("");};
const current=()=>{const e=ls.get(SES);const d=db();return e&&d.users[e]?d.users[e]:null;};
function sync(){const e=ls.get(SES);if(!e)return;const d=db();if(!d.users[e])return;d.users[e].data=snapshot();d.users[e].saved=Date.now();save(d);}
function restore(user){KEYS.forEach(k=>ls.del(k));Object.entries(user.data||{}).forEach(([k,v])=>ls.set(k,v));}
const count=k=>{try{const v=JSON.parse(ls.get(k));if(Array.isArray(v))return v.length;if(v&&typeof v==="object")return Object.keys(v).length;}catch{}return 0;};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

/* dialog */
const dlg=document.createElement("div");dlg.className="account-layer";dlg.hidden=true;
dlg.innerHTML=`<div class="account-dialog" id="account-dialog" role="dialog" aria-modal="true" aria-labelledby="account-title"><button type="button" class="account-x" aria-label="Close">×</button><div class="account-body"></div><p class="account-note">Prototype: accounts and data are kept only in this browser.</p></div>`;
document.body.append(dlg);const body=dlg.querySelector(".account-body");let mode="login",lastFocus=null;
function open(){lastFocus=document.activeElement;render();dlg.hidden=false;document.body.classList.add("account-open");setTimeout(()=>{(dlg.querySelector("input")||dlg.querySelector(".account-x")).focus();},30);}
function close(){dlg.hidden=true;document.body.classList.remove("account-open");lastFocus&&lastFocus.focus();}
dlg.addEventListener("click",e=>{if(e.target===dlg||e.target.closest(".account-x"))close();});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!dlg.hidden)close();});
btn.addEventListener("click",open);

function render(){const u=current();
  if(u){sync();const saved=new Date(db().users[u.email].saved||Date.now());
    const rows=[["Check-ins",count(KEYS[0])],["Daily logs",count(KEYS[1])],["Medication periods",count(KEYS[2])],["Lab results",count(KEYS[3])],["Questions planned",(()=>{try{return (JSON.parse(ls.get(KEYS[4]))||{}).questions?.length||0;}catch{return 0;}})()],["Visits saved",count(KEYS[5])]];
    body.innerHTML=`<div class="account-head">${window.__guideFace?`<img class="account-face" src="${window.__guideFace}" alt="">`:""}<div><p class="account-kicker">YOUR ACCOUNT</p><h2 id="account-title">Hi, ${esc(u.name)}.</h2><p class="account-sub">${esc(u.email)}</p></div></div>
      <p class="account-label">Saved on your account</p><ul class="account-stats">${rows.map(([l,n])=>`<li><span>${l}</span><b>${n}</b></li>`).join("")}</ul>
      <p class="account-saved">Last saved ${saved.toLocaleString([], {dateStyle:"medium",timeStyle:"short"})}. Everything you add in the tools saves here automatically.</p>
      <div class="account-actions"><a class="account-primary" href="#hashimoto-tools">Open my tracker</a><button type="button" class="account-secondary" data-act="logout">Log out</button></div>
      <button type="button" class="account-link" data-act="delete">Delete account</button>`;
    body.querySelector(".account-primary").addEventListener("click",close);
    body.querySelector('[data-act="logout"]').addEventListener("click",logout);
    body.querySelector('[data-act="delete"]').addEventListener("click",del);return;}
  const signup=mode==="signup";
  body.innerHTML=`${window.__guideFace?`<img class="account-face account-face-top" src="${window.__guideFace}" alt="">`:""}<p class="account-kicker">${signup?"NEW HERE":"WELCOME BACK"}</p><h2 id="account-title">${signup?"Create an account.":"Log in."}</h2>
    <p class="account-sub">${signup?"Keep your check-ins, medication, lab results and checklist in one place, and come back to them any time.":"Pick up where you left off."}</p>
    <div class="account-tabs" role="tablist"><button type="button" role="tab" aria-selected="${!signup}" data-mode="login">Log in</button><button type="button" role="tab" aria-selected="${signup}" data-mode="signup">Create account</button></div>
    <form class="account-form" novalidate>
      ${signup?`<label>Name<input name="name" autocomplete="name" required></label>`:""}
      <label>Email<input name="email" type="email" autocomplete="email" required></label>
      <label>Password<input name="password" type="password" autocomplete="${signup?"new-password":"current-password"}" minlength="6" required></label>
      ${signup&&hasLocal()?`<label class="account-check"><input type="checkbox" name="move" checked> Move what I already saved in this browser to my account</label>`:""}
      <p class="account-error" role="alert"></p>
      <button type="submit" class="account-primary">${signup?"Create account":"Log in"}</button></form>`;
  body.querySelectorAll("[data-mode]").forEach(b=>b.addEventListener("click",()=>{mode=b.dataset.mode;render();body.querySelector("input").focus();}));
  body.querySelector("form").addEventListener("submit",e=>{e.preventDefault();(signup?doSignup:doLogin)(new FormData(e.target));});}
const err=m=>{const p=body.querySelector(".account-error");if(p)p.textContent=m;};

async function doSignup(f){const name=(f.get("name")||"").trim(),email=(f.get("email")||"").trim().toLowerCase(),pw=f.get("password")||"";
  if(!name)return err("Please add your name.");if(!/^\S+@\S+\.\S+$/.test(email))return err("That email doesn’t look right.");if(pw.length<6)return err("Use at least 6 characters for the password.");
  const d=db();if(d.users[email])return err("There’s already an account with this email. Try logging in.");
  const salt=crypto.getRandomValues(new Uint32Array(2)).join("-"),move=f.get("move")==="on";
  const moveAway=!move&&hasLocal();if(moveAway){ls.set(GUEST,JSON.stringify(snapshot()));KEYS.forEach(k=>ls.del(k));}
  d.users[email]={name,email,salt,hash:await hash(salt+pw),created:Date.now(),data:move?snapshot():{},saved:Date.now()};save(d);ls.set(SES,email);
  if(moveAway)location.reload();else{updateBtn();render();setInterval(sync,2000);addEventListener("pagehide",sync);}}
async function doLogin(f){const email=(f.get("email")||"").trim().toLowerCase(),pw=f.get("password")||"";const d=db(),u=d.users[email];
  if(!u||u.hash!==await hash(u.salt+pw))return err("Email or password is not right.");
  if(hasLocal())ls.set(GUEST,JSON.stringify(snapshot()));restore(u);ls.set(SES,email);location.reload();}
function logout(){sync();ls.del(SES);KEYS.forEach(k=>ls.del(k));location.reload();}
function del(){const u=current();if(!u)return;if(!confirm("Delete this account and everything saved on it? This can’t be undone."))return;
  const d=db();delete d.users[u.email];save(d);ls.del(SES);KEYS.forEach(k=>ls.del(k));location.reload();}
const applyFace=()=>{const f=window.__guideFace;if(!f)return;btn.classList.add("has-face");btn.style.setProperty("--face",`url(${f})`);if(!dlg.hidden)render();};
document.addEventListener("guideface",applyFace);setTimeout(applyFace,0);
function updateBtn(){const u=current();btn.classList.toggle("is-in",!!u);btn.querySelector(".profile-initial").textContent=u?u.name.trim()[0].toUpperCase():"";btn.setAttribute("aria-label",u?`Your account (${u.name})`:"Log in or create an account");}
updateBtn();
if(current()){setInterval(sync,2000);addEventListener("pagehide",sync);document.addEventListener("visibilitychange",()=>{if(document.hidden)sync();});}
})();
/* ==========================================================
   APPOINTMENT PLANNER: who you see, points from your own tracking,
   your questions, a visit mode for notes, print/copy and a reminder
   ========================================================== */
(()=>{const sec=document.querySelector("#visit-checklist.planner");if(!sec)return;
const PLAN="in-common-visit-plan-v1",HIST="in-common-visits-v1",$=s=>sec.querySelector(s);
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d;}catch{return d;}},write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch{}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const fmt=d=>d?new Date(d+"T12:00:00").toLocaleDateString("en",{day:"numeric",month:"short",year:"numeric"}):"";
const DOCS={gp:{name:"GP / family doctor",short:"GP",items:[["gp1","Describe your main symptoms and how long you have had them"],["gp2","Ask whether to test for celiac disease (tTG-IgA with total IgA) or the thyroid (TSH, TPO antibodies)"],["gp3","Ask about iron, ferritin, B12, folate and vitamin D"],["gp4","Ask for a referral if you need a specialist"]],remind:["Write down your main symptoms","Bring a list of the medicines and supplements you take"]},
 endo:{name:"Endocrinologist",short:"endocrinologist",items:[["en1","Go through your latest TSH and free T4"],["en2","Ask whether your levothyroxine dose needs to change"],["en3","Check how to take the tablet: empty stomach, 30 to 60 minutes before food"],["en4","Mention coffee, calcium or iron taken near the tablet"],["en5","Ask whether to take the tablet before or after a blood test"],["en6","Mention any change in your diet, going gluten-free can change absorption"]],remind:["Ask the lab whether to take levothyroxine before the blood test","Bring your latest lab results"]},
 gastro:{name:"Gastroenterologist",short:"gastroenterologist",items:[["ga1","Keep eating gluten until you are tested, tests can miss it otherwise"],["ga2","Ask about tTG-IgA and total IgA"],["ga3","Ask whether you need an endoscopy and biopsy"],["ga4","Describe your digestive symptoms and how long you have had them"],["ga5","Ask about bone density and nutrient tests"]],remind:["Keep eating gluten until you are tested","Note your digestive symptoms for the last weeks"]},
 diet:{name:"Dietitian",short:"dietitian",items:[["di1","Ask how to avoid cross-contact at home"],["di2","Ask how to read labels and “may contain” warnings"],["di3","Ask about eating out and travelling"],["di4","Ask about iron, calcium, vitamin D and fibre on a gluten-free diet"],["di5","Ask how to time meals around levothyroxine"]],remind:["Bring a few labels of foods you eat often","Note a typical day of eating"]}};
let plan=Object.assign({doctor:"endo",date:"",off:[],questions:[]},read(PLAN,{}));const save=()=>write(PLAN,plan);
/* points from the person's own tracking, last 60 days */
function fromNotes(){const out=[],since=new Date(Date.now()-60*864e5).toISOString().slice(0,10);
  const logs=[],journal=read("in-common-journal-v1",{});
  const avg=(arr)=>arr.length?arr.reduce((a,b)=>a+b,0)/arr.length:null;
  const IX={"energy-score":0,"mood-score":1,"sleep-score":2,"focus-score":3,"digestion-score":4};const score=id=>IX[id]==null?null:avg(Object.entries(journal).filter(([d,e])=>d>=since&&e&&e.v2&&Array.isArray(e.checkin)).map(([,e])=>e.checkin[IX[id]]).filter(v=>typeof v==="number"));
  const checkEnergy=avg(Object.entries(journal).filter(([d,e])=>d>=since&&e.checkin).map(([,e])=>e.checkin[0]));
  const energy=score("energy-score")??checkEnergy,n=logs.length;
  const low=[["energy",energy,"Energy"],["sleep",score("sleep-score"),"Sleep"],["focus",score("focus-score"),"Focus"],["mood",score("mood-score"),"Mood"],["digestion",score("digestion-score"),"Digestion"]];
  low.forEach(([k,v,l])=>{if(v!==null&&v<=2.5)out.push(["n-"+k,`${l} averaged ${v.toFixed(1)} out of 5 in your recent check-ins. Mention it.`]);});
  const stress=score("stress-score");if(stress!==null&&stress>=3.5)out.push(["n-stress",`Stress averaged ${stress.toFixed(1)} out of 5 in your recent check-ins. Mention how it affects you.`]);
  const labs=window.inCommonLabs?window.inCommonLabs.all():read("inCommonLabs",[]);const latest={};labs.forEach(e=>{if(!latest[e.test]||e.date>latest[e.test].date)latest[e.test]=e;});
  Object.values(latest).forEach(e=>{const nm=window.inCommonLabs?window.inCommonLabs.name(e.test):e.test.toUpperCase(),u=window.inCommonLabs?window.inCommonLabs.unitOf(e.test):"";
    if(e.high!=null&&e.value>e.high)out.push(["l-"+e.test,`Your last ${nm} was ${e.value} ${u} (${fmt(e.date)}), above the lab’s range. Ask what it means for you.`]);
    else if(e.low!=null&&e.value<e.low)out.push(["l-"+e.test,`Your last ${nm} was ${e.value} ${u} (${fmt(e.date)}), below the lab’s range. Ask what it means for you.`]);});
  const recent=new Date(Date.now()-90*864e5).toISOString().slice(0,10);
  read("in-common-medication-periods-v1",[]).forEach((m,i)=>{if(m.start&&m.start>=recent)out.push(["m-"+i,`You started ${m.name}${m.dose?` (${m.dose})`:""} on ${fmt(m.start)}. Say how it has been since.`]);if(m.question)out.push(["mq-"+i,m.question]);});
  const notes=[...logs.filter(l=>l.note).map(l=>[l.date,l.note]),...Object.entries(journal).filter(([d,e])=>d>=since&&e.note).map(([d,e])=>[d,e.note])].sort((a,b)=>b[0].localeCompare(a[0])).slice(0,2);
  notes.forEach(([d,t])=>out.push(["t-"+d,`You noted on ${fmt(d)}: “${t}”`]));
  return {out,n};}
const included=id=>!plan.off.includes(id);
plan.covered=plan.covered||[];const ckey=(id,text)=>id.startsWith("n-")||id.startsWith("l-")||id.startsWith("m-")||id.startsWith("mq-")||id.startsWith("t-")?id+"|"+text:id;const isCovered=(id,text)=>plan.covered.includes(ckey(id,text));
function items(){const doc=DOCS[plan.doctor];const {out}=fromNotes();return [...out.filter(([id,t])=>included(id)&&!isCovered(id,t)).map(([k,t])=>({key:k,text:t})),...doc.items.filter(([id,t])=>included(id)&&!isCovered(id,t)).map(([k,t])=>({key:k,text:t})),...plan.questions.filter(q=>!q.off).map(q=>({key:"q"+q.id,text:q.text}))];}
plan.notes=plan.notes||{};
const noteUI=key=>{const v=plan.notes[key]||"";return `<button type="button" class="plan-note-btn${v?" has-note":""}" data-note="${key}" aria-expanded="${v?"true":"false"}" aria-label="${v?"Edit note":"Add a note"}" title="${v?"Edit note":"Add a note"}">✎</button><textarea class="plan-note" data-notekey="${key}" rows="2" placeholder="What did they say?" ${v?"":"hidden"}>${esc(v)}</textarea>`;};
const openSec=new Set();const compact=(sec,html)=>{const lis=html.match(/<li[\s\S]*?<\/li>/g)||[];const vis=lis.filter(x=>!x.includes('class="is-covered"'));if(openSec.has(sec)||vis.length<=3)return html;let shown=0;const out=lis.map(x=>{if(x.includes('class="is-covered"'))return x;shown++;return shown<=3?x:x.replace("<li","<li hidden");}).join("");return out+`<li class="plan-more-li"><button type="button" class="plan-more" data-more="${sec}">+ ${vis.length-3} more</button></li>`;};
function li(id,text,extra=""){if(isCovered(id,text))return plan.showCovered?`<li class="is-covered"><span class="pc-text">${esc(text)}</span><button type="button" class="pc-again" data-again="${esc(ckey(id,text))}">↺ ask again</button></li>`:"";return `<li><label><input type="checkbox" data-id="${id}" ${included(id)?"checked":""}><span>${esc(text)}</span></label>${extra}${noteUI(id)}</li>`;}
function render(){sec.querySelectorAll(".planner-docs button").forEach(b=>{const on=b.dataset.doc===plan.doctor;b.classList.toggle("is-active",on);b.setAttribute("aria-checked",String(on));});
  $("#plan-date").value=plan.date||"";const doc=DOCS[plan.doctor],{out}=fromNotes();
  $("#plan-body").innerHTML=`<p class="visit-paper-title">For my appointment${plan.date?` · ${fmt(plan.date)}`:""}</p>
   <h5 class="plan-h">From your notes</h5>${out.length?`<ul class="check-list plan-list">${compact("notes",out.map(([id,t])=>li(id,t)).join(""))}</ul>`:`<p class="plan-empty">Nothing tracked in the last weeks. Use the <a href="#hashimoto-tools">Mind-body tracker and Lab results</a>, and points to raise will appear here.</p>`}
   <h5 class="plan-h">For your ${doc.short}</h5><ul class="check-list plan-list">${compact("doc",doc.items.map(([id,t])=>li(id,t)).join(""))}</ul>
   <h5 class="plan-h">Your questions</h5>${plan.questions.length?`<ul class="check-list plan-list plan-own">${plan.questions.map((q,i)=>`<li><label><input type="checkbox" data-q="${q.id}" ${q.off?"":"checked"}><span>${esc(q.text)}</span></label><span class="plan-tools"><button type="button" data-up="${i}" aria-label="Move up" ${i?"":"disabled"}>↑</button><button type="button" data-down="${i}" aria-label="Move down" ${i<plan.questions.length-1?"":"disabled"}>↓</button><button type="button" data-del="${i}" aria-label="Delete question">×</button></span>${noteUI("q"+q.id)}</li>`).join("")}</ul>`:""}
   <form class="plan-add"><label class="sr-only" for="plan-q">Add a question</label><input id="plan-q" maxlength="200" placeholder="Add your own question" autocomplete="off"><button type="submit">Add</button></form>
   ${(()=>{const n=[...out.map(([id,t])=>isCovered(id,t)),...doc.items.map(([id,t])=>isCovered(id,t))].filter(Boolean).length;return n?`<p class="plan-covered">${n} point${n>1?"s":""} already covered at a past visit. <button type="button" id="plan-show-covered">${plan.showCovered?"Hide them":"Show them"}</button></p>`:"";})()}<div class="plan-save"><button type="button" id="plan-save-visit" class="account-primary">Save this visit</button></div>`;
  $("#plan-body").querySelectorAll("ul.plan-list").forEach(u=>{if(!u.querySelector("li:not(.plan-more-li)"))u.outerHTML=`<p class="plan-empty">All covered at a past visit.</p>`;});
  renderHistory();}
sec.querySelector(".planner-docs").addEventListener("click",e=>{const b=e.target.closest("button[data-doc]");if(!b)return;plan.doctor=b.dataset.doc;save();render();});
$("#plan-date").addEventListener("change",e=>{plan.date=e.target.value;save();render();});
$("#plan-body").addEventListener("change",e=>{const c=e.target;if(c.dataset.id){plan.off=plan.off.filter(x=>x!==c.dataset.id);if(!c.checked)plan.off.push(c.dataset.id);}
  if(c.dataset.q){const q=plan.questions.find(x=>String(x.id)===c.dataset.q);if(q)q.off=!c.checked;}save();});
$("#plan-body").addEventListener("click",e=>{const nb=e.target.closest("[data-note]");if(nb){const ta=nb.nextElementSibling;ta.hidden=!ta.hidden;nb.setAttribute("aria-expanded",String(!ta.hidden));if(!ta.hidden)ta.focus();return;}
  if(e.target.closest("#plan-save-visit")){saveVisit();return;}
  const mo=e.target.closest("[data-more]");if(mo){openSec.add(mo.dataset.more);render();return;}
  if(e.target.closest("#plan-show-covered")){plan.showCovered=!plan.showCovered;save();render();return;}
  const ag=e.target.closest("[data-again]");if(ag){plan.covered=plan.covered.filter(k=>k!==ag.dataset.again);save();render();return;}
  const b=e.target.closest("button");if(!b)return;const q=plan.questions;
  if(b.dataset.up){const i=+b.dataset.up;[q[i-1],q[i]]=[q[i],q[i-1]];}else if(b.dataset.down){const i=+b.dataset.down;[q[i+1],q[i]]=[q[i],q[i+1]];}else if(b.dataset.del){q.splice(+b.dataset.del,1);}else return;save();render();});
$("#plan-body").addEventListener("input",e=>{const t=e.target;if(!t.dataset.notekey)return;const v=t.value;if(v.trim())plan.notes[t.dataset.notekey]=v;else delete plan.notes[t.dataset.notekey];save();const nb=t.previousElementSibling;nb.classList.toggle("has-note",!!v.trim());});
function saveVisit(){const list=items();if(!list.length){feedback("Tick at least one point first.");return;}
  const hist=read(HIST,[]);hist.unshift({id:Date.now(),date:plan.date||new Date().toISOString().slice(0,10),doctor:plan.doctor,items:list.map(x=>({q:x.text,a:(plan.notes[x.key]||"").trim()}))});write(HIST,hist);
  list.forEach(x=>{if(x.key.startsWith("q")){if((plan.notes[x.key]||"").trim())plan.questions=plan.questions.filter(q=>"q"+q.id!==x.key);}else{const k=ckey(x.key,x.text);if(!plan.covered.includes(k))plan.covered.push(k);}});
  plan.notes={};plan.showCovered=false;save();render();const h=$("#plan-history");h.open=true;feedback("Visit saved. Points you raised won’t come up again, answered questions are moved to Past visits.");}
$("#plan-body").addEventListener("submit",e=>{e.preventDefault();const inp=$("#plan-q"),t=inp.value.trim();if(!t)return;plan.questions.push({id:Date.now(),text:t});save();render();$("#plan-q").focus();});
const feedback=t=>{const f=$("#plan-feedback");f.textContent=t;clearTimeout(f._t);f._t=setTimeout(()=>f.textContent="",4000);};
/* text version of the plan */
const planText=()=>{const doc=DOCS[plan.doctor];return ["In Common · Appointment plan",`${doc.name}${plan.date?` · ${fmt(plan.date)}`:""}`,"",...items().map(x=>"☐ "+x.text+(plan.notes[x.key]?"\n   → "+plan.notes[x.key]:""))].join("\n");};
const summaryText=()=>{const ds=x=>{const y=x.getFullYear(),m=String(x.getMonth()+1).padStart(2,"0"),d=String(x.getDate()).padStart(2,"0");return y+"-"+m+"-"+d;};const today=new Date(),last=read(HIST,[]).map(v=>v.date).filter(Boolean).sort().pop();const from=last||ds(new Date(today.getTime()-90*864e5));return window.__inCommonSummary?window.__inCommonSummary({from,to:ds(today)}):"";};
$("#plan-copy").addEventListener("click",async()=>{const y=scrollY,txt=planText()+"\n\n"+summaryText();scrollTo({top:y,behavior:"instant"});try{await navigator.clipboard.writeText(txt);feedback("Plan and summary copied.");}catch{feedback("Copying isn’t allowed here. Use Print instead.");}});
$("#plan-print").addEventListener("click",()=>{const y=scrollY;summaryText();scrollTo({top:y,behavior:"instant"});const box=document.createElement("div");box.id="plan-printout";const doc=DOCS[plan.doctor];
  box.innerHTML=`<h1>Appointment plan</h1><p class="pp-sub">${esc(doc.name)}${plan.date?` · ${fmt(plan.date)}`:""}</p><ol>${items().map(x=>`<li>${esc(x.text)}${plan.notes[x.key]?`<div class="pp-note">${esc(plan.notes[x.key])}</div>`:`<div class="pp-line"></div>`}</li>`).join("")}</ol>`;
  const s=document.querySelector("#period-summary");if(s){const c=s.cloneNode(true);c.removeAttribute("id");c.hidden=false;c.querySelectorAll("[id]").forEach(x=>x.removeAttribute("id"));box.append(c);}
  document.body.append(box);document.body.classList.add("print-plan");const done=()=>{document.body.classList.remove("print-plan");box.remove();removeEventListener("afterprint",done);};addEventListener("afterprint",done);window.print();setTimeout(()=>{if(document.body.contains(box))done();},1500);});

/* past visits */
function renderHistory(){const h=read(HIST,[]),box=$("#plan-history");box.querySelector(".ph-count").textContent=h.length;
  box.querySelector(".ph-list").innerHTML=h.length?h.map(v=>`<article class="ph-visit"><h5>${esc(DOCS[v.doctor]?.name||"Visit")} · ${fmt(v.date)}<button type="button" data-delv="${v.id}" aria-label="Delete this visit">×</button></h5>${(()=>{const withA=v.items.filter(x=>x.a),rest=v.items.length-withA.length;return `<ul>${withA.map(x=>`<li><b>${esc(x.q)}</b><span>${esc(x.a)}</span></li>`).join("")}</ul>${rest?`<p class="ph-none">${withA.length?"+ ":""}${rest} other point${rest>1?"s":""} raised without a note</p>`:""}`;})()}</article>`).join(""):`<p class="plan-empty">No visits saved yet. Use visit mode during your next appointment.</p>`;}
$("#plan-history").addEventListener("click",e=>{const b=e.target.closest("[data-delv]");if(!b)return;if(!confirm("Delete this visit and its notes?"))return;write(HIST,read(HIST,[]).filter(v=>String(v.id)!==b.dataset.delv));renderHistory();});
render();document.addEventListener("periodchange",render);
/* refresh the plan right after something is saved in the tools */
["#lab-form","#routine-form"].forEach(s=>{const f=document.querySelector(s);f&&f.addEventListener("submit",()=>setTimeout(render,50));});
["#save-med-day","#save-checkin"].forEach(s=>{const b=document.querySelector(s);b&&b.addEventListener("click",()=>setTimeout(render,50));});
})();

/* Closing section: tap a heavy card to let it go. Each one flips to its light side,
   a star floats up, the word "lighter." rises and the background brightens. */
(()=>{const root=document.querySelector("#outro");if(!root)return;
const cards=[...root.querySelectorAll(".outro-card")],count=root.querySelector(".outro-count"),sign=root.querySelector(".outro-sign"),word=root.querySelector("h2 span");
const bg=["#efe4f4","#f5e7ee","#fbe9e7","#ffece3"],reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const star='<svg viewBox="0 0 100 100"><path d="M50 3 C55 33 66 44 97 50 C66 56 55 67 50 97 C45 67 34 56 3 50 C34 44 45 33 50 3Z" fill="#ff8552"/></svg>';
const update=()=>{const n=cards.filter(c=>c.getAttribute("aria-pressed")==="true").length;root.style.setProperty("--lift",n);root.style.backgroundColor=bg[n];
  count.textContent=n<3?n+" of 3 let go":"All three let go.";
  if(n===3&&sign.hidden){sign.hidden=false;requestAnimationFrame(()=>sign.classList.add("is-in"));}
};
cards.forEach(c=>c.addEventListener("click",()=>{if(c.getAttribute("aria-pressed")==="true"){c.setAttribute("aria-pressed","false");update();return;}
  c.setAttribute("aria-pressed","true");update();
  if(reduce)return;const r=c.getBoundingClientRect(),rr=root.getBoundingClientRect(),s=document.createElement("span");s.className="outro-fly";s.innerHTML=star;s.style.left=(r.left-rr.left+r.width/2-14)+"px";s.style.top=(r.top-rr.top+10)+"px";root.append(s);
  s.animate([{transform:"translateY(0) rotate(0) scale(.6)",opacity:0},{transform:"translateY(-40px) rotate(40deg) scale(1)",opacity:1,offset:.2},{transform:"translateY(-260px) rotate(160deg) scale(.5)",opacity:0}],{duration:1300,easing:"cubic-bezier(.2,.7,.3,1)"}).onfinish=()=>s.remove();}));
update();})();
