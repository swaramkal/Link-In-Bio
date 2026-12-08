import { SITE_CONFIG } from './config.js';

/* ===== SITE_CONFIG: edit everything here ===== */
const C=SITE_CONFIG,$=id=>document.getElementById(id);
const T=(id,v)=>{$(id).textContent=String(v).replace(/[<>]/g,"")};
T("nm",C.name);T("un",C.username);T("role",C.title);T("bio",C.bio);T("loc",C.location);T("yr",new Date().getFullYear());
T("avail",C.availability.enabled?C.availability.label:C.availability.offLabel);
if(!C.availability.enabled)$("dot").classList.add("off");
$("mono").textContent=C.name.split(/\s+/).map(w=>w[0]).join("").slice(0,2).toUpperCase();
if(C.photo){const im=new Image();im.alt="";im.onload=()=>{$("mono").replaceWith(im)};im.src=C.photo}
/* toast */
let tt;const toast=m=>{const t=$("toast");t.textContent=m;t.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>t.classList.remove("on"),2400)};
const buzz=()=>navigator.vibrate&&navigator.vibrate(18);
/* greeting + clock */
const h=+new Intl.DateTimeFormat("en-GB",{hour:"numeric",hour12:false}).format(new Date())%24;
$("greet").textContent=h<5?"Welcome to my digital space":h<12?"Good Morning":h<17?"Good Afternoon":h<22?"Good Evening":"Welcome to my digital space";
const cf=new Intl.DateTimeFormat("en-GB",{timeZone:C.timezone,hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false});
const tick=()=>{$("clock").textContent="VSKP · IST · "+cf.format(new Date())};tick();setInterval(()=>{if(!document.hidden)tick()},1000);
/* UTM */
const withUtm=u=>{const x=new URL(u);for(const k in C.utm)if(!x.searchParams.has(k))x.searchParams.set(k,C.utm[k]);return x.href};
$("adz").href=withUtm($("adz").href);
/* clipboard */
async function copy(t){try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(t)}else throw 0}catch(e){const a=document.createElement("textarea");a.value=t;a.setAttribute("readonly","");a.style.cssText="position:fixed;opacity:0";document.body.appendChild(a);a.select();let ok=false;try{ok=document.execCommand("copy")}catch(_){}a.remove();if(!ok)return false}return true}
const doCopy=async()=>{buzz();toast(await copy(C.url)?"Profile link copied.":"Copy failed. Long-press the URL bar instead.")};
const doShare=async()=>{buzz();if(navigator.share){try{await navigator.share({title:C.name+" | Digital Identity",text:"Explore "+C.name+"'s personal digital identity.",url:C.url})}catch(e){}}else doCopy()};
$("bCopy").onclick=doCopy;$("bShare").onclick=doShare;$("qCopy").onclick=doCopy;$("qShare").onclick=doShare;
/* email */
const mail=$("mail");
if(C.contactEmail&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(C.contactEmail)){mail.href="mailto:"+C.contactEmail;mail.removeAttribute("role");T("mailSub",C.contactEmail)}
else mail.onclick=e=>{e.preventDefault();toast("Email address will be available soon.")};
/* QR encoder: version 3, level L, byte mode (up to 53 characters) */
function qr(text){const N=29,by=[...new TextEncoder().encode(text)];if(by.length>53)return null;
 const bits=[],put=(v,n)=>{for(let i=n-1;i>=0;i--)bits.push(v>>i&1)};put(4,4);put(by.length,8);by.forEach(b=>put(b,8));put(0,Math.min(4,440-bits.length));while(bits.length%8)bits.push(0);
 const d=[];for(let i=0;i<bits.length;i+=8)d.push(parseInt(bits.slice(i,i+8).join(""),2));for(let p=236;d.length<55;p^=253)d.push(p);
 const ex=[],lg=[];let x=1;for(let i=0;i<255;i++){ex[i]=x;lg[x]=i;x<<=1;if(x&256)x^=285}
 const mu=(a,b)=>a&&b?ex[(lg[a]+lg[b])%255]:0;let g=[1];for(let i=0;i<15;i++){const n=Array(g.length+1).fill(0);g.forEach((c,j)=>{n[j]^=c;n[j+1]^=mu(c,ex[i])});g=n}
 const r=Array(15).fill(0);d.forEach(v=>{const f=v^r.shift();r.push(0);g.slice(1).forEach((c,j)=>r[j]^=mu(c,f))});
 const all=[];d.concat(r).forEach(b=>put2(b));function put2(b){for(let i=7;i>=0;i--)all.push(b>>i&1)}for(let i=0;i<7;i++)all.push(0);
 const m=Array.from({length:N},()=>Array(N).fill(0)),f=Array.from({length:N},()=>Array(N).fill(0)),S=(r,c,v)=>{if(r>=0&&c>=0&&r<N&&c<N){m[r][c]=v?1:0;f[r][c]=1}};
 const fi=(r0,c0)=>{for(let a=-1;a<=7;a++)for(let b=-1;b<=7;b++)S(r0+a,c0+b,a>=0&&a<=6&&b>=0&&b<=6&&(a%6==0||b%6==0||a>=2&&a<=4&&b>=2&&b<=4))};fi(0,0);fi(0,N-7);fi(N-7,0);
 for(let i=8;i<N-8;i++){S(6,i,i%2==0);S(i,6,i%2==0)}for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)S(22+a,22+b,Math.max(Math.abs(a),Math.abs(b))!=1);
 for(let i=0;i<9;i++){f[8][i]=f[i][8]=1}for(let i=0;i<8;i++){f[8][N-1-i]=f[N-1-i][8]=1}S(21,8,1);
 let k=0,up=1;for(let c=N-1;c>0;c-=2){if(c==6)c--;for(let i=0;i<N;i++){const r=up?N-1-i:i;for(let j=0;j<2;j++){const cc=c-j;if(!f[r][cc])m[r][cc]=all[k++]||0}}up^=1}
 const mk=[(r,c)=>(r+c)%2==0,(r)=>r%2==0,(r,c)=>c%3==0,(r,c)=>(r+c)%3==0,(r,c)=>(r>>1)+(c/3|0)&1^1,(r,c)=>r*c%2+r*c%3==0,(r,c)=>(r*c%2+r*c%3)%2==0,(r,c)=>((r+c)%2+r*c%3)%2==0];
 const build=n=>{const q=m.map(a=>a.slice()),s=(r,c,v)=>{q[r][c]=v};for(let r=0;r<N;r++)for(let c=0;c<N;c++)if(!f[r][c]&&mk[n](r,c))q[r][c]^=1;
  const dd=8|n;let v=dd<<10;for(let i=14;i>=10;i--)if(v>>i&1)v^=0x537<<(i-10);const fb=((dd<<10)|v)^0x5412,B=i=>fb>>i&1;
  for(let i=0;i<=5;i++)s(i,8,B(i));s(7,8,B(6));s(8,8,B(7));s(8,7,B(8));for(let i=9;i<15;i++)s(8,14-i,B(i));
  for(let i=0;i<8;i++)s(8,N-1-i,B(i));for(let i=8;i<15;i++)s(N-15+i,8,B(i));return q};
 const pen=q=>{let p=0;for(let a=0;a<N;a++)for(const t of[0,1]){let run=1;for(let b=1;b<N;b++){const x=t?q[b][a]:q[a][b],y=t?q[b-1][a]:q[a][b-1];if(x==y){run++;if(run==5)p+=3;else if(run>5)p++}else run=1}}return p};
 let best,bp=1e9;for(let n=0;n<8;n++){const q=build(n),p=pen(q);if(p<bp){bp=p;best=q}}return best}
