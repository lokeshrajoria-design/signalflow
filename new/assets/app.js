/* Skeleton behaviour: language toggle and a generic 7-step replay. */
(function(){
var root=document.documentElement;
var t=document.querySelector("[data-lang-toggle]");
var DICT={en:{back:"\u25c0 Back",next:"Next \u25b6",restart:"Restart",play:"\u25b6 Play",pause:"\u275a\u275a Pause",step:function(c,n){return "STEP "+c+" OF "+n},ref:function(c){return " \u00b7 Reference "+c}},
hi:{back:"\u25c0 \u092a\u0940\u091b\u0947",next:"\u0906\u0917\u0947 \u25b6",restart:"\u092b\u093f\u0930 \u0938\u0947",play:"\u25b6 \u091a\u0932\u093e\u0913",pause:"\u275a\u275a \u0930\u094b\u0915\u094b",step:function(c,n){return "\u091a\u0930\u0923 "+c+" / "+n},ref:function(c){return " \u00b7 \u0938\u0902\u0926\u0930\u094d\u092d "+c}}};
window.sfT=function(k){return DICT[root.dataset.lang==="hi"?"hi":"en"][k]};
function setLang(l){root.dataset.lang=l;root.lang=l;try{localStorage.setItem("lang",l)}catch(x){}
document.querySelectorAll(".back,#rp-back").forEach(function(b){b.innerHTML=sfT("back")});
document.querySelectorAll(".next,#rp-next").forEach(function(b){b.innerHTML=sfT("next")});
document.querySelectorAll(".restart,#rp-restart").forEach(function(b){b.innerHTML=sfT("restart")});
document.dispatchEvent(new Event("sflang"));}
var saved=null;try{saved=localStorage.getItem("lang")}catch(x){}
if(t)t.addEventListener("click",function(e){e.preventDefault();setLang(root.dataset.lang==="hi"?"en":"hi")});
window.addEventListener("DOMContentLoaded",function(){if(saved==="hi")setLang("hi")});
document.querySelectorAll(".pl").forEach(function(c){
var N=+c.dataset.n,tag=c.dataset.tag,cur=1,tm=null;function L(k){var h=document.documentElement.dataset.lang==="hi"&&c.dataset[k+"Hi"];return (h||c.dataset[k]||"").split("|")}
var els=c.querySelectorAll("svg [data-s]"),dots=c.querySelectorAll(".dots button"),pb=c.querySelector(".play");
function draw(){els.forEach(function(e){var ss=e.dataset.s.split(" ").map(Number),on=ss.indexOf(cur)>-1,dn=!on&&Math.max.apply(null,ss)<cur;e.setAttribute("class",on?"on":(dn?"dn":""));});
c.querySelector(".stepno").textContent=sfT("step")(cur,N);c.querySelector(".ttl").textContent=L("t")[cur-1];var bp=c.querySelector(".cap p"),bb=L("b")[cur-1];if(bp&&bb)bp.textContent=bb;
dots.forEach(function(b){var n=+b.dataset.s;b.className=n===cur?"on":(n<cur?"dn":"");});pb.innerHTML=tm?sfT("pause"):sfT("play");}
function go(n){cur=Math.max(1,Math.min(N,n));draw();}
function stop(){if(tm){clearInterval(tm);tm=null;}draw();}
c.querySelector(".next").onclick=function(){stop();go(cur+1)};c.querySelector(".back").onclick=function(){stop();go(cur-1)};c.querySelector(".restart").onclick=function(){stop();go(1)};
pb.onclick=function(){if(tm){stop();return;}if(cur>=N)cur=1;tm=setInterval(function(){if(cur>=N){stop();return;}go(cur+1);},1500);draw();};
dots.forEach(function(b){b.onclick=function(){stop();go(+b.dataset.s)}});
els.forEach(function(e){if(tag==="PART")e.onclick=function(){stop();go(+e.dataset.s)}});
document.addEventListener("sflang",draw);draw();});
var rp=document.getElementById("rp");if(!rp)return;
var F=window.SF_FLOW,cur=1,timer=null,ns="http://www.w3.org/2000/svg",els=[];
var LXD=[150,500,850],LXM=[60,180,300];
if(window.SF_FLOW){var nl=window.SF_FLOW.lanes.length;if(nl===2){LXD=[250,750];LXM=[100,260];}else if(nl===4){LXD=[125,375,625,875];LXM=[45,135,225,315];}}
var steps=F?F.steps:[{f:0,t:1,l:"Message 1"},{f:1,t:0,l:"Message 2"},{f:0,t:1,l:"Message 3"},{f:1,t:2,l:"Message 4"},{f:2,t:1,l:"Message 5"},{f:1,t:0,l:"Message 6"},{f:0,t:2,l:"Message 7"}];
var N=steps.length;
var hd=rp.querySelector("svg.sv-d"),hm=rp.querySelector("svg.sv-m"),HD=110+N*40,HM=100+N*40;
function fixSvg(svg,H,ys){svg.setAttribute("viewBox","0 0 "+svg.viewBox.baseVal.width+" "+H);svg.querySelectorAll("g[stroke-dasharray] line").forEach(function(l){l.setAttribute("y2",H-10)});}
fixSvg(hd,HD);fixSvg(hm,HM);
if(F){[hd,hm].forEach(function(sv){var isd=sv===hd,cx=isd?LXD:LXM,hw=isd?60:(cx.length>3?37:40),H=isd?HD:HM,hy=isd?20:14,bh=isd?42:36,gs=sv.querySelectorAll("g"),hg=gs[0],lg=gs[1],fs=hg.getAttribute("font-size");var h="",l="";F.lanes.forEach(function(n,i){h+='<rect x="'+(cx[i]-hw)+'" y="'+hy+'" width="'+hw*2+'" height="'+bh+'" fill="#0A2A4C" stroke="#EAF4FF" stroke-width="2"/><text x="'+cx[i]+'" y="'+(hy+bh/2+5)+'" text-anchor="middle">'+n+'</text>';l+='<line x1="'+cx[i]+'" y1="'+(hy+bh)+'" x2="'+cx[i]+'" y2="'+(H-10)+'"/>'});hg.innerHTML=h;lg.innerHTML=l;});
rp.querySelector(".top span").textContent=F.top;
rp.querySelector("#rp-dots").innerHTML=steps.map(function(s,i){return '<button data-s="'+(i+1)+'" aria-label="Go to step '+(i+1)+'">'+(i+1)+'</button>'}).join("")}
function mk(g,r,x1,x2,y,k,cls){var d=x2>x1?1:-1,gr=document.createElementNS(ns,"g");
var l=document.createElementNS(ns,"line");l.setAttribute("x1",x1);l.setAttribute("x2",x2-d*k);l.setAttribute("y1",y);l.setAttribute("y2",y);l.setAttribute("class","arr");
var h=document.createElementNS(ns,"polygon");h.setAttribute("points",(x2-d*k)+","+(y-k/2)+" "+x2+","+y+" "+(x2-d*k)+","+(y+k/2));h.setAttribute("fill","currentColor");
var tx=document.createElementNS(ns,"text");tx.setAttribute("x",(x1+x2)/2);tx.setAttribute("y",y-8);tx.setAttribute("text-anchor","middle");tx.setAttribute("class","head-lbl");tx.textContent=r.l;
var dt=document.createElementNS(ns,"circle");dt.setAttribute("r",5);dt.setAttribute("cy",y);dt.setAttribute("class","trav");dt.style.display="none";
gr.appendChild(l);gr.appendChild(h);gr.appendChild(dt);gr.appendChild(tx);g.appendChild(gr);els.push({l:l,h:h,t:tx,dt:dt,x1:x1,x2:x2,y:y,k:k,d:d});}
var g=document.getElementById("arrows"),gm=document.getElementById("arrows-m");
steps.forEach(function(r,i){mk(g,r,LXD[r.f],LXD[r.t],100+i*40,14)});
steps.forEach(function(r,i){mk(gm,r,LXM[r.f],LXM[r.t],90+i*40,12)});
var RM=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches,raf=0,GROW=950;
function place(e,p){var L=Math.abs(e.x2-e.x1),td=L*p,ll=Math.max(0,td-e.k),bd=Math.min(e.k,td),tip=e.x1+e.d*td,base=tip-e.d*bd,y=e.y;
e.l.setAttribute("x2",e.x1+e.d*ll);e.h.setAttribute("points",base+","+(y-e.k/2)+" "+tip+","+y+" "+base+","+(y+e.k/2));
e.dt.setAttribute("cx",tip);e.dt.style.display=(p>0&&p<.97)?"":"none";e.h.style.display=p>0?"":"none";e.l.style.display=p>0?"":"none";}
function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
function settle(){els.forEach(function(e){place(e,1);e.l.classList.remove("moving")})}
function grow(){cancelAnimationFrame(raf);
if(RM){settle();return}
var act=[];els.forEach(function(e,i){var n=i%N+1;if(n===cur){act.push(e);e.l.classList.add("moving");place(e,0)}else{place(e,1);e.l.classList.remove("moving")}});
var t0=performance.now();
raf=requestAnimationFrame(function f2(now){var p=Math.min(1,(now-t0)/GROW),q=ease(p);act.forEach(function(e){place(e,q)});
if(p<1)raf=requestAnimationFrame(f2);else act.forEach(function(e){e.l.classList.remove("moving");place(e,1)})});}
function fade(){if(RM||!document.getElementById("rp-title").animate)return;["rp-step","rp-title","rp-body"].forEach(function(id){document.getElementById(id).animate([{opacity:0,transform:"translateY(4px)"},{opacity:1,transform:"none"}],{duration:380,easing:"ease-out"})})}
function chips(s){var ids=s.terms;if(!ids||!ids.length)return;var hl=document.documentElement.dataset.lang==="hi",out=[];
ids.forEach(function(id){var e=document.getElementById(id),h=e&&e.querySelector("h4");if(!h)return;
var en=h.querySelector(".lang-en"),hn=h.querySelector(".lang-hi"),te=(en||h).textContent.trim(),th=(hn||en||h).textContent.trim(),tx=hl?th:te;
var a=document.createElement("a");a.className="term chip";a.href="#"+id;a.textContent=tx.split(":")[0].trim();a.setAttribute("data-tip-en",te);a.setAttribute("data-tip-hi",th);out.push(a)});
if(!out.length)return;var r=document.createElement("span");r.className="chips";var l=document.createElement("span");l.className="chips-l";l.textContent=hl?"\u0936\u092c\u094d\u0926":"Terms";r.appendChild(l);out.forEach(function(a){r.appendChild(a)});document.getElementById("rp-body").appendChild(r)}
function draw(){els.forEach(function(e,i){var n=i%N+1,c=n===cur?"on":(n<cur?"dn":"");
e.l.setAttribute("class","arr "+c);e.t.setAttribute("class","head-lbl "+c);e.h.style.color=n===cur?"#FFD27A":(n<cur?"#EAF4FF":"#5E86B5");e.h.style.opacity=n>cur?.45:1;});
var s=steps[cur-1],hi=document.documentElement.dataset.lang==="hi"&&s.hi?s.hi:s;
document.getElementById("rp-step").textContent=sfT("step")(cur,N)+(F?"":sfT("ref")(cur));
document.getElementById("rp-title").textContent=F?hi.title:"Step "+cur+" title";
if(F)document.getElementById("rp-body").innerHTML=hi.body+(s.spec?'<span class="specref mono">'+s.spec+'</span>':"");
if(F)chips(s);
document.querySelectorAll("#rp-dots button").forEach(function(b){var n=+b.dataset.s;b.className=n===cur?"on":(n<cur?"dn":"");});
document.getElementById("rp-play").innerHTML=timer?sfT("pause"):sfT("play");}
document.addEventListener("sflang",function(){draw()});
function go(n){var o=cur;cur=Math.max(1,Math.min(N,n));draw();if(cur!==o){grow();fade()}}
function stop(){if(timer){clearInterval(timer);timer=null;}draw();}
document.getElementById("rp-next").onclick=function(){stop();go(cur+1)};
document.getElementById("rp-back").onclick=function(){stop();go(cur-1)};
document.getElementById("rp-restart").onclick=function(){stop();go(1)};
document.getElementById("rp-play").onclick=function(){if(timer){stop();return;}if(cur>=N)cur=1;timer=setInterval(function(){if(cur>=N){stop();return;}go(cur+1);},2200);draw();};
document.querySelectorAll("#rp-dots button").forEach(function(b){b.onclick=function(){stop();go(+b.dataset.s)}});
draw();})();

