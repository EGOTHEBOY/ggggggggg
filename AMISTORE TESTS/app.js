// ===== Variáveis iniciais =====
const ADMIN_EMAIL = "bmatos2023@gmail.com";
const ADMIN_PASS = "12345678";

// Estatísticas admin
let onlineUsers = Math.floor(Math.random() * 20 + 1);
let clicksPartner = 0;
let completedSales = 0;

// Carrinho simples
let cart = [];

// Produtos template
let products = [
  {name:"Sérum Vitamina C", price:29.9, category:"skincare", image:"https://picsum.photos/300?random=1", link:"https://amazon.com", fav:false, description:"Hidrata e ilumina a pele", badge:"Mais Vendido", reviews:[]},
  {name:"Base Líquida HD", price:24.9, category:"maquiagem", image:"https://picsum.photos/300?random=2", link:"https://amazon.com", fav:false, description:"Acabamento perfeito", badge:"Novo", reviews:[]},
  {name:"Shampoo Crescimento", price:15, category:"cabelo", image:"https://picsum.photos/300?random=3", link:"https://amazon.com", fav:false, description:"Fortalece os fios", badge:"Promoção", reviews:[]},
  {name:"Máscara Facial", price:5, category:"skincare", image:"https://picsum.photos/300?random=4", link:"https://amazon.com", fav:false, description:"Purifica e hidrata", badge:"Novo", reviews:[]},
  {name:"Batom Vermelho", price:10, category:"maquiagem", image:"https://picsum.photos/300?random=5", link:"https://amazon.com", fav:false, description:"Longa duração", badge:"Mais Vendido", reviews:[]},
  {name:"Condicionador Nutritivo", price:8, category:"cabelo", image:"https://picsum.photos/300?random=6", link:"https://amazon.com", fav:false, description:"Hidrata profundamente", badge:"Promoção", reviews:[]},
  {name:"Iluminador Facial", price:12, category:"maquiagem", image:"https://picsum.photos/300?random=7", link:"https://amazon.com", fav:false, description:"Dá brilho natural", badge:"Novo", reviews:[]},
  {name:"Creme Anti-idade", price:30, category:"skincare", image:"https://picsum.photos/300?random=8", link:"https://amazon.com", fav:false, description:"Reduz rugas", badge:"Mais Vendido", reviews:[]},
  {name:"Pó Compacto", price:20, category:"maquiagem", image:"https://picsum.photos/300?random=9", link:"https://amazon.com", fav:false, description:"Acabamento uniforme", badge:"Novo", reviews:[]},
  {name:"Óleo Capilar", price:25, category:"cabelo", image:"https://picsum.photos/300?random=10", link:"https://amazon.com", fav:false, description:"Brilho intenso", badge:"Promoção", reviews:[]},
  {name:"Sérum Vitamina E", price:18, category:"skincare", image:"https://picsum.photos/300?random=11", link:"https://amazon.com", fav:false, description:"Repara a pele", badge:"Novo", reviews:[]},
  {name:"Blush Rosa", price:14, category:"maquiagem", image:"https://picsum.photos/300?random=12", link:"https://amazon.com", fav:false, description:"Tom natural", badge:"Mais Vendido", reviews:[]},
  {name:"Máscara Capilar", price:22, category:"cabelo", image:"https://picsum.photos/300?random=13", link:"https://amazon.com", fav:false, description:"Nutrição profunda", badge:"Promoção", reviews:[]},
  {name:"Creme Hidratante", price:16, category:"skincare", image:"https://picsum.photos/300?random=14", link:"https://amazon.com", fav:false, description:"Pele macia", badge:"Novo", reviews:[]},
  {name:"Delineador Preto", price:9, category:"maquiagem", image:"https://picsum.photos/300?random=15", link:"https://amazon.com", fav:false, description:"Precisão perfeita", badge:"Novo", reviews:[]},
  {name:"Spray Capilar", price:6, category:"cabelo", image:"https://picsum.photos/300?random=16", link:"https://amazon.com", fav:false, description:"Fixação leve", badge:"Promoção", reviews:[]},
  {name:"Esfoliante Facial", price:13, category:"skincare", image:"https://picsum.photos/300?random=17", link:"https://amazon.com", fav:false, description:"Remove impurezas", badge:"Mais Vendido", reviews:[]},
  {name:"Paleta de Sombras", price:28, category:"maquiagem", image:"https://picsum.photos/300?random=18", link:"https://amazon.com", fav:false, description:"Cores vibrantes", badge:"Novo", reviews:[]},
  {name:"Leave-in Capilar", price:19, category:"cabelo", image:"https://picsum.photos/300?random=19", link:"https://amazon.com", fav:false, description:"Controle de frizz", badge:"Mais Vendido", reviews:[]},
  {name:"Creme Noturno", price:21, category:"skincare", image:"https://picsum.photos/300?random=20", link:"https://amazon.com", fav:false, description:"Hidratação intensa", badge:"Novo", reviews:[]},
  {name:"Dica de Maquiagem", price:0, category:"tips", image:"https://picsum.photos/300?random=21", link:"https://amazon.com", fav:false, description:"Tutorial completo", badge:"Dica", reviews:[]}
];

