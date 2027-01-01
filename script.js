const products=[
{id:1,brand:"Apple",name:"iPhone 16 Pro",spec:"256GB · Titanium · A18 Pro",price:119900,old:129900,tag:"BESTSELLER",color:"#a5a9a4",image:"https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-16-pro.jpg"},
{id:2,brand:"Samsung",name:"Galaxy S25 Ultra",spec:"256GB · 12GB RAM · 200MP",price:109999,old:121999,tag:"TOP PICK",color:"#8b9ab0",image:"https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/%E7%AC%AC%E4%B8%80%E6%89%8B%EF%BC%81Samsung_Galaxy_S25%E7%B3%BB%E5%88%97%E6%8B%BF%E5%88%B0%E4%BA%86%EF%BC%9A5%E4%B8%AA%E5%8D%87%E7%BA%A7%EF%BC%81S_Pen%E4%B8%8D%E6%94%AF%E6%8C%81%E8%93%9D%E7%89%99%E4%BA%86%EF%BC%9F_%282160p_50fps_VP9-96kbit_AAC%29-00.00.07.100.png/1280px-%E7%AC%AC%E4%B8%80%E6%89%8B%EF%BC%81Samsung_Galaxy_S25%E7%B3%BB%E5%88%97%E6%8B%BF%E5%88%B0%E4%BA%86%EF%BC%9A5%E4%B8%AA%E5%8D%87%E7%BA%A7%EF%BC%81S_Pen%E4%B8%8D%E6%94%AF%E6%8C%81%E8%93%9D%E7%89%99%E4%BA%86%EF%BC%9F_%282160p_50fps_VP9-96kbit_AAC%29-00.00.07.100.png"},
{id:3,brand:"OnePlus",name:"OnePlus 13",spec:"256GB · 12GB RAM · 6000mAh",price:69999,old:72999,tag:"HOT",color:"#bd665a",image:"https://fdn2.gsmarena.com/vv/bigpic/oneplus-13.jpg"},
{id:4,brand:"vivo",name:"vivo X200 Pro",spec:"512GB · ZEISS Camera · 5G",price:94999,old:99999,tag:"NEW",color:"#6685a0",image:"https://fdn2.gsmarena.com/vv/bigpic/vivo-x200-pro.jpg"},
{id:5,brand:"Apple",name:"iPhone 16",spec:"128GB · A18 · Super Retina",price:69900,old:79900,tag:"POPULAR",color:"#a8b7d0",image:"https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-16.jpg"},
{id:6,brand:"Samsung",name:"Galaxy S24 FE",spec:"256GB · 8GB RAM · 5G",price:59999,old:64999,tag:"VALUE",color:"#8a9b83",image:"https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Samsung_Galaxy_S24%2C_Sperrbildschirm.JPG/960px-Samsung_Galaxy_S24%2C_Sperrbildschirm.JPG"},
{id:7,brand:"OnePlus",name:"OnePlus 13R",spec:"256GB · 12GB RAM · 5G",price:42999,old:46999,tag:"DEAL",color:"#b58b68",image:"https://fdn2.gsmarena.com/vv/bigpic/oneplus-13r.jpg"},
{id:8,brand:"vivo",name:"vivo V40 Pro",spec:"256GB · 12GB RAM · 50MP",price:49999,old:54999,tag:"TRENDING",color:"#a58cae",image:"https://fdn2.gsmarena.com/vv/bigpic/vivo-v40-pro.jpg"}
];
let activeFilter="All",cart=[];
const grid=document.getElementById("productGrid"),cartCount=document.getElementById("cartCount");
const money=n=>"₹"+n.toLocaleString("en-IN");
function renderProducts(){let list=products.filter(p=>(activeFilter==="All"||p.brand===activeFilter)&&p.name.toLowerCase().includes(document.getElementById("searchInput").value.toLowerCase()));const sort=document.getElementById("sortSelect").value;if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);grid.innerHTML=list.length?list.map(p=>`<article class="product-card flip-card" data-id="${p.id}" onclick="openDetails(${p.id})"><div class="flip-card-inner"><div class="flip-card-front"><div class="product-image"><span class="product-tag">${p.tag}</span><button class="wish" aria-label="Add to wishlist" onclick="event.stopPropagation();this.classList.toggle('liked');this.textContent=this.classList.contains('liked')?'♥':'♡'">♡</button><img class="product-photo" src="${p.image}" alt="${p.name}" loading="lazy"></div><div class="product-info"><div class="product-brand">${p.brand}</div><h3>${p.name}</h3><div class="product-spec">${p.spec}</div><div class="product-bottom"><div><span class="price">${money(p.price)}</span><span class="old-price">${money(p.old)}</span></div><button class="add-btn" onclick="event.stopPropagation();addToCart(${p.id})">+ Add</button></div></div></div><div class="flip-card-back"><button class="flip-back-close" onclick="event.stopPropagation();openDetails(${p.id})" aria-label="View details">→</button><span class="flip-brand">${p.brand}</span><h3>${p.name}</h3><img src="${p.image}" alt="${p.name}"><div class="flip-spec">${p.spec}</div><div class="flip-price">${money(p.price)} <span>${money(p.old)}</span></div><ul><li>100% genuine</li><li>Free delivery</li><li>Easy support</li></ul><button class="btn btn-primary flip-add" onclick="event.stopPropagation();addToCart(${p.id})">Add to cart ↗</button></div></div></article>`).join(""):`<p style="color:#8992a0;padding:30px">No phones found. Try another search.</p>`}
function addToCart(id){const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});updateCart();showToast("Added to your cart ✦")}
function updateCart(){let count=cart.reduce((s,x)=>s+x.qty,0);cartCount.textContent=count;document.getElementById("drawerCount").textContent=`(${count})`;document.getElementById("cartItems").innerHTML=cart.length?cart.map(x=>{const p=products.find(y=>y.id===x.id);return `<div class="cart-row"><img class="cart-thumb" src="${p.image}" alt="${p.name}"><div class="cart-row-info"><b>${p.name}</b><small>${money(p.price)} · ${p.brand}</small><div class="qty-controls"><button onclick="changeQty(${p.id},-1)">−</button><span>${x.qty}</span><button onclick="changeQty(${p.id},1)">+</button></div></div><button class="remove-item" onclick="removeItem(${p.id})">Remove</button></div>`}).join(""):`<div class="empty-cart">Your cart is waiting for something good. ✦</div>`;document.getElementById("subtotal").textContent=money(cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0))}
function changeQty(id,n){const x=cart.find(y=>y.id===id);if(!x)return;x.qty+=n;if(x.qty<=0)cart=cart.filter(y=>y.id!==id);updateCart()}
function removeItem(id){cart=cart.filter(x=>x.id!==id);updateCart()}
function showToast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),1800)}
let selectedProduct=null;
function flipProduct(id){
document.querySelectorAll(".flip-card.flipped").forEach(card=>{
if(card.dataset.id!==String(id))card.classList.remove("flipped");
});
const card=document.querySelector(`.flip-card[data-id="${id}"]`);
if(card)card.classList.toggle("flipped");
}
function openDetails(id){
selectedProduct=products.find(p=>p.id===id);
if(!selectedProduct)return;
history.pushState({phoneId:id},"",`#phone/${id}`);
showDetails(selectedProduct);
}
function showDetails(product){
document.querySelector("main").classList.add("page-hidden");
document.querySelector(".header").classList.add("details-header");
const page=document.getElementById("detailsPage");
document.getElementById("detailsTag").textContent=product.tag;
document.getElementById("detailsImage").src=product.image;
document.getElementById("detailsImage").alt=product.name;
document.getElementById("detailsBrand").textContent=product.brand;
document.getElementById("detailsName").textContent=product.name;
document.getElementById("detailsSpec").textContent=product.spec;
document.getElementById("detailsPrice").textContent=money(product.price);
document.getElementById("detailsOld").textContent=money(product.old);
page.classList.add("show");
page.setAttribute("aria-hidden","false");
document.body.classList.add("details-open");
window.scrollTo(0,0);
}
function showHome(){
const page=document.getElementById("detailsPage");
page.classList.remove("show");
page.setAttribute("aria-hidden","true");
document.querySelector("main").classList.remove("page-hidden");
document.querySelector(".header").classList.remove("details-header");
document.body.classList.remove("details-open");
}
document.getElementById("detailsBack").addEventListener("click",()=>{
if(history.state&&history.state.phoneId){
history.back();
}else{
history.replaceState({},"",location.pathname+location.search);
showHome();
}
});
document.getElementById("detailsAdd").addEventListener("click",()=>{
if(selectedProduct)addToCart(selectedProduct.id);
});
const detailsImageStage=document.getElementById("detailsImageStage");
const detailsImage=document.getElementById("detailsImage");
detailsImageStage.addEventListener("mousemove",event=>{
const rect=detailsImageStage.getBoundingClientRect();
const x=(event.clientX-rect.left)/rect.width-.5;
const y=(event.clientY-rect.top)/rect.height-.5;
detailsImageStage.style.setProperty("--rotate-y",`${x*14}deg`);
detailsImageStage.style.setProperty("--rotate-x",`${y*-12}deg`);
detailsImage.style.transform=`translate(${x*18}px,${y*14}px) scale(1.18) rotateX(${y*-12}deg) rotateY(${x*14}deg)`;
detailsImage.style.filter=`drop-shadow(${-x*18}px ${18+y*10}px 24px #000)`;
});
detailsImageStage.addEventListener("mouseleave",()=>{
detailsImageStage.style.setProperty("--rotate-y","0deg");
detailsImageStage.style.setProperty("--rotate-x","0deg");
detailsImage.style.transform="";
detailsImage.style.filter="";
});
window.addEventListener("popstate",()=>{
const match=location.hash.match(/^#phone\/(\d+)$/);
if(match){
const product=products.find(p=>p.id===Number(match[1]));
if(product)showDetails(product);
}else showHome();
});
window.addEventListener("hashchange",()=>{
const match=location.hash.match(/^#phone\/(\d+)$/);
if(match){
const product=products.find(p=>p.id===Number(match[1]));
if(product)showDetails(product);
}else showHome();
});
function openProduct(id){
selectedProduct=products.find(p=>p.id===id);
if(!selectedProduct)return;
document.getElementById("productModalImage").src=selectedProduct.image;
document.getElementById("productModalImage").alt=selectedProduct.name;
document.getElementById("productModalBrand").textContent=selectedProduct.brand+" · "+selectedProduct.tag;
document.getElementById("productModalName").textContent=selectedProduct.name;
document.getElementById("productModalSpec").textContent=selectedProduct.spec;
document.getElementById("productModalPrice").textContent=money(selectedProduct.price);
document.getElementById("productModalOld").textContent=money(selectedProduct.old);
const modal=document.getElementById("productModal");
modal.classList.add("show");
modal.setAttribute("aria-hidden","false");
document.body.style.overflow="hidden";
}
function closeProductModal(){
const modal=document.getElementById("productModal");
modal.classList.remove("show");
modal.setAttribute("aria-hidden","true");
document.body.style.overflow="";
}
document.getElementById("closeProductModal").addEventListener("click",closeProductModal);
document.getElementById("productModal").addEventListener("click",event=>{
if(event.target.id==="productModal")closeProductModal();
});
document.getElementById("productModalAdd").addEventListener("click",()=>{
if(selectedProduct){addToCart(selectedProduct.id);closeProductModal()}
});
document.addEventListener("keydown",event=>{
if(event.key==="Escape"){
if(location.hash.startsWith("#phone/")){history.back();return}
closeProductModal();
const orderModal=document.getElementById("orderModal");
orderModal.classList.remove("show");
orderModal.setAttribute("aria-hidden","true");
}
});
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");activeFilter=b.dataset.filter;renderProducts()}));
document.getElementById("sortSelect").addEventListener("change",renderProducts);
document.getElementById("searchInput").addEventListener("input",renderProducts);
const drawer=document.getElementById("cartDrawer"),overlay=document.getElementById("overlay");
function openCart(){drawer.classList.add("open");overlay.classList.add("show")}function closeCart(){drawer.classList.remove("open");overlay.classList.remove("show")}
document.getElementById("openCart").addEventListener("click",openCart);document.getElementById("closeCart").addEventListener("click",closeCart);overlay.addEventListener("click",closeCart);
document.getElementById("searchToggle").addEventListener("click",()=>{document.getElementById("searchPanel").classList.add("show");document.getElementById("searchInput").focus()});
document.getElementById("closeSearch").addEventListener("click",()=>document.getElementById("searchPanel").classList.remove("show"));
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("nav").classList.toggle("open"));
document.querySelectorAll(".nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("nav").classList.remove("open")));
const orderModal=document.getElementById("orderModal"),orderForm=document.getElementById("orderForm");
document.getElementById("checkoutBtn").addEventListener("click",()=>{
if(!cart.length){showToast("Add a phone to your cart first.");return}
document.getElementById("orderTotal").textContent=money(cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0));
orderModal.classList.add("show");orderModal.setAttribute("aria-hidden","false");
});
document.getElementById("closeOrder").addEventListener("click",()=>{
orderModal.classList.remove("show");orderModal.setAttribute("aria-hidden","true");
});
orderModal.addEventListener("click",event=>{
if(event.target===orderModal){orderModal.classList.remove("show");orderModal.setAttribute("aria-hidden","true")}
});
orderForm.addEventListener("submit",async event=>{
event.preventDefault();
const data=new FormData(orderForm);
const order={
id:`MX-${Date.now()}`,
customer:{name:data.get("name"),phone:data.get("phone"),address:data.get("address")},
payment:data.get("payment"),
items:cart.map(x=>{const p=products.find(y=>y.id===x.id);return{id:p.id,name:p.name,price:p.price,qty:x.qty}}),
total:cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0),
status:"Placed",
createdAt:new Date().toISOString()
};
try{
const response=await fetch("/api/orders",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(order)});
if(!response.ok)throw new Error("Order could not be saved");
cart=[];updateCart();orderForm.reset();orderModal.classList.remove("show");closeCart();
showToast(`Order ${order.id} placed successfully ✦`);
}catch(error){
const savedOrders=JSON.parse(localStorage.getItem("mobilexOrders")||"[]");
savedOrders.push(order);
localStorage.setItem("mobilexOrders",JSON.stringify(savedOrders));
cart=[];updateCart();orderForm.reset();orderModal.classList.remove("show");closeCart();
showToast(`Order ${order.id} saved successfully ✦`);
}
});
renderProducts();
const initialPhone=location.hash.match(/^#phone\/(\d+)$/);
if(initialPhone){
const product=products.find(p=>p.id===Number(initialPhone[1]));
if(product)showDetails(product);
}