/* topic book: page turning on phones, scroll-spy on laptops */
(function(){var B=document.getElementById("book");if(!B)return;
var mq=window.matchMedia("(max-width:860px)"),pgs=[].slice.call(B.querySelectorAll(".pg")),N=pgs.length,
cur=document.getElementById("cur"),fill=document.getElementById("fill"),ttl=document.getElementById("ttl"),subs=[].slice.call(document.querySelectorAll(".sub a[data-p]"));
function idx(){if(mq.matches)return Math.round(B.scrollLeft/B.clientWidth);var y=window.scrollY+140,k=0;pgs.forEach(function(p,i){if(p.getBoundingClientRect().top+window.scrollY<=y)k=i});return k}
function upd(){var i=idx();cur.textContent=(i+1)+" / "+N;fill.style.width=((i+1)/N*100)+"%";ttl.textContent=pgs[i].dataset.t;subs.forEach(function(a){a.classList.toggle("on",+a.dataset.p===i)})}
B.addEventListener("scroll",upd);window.addEventListener("scroll",upd);window.addEventListener("resize",upd);
function go(d){var n=Math.max(0,Math.min(N-1,idx()+d));if(mq.matches)B.scrollTo({left:n*B.clientWidth,behavior:"smooth"});else pgs[n].scrollIntoView({behavior:"smooth"})}
document.getElementById("prev").onclick=function(){go(-1)};document.getElementById("next").onclick=function(){go(1)};
document.addEventListener("keydown",function(e){if(!mq.matches)return;if(e.target.closest("input,textarea,button"))return;if(e.key==="ArrowRight")go(1);if(e.key==="ArrowLeft")go(-1)});
var side=document.getElementById("side"),scrim=document.getElementById("scrim");
function toggle(o){side.classList.toggle("open",o);scrim.classList.toggle("show",o)}
document.getElementById("tbtn").onclick=function(){toggle(true)};document.getElementById("sclose").onclick=function(){toggle(false)};scrim.onclick=function(){toggle(false)};
side.addEventListener("click",function(e){if(e.target.closest(".sub a,.st.cur"))toggle(false)});
upd();})();