let container = document.getElementById("products");
let filteredProducts = [...products];

// ===== Funções =====
function saveProducts(){localStorage.setItem("products", JSON.stringify(products));}

// Carregar produtos do localStorage ao iniciar
function loadProducts() {
  const saved = localStorage.getItem("products");
  if (saved) {
    products = JSON.parse(saved);
    filteredProducts = [...products];
  }
}
loadProducts();

// ===== Render produtos =====
function render(list){
  if(!container) return;
  container.innerHTML="";
  list.forEach((p, indexInFiltered)=>{
    const realIndex = products.findIndex(prod => 
      prod.name === p.name && prod.price === p.price
    );
    
    let avgRating = 0;
    if(p.reviews && p.reviews.length>0){
      avgRating = Math.round(p.reviews.reduce((sum,r)=>sum+r.rating,0)/p.reviews.length);
    }
    container.innerHTML += `
      <div class="card">
        ${p.badge?`<div class="badge">${p.badge}</div>`:""}
        <div class="favorite" onclick="toggleFav(${realIndex})">${p.fav?"❤️":"🤍"}</div>
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        <h3>${p.name}</h3>
        <div class="rating">${"⭐".repeat(avgRating)}${avgRating===0?"Sem avaliações":""}</div>
        <div class="price">€${p.price.toFixed(2)}</div>
        <div style="display: flex; gap: 5px;">
          <a class="buy" href="${p.link}" target="_blank" onclick="trackClick(event)">Ver no parceiro</a>
          <button class="buy" onclick="openModal(${realIndex})">Detalhes</button>
        </div>
      </div>
    `;
  });
}

// ===== Inicial =====
render(filteredProducts);

// ===== Favoritos =====
function toggleFav(realIndex){
  products[realIndex].fav = !products[realIndex].fav; 
  saveProducts(); 
  filterProducts();
  if(currentModalIndex !== null && currentModalIndex === realIndex) {
    document.getElementById("modalFav").textContent = products[realIndex].fav?"❤️":"🤍";
  }
}

function showFavorites(){
  filteredProducts = products.filter(p=>p.fav); 
  render(filteredProducts);
}

function showAllProducts() {
  filteredProducts = [...products];
  render(filteredProducts);
}

// ===== Modal =====
let currentModalIndex = null;
function openModal(realIndex){
  currentModalIndex = realIndex;
  const p = products[realIndex];
  const modal = document.getElementById("productModal");
  modal.style.display="block";
  document.getElementById("modalImage").src=p.image;
  document.getElementById("modalImage").alt=p.name;
  document.getElementById("modalName").textContent=p.name;
  document.getElementById("modalCategory").textContent="Categoria: " + p.category;
  document.getElementById("modalPrice").textContent="€" + p.price.toFixed(2);
  document.getElementById("modalDescription").textContent=p.description || "Sem descrição";
  document.getElementById("modalLink").href=p.link;
  document.getElementById("modalFav").textContent=p.fav?"❤️":"🤍";
  displayReviews();
}

function closeModal(){
  document.getElementById("productModal").style.display="none";
  currentModalIndex = null;
}

function toggleFavModal(){
  if(currentModalIndex !== null) {
    toggleFav(currentModalIndex);
  }
}

// ===== Reviews =====
function submitReview(){
  if(currentModalIndex === null) return alert("Nenhum produto selecionado");
  
  const rating = parseInt(document.getElementById("userRating").value);
  const comment = document.getElementById("userComment").value.trim();
  
  if(!comment) return alert("Insira um comentário");
  if(rating < 1 || rating > 5) return alert("Avaliação inválida");
  
  products[currentModalIndex].reviews.push({
    rating, 
    comment,
    date: new Date().toLocaleDateString('pt-PT')
  });
  
  saveProducts();
  document.getElementById("userComment").value = "";
  displayReviews();
  render(filteredProducts);
}

