/* BMI check; the result goes along with a lead only if the visitor used it */
(function(){
var root=document.getElementById("mf"),g=function(i){return document.getElementById("bmi-"+i)},w=g("w"),h=g("h"),u="ft";
function len(c){if(u==="cm")return c+" cm";var i=Math.round(c/2.54);return Math.floor(i/12)+"′"+i%12+"″"}
function fill(e){e.style.setProperty("--v",(e.value-e.min)/(e.max-e.min)*100+"%")}
function show(){var m=h.value/100,b=w.value/(m*m),c=b<18.5?["Below usual range","Below the usual range. A doctor can advise on healthy nutrition."]:b<23?["Healthy range","You’re in the usual range. A doctor can help with energy, metabolism and staying healthy."]:b<27.5?["Above usual range","Above the usual range. A supervised plan may help. Speak to our doctor."]:["Well above range","Well above the usual range. Medical supervision can make a real difference. Speak to our doctor."];
g("wo").textContent=w.value+" kg";g("ho").textContent=len(+h.value);w.setAttribute("aria-valuetext",w.value+" kg");h.setAttribute("aria-valuetext",len(+h.value));
g("v").textContent=b.toFixed(1);g("p").style.left=Math.min(100,Math.max(0,(b-14)/26*100))+"%";g("c").textContent=c[0];g("m").textContent=c[1];fill(w);fill(h);return b.toFixed(1)+" ("+w.value+" kg, "+h.value+" cm)"}
w.oninput=h.oninput=function(){root.dataset.bmi=show()};show();
[].forEach.call(root.querySelectorAll("[data-u]"),function(b){b.onclick=function(){u=b.dataset.u;[].forEach.call(root.querySelectorAll("[data-u]"),function(x){x.setAttribute("aria-pressed",x===b)});show()}});
})();