/* phone menu button */
(function(){var b=document.getElementById("menubtn");if(!b)return;var bar=b.closest(".bar");
b.addEventListener("click",function(){var o=bar.classList.toggle("open");b.setAttribute("aria-expanded",o);b.innerHTML=o?"&times; Close":"&#9776; Menu"});
bar.querySelectorAll("nav a").forEach(function(a){a.addEventListener("click",function(){bar.classList.remove("open");b.setAttribute("aria-expanded","false");b.innerHTML="&#9776; Menu"})});})();

/* theme switch: System / Light / Dark */
(function(){var K="theme",root=document.documentElement,mq=matchMedia("(prefers-color-scheme: light)");
function eff(p){return p==="system"?(mq.matches?"light":"dark"):p}
function apply(p){root.dataset.pref=p;root.dataset.theme=eff(p);document.querySelectorAll("[data-theme-set]").forEach(function(b){var on=b.dataset.themeSet===p;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)})}
document.addEventListener("click",function(e){var b=e.target.closest("[data-theme-set]");if(!b)return;var p=b.dataset.themeSet;try{localStorage.setItem(K,p)}catch(x){}apply(p)});
if(mq.addEventListener)mq.addEventListener("change",function(){if(root.dataset.pref==="system")apply("system")});
apply(root.dataset.pref||"system")})();
