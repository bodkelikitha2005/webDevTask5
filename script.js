const products = [
{
id:1,
name:"Laptop",
price:50000,
category:"electronics",
image:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
},
{
id:2,
name:"Smart Tablet",
price:18000,
category:"electronics",
image:"https://images.unsplash.com/photo-1587829741301-dc798b83add3"
},
{
id:3,
name:"Smartphone",
price:30000,
category:"electronics",
image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
},
{
id:4,
name:"Smart Watch",
price:7000,
category:"electronics",
image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5_BiytIY6-VeVqdfWWCSRUmu4_1cvU4Pmiw&s"
},
{
id:5,
name:"Bluetooth Speaker",
price:2500,
category:"electronics",
image:"https://images.unsplash.com/photo-1589003077984-894e133dabab"
},
{
id:6,
name:"T-Shirt",
price:800,
category:"clothing",
image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
},
{
id:7,
name:"Jacket",
price:2500,
category:"clothing",
image:"https://images.unsplash.com/photo-1541099649105-f69ad21f3246"
},
{
id:8,
name:"Jeans",
price:1500,
category:"clothing",
image:"https://images.unsplash.com/photo-1542272604-787c3835535d"
},
{
id:9,
name:"Sneakers",
price:3000,
category:"clothing",
image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff"
},
{
id:10,
name:"Hoodie",
price:1800,
category:"clothing",
image:"https://www.jockey.in/cdn/shop/files/AW30_BSGRN_0103_S225_JKY_5.webp?v=1761210945&width=420"
},
{
id:11,
name:"Toy Car",
price:500,
category:"kids",
image:"https://images.unsplash.com/photo-1581235720704-06d3acfcb36f"
},
{
id:12,
name:"Kids Shoes",
price:1200,
category:"kids",
image:"https://images.unsplash.com/photo-1600185365483-26d7a4cc7519"
},
{
id:13,
name:"Teddy Bear",
price:700,
category:"kids",
image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzkpu0rGfaVXxGs7VXs39DRLpYhNyvBx---Q&s"
},
{
id:14,
name:"Kids Backpack",
price:900,
category:"kids",
image:"https://images.unsplash.com/photo-1596464716127-f2a82984de30"
},
{
id:15,
name:"Building Blocks",
price:600,
category:"kids",
image:"https://images.unsplash.com/photo-1587654780291-39c9404d746b"
}
];


let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayProducts(list) {
const container = document.getElementById("productContainer");
container.innerHTML = "";

list.forEach(p => {
container.innerHTML += `
<div class="card">
<img src="${p.image}" loading="lazy">
<h3>${p.name}</h3>
<p>₹${p.price}</p>
<button onclick='addToCart(${JSON.stringify(p)})'>
Add to Cart
</button>
</div>`;
});
}

function filterProducts(category) {
if (category === "all") displayProducts(products);
else displayProducts(products.filter(p => p.category === category));
}

function addToCart(product) {
cart.push(product);
localStorage.setItem("cart", JSON.stringify(cart));
updateCart();
}

function updateCart() {
document.getElementById("cartCount").textContent = cart.length;
}

function openCart() {
document.getElementById("cartModal").classList.remove("hidden");
renderCart();
}

function closeCart() {
document.getElementById("cartModal").classList.add("hidden");
}

function renderCart() {
const list = document.getElementById("cartItems");
list.innerHTML = "";
let total = 0;

cart.forEach((item, i) => {
total += item.price;
list.innerHTML += `
<li>
${item.name} - ₹${item.price}
<button onclick="removeItem(${i})">❌</button>
</li>`;
});

document.getElementById("total").textContent = total;
}

function removeItem(i) {
cart.splice(i, 1);
localStorage.setItem("cart", JSON.stringify(cart));
renderCart();
updateCart();
}

document.getElementById("cartBtn").onclick = openCart;

displayProducts(products);
updateCart();
