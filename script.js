const products = [
 {id:1,name:"Men T-Shirt",price:799,cat:"men",img:"👕"},
 {id:2,name:"Men Jeans",price:1499,cat:"men",img:"👖"},
 {id:3,name:"Men Shoes",price:2499,cat:"men",img:"👟"},
 {id:4,name:"Women Dress",price:1999,cat:"women",img:"👗"},
 {id:5,name:"Women Handbag",price:1299,cat:"women",img:"👜"},
 {id:6,name:"Women Heels",price:1799,cat:"women",img:"👠"},
 {id:7,name:"Kids T-Shirt",price:599,cat:"kids",img:"🧒"},
 {id:8,name:"Kids Shoes",price:999,cat:"kids",img:"👟"},
 {id:9,name:"Kids Toy",price:499,cat:"kids",img:"🧸"},
];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function showSection(id){
  document.querySelectorAll(".section").forEach(s=>s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  if(id==="cart") renderCart();
}
function renderProducts(list, elementId){
  document.getElementById(elementId).innerHTML = list.map(p=>`
    <div class="card">
      <div class="img">${p.img}</div>
      <h3>${p.name}</h3><p>₹${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    </div>`).join("");
}
function addToCart(id){
  cart.push(products.find(p=>p.id===id));
  localStorage.setItem("cart",JSON.stringify(cart));
  updateCount(); alert("Added to Cart ✅");
}
function updateCount(){ document.getElementById("cartCount").innerText = cart.length; }
function renderCart(){
  const box=document.getElementById("cartItems");
  box.innerHTML = cart.length===0 ? "<p style='text-align:center'>Cart is empty</p>" :
    cart.map((p,i)=>`<div class="cart-item"><span>${p.img} ${p.name} - ₹${p.price}</span>
    <button onclick="removeItem(${i})">Remove</button></div>`).join("");
  document.getElementById("total").innerText = "Total: ₹" + cart.reduce((sum,p)=>sum+p.price,0);
}
function removeItem(i){ cart.splice(i,1); localStorage.setItem("cart",JSON.stringify(cart)); updateCount(); renderCart(); }
function loginUser(e){ e.preventDefault(); document.getElementById("loginMsg").innerText="Login Successful ✅ Welcome!"; }

renderProducts(products,"homeProducts");
renderProducts(products.filter(p=>p.cat==="men"),"menProducts");
renderProducts(products.filter(p=>p.cat==="women"),"womenProducts");
renderProducts(products.filter(p=>p.cat==="kids"),"kidsProducts");
updateCount();