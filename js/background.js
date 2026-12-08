// Animated constellation background extracted from the original index.html.
export function initBackground() {
  const $ = id => document.getElementById(id);

(()=>{const cv=$("bg"),x=cv.getContext("2d"),rm=matchMedia("(prefers-reduced-motion:reduce)").matches;let W,H,P=[],raf,px=-999,py=-999;
 const init=()=>{const dpr=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);const n=Math.min(70,Math.round(W*H/(W<600?16000:20000)));P=Array.from({length:n},(_,i)=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25,c:i%2?"0,240,255":"160,90,240"}))};
 const frame=()=>{x.clearRect(0,0,W,H);for(const p of P){const dx=p.x-px,dy=p.y-py,d=dx*dx+dy*dy;if(d<14400&&d>1){const f=.6/Math.sqrt(d);p.vx+=dx*f*.02;p.vy+=dy*f*.02}p.vx*=.995;p.vy*=.995;p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;x.fillStyle=`rgba(${p.c},.7)`;x.beginPath();x.arc(p.x,p.y,1.4,0,6.283);x.fill()}
  for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const a=P[i],b=P[j],d=(a.x-b.x)**2+(a.y-b.y)**2;if(d<9000){x.strokeStyle=`rgba(${a.c},${.16*(1-d/9000)})`;x.lineWidth=.6;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}}
  if(!rm)raf=requestAnimationFrame(frame)};
 init();frame();let rt;addEventListener("resize",()=>{clearTimeout(rt);rt=setTimeout(()=>{init();if(rm)frame()},150)});
 addEventListener("pointermove",e=>{px=e.clientX;py=e.clientY},{passive:true});addEventListener("pointerleave",()=>{px=py=-999});addEventListener("touchend",()=>{px=py=-999},{passive:true});
 document.addEventListener("visibilitychange",()=>{if(document.hidden)cancelAnimationFrame(raf);else if(!rm)frame()})})();
}
