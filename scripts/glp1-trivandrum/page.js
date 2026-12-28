(function(){
var TEL="tel:+917356657222",WA="917356657222",w=document.getElementById("w"),h=document.getElementById("h"),u="ft",touched=0;
function hs(c){if(u=="cm")return c+" cm";var i=Math.round(c/2.54);return Math.floor(i/12)+"'"+i%12+'"'}
function bmi(){var m=h.value/100,b=w.value/(m*m);document.getElementById("wo").textContent=w.value+" kg";document.getElementById("ho").textContent=hs(+h.value);
document.getElementById("bv").textContent=b.toFixed(1);document.getElementById("bp").style.left=Math.min(100,Math.max(0,(b-14)/26*100))+"%";
var c=b<18.5?["Below usual range","Below the usual range. A doctor can advise on healthy nutrition."]:b<25?["Healthy range","You’re in the usual range. A doctor can help with energy, metabolism and staying healthy."]:b<30?["Above usual range","Above the usual range. A supervised plan may help. Speak to our doctor."]:["Well above range","Well above the usual range. Medical supervision can make a real difference. Speak to our doctor."];
document.getElementById("bc").textContent=c[0];document.getElementById("bm").textContent=c[1]}
w.oninput=h.oninput=function(){touched=1;bmi()};bmi();
document.querySelectorAll(".seg button").forEach(function(x){x.onclick=function(){u=x.dataset.u;document.querySelectorAll(".seg button").forEach(function(y){y.classList.toggle("on",y===x)});bmi()}});
var main=document.getElementById("leadForm"),dlg=document.getElementById("leadDlg"),via="form";
var f2=document.createElement("form");f2.className="gf";f2.setAttribute("data-clarity-mask","true");f2.noValidate=true;f2.innerHTML=main.innerHTML;["area","target"].forEach(function(n){var e=f2.querySelector("[name="+n+"]");e&&e.remove()});f2.querySelector(".fine").remove();dlg.querySelector(".dlg-form").appendChild(f2);
function wire(f,done){var m=f.querySelector(".fmsg"),b=f.querySelector("button[type=submit]");
f.addEventListener("submit",function(e){e.preventDefault();m.className="fmsg";var d=Object.fromEntries(new FormData(f));var x=[];if(d.target)x.push("Wants to lose: "+d.target);if(d.area)x.push("Area: "+d.area);if(touched)x.push("BMI: "+document.getElementById("bv").textContent+" ("+w.value+" kg, "+h.value+" cm)");var p=d.phone.replace(/\D/g,"");
if(!d.name.trim()||!/^[6-9]\d{9}$/.test(p)||!f.elements.concern.value||!f.elements.consent.checked){m.textContent="Please enter your name, a valid 10-digit mobile number, choose a goal and tick the consent box.";m.className="fmsg err";return}
var l=b.textContent;b.disabled=true;b.textContent="Sending...";
var mode=f===f2?via:"form",L={formType:mode=="form"?"appointment":mode+"-popup",name:d.name.trim(),phone:p,location:"Trivandrum",treatment:"GLP-1 weight loss",regarding:d.concern,message:x.join(" | "),source:(f===f2?"book":"lead")+"-glp1-trivandrum-2",pageUrl:location.href,website:d.website||""};
(mode=="form"?fetch("/api/booking/",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(L)}).then(function(r){if(!r.ok)throw 0;return r.json()}):fetch("/api/"+mode+"-go/?"+new URLSearchParams(Object.assign({n:WA},L)),{keepalive:true,redirect:"manual"})).then(function(r){done(L,r)}).catch(function(){m.innerHTML="Sorry, something went wrong. Please call <a href=\""+TEL+"\">+91 73566 57222</a>.";m.className="fmsg err"}).finally(function(){b.disabled=false;b.textContent=l})})}
function go(x){var a=document.createElement("a");a.href=x;a.style.display="none";document.body.appendChild(a);a.click()}
// /thank-you/ reads this lead: greeting + one Ads/Meta/GA4 conversion per lead
function thanks(L,r){try{sessionStorage.setItem("facelit_lead_id",r.id);sessionStorage.setItem("facelit_lead",JSON.stringify({id:r.id,src:L.source,t:L.treatment,r:L.regarding,loc:L.location,n:L.name.split(/\s+/)[0].slice(0,40)}))}catch(e){}location.href="/thank-you/?src="+L.source}
wire(main,thanks);
wire(f2,function(L,r){if(L.formType=="appointment")return thanks(L,r);var wa=L.formType=="whatsapp-popup";
try{gtag("event",wa?"whatsapp_click":"click_to_call",{clinic_location:"Trivandrum"})}catch(e){}try{fbq("track","Contact",{content_name:"Trivandrum"})}catch(e){}
go(wa?"https://wa.me/"+WA+"?text="+encodeURIComponent("Hi Facelit, I am "+L.name+". I would like to book a GLP-1 weight loss consultation."):TEL)});
var T={form:["Check if GLP-1 is right for you","Share a few details and our team will call you to confirm your consultation slot.","Request My Callback"],whatsapp:["Chat with us on WhatsApp","Share a few details first, then we’ll open WhatsApp for you.","Continue to WhatsApp"],call:["Call our clinic","Share a few details first, then we’ll connect you to call us.","Continue to Call"]};
document.addEventListener("click",function(e){var a=e.target.closest("[data-lead]");if(!a)return;e.preventDefault();via=a.dataset.lead;var t=T[via];
dlg.querySelector(".dlg-title").textContent=t[0];dlg.querySelector(".dlg-sub").textContent=t[1];f2.querySelector("button[type=submit]").textContent=t[2];f2.querySelector(".fmsg").textContent="";dlg.showModal()});
dlg.querySelector(".dlg-x").onclick=function(){dlg.close()};dlg.addEventListener("click",function(e){if(e.target===dlg)dlg.close()});
})();