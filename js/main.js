document.addEventListener("DOMContentLoaded",()=>{
if(typeof renderProducts==="function")renderProducts();
const toggle=document.getElementById("menuToggle");
const nav=document.getElementById("navigation");
if(toggle&&nav){
toggle.addEventListener("click",()=>{
const opened=nav.classList.toggle("nav-open");
toggle.setAttribute("aria-expanded",String(opened));
});
nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
nav.classList.remove("nav-open");
toggle.setAttribute("aria-expanded","false");
}));
}
});
