/* Hashimoto's glossary: body + lab/pharmacy scenes with numbered pins (same pattern as the celiac glossary) */
(()=>{const root=document.querySelector("#hashi-glossary");if(!root)return;
const cats={body:"BODY & THYROID",tests:"TESTS",meds:"MEDICATION"};
const terms=[
["body",31,47.9,"body","Thyroid","A small, butterfly-shaped gland at the front of the neck. Its hormones set the pace of the body: energy, temperature, heart rate, digestion and mood."],
["body",91.3,30.2,"body","Hypothyroidism","An underactive thyroid that makes too little hormone. It can cause tiredness, feeling cold, weight gain, dry skin, constipation, low mood and slow thinking."],
["body",60,44.6,"body","Hashimoto’s thyroiditis","An autoimmune condition: the immune system attacks the thyroid and slowly damages it. It is the most common cause of hypothyroidism in many countries."],
["body",94.8,93.3,"body","Goiter","A swelling of the thyroid gland that can show as a lump at the front of the neck, just below the Adam’s apple. Some people with Hashimoto’s have one, many don’t."],
["body",67.7,16.7,"body","Brain fog","Trouble concentrating, finding words or remembering things. It is common with an underactive thyroid and often eases once the dose is right."],
["body",66.1,66.7,"body","Hashitoxicosis","A short early phase when the damaged thyroid leaks stored hormone. For a while it can feel like an overactive thyroid: racing heart, anxiety, poor sleep."],
["body",43.5,19.6,"body","Pituitary gland","A pea-sized gland at the base of the brain. It sends TSH to tell the thyroid how much hormone to make."],
["lab",15.6,38.8,"tests","TSH","Thyroid-stimulating hormone, usually the first test. A high TSH means the pituitary is pushing hard because the thyroid is making too little."],
["lab",24.7,38.8,"tests","Free T4 (FT4)","The main hormone the thyroid makes, measured as the part that is free in the blood and ready to use."],
["lab",33.7,38.8,"tests","Free T3 (FT3)","The active form of thyroid hormone. The body makes most of it by converting T4 in the tissues."],
["lab",46.1,25,"tests","TPO antibodies","Antibodies against thyroid peroxidase, an enzyme in the thyroid. They are raised in most people with Hashimoto’s and point to an autoimmune cause."],
["lab",66.1,25,"tests","Tg antibodies","Antibodies against thyroglobulin, a protein in the thyroid. Sometimes raised in Hashimoto’s, usually checked less often than TPO."],
["lab",95.2,27.1,"meds","Levothyroxine","A synthetic form of T4 and the usual treatment. A daily tablet replaces the hormone the thyroid can no longer make."],
["lab",96.5,55.8,"meds","Empty stomach","Levothyroxine is absorbed best with water, 30 to 60 minutes before breakfast. Coffee, calcium, iron and soy can lower absorption, so keep them apart."],
["lab",70.6,57.5,"meds","Dose adjustment","After a change in dose, TSH is usually checked again in about 6 to 8 weeks, because the body needs time to settle."]];
const card=root.querySelector("#hg-card"),scenes=root.querySelector(".gl-scenes"),$=id=>root.querySelector(id);
const pins=terms.map(([scene,x,y,cat,t],i)=>{const b=document.createElement("button");b.type="button";b.className="gl-pin";b.style.left=x+"%";b.style.top=y+"%";b.textContent=i+1;b.setAttribute("aria-label",`${i+1}. ${t}`);b.addEventListener("click",()=>show(i,true));root.querySelector(`.gl-scene[data-scene="${scene}"]`).append(b);return b;});
let cur=0;
function show(i,user){cur=(i+terms.length)%terms.length;const [scene,,,cat,t,d]=terms[cur];
  $("#hg-num").textContent=cur+1;$("#hg-cat").textContent=cats[cat];$("#hg-term").textContent=t;$("#hg-def").textContent=d;$("#hg-count").textContent=`${cur+1} / ${terms.length}`;
  card.dataset.cat=cat;pins.forEach((p,k)=>{p.classList.toggle("is-active",k===cur);p.setAttribute("aria-pressed",String(k===cur));});
  const mobile=matchMedia("(max-width:760px)").matches,anchor=mobile?root.querySelector(`.gl-scene[data-scene="${scene}"]`):scenes;
  if(anchor.nextElementSibling!==card)anchor.after(card);
  if(user){card.classList.remove("is-pop");void card.offsetWidth;card.classList.add("is-pop");if(mobile)card.scrollIntoView({block:"nearest",behavior:"smooth"});}}
const allBody=root.querySelector("#hg-all-body");
if(allBody){allBody.innerHTML=Object.keys(cats).map(c=>`<section class="gl-group"><h5>${cats[c]}</h5><dl>${terms.map((t,i)=>t[3]===c?`<div><dt><button type="button" class="gl-jump" data-i="${i}" title="Show on the illustration"><span>${i+1}</span>${t[4]}</button></dt><dd>${t[5]}</dd></div>`:"").join("")}</dl></section>`).join("");
  allBody.addEventListener("click",e=>{const b=e.target.closest(".gl-jump");if(!b)return;show(+b.dataset.i,false);root.querySelector(`.gl-scene[data-scene="${terms[+b.dataset.i][0]}"]`).scrollIntoView({behavior:"smooth",block:"center"});});}
$("#hg-prev").addEventListener("click",()=>show(cur-1,true));$("#hg-next").addEventListener("click",()=>show(cur+1,true));
show(0,false);})();
