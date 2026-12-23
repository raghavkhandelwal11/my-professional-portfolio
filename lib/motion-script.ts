/**
 * Runs before first paint.
 * data-motion: off for visitors who asked for less motion, unless they chose otherwise here.
 * data-pin: whether the story has room to be pinned. On phones the address bar changes the
 * height while scrolling, so this is only worked out again when the width changes.
 *
 * It also removes the comment Netlify adds to <head> on the live site (never on previews).
 * React would see HTML it did not write, rebuild the page and lose both attributes.
 */
export const motionScript = `(function(){var d=document.documentElement,m,last;
[].slice.call(document.head.childNodes).forEach(function(n){if(n.nodeType===3&&!n.data.trim()||n.nodeType===8&&/hosted on Netlify/.test(n.data))n.remove()});
try{m=localStorage.getItem("motion")}catch(e){}
if(m!=="on"&&m!=="off")m=matchMedia("(prefers-reduced-motion: reduce)").matches?"off":"on";
d.dataset.motion=m;
function pin(){var w=innerWidth;if(w===last&&w<896)return;last=w;d.toggleAttribute("data-pin",innerHeight>=(w<896?656:544))}
pin();addEventListener("resize",pin)})()`;
