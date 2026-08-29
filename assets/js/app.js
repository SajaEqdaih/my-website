
(function(){
function $(s){return document.querySelector(s)}
function toast(t){var e=document.createElement("div");e.textContent=t;e.style.cssText="position:fixed;top:18px;left:50%;transform:translateX(-50%);z-index:9999;background:white;border:1px solid #abefc6;padding:11px 15px;border-radius:12px;box-shadow:0 15px 40px rgba(0,0,0,.15);font-weight:bold;font-size:12px";document.body.appendChild(e);setTimeout(function(){e.remove()},2400)}
window.toast=toast;
var role=document.body.getAttribute("data-role")||"guest";
var safeStore={get:function(k,d){try{return JSON.parse(localStorage.getItem(k)||JSON.stringify(d))}catch(e){return d}},set:function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
document.addEventListener("click",function(e){
 var save=e.target.closest("[data-save]"); if(save){var a=safeStore.get("saved",[]),id=save.getAttribute("data-save");if(a.indexOf(id)<0)a.push(id);safeStore.set("saved",a);toast("تم حفظ العرض")}
 var join=e.target.closest("[data-join]"); if(join){var j=safeStore.get("joined",[]),jid=join.getAttribute("data-join");if(j.indexOf(jid)<0)j.push(jid);safeStore.set("joined",j);toast("تم إرسال طلب الانضمام")}
 var proof=e.target.closest("[data-proof]"); if(proof){var u=prompt("أدخل رابط إثبات التسليم:");if(u)toast("تم إرسال الإثبات للمراجعة")}
});
var cfg={
 guest:["مرحبًا! أنا مساعد مَدى. أقدر أساعدك في اكتشاف التجارب والفرص في عُمان.",["فرص في مسقط","كيف أسجل؟","إضافة نشاط تجاري"]],
 influencer:["أهلًا! أساعدك في العروض والطلبات والتسليم.",["حالة طلباتي","رفع إثبات","فرص مناسبة"]],
 business:["أهلًا! أساعدك في العروض والمتقدمين والتحليلات.",["إنشاء عرض","المتقدمون","أداء العروض"]],
 admin:["أهلًا! أساعدك في إدارة المنصة.",["فرص للمراجعة","شكاوى مفتوحة","طلبات توثيق"]],
 owner:["أهلًا مالك المنصة. أساعدك في القرار السريع.",["نشاط المنصة","أعلى مشكلة","أكثر المدن نشاطًا"]]
};
var c=cfg[role]||cfg.guest,box=document.createElement("div");
box.innerHTML='<button class="assistbtn" id="assistOpen">💬</button><aside class="assistant hidden" id="assistPanel"><div class="ahead"><strong>مساعد مَدى</strong><button class="btn light" id="assistClose" style="min-height:32px;padding:0 9px">×</button></div><div class="abody" id="assistBody"><div class="msg bot">'+c[0]+'</div><div class="quick">'+c[1].map(function(q){return '<button class="q" data-q="'+q+'">'+q+'</button>'}).join("")+'</div></div><div class="ainput"><input id="assistInput" placeholder="اكتب سؤالك..."><button id="assistSend">➤</button></div></aside>';
document.body.appendChild(box);
$("#assistOpen").onclick=function(){$("#assistPanel").classList.toggle("hidden")};
$("#assistClose").onclick=function(){$("#assistPanel").classList.add("hidden")};
function answer(q){var a="أقدر أوصلك للصفحة أو المعلومة المناسبة.";if(q.indexOf("مسقط")>=0)a="يوجد فرص في بوشر والسيب ومطرح، من مطاعم ومقاهي وفعاليات.";else if(q.indexOf("أسجل")>=0)a="يمكنك إنشاء حساب سريع باستخدام الاسم ورقم الجوال أو البريد.";else if(q.indexOf("عرض")>=0)a="صاحب العمل يستطيع إضافة تفاصيل التجربة والقواعد والمتطلبات والمقاعد والموعد.";else if(q.indexOf("حالة")>=0)a="الحالة تمر من تقديم إلى مراجعة ثم قبول وتنفيذ وتسليم.";else if(q.indexOf("إثبات")>=0)a="من صفحة تعاوناتي اضغط رفع إثبات وأضف الرابط.";else if(q.indexOf("متقدم")>=0)a="تظهر بيانات المؤثر، المتابعون، التفاعل وTrust Score.";else if(q.indexOf("شكاوى")>=0)a="يوجد نموذج شكاوى وحالات دعم داخل لوحة الإدارة.";else if(q.indexOf("المدن")>=0)a="البيانات التجريبية تركز على مسقط وصلالة وصحار ونزوى.";var b=$("#assistBody");b.insertAdjacentHTML("beforeend",'<div class="msg user">'+q+'</div><div class="msg bot">'+a+'</div>');b.scrollTop=b.scrollHeight}
document.addEventListener("click",function(e){var q=e.target.closest("[data-q]");if(q)answer(q.getAttribute("data-q"))});
$("#assistSend").onclick=function(){var i=$("#assistInput");if(i.value.trim()){answer(i.value.trim());i.value=""}};

var currentTheme="light";try{currentTheme=localStorage.getItem("madaTheme")||"light"}catch(e){}
document.body.setAttribute("data-theme",currentTheme);
var themeBtn=document.createElement("button");themeBtn.className="theme-toggle";themeBtn.setAttribute("aria-label","تبديل الثيم");themeBtn.textContent=currentTheme==="dark"?"☀":"☾";document.body.appendChild(themeBtn);
themeBtn.onclick=function(){var next=document.body.getAttribute("data-theme")==="dark"?"light":"dark";document.body.setAttribute("data-theme",next);themeBtn.textContent=next==="dark"?"☀":"☾";try{localStorage.setItem("madaTheme",next)}catch(e){}};

var filterButtons=document.querySelectorAll("[data-offer-filter]"),myCards=document.querySelectorAll(".my-offer-card"),emptyState=document.getElementById("myOffersEmpty");
if(filterButtons.length){filterButtons.forEach(function(btn){btn.addEventListener("click",function(){filterButtons.forEach(function(b){b.classList.remove("active")});btn.classList.add("active");var f=btn.getAttribute("data-offer-filter"),visible=0;myCards.forEach(function(card){var show=f==="all"||card.getAttribute("data-status")===f;card.classList.toggle("hidden",!show);if(show)visible++});if(emptyState)emptyState.classList.toggle("hidden",visible!==0)})})}

})();
