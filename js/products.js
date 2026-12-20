const products=[
{id:1,name:"Essential Oversized Tee",category:"Everyday Essentials",price:189000,image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700"},
{id:2,name:"Relaxed Daily Shirt",category:"Modern Casual",price:279000,image:"https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=700"},
{id:3,name:"Classic Minimal Set",category:"Contemporary",price:329000,image:"https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700"},
{id:4,name:"Everyday Outerwear",category:"New Collection",price:459000,image:"https://images.unsplash.com/photo-1551028719-00167b16eac5?w=700"}
];
function formatPrice(price){return new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(price)}
function renderProducts(){
const container=document.getElementById("products");
if(!container)return;
container.innerHTML=products.map(product=>`
<article class="product-card">
<div class="product-image">
<img src="${product.image}" alt="${product.name}" loading="lazy">
</div>
<div class="product-info">
<div><h3 class="product-name">${product.name}</h3><p class="product-category">${product.category}</p></div>
<span class="product-price">${formatPrice(product.price)}</span>
</div>
</article>`).join("");
}
