(() => {
const track=document.getElementById('memory-track');if(!track)return;
const prev=document.querySelector('.memory-prev'),next=document.querySelector('.memory-next'),position=document.querySelector('.memory-position');
const photos=[...track.querySelectorAll('.memory-photo')];
function stops(){const max=Math.max(0,track.scrollWidth-track.clientWidth);return [...new Set(photos.map(el=>Math.min(max,Math.max(0,el.offsetLeft-photos[0].offsetLeft))))];}
function current(points){return points.reduce((best,x,i)=>Math.abs(x-track.scrollLeft)<Math.abs(points[best]-track.scrollLeft)?i:best,0);}
function sync(){const points=stops(),i=current(points);prev.disabled=i===0;next.disabled=i===points.length-1;position.textContent=`${i+1} of ${points.length}`;prev.parentElement.hidden=points.length<2;}
function go(delta){const points=stops(),i=Math.min(points.length-1,Math.max(0,current(points)+delta));track.scrollTo({left:points[i],behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}
prev.addEventListener('click',()=>go(-1));next.addEventListener('click',()=>go(1));track.addEventListener('scroll',sync,{passive:true});new ResizeObserver(sync).observe(track);
function reset(){track.scrollTo({left:0,behavior:'instant'});sync();}
window.addEventListener('pageshow',reset);
reset();
})();