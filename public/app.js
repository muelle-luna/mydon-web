const PRODUCTS = [
  {id:1,cat:"sudadera",name:"Sudadera GRANDEZA Oro Negro",price:29,
   desc:"Sudadera negra oversize con logo dorado bordado y detalles de salpicadura dorada en mangas.",
   sizes:["S","M","L","XL"],
   imgs:["img/sudadera-frente.jpg","img/sudadera-espalda.jpg","img/sudadera-detalle1.jpg","img/sudadera-detalle2.jpg"]},
  {id:2,cat:"camiseta",name:"Camiseta fina GRANDEZA",price:16.50,
   desc:"Camiseta manga corta. Equilibrio perfecto entre suavidad y ligereza. Tejido híbrido 40% de fibras sintéticas, que acompaña tus movimientos garantizando confort térmico y reduciendo la humedad en tus series.",
   sizes:["S","M","L","XL"],
   imgs:["img/image.jpg","img/4953122b9d104f30840ed9d56ed6e4df.jpg","img/e6f00f751e1e4a5b8afbd3f8d9ece179.jpg"]}
];

const EMAIL = "grandeza";
const eur = n => n.toFixed(2).replace(".", ",") + " \u20ac";
let filter = "todo", current = null, size = null;
let cart = JSON.parse(localStorage.getItem("cart") || "[]");
const $ = id => document.getElementById(id);

function renderGrid(){
  const list = PRODUCTS.filter(p => filter==="todo" || p.cat===filter);
  $("grid").innerHTML = list.map(p => `
    <div class="card" data-id="${p.id}">
      <img src="${p.imgs[0]}" alt="${p.name}" loading="lazy">
      <div class="card-info"><span class="tag">${p.cat}</span><h3>${p.name}</h3><div class="price">${eur(p.price)}</div></div>
    </div>`).join("");
  $("contador").textContent = list.length + " art\u00edculo" + (list.length===1?"":"s");
  $("titulo").textContent = filter==="todo" ? "Todas las prendas" : filter==="sudadera" ? "Sudaderas" : "Chaquetas";
  document.querySelectorAll(".card").forEach(c => c.onclick = () => openModal(+c.dataset.id));
}

function openModal(id){
  current = PRODUCTS.find(p => p.id===id); size = null;
  $("m-name").textContent = current.name;
  $("m-price").textContent = eur(current.price);
  $("m-desc").textContent = current.desc;
  $("m-msg").textContent = "";
  setImg(current.imgs[0]);
  $("m-thumbs").innerHTML = current.imgs.map((s,i)=>`<img src="${s}" class="${i===0?"sel":""}" data-src="${s}">`).join("");
  $("m-thumbs").querySelectorAll("img").forEach(t => t.onclick = () => { setImg(t.dataset.src); $("m-thumbs").querySelectorAll("img").forEach(x=>x.classList.remove("sel")); t.classList.add("sel"); });
  $("m-sizes").innerHTML = current.sizes.map(s=>`<button class="size" data-s="${s}">${s}</button>`).join("");
  $("m-sizes").querySelectorAll(".size").forEach(b => b.onclick = () => { size=b.dataset.s; $("m-sizes").querySelectorAll(".size").forEach(x=>x.classList.remove("sel")); b.classList.add("sel"); });
  $("modal").classList.remove("hidden");
}
function setImg(s){ $("m-img").src = s; $("m-img").alt = current.name; }

function saveCart(){ localStorage.setItem("cart", JSON.stringify(cart)); renderCart(); }
function renderCart(){
  $("cart-count").textContent = cart.length;
  $("cart-items").innerHTML = cart.length ? cart.map((c,i)=>`
    <div class="cart-item"><img src="${c.img}" alt=""><div>${c.name}<br><span class="muted">Talla ${c.size} \u00b7 ${eur(c.price)}</span></div><button data-i="${i}">Quitar</button></div>`).join("") : "<p class='muted'>Vac\u00edo</p>";
  $("cart-items").querySelectorAll("button").forEach(b => b.onclick = () => { cart.splice(+b.dataset.i,1); saveCart(); });
  const total = cart.reduce((a,c)=>a+c.price,0);
  $("cart-total").textContent = eur(total);
  const body = cart.map(c=>`- ${c.name} (talla ${c.size}) ${eur(c.price)}`).join("\n") + `\nTotal: ${eur(total)}`;
  $("checkout").href = `mailto:${EMAIL}?subject=${encodeURIComponent("Pedido GRANDEZA")}&body=${encodeURIComponent(body)}`;
}

$("m-add").onclick = () => {
  if(!size){ $("m-msg").textContent = "Elige una talla."; return; }
  cart.push({name:current.name, price:current.price, size, img:current.imgs[0]});
  saveCart(); $("modal").classList.add("hidden"); $("cart").classList.remove("hidden");
};
$("close-modal").onclick = () => $("modal").classList.add("hidden");
$("modal").onclick = e => { if(e.target.id==="modal") $("modal").classList.add("hidden"); };
$("cart-btn").onclick = () => $("cart").classList.toggle("hidden");
$("close-cart").onclick = () => $("cart").classList.add("hidden");
document.querySelectorAll(".nav-btn").forEach(b => b.onclick = () => {
  filter = b.dataset.filter;
  document.querySelectorAll(".nav-btn").forEach(x=>x.classList.remove("active")); b.classList.add("active");
  renderGrid();
});
renderGrid(); renderCart();
