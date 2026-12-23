/** Runs before first paint, so nothing animates for visitors who asked for less motion. */
export const motionScript = `(function(){var m;try{m=localStorage.getItem("motion")}catch(e){}
if(m!=="on"&&m!=="off")m=matchMedia("(prefers-reduced-motion: reduce)").matches?"off":"on";
document.documentElement.dataset.motion=m})()`;
