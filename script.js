const seedCars = [
 {id:"c1",brand:"Hyundai",model:"Creta SX",year:2022,price:12.4,km:18500,fuel:"Petrol",transmission:"Automatic",city:"Chennai",type:"SUV",image:"https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=900&q=82",badge:"POPULAR PICK",variant:"1.5 Petrol · SX IVT"},
 {id:"c2",brand:"Maruti Suzuki",model:"Baleno Zeta",year:2021,price:6.2,km:26000,fuel:"Petrol",transmission:"Manual",city:"Coimbatore",type:"Hatchback",image:"https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=900&q=82",badge:"GREAT VALUE",variant:"1.2 Petrol · Zeta"},
 {id:"c3",brand:"Tata",model:"Nexon XZ+",year:2023,price:10.8,km:12000,fuel:"Diesel",transmission:"Manual",city:"Bengaluru",type:"SUV",image:"https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=900&q=82",badge:"LOW RUNNING",variant:"1.5 Diesel · XZ+"},
 {id:"c4",brand:"Honda",model:"City V CVT",year:2020,price:9.1,km:34000,fuel:"Petrol",transmission:"Automatic",city:"Chennai",type:"Sedan",image:"https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=82",badge:"SMOOTH DRIVE",variant:"1.5 Petrol · V CVT"},
 {id:"c5",brand:"Kia",model:"Seltos HTK",year:2022,price:11.6,km:21000,fuel:"Petrol",transmission:"Manual",city:"Hyderabad",type:"SUV",image:"https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=82",badge:"FAMILY FAVOURITE",variant:"1.5 Petrol · HTK"},
 {id:"c6",brand:"Mahindra",model:"XUV300 W8",year:2021,price:8.7,km:29500,fuel:"Diesel",transmission:"Manual",city:"Tiruppur",type:"SUV",image:"https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=900&q=82",badge:"WELL MAINTAINED",variant:"1.5 Diesel · W8"}
];
const $=id=>document.getElementById(id);
const CAR_KEY="drivedeck_custom_cars_v1",FAV_KEY="drivedeck_favourites_v1";
let customCars=read(CAR_KEY,[]),favourites=read(FAV_KEY,[]),showOnlySaved=false,quickTerm="";
function read(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
function allCars(){return [...customCars,...seedCars]}
function money(n){return "₹"+Number(n).toFixed(2).replace(/\.00$/,"")+" lakh"}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function render(){
 let list=allCars(),q=$("searchInput").value.trim().toLowerCase(),brand=$("brandFilter").value,price=$("priceFilter").value,sort=$("sortFilter").value;
 if(showOnlySaved)list=list.filter(c=>favourites.includes(c.id));
 if(q)list=list.filter(c=>[c.brand,c.model,c.city,c.fuel,c.transmission,c.type].join(" ").toLowerCase().includes(q));
 if(quickTerm==="SUV"||quickTerm==="Automatic"||quickTerm==="Petrol")list=list.filter(c=>[c.type,c.transmission,c.fuel].includes(quickTerm));
 if(quickTerm==="Under 5 lakh")list=list.filter(c=>c.price<5);
 if(brand!=="all")list=list.filter(c=>c.brand===brand);
 if(price==="5")list=list.filter(c=>c.price<5);if(price==="10")list=list.filter(c=>c.price>=5&&c.price<=10);if(price==="15")list=list.filter(c=>c.price>10&&c.price<=15);if(price==="more")list=list.filter(c=>c.price>15);
 if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);if(sort==="new")list.sort((a,b)=>b.year-a.year);
 $("carGrid").innerHTML=list.map(c=>`<article class="car-card">
  <div class="car-image"><img src="${escapeHTML(c.image)}" alt="${escapeHTML(c.brand+" "+c.model)}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80'"><span class="car-badge">${escapeHTML(c.badge||"NEW LISTING")}</span><button class="heart-btn ${favourites.includes(c.id)?"saved":""}" data-fav="${c.id}" aria-label="Save car">${favourites.includes(c.id)?"♥":"♡"}</button></div>
  <div class="car-info"><div class="car-topline"><h3 class="car-title">${escapeHTML(c.brand)} ${escapeHTML(c.model)}</h3><span class="car-year">${c.year}</span></div><div class="car-variant">${escapeHTML(c.variant||c.type)}</div>
  <div class="car-specs"><span>◷ ${Number(c.km).toLocaleString("en-IN")} km</span><span>⛽ ${escapeHTML(c.fuel)}</span><span>⚙ ${escapeHTML(c.transmission)}</span></div>
  <div class="car-price-row"><div class="car-price">${money(c.price)} <small>• ${escapeHTML(c.city)}</small></div><button class="view-btn" data-view="${c.id}">View details ↗</button></div></div></article>`).join("");
 $("noResults").hidden=list.length>0;
 $("resultLabel").textContent=showOnlySaved?`Showing ${list.length} saved cars`:`Showing ${list.length} ${list.length===1?"car":"cars"}`;
 $("savedCount").textContent=favourites.length;
}
function toast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove("show"),2400)}
function closeModal(id){$(id).hidden=true}
function openModal(id){$(id).hidden=false}
function findCar(id){return allCars().find(c=>c.id===id)}
function showDetails(id){
 const c=findCar(id);if(!c)return;
 $("carDetail").innerHTML=`<img class="detail-image" src="${escapeHTML(c.image)}" alt="${escapeHTML(c.brand+" "+c.model)}"><div class="eyebrow">VEHICLE DETAILS · ${c.year}</div><div class="detail-title-row"><h2 id="detailTitle">${escapeHTML(c.brand)} ${escapeHTML(c.model)}</h2><span class="detail-price">${money(c.price)}</span></div><p class="modal-sub">${escapeHTML(c.variant||c.type)} · ${escapeHTML(c.city)}</p><div class="detail-specs"><span>◷ ${Number(c.km).toLocaleString("en-IN")} km driven</span><span>⛽ ${escapeHTML(c.fuel)}</span><span>⚙ ${escapeHTML(c.transmission)}</span><span>📍 ${escapeHTML(c.city)}</span></div><p class="detail-note">Demo marketplace listing. Vehicle details and availability are illustrative. Always verify documents, condition and ownership with the seller before making any purchase decision.</p><button class="detail-contact" id="demoContact">I'm interested — show contact options</button>`;
 openModal("carModal");$("demoContact").onclick=()=>toast("Demo only: connect a real seller contact service to enable enquiries.");
}
$("carGrid").addEventListener("click",e=>{
 const fav=e.target.closest("[data-fav]"),view=e.target.closest("[data-view]");
 if(fav){const id=fav.dataset.fav;favourites=favourites.includes(id)?favourites.filter(x=>x!==id):[...favourites,id];localStorage.setItem(FAV_KEY,JSON.stringify(favourites));render();toast(favourites.includes(id)?"Added to saved cars":"Removed from saved cars")}
 if(view)showDetails(view.dataset.view);
});
$("searchInput").addEventListener("input",()=>{quickTerm="";render()});
$("brandFilter").addEventListener("change",render);$("priceFilter").addEventListener("change",render);$("sortFilter").addEventListener("change",render);
$("searchBtn").addEventListener("click",()=>{quickTerm="";render();$("browse").scrollIntoView({behavior:"smooth"})});
document.querySelectorAll("[data-quick]").forEach(b=>b.addEventListener("click",()=>{quickTerm=b.dataset.quick;$("searchInput").value="";$("brandFilter").value="all";$("priceFilter").value="all";render();$("browse").scrollIntoView({behavior:"smooth"})}));
$("clearFilters").onclick=$("resetSearch").onclick=()=>{$("searchInput").value="";$("brandFilter").value="all";$("priceFilter").value="all";$("sortFilter").value="featured";quickTerm="";showOnlySaved=false;render()};
$("showSaved").addEventListener("click",()=>{showOnlySaved=!showOnlySaved;quickTerm="";$("showSaved").classList.toggle("selected",showOnlySaved);render();$("browse").scrollIntoView({behavior:"smooth"});toast(showOnlySaved?"Showing your saved cars":"Showing all cars")});
function openSell(){openModal("sellModal")}
$("openSell").onclick=$("bannerSell").onclick=openSell;
$("sellForm").addEventListener("submit",e=>{
 e.preventDefault();
 const car={id:"u"+Date.now(),brand:$("sellBrand").value.trim(),model:$("sellModel").value.trim(),year:Number($("sellYear").value),price:Number($("sellPrice").value),km:0,fuel:$("sellFuel").value,transmission:$("sellTransmission").value,city:$("sellCity").value.trim(),type:"Car",image:$("sellImage").value.trim()||"https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=82",badge:"YOUR LISTING",variant:"Seller-submitted demo listing"};
 customCars.unshift(car);localStorage.setItem(CAR_KEY,JSON.stringify(customCars));$("sellForm").reset();closeModal("sellModal");showOnlySaved=false;render();toast("Your demo listing has been added!");$("browse").scrollIntoView({behavior:"smooth"});
});
document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>closeModal(b.dataset.close)));
document.querySelectorAll(".modal-backdrop").forEach(m=>m.addEventListener("click",e=>{if(e.target===m)closeModal(m.id)}));
$("mobileMenu").addEventListener("click",()=>{const nav=document.querySelector(".main-nav");nav.classList.toggle("mobile-open")});
$("year").textContent=new Date().getFullYear();render();