const ads=[
{id:1,title:"آيفون 14 — 128GB",price:1450,city:"جدة",condition:"مستعمل",category:"إلكترونيات",emoji:"📱",date:6,description:"جهاز نظيف، يعمل بشكل ممتاز. توجد خدوش استخدام بسيطة موضحة عند المعاينة."},
{id:2,title:"طاولة قهوة خشبية",price:220,city:"مكة",condition:"مستعمل",category:"أثاث",emoji:"🪑",date:5,description:"طاولة بحالة جيدة ومناسبة لغرفة المعيشة."},
{id:3,title:"لابتوب للعمل والدراسة",price:2800,city:"جدة",condition:"جديد",category:"أجهزة",emoji:"💻",date:4,description:"لابتوب جديد، مناسب للدراسة والعمل المكتبي."},
{id:4,title:"كامري 2018",price:46500,city:"الرياض",condition:"مستعمل",category:"سيارات",emoji:"🚗",date:3,description:"السيارة بحالة جيدة، والفحص متاح للمشتري الجاد."},
{id:5,title:"سماعة لاسلكية",price:180,city:"جدة",condition:"جديد",category:"إلكترونيات",emoji:"🎧",date:2,description:"سماعة جديدة مع علبة الشحن."},
{id:6,title:"مكتب دراسة",price:350,city:"مكة",condition:"مستعمل",category:"أثاث",emoji:"🪵",date:1,description:"مكتب عملي بمقاس مناسب للغرف الصغيرة."}
];
let activeCategory="الكل";
const $=id=>document.getElementById(id);
function render(){
 let list=ads.filter(a=>(activeCategory==="الكل"||a.category===activeCategory)&&a.title.includes($("searchInput").value.trim())&&(!$("cityFilter").value||a.city===$("cityFilter").value)&&(!$("conditionFilter").value||a.condition===$("conditionFilter").value));
 const sort=$("sortSelect").value;if(sort==="low")list.sort((a,b)=>a.price-b.price);else if(sort==="high")list.sort((a,b)=>b.price-a.price);else list.sort((a,b)=>b.date-a.date);
 $("resultCount").textContent=`${list.length} إعلانات`;
 $("cards").innerHTML=list.length?list.map(a=>`<article class="card"><div class="photo" aria-hidden="true">${a.emoji}</div><div class="cardbody"><h3>${a.title}</h3><div class="price">${a.price.toLocaleString("en-US")} ر.س</div><div class="meta"><span>📍 ${a.city}</span><span>${a.condition}</span></div><div class="cardfoot"><button class="details" data-detail="${a.id}">تفاصيل الإعلان</button><button class="fav" aria-label="إضافة للمفضلة" data-fav="${a.id}">♡</button></div></div></article>`).join(""):`<div class="empty">ما لقينا نتائج مطابقة. جرّب تغيير كلمات البحث أو الفلاتر.</div>`;
}
document.querySelectorAll(".cat").forEach(b=>b.addEventListener("click",()=>{document.querySelector(".cat.active")?.classList.remove("active");b.classList.add("active");activeCategory=b.dataset.category;render()}));
["searchInput","cityFilter","conditionFilter","sortSelect"].forEach(id=>$(id).addEventListener("input",render));
$("searchBtn").onclick=render;
$("clearBtn").onclick=()=>{$("searchInput").value="";$("cityFilter").value="";$("conditionFilter").value="";$("sortSelect").value="newest";activeCategory="الكل";document.querySelectorAll(".cat").forEach(b=>b.classList.toggle("active",b.dataset.category==="الكل"));render()};
$("nearbyBtn").onclick=()=>{$("cityFilter").value="جدة";render()};
$("cards").addEventListener("click",e=>{
 const detail=e.target.closest("[data-detail]");if(detail){const a=ads.find(x=>x.id==detail.dataset.detail);$("detailContent").innerHTML=`<div class="photo">${a.emoji}</div><h2 id="detailTitle">${a.title}</h2><div class="price">${a.price.toLocaleString("en-US")} ر.س</div><p>📍 ${a.city} • ${a.condition}</p><p>${a.description}</p><button class="primary" onclick="alert('هذا نموذج تجريبي — لا يتم الاتصال ببائع حقيقي.')">تواصل مع البائع (تجريبي)</button>`;$("detailModal").classList.remove("hidden")}
 const fav=e.target.closest("[data-fav]");if(fav){fav.textContent=fav.textContent==="♡"?"♥":"♡";fav.style.color=fav.textContent==="♥"?"#c33":"inherit"}
});
function openSell(){$("sellModal").classList.remove("hidden")}
$("openSell").onclick=openSell;$("bottomSell").onclick=e=>{e.preventDefault();openSell()};
document.querySelectorAll("[data-close]").forEach(b=>b.onclick=()=>$(b.dataset.close).classList.add("hidden"));
document.querySelectorAll(".modal").forEach(m=>m.addEventListener("click",e=>{if(e.target===m)m.classList.add("hidden")}));
$("sellForm").onsubmit=e=>{e.preventDefault();ads.unshift({id:Date.now(),title:$("newTitle").value,price:Number($("newPrice").value),city:$("newCity").value,condition:$("newCondition").value,category:"أجهزة",emoji:"📦",date:Date.now(),description:"إعلان تجريبي تمت إضافته محلياً."});$("sellModal").classList.add("hidden");$("sellForm").reset();render();alert("تمت إضافة الإعلان إلى هذه المعاينة فقط.")};
render();
