const ads=[
{id:1,title:"تويوتا كامري 2022",price:95000,city:"الرياض",condition:"مستعمل",category:"سيارات",image:"/haraj/camry.webp",posted:"منذ يوم",desc:"سيارة بحالة ممتازة، صور توضيحية ضمن نموذج المشروع. الفحص متاح للمشتري الجاد."},
{id:2,title:"iPhone 15 Pro – 256GB",price:4200,city:"الدمام",condition:"جديد",category:"جوالات",image:"/haraj/iphone.webp",posted:"منذ 7 ساعات",desc:"هاتف جديد بسعة 256GB. تفاصيل المنتج والسعر والموقع ظاهرة لتسهيل المقارنة."},
{id:3,title:"كنبة زاوية فاخرة",price:2200,city:"جدة",condition:"مستعمل",category:"أثاث",image:"/haraj/sofa.webp",posted:"منذ 5 ساعات",desc:"كنبة زاوية بتصميم معاصر، بحالة جيدة. الصورة تمثل المنتج في النموذج التجريبي."},
{id:4,title:"بلايستيشن 5 (PS5)",price:1650,city:"الرياض",condition:"مستعمل",category:"أجهزة",image:"/haraj/ps5.webp",posted:"منذ ساعتين",desc:"جهاز ألعاب منزلي مع يد تحكم. الإعلان تجريبي ولا يمثل بائعاً حقيقياً."}
];
let activeCategory="الكل",pendingFilters={city:"",min:"",max:"",condition:""};
const $=id=>document.getElementById(id);
function showToast(message){const t=$("toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function render(){
 const q=$("searchInput").value.trim().toLowerCase();
 let list=ads.filter(a=>(activeCategory==="الكل"||a.category===activeCategory)&&(!q||(a.title+" "+a.category+" "+a.city).toLowerCase().includes(q))&&(!pendingFilters.city||a.city===pendingFilters.city)&&(!pendingFilters.condition||a.condition===pendingFilters.condition)&&(!pendingFilters.min||a.price>=Number(pendingFilters.min))&&(!pendingFilters.max||a.price<=Number(pendingFilters.max)));
 const sort=$("sortSelect").value;if(sort==="low")list.sort((a,b)=>a.price-b.price);else if(sort==="high")list.sort((a,b)=>b.price-a.price);else list.sort((a,b)=>b.id-a.id);
 $("resultCount").textContent=`${list.length} إعلانات تجريبية`;
 $("listingGrid").innerHTML=list.length?list.map(a=>`<article class="listing-card"><div class="listing-photo"><img src="${a.image}" alt="صورة ${a.title}" loading="lazy" onerror="this.onerror=null;this.src='https://placehold.co/600x400/e9eef5/526176?text=Product+Image'"><span class="condition-badge ${a.condition==="مستعمل"?"used":""}">${a.condition}</span><button class="favorite" data-fav="${a.id}" aria-label="إضافة إلى المفضلة">♡</button></div><div class="listing-body"><h3 class="listing-title">${a.title}</h3><div class="listing-price">${a.price.toLocaleString("en-US")} ر.س</div><div class="listing-meta"><span>⌖ ${a.city}</span><span>◷ ${a.posted}</span></div><div class="card-action"><button class="details-link" data-details="${a.id}">عرض التفاصيل ←</button><span class="posted">إعلان تجريبي</span></div></div></article>`).join(""):`<div class="empty-state">ما لقينا نتائج مطابقة. جرّب تغيير كلمات البحث أو إعادة تعيين الفلاتر.</div>`;
}
$("searchForm").addEventListener("submit",e=>{e.preventDefault();render();$("listings").scrollIntoView({behavior:"smooth"})});
document.querySelectorAll("[data-quick]").forEach(b=>b.addEventListener("click",()=>{$("searchInput").value=b.dataset.quick==="سيارات"?"كامري":b.dataset.quick==="جوال"?"iPhone":b.dataset.quick==="أثاث"?"كنبة":"";render();$("listings").scrollIntoView({behavior:"smooth"})}));
document.querySelectorAll(".category").forEach(b=>b.addEventListener("click",()=>{document.querySelector(".category.active")?.classList.remove("active");b.classList.add("active");activeCategory=b.dataset.category;render()}));
$("applyFilters").onclick=()=>{pendingFilters={city:$("cityFilter").value,min:$("minPrice").value,max:$("maxPrice").value,condition:$("conditionFilter").value};render();showToast("تم تطبيق الفلاتر")};
$("resetFilters").onclick=()=>{$("cityFilter").value="";$("minPrice").value="";$("maxPrice").value="";$("conditionFilter").value="";pendingFilters={city:"",min:"",max:"",condition:""};render();showToast("تمت إعادة تعيين الفلاتر")};
$("sortSelect").onchange=render;
$("listingGrid").addEventListener("click",e=>{
 const fav=e.target.closest("[data-fav]");if(fav){fav.classList.toggle("on");fav.textContent=fav.classList.contains("on")?"♥":"♡";showToast(fav.classList.contains("on")?"أضيف إلى المفضلة":"أزيل من المفضلة")}
 const det=e.target.closest("[data-details]");if(det){const a=ads.find(x=>x.id===Number(det.dataset.details));$("detailsBody").innerHTML=`<img class="modal-product" src="${a.image}" alt="صورة ${a.title}"><span class="section-kicker">${a.category} · ${a.condition}</span><h2 id="modalTitle">${a.title}</h2><div class="modal-price">${a.price.toLocaleString("en-US")} ر.س</div><p class="modal-meta">⌖ ${a.city} · ${a.posted}</p><p class="modal-desc">${a.desc}</p><button class="primary-button" id="contactDemo">تواصل مع البائع (تجريبي)</button>`;$("detailsModal").classList.remove("hidden");$("contactDemo").onclick=()=>showToast("التواصل غير متاح في النموذج التجريبي")}
});
$("openAdd").onclick=()=>$("addModal").classList.remove("hidden");
document.querySelectorAll("[data-close]").forEach(b=>b.onclick=()=>$(b.dataset.close).classList.add("hidden"));
document.querySelectorAll(".modal").forEach(m=>m.addEventListener("click",e=>{if(e.target===m)m.classList.add("hidden")}));
$("addForm").onsubmit=e=>{e.preventDefault();ads.unshift({id:Date.now(),title:$("newTitle").value,price:Number($("newPrice").value),city:$("newCity").value,condition:$("newCondition").value,category:"أجهزة",image:"/haraj/iphone.webp",posted:"الآن",desc:"إعلان أضيف محلياً في المعاينة فقط."});$("addModal").classList.add("hidden");$("addForm").reset();activeCategory="الكل";document.querySelectorAll(".category").forEach(b=>b.classList.toggle("active",b.dataset.category==="الكل"));render();showToast("تمت إضافة الإعلان إلى المعاينة فقط")};
$("messagesBtn").onclick=()=>showToast("الرسائل غير متاحة في النموذج التجريبي");$("accountBtn").onclick=()=>showToast("الحساب غير متاح في النموذج التجريبي");
render();