function toggleReviews(){
  const div = document.getElementById("reviewsList");
  div.style.display = div.style.display === "none" ? "block" : "none";
}

function displayReviews(){
  const div = document.getElementById("reviewsList");
  div.innerHTML = "";
  
  if(currentModalIndex === null) return;
  
  const revs = products[currentModalIndex].reviews || [];
  
  if(revs.length === 0) {
    div.innerHTML = "<p>Sem reviews ainda. Seja o primeiro a avaliar!</p>";
    return;
  }
  
  revs.forEach(r=>{
    div.innerHTML += `<p><strong>⭐${r.rating}</strong> - ${r.comment} ${r.date ? `<small>(${r.date})</small>` : ''}</p>`;
  });
}

// ===== Filtros =====
document.getElementById("search")?.addEventListener("input", filterProducts);
document.getElementById("category")?.addEventListener("change", filterProducts);
document.getElementById("priceFilter")?.addEventListener("change", filterProducts);

function filterProducts(){
  const text = document.getElementById("search").value.toLowerCase();
  const cat = document.getElementById("category").value;
  const price = document.getElementById("priceFilter").value;

  filteredProducts = products.filter(p => {
    const matchName = p.name.toLowerCase().includes(text);
    const matchCat = cat === "all" || p.category === cat;
    
    let matchPrice = true;
    const priceVal = p.price;
    
    if(price === "low5") matchPrice = priceVal <= 5;
    else if(price === "low10") matchPrice = priceVal <= 10;
    else if(price === "low15") matchPrice = priceVal <= 15;
    else if(price === "low20") matchPrice = priceVal <= 20;
    else if(price === "mid") matchPrice = priceVal > 20 && priceVal <= 40;
    else if(price === "high") matchPrice = priceVal > 40;
    
    return matchName && matchCat && matchPrice;
  });
  
  render(filteredProducts);
}

// ===== Admin =====
function openLogin(){
  document.getElementById("loginBox").style.display = "block";
  document.addEventListener('keydown', function(e) {
    if(e.key === 'Escape') closeLogin();
  });
}

function closeLogin() {
  document.getElementById("loginBox").style.display = "none";
}

function login(){
  const email = document.getElementById("email").value;
  const pass = document.getElementById("password").value;
  
  if(email === ADMIN_EMAIL && pass === ADMIN_PASS){
    alert("Login admin efetuado com sucesso!");
    document.getElementById("loginBox").style.display = "none";
    document.getElementById("adminPanel").style.display = "block";
    updateStats();
    
    document.getElementById("email").value = "";
    document.getElementById("password").value = "";
  } else {
    alert("Credenciais incorretas!");
  }
}

function addProduct(){
  const name = document.getElementById("name").value.trim();
  const price = parseFloat(document.getElementById("price").value);
  const image = document.getElementById("image").value.trim();
  const link = document.getElementById("link").value.trim();
  const category = document.getElementById("cat").value;
  const description = document.getElementById("description").value.trim();
  const badge = document.getElementById("badge").value.trim();
  
  if(!name || isNaN(price) || !image || !link){
    return alert("Preencha todos os campos obrigatórios (nome, preço, imagem, link)");
  }
  
  products.push({
    name,
    price,
    image,
    link,
    category,
    description: description || "Sem descrição",
    badge: badge || "",
    fav: false,
    reviews: []
  });
  
  saveProducts(); 
  filterProducts();
  alert("Produto adicionado com sucesso!");
  
  document.getElementById("name").value = "";
  document.getElementById("price").value = "";
  document.getElementById("image").value = "";
  document.getElementById("link").value = "";
  document.getElementById("description").value = "";
  document.getElementById("badge").value = "";
}

function updateStats(){
  document.getElementById("onlineUsers").textContent = onlineUsers;
  document.getElementById("clicksPartner").textContent = clicksPartner;
  document.getElementById("completedSales").textContent = completedSales;
}

function trackClick(e){
  e.stopPropagation(); 
  clicksPartner++; 
  updateStats();
}

// ===== Fechar modal ao clicar fora =====
window.onclick = function(event) {
  const modal = document.getElementById("productModal");
  const login = document.getElementById("loginBox");
  
  if (event.target === modal) {
    closeModal();
  }
  if (event.target === login) {
    closeLogin();
  }
}

// ===== Estatísticas simuladas =====
setInterval(() => {
  onlineUsers = Math.floor(Math.random() * 20 + 1);
  completedSales = Math.floor(Math.random() * 10);
  updateStats();
}, 10000);