function drawQR(){const q=qr(C.url),cv=$("qc");if(!q){$("qc").parentNode.textContent="URL too long for QR.";return}
 const z=8,Q=4,n=q.length+Q*2;cv.width=cv.height=n*z;const x=cv.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,n*z,n*z);x.fillStyle="#000";q.forEach((row,r)=>row.forEach((v,c)=>{if(v)x.fillRect((c+Q)*z,(r+Q)*z,z,z)}))}
/* modal */
const dlg=$("qrd");let open=false;
const openQ=()=>{if(!$("qc").width||$("qc").width==300)drawQR();if(dlg.showModal)dlg.showModal();else dlg.setAttribute("open","");document.body.classList.add("lock");open=true;history.pushState({qr:1},"")};
const closeQ=()=>{if(!open)return;open=false;if(dlg.close)dlg.close();else dlg.removeAttribute("open");document.body.classList.remove("lock")};
$("bQr").onclick=openQ;$("qClose").onclick=()=>{if(history.state&&history.state.qr)history.back();else closeQ()};
dlg.addEventListener("cancel",e=>{e.preventDefault();$("qClose").click()});dlg.addEventListener("click",e=>{if(e.target===dlg)$("qClose").click()});
addEventListener("popstate",closeQ);
/* Instagram in-app banner */
const ua=navigator.userAgent,isIG=/Instagram/i.test(ua),isAnd=/Android/i.test(ua),isIOS=/iPhone|iPad|iPod/i.test(ua);
if(isIG&&!sessionStorage.getItem("igx")){$("ig").classList.add("on");
 $("igGo").onclick=()=>{if(isAnd){const u=new URL(C.url);location.href="intent://"+u.host+u.pathname+"#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url="+encodeURIComponent(C.url)+";end"}
  else if(isIOS){toast("Tap the ••• menu, then choose Open in Safari.")}else window.open(C.url,"_blank","noopener")};
 $("igX").onclick=()=>{$("ig").classList.remove("on");try{sessionStorage.setItem("igx","1")}catch(e){}}}
/* easter egg */
let clicks=0,ct;$("av").onclick=()=>{clicks++;clearTimeout(ct);ct=setTimeout(()=>clicks=0,900);if(clicks>=3){clicks=0;const e=$("egg");e.textContent="Thanks for visiting my digital space!";e.classList.remove("on");void e.offsetWidth;e.classList.add("on")}};
$("bTop").onclick=()=>scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"});
/* desktop tilt */
if(matchMedia("(hover:hover) and (pointer:fine)").matches&&!matchMedia("(prefers-reduced-motion:reduce)").matches)document.querySelectorAll(".link").forEach(l=>{l.addEventListener("pointermove",e=>{const b=l.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;l.style.transform=`perspective(600px) translateY(-2px) rotateX(${-y*5}deg) rotateY(${x*6}deg)`});l.addEventListener("pointerleave",()=>l.style.transform="")});

// Initialize the background animation from its own module.

import('./background.js').then(({ initBackground }) => initBackground());
