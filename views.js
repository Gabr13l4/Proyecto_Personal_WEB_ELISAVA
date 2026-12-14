/* Two views: the story (learn) and the tools. Anything inside #tools opens the tools view. */
(()=>{const hub=document.getElementById("tools");if(!hub)return;
const inTools=id=>{if(!id)return false;const el=document.getElementById(id);return !!el&&(el===hub||hub.contains(el));};
let current=null;
const setView=(tools,{scrollTop}={})=>{const v=tools?"tools":"learn";
  if(current!==v){current=v;document.body.dataset.view=v;hub.hidden=!tools;
    document.querySelectorAll(".menu-item.is-tools").forEach(li=>li.classList.toggle("is-current",tools));
    requestAnimationFrame(()=>dispatchEvent(new Event("resize")));
    if(scrollTop)scrollTo({top:0,behavior:"instant"});}};
document.addEventListener("click",e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const id=a.getAttribute("href").slice(1);
  const t=inTools(id);const was=current;setView(t);
  if(id==="tools"||(id==="top"&&was!==current)){e.preventDefault();e.stopImmediatePropagation();history.pushState(null,"","#"+id);const up=()=>scrollTo({top:0,behavior:"instant"});up();setTimeout(up,60);}},true);
const route=()=>{const id=location.hash.slice(1);const t=inTools(id);setView(t);
  if(id&&id!=="tools"&&id!=="top"){const el=document.getElementById(id);el&&requestAnimationFrame(()=>el.scrollIntoView());}else if(id==="tools")scrollTo({top:0,behavior:"instant"});};
addEventListener("hashchange",route);addEventListener("popstate",route);
route();})();
