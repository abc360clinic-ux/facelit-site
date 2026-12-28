(function(){
var root=document.getElementById("mf"),$=function(s,r){return (r||root).querySelector(s)},all=function(s,r){return [].slice.call((r||root).querySelectorAll(s))};
var smooth=matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth",dlg=$("#mf-dlg"),popup=$("form",dlg),main=$("#book form"),BASE=root.dataset.base;
/* lead forms: step 1 concern, step 2 contact details; site.js then sends them */
function picked(f){return f.querySelector("[name=regarding]:checked")}
function treat(f,t){f.elements.treatment.value=t||BASE}
function step(f,n){var c=picked(f),t=f.elements.treatment.value;if(!c)n=1;f.classList.toggle("two",n===2);if(c)$(".picked span",f).textContent=f.note||(t!==BASE?t:c.value);$(".fmsg",f).textContent=""}
/* everything beyond name, phone and concern goes into the lead's message */
function details(f){var E=f.elements,b=root.dataset.bmi;return [f.note?"Concerns: "+f.note:"",E.target&&E.target.value?"Wants to lose: "+E.target.value:"",E.area&&E.area.value.trim()?"Area: "+E.area.value.trim():"",b?"BMI: "+b:""].filter(Boolean).join(" | ")}
function wire(f){var m=$(".fmsg",f),E=f.elements;
function next(){if(!picked(f)){m.textContent="Please select a concern.";return}step(f,2);E.name.focus({preventScroll:f===main})}
all(".opt",f).forEach(function(o){o.addEventListener("click",function(e){if(e.target.tagName==="INPUT"&&e.detail>0){treat(f);f.note="";setTimeout(next,160)}})});
$("[data-next]",f).onclick=next;
$("[data-back]",f).onclick=function(){treat(f);f.note="";step(f,1);picked(f).focus({preventScroll:true})};
f.addEventListener("input",function(e){e.target.removeAttribute("aria-invalid")});
f.addEventListener("submit",function(e){
function stop(){e.preventDefault();e.stopImmediatePropagation()}
if(f.dataset.submitting==="1")return;
if(!f.classList.contains("two")){stop();return next()}
var name=E.name.value.trim(),d=E.phone.value.replace(/\D/g,""),ok=d.length>=10&&d.length<=13;
E.name.setAttribute("aria-invalid",!name);E.phone.setAttribute("aria-invalid",!ok);
if(!name||!ok||!E.consent.checked){stop();m.textContent=!name?"Please enter your name.":!ok?"Please enter a valid mobile number.":"Please tick the consent box.";(!name?E.name:!ok?E.phone:E.consent).focus();return}
var h=E.message;if(!h){h=document.createElement("input");h.type="hidden";h.name="message";f.appendChild(h)}
h.value=details(f);
},true)}
wire(main);wire(popup);
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("[data-mf-open]");if(!a)return;
if(!dlg.showModal){main.scrollIntoView();return}
var c=a.dataset.concern||"";treat(popup,a.dataset.treat);popup.note="";popup.dataset.submitting="0";
if("tags" in a.dataset){var on=all(".tags [aria-pressed=true]"),u=on.map(function(x){return x.dataset.tag}).filter(function(x,i,s){return s.indexOf(x)===i});
if(on.length){c=u.length===1?u[0]:"Not sure, need a doctor’s advice";popup.note=on.map(function(x){return x.textContent.replace("?","")}).join(", ")}}
if(c)all("[name=regarding]",popup).forEach(function(r){r.checked=r.value===c});
step(popup,2);dlg.showModal();dlg.scrollTop=0});
$(".x",dlg).onclick=function(){dlg.close()};dlg.addEventListener("click",function(e){if(e.target===dlg)dlg.close()});
/* concern tags, comparison switch */
all(".tags button").forEach(function(b){b.onclick=function(){b.setAttribute("aria-pressed",b.getAttribute("aria-pressed")!=="true")}});
all(".seg button").forEach(function(b){b.onclick=function(){$(".vs").dataset.side=b.dataset.side;all(".seg button").forEach(function(x){x.setAttribute("aria-pressed",x===b)})}});
/* treatments: pages of 2 (phones) or 4, with dots, arrows and a count */
(function(){var s=document.getElementById("mf-treat");if(!s)return;var li=[].slice.call(s.children),dots=$(".tdots"),count=$(".tcount"),ar=all("[data-tgo]"),per=0,pages=0,cur=-1;
function go(i){s.scrollTo({left:li[i*per].offsetLeft-li[0].offsetLeft,behavior:smooth})}
function show(){var i=Math.min(pages-1,Math.round(s.scrollLeft/((li[1].offsetLeft-li[0].offsetLeft)*per)));if(i===cur)return;cur=i;
[].forEach.call(dots.children,function(d,n){n===i?d.setAttribute("aria-current","true"):d.removeAttribute("aria-current")});ar[0].disabled=!i;ar[1].disabled=i===pages-1;
count.textContent="Showing "+(i*per+1)+"–"+Math.min(li.length,(i+1)*per)+" of "+li.length+" treatments"}
function setup(){var n=matchMedia("(min-width:768px)").matches?4:2;if(n===per)return;per=n;pages=Math.ceil(li.length/per);cur=-1;dots.innerHTML="";
for(var i=0;i<pages;i++)(function(i){var d=document.createElement("button");d.type="button";d.setAttribute("aria-label","Treatments "+(i*per+1)+" to "+Math.min(li.length,(i+1)*per));d.onclick=function(){go(i)};dots.appendChild(d)})(i);s.scrollLeft=0;show()}
ar.forEach(function(b){b.onclick=function(){go(Math.max(0,Math.min(pages-1,cur+ +b.dataset.tgo)))}});s.addEventListener("scroll",show,{passive:true});addEventListener("resize",setup);setup()})();
/* sliders */
all("[data-slide]").forEach(function(b){b.onclick=function(){var s=document.getElementById(b.dataset.slide);s.scrollBy({left:b.dataset.dir*(s.firstElementChild.offsetWidth+18),behavior:smooth})}});
all("[data-jump]").forEach(function(j){var s=document.getElementById(j.dataset.jump),bs=all("button",j),lock=0,tm;
function mark(i){bs.forEach(function(b,n){b.setAttribute("aria-pressed",n===i)});j.scrollTo({left:bs[i].offsetLeft-20,behavior:smooth})}
bs.forEach(function(b,i){b.onclick=function(){lock=Date.now()+900;mark(i);s.scrollTo({left:s.children[i].offsetLeft-s.children[0].offsetLeft,behavior:smooth})}});
s.addEventListener("scroll",function(){clearTimeout(tm);tm=setTimeout(function(){if(Date.now()<lock)return;var w=s.children[1].offsetLeft-s.children[0].offsetLeft,i=Math.min(bs.length-1,Math.round(s.scrollLeft/w));if(bs[i].getAttribute("aria-pressed")!=="true")mark(i)},90)},{passive:true})});
/* Instagram and Google Maps load only when they are about to be seen */
var fr=all("iframe[data-src]");function load(f){f.src=f.dataset.src;f.removeAttribute("data-src")}
if(!("IntersectionObserver" in window))fr.forEach(load);else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){load(e.target);io.unobserve(e.target)}})},{rootMargin:"300px 150px"});fr.forEach(function(f){io.observe(f)})}
})();
