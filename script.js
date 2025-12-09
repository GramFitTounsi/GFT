const products = [
  { id:1,name:"Salade César", price:13.5, comp:"Laitue • Poulet à l'ail • Tomates cerises • Oignons • Œuf • Sauce César maison", note:"Une salade classique, fraîche et riche en protéines." },
  { id:2,name:"Slayta GramFit", price:30, comp:"Laitue • Carottes • Concombre • Maïs • Fruits de saison • Amandes effilées • Corcorape", note:"Le mix parfait entre croquant, fraîcheur et vitamines." },
  { id:3,name:"Goffy Slayta", price:35, comp:"Épinards • Laitue • Concombre • Tomates cerises • Carottes râpées • Poulet grillé • Sauce légère", note:"Salade complète et équilibrée, idéale pour les sportifs." },
  { id:4,name:"Mouka PowerPlate", price:40, comp:"Poulet grillé • Légumes sautés • Riz complet", note:"Assiette protéinée et saine pour booster ton énergie." },
  { id:5,name:"Care ChikeRice", price:45, comp:"Poulet sauté au curry rouge • Riz • Épinards • Tomates cerises", note:"Plat savoureux et légèrement épicé qui rassasie sans alourdir." },
  { id:6,name:"Omletta's Gram", price:25, comp:"Œufs • Épinards frais • Fromage blanc • Tomate • Huile d’olive • Herbes", note:"Une omelette healthy parfaite pour le déjeuner ou le dîner." }
];

let cart = [];

// AFFICHER LES PRODUITS
function renderProducts(){
  const list = document.getElementById("product-list");
  list.innerHTML = "";
  products.forEach(p=>{
    const card=document.createElement("div");
    card.className="card";
    card.innerHTML=`<h3>${p.name}</h3>
      <div class="price">${p.price} DT / 100g</div>
      <div class="comp">${p.comp}</div>
      <div class="note small">🍃 ${p.note}</div>
      <div class="controls">
        <label class="small">Poids (g)</label>
        <input type="number" id="w-${p.id}" min="50" step="50" value="100">
        <button class="btn primary" onclick="addToCart(${p.id})">3abi l9offa</button>
      </div>`;
    list.appendChild(card);
  });
}

// AJOUTER AU PANIER
function addToCart(id){
  const product=products.find(p=>p.id===id);
  const weight=parseInt(document.getElementById(`w-${id}`).value)||100;
  cart.push({ id:product.id, name:product.name, weight, lineTotal:(product.price*weight)/100 });
  renderCart();
}

// AFFICHER LE PANIER
function renderCart(){
  const container=document.getElementById("cart-items");
  const summary=document.getElementById("cart-summary");
  container.innerHTML="";
  if(cart.length===0){
    container.innerHTML="<p class='small'>9oftk Fergha</p>";
    summary.innerHTML="";
    document.getElementById("open-order-btn").style.display="none";
    return;
  }
  document.getElementById("open-order-btn").style.display="block";
  let total=0;
  cart.forEach((item,idx)=>{
    total+=item.lineTotal;
    const row=document.createElement("div");
    row.className="cart-line";
    row.innerHTML=`<div class="meta"><div class="title">${item.name}</div><div class="sub">${item.weight} g — ${item.lineTotal.toFixed(2)} DT</div></div>
      <div><button class="btn secondary" onclick="removeCart(${idx})">Fassakh</button></div>`;
    container.appendChild(row);
  });
  summary.innerHTML=`<div>Total : <strong>${total.toFixed(2)} DT</strong></div>`;
}

// SUPPRIMER UN ARTICLE
function removeCart(idx){cart.splice(idx,1);renderCart();}

// VIDER LE PANIER
function clearCart(){
  if(!confirm("Vider complètement el 9offa ?")) return;
  cart=[];
  renderCart();
}

// OUVRIR FORMULAIRE COMMANDE
function openOrder(){
  if(cart.length===0){alert("9oftk Fergha — ajoute au moins un produit.");return;}
  document.getElementById("order-section").style.display="block";
  window.scrollTo({top:document.getElementById("order-section").offsetTop, behavior:"smooth"});
}

// CHAMP AUTRE VILLE
document.getElementById("cust-city").addEventListener("change",function(){
  const other=document.getElementById("cust-city-other");
  if(this.value==="Autre"){other.style.display="block";other.required=true;}else{other.style.display="none";other.required=false;}
});

// CONFIRMER LA COMMANDE
document.getElementById("order-form").addEventListener("submit",function(ev){
  ev.preventDefault();
  if(cart.length===0){alert("9oftk Fergha — ajoute au moins un produit.");return;}

  const name=document.getElementById("cust-name").value.trim();
  const phone=document.getElementById("cust-phone").value.trim();
  let city=document.getElementById("cust-city").value;
  if(city==="Autre") city=document.getElementById("cust-city-other").value.trim();
  const address=document.getElementById("cust-address").value.trim();

  const subtotal=cart.reduce((sum,it)=>sum+it.lineTotal,0);
  const delivery=8;
  const total=subtotal+delivery;

  const invoice=document.getElementById("invoice");
  invoice.style.display="block";
  invoice.innerHTML=`<h3>Facture — GramFit Tounsi</h3>
    <p><strong>Client :</strong> ${name}</p>
    <p><strong>Téléphone :</strong> ${phone}</p>
    <p><strong>Adresse :</strong> ${address}, ${city}</p>
    <hr/>
    <h4>Détails commande :</h4>
    <ul>${cart.map(it=>`<li>${it.name} — ${it.weight} g : ${it.lineTotal.toFixed(2)} DT</li>`).join("")}</ul>
    <p class="small"><strong>Sous-total :</strong> ${subtotal.toFixed(2)} DT</p>
    <p class="small"><strong>Frais de livraison :</strong> ${delivery.toFixed(2)} DT</p>
    <p class="small"><strong>Délai estimé :</strong> 3 jours</p>
    <h3>Total : ${total.toFixed(2)} DT</h3>`;
});

// INITIALISATION
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();
renderCart();
