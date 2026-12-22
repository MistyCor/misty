const money=n=>"$"+n.toLocaleString("es-CO");
const waNumber=""; // Agrega aquí tu número con indicativo de país, sin + ni espacios.
const productRoot=document.getElementById("products");
function whatsapp(product){
 const msg=encodeURIComponent("Hola, MISTY.COR. Quisiera consultar disponibilidad de "+product+".");
 if(!waNumber){alert("El WhatsApp todavía no está configurado. Puedes escribirnos por Instagram @misty.cor.");return;}
 window.open("https://wa.me/"+waNumber+"?text="+msg,"_blank");
}
function render(filter="todos"){
 const items=window.MISTY_PRODUCTS.filter(p=>filter==="todos"||p.category===filter);
 productRoot.innerHTML=items.map(p=>`<article class="product-card"><div class="product-image">${p.image?`<img src="${p.image}" alt="${p.name}" loading="lazy">`:`<div class="no-photo">Fotografía próximamente</div>`}</div><div class="product-copy"><h3>${p.name}</h3><p>${p.description}</p><div class="product-bottom"><span class="product-price">${money(p.price)}</span><button data-name="${p.name}">Consultar ↗</button></div></div></article>`).join("");
 productRoot.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>whatsapp(b.dataset.name)));
}
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");render(b.dataset.filter)}));
const slides=["assets/images/image2.jpeg","assets/images/image3.jpeg"];let slide=0;
function changeSlide(dir){slide=(slide+dir+slides.length)%slides.length;document.getElementById("starSlide").src=slides[slide];document.getElementById("slideNumber").textContent=String(slide+1).padStart(2,"0")}
document.querySelector(".prev").addEventListener("click",()=>changeSlide(-1));
document.querySelector(".next").addEventListener("click",()=>changeSlide(1));
document.querySelector('[data-product="pinzas"]').addEventListener("click",()=>whatsapp("Pinzas de estrellas (set de 6 por $5.000)"));
document.getElementById("year").textContent=new Date().getFullYear();
document.getElementById("whatsappLink").addEventListener("click",e=>{if(!waNumber){e.preventDefault();alert("El WhatsApp todavía no está configurado. Puedes escribirnos por Instagram @misty.cor.");}else e.currentTarget.href="https://wa.me/"+waNumber});
render();