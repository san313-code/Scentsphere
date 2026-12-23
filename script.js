const S=[
{n:"Tidewater",m:"Cool and clean, like linen dried beside the sea.",t:"Bergamot, sea salt",h:"Sage, iris",b:"Driftwood, white musk",p:95,c:"#c9d9d3",l:"#5f8f84",group:"fresh"},
{n:"Fig Hour",m:"Green and milky, a late afternoon under the tree.",t:"Fig leaf, mandarin",h:"Fig fruit, violet",b:"Sandalwood, tonka",p:110,c:"#dccbd9",l:"#7d4f74",group:"floral"},
{n:"Ember Rose",m:"Warm and smoky, made for evenings.",t:"Pink pepper, plum",h:"Damask rose, clove",b:"Oud, amber",p:125,c:"#e6c3bd",l:"#9c3848",group:"warm"},
{n:"Green Room",m:"A quiet garden after the morning rain.",t:"Cucumber, basil",h:"Neroli, tomato leaf",b:"Oak moss, cedar",p:105,c:"#bfcfb9",l:"#547151",group:"fresh"},
{n:"Quiet Iris",m:"Powdered petals, pale woods and soft skin.",t:"Pear, violet leaf",h:"Iris, magnolia",b:"Cashmere, vanilla",p:115,c:"#d8d4e2",l:"#77718e",group:"floral"},
{n:"Velvet Nocturne",m:"Dark amber for the hours after midnight.",t:"Cardamom, orange peel",h:"Incense, tobacco",b:"Amber, labdanum",p:135,c:"#d3c1a7",l:"#7d4c32",group:"warm"}];
const $=id=>document.getElementById(id),bag=S.map(()=>0);let cur=0;
try{
  const savedBag=JSON.parse(localStorage.getItem("ondine-cart"));
  if(Array.isArray(savedBag)&&savedBag.length===S.length){
    savedBag.forEach((quantity,i)=>{
      bag[i]=Number.isInteger(quantity)&&quantity>0?quantity:0;
    });
  }
}catch{}
let activeFilter="all";
let activePrice="all";
let activeSort="featured";
let wishlist;
try{
  wishlist=new Set(JSON.parse(localStorage.getItem("ondine-wishlist"))||[]);
}catch{
  wishlist=new Set();
}
function show(i){cur=i;const s=S[i];
for(const [k,v] of [["name",s.n],["label",s.n],["mood",s.m],["top",s.t],["heart",s.h],["base",s.b]])$(k).textContent=v;
$("add").textContent=`Add 50 ml to bag, $${s.p}`;
document.documentElement.style.setProperty("--tint",s.c);
document.documentElement.style.setProperty("--liquid",s.l);
[...$("picks").children].forEach((b,j)=>b.setAttribute("aria-pressed",j==i))}
function drawBag(){
const count=bag.reduce((a,b)=>a+b,0),total=bag.reduce((a,q,i)=>a+q*S[i].p,0);
$("bagBtn").textContent=`Cart (${count})`;
$("bag").innerHTML="<h2>Your cart</h2>"+(count
  ?`<div class="cart-items">${bag.map((q,i)=>q?`<div class="cart-item">
      <div class="cart-item-info"><strong>${S[i].n}</strong><small>50 ml · $${S[i].p}</small></div>
      <div class="quantity-control" aria-label="Quantity for ${S[i].n}">
        <button type="button" data-cart-action="decrease" data-i="${i}" aria-label="Decrease ${S[i].n} quantity">&minus;</button>
        <span>${q}</span>
        <button type="button" data-cart-action="increase" data-i="${i}" aria-label="Increase ${S[i].n} quantity">&plus;</button>
      </div>
      <strong class="cart-line-total">$${q*S[i].p}</strong>
      <button class="cart-remove" type="button" data-cart-action="remove" data-i="${i}">Remove</button>
    </div>`:"").join("")}</div>
    <div class="cart-summary">
      <div><span>Subtotal</span><strong>$${total}</strong></div>
      <div><span>Shipping</span><strong>Calculated at checkout</strong></div>
      <button class="checkout-button" type="button" id="checkoutBtn">Continue to checkout</button>
      <button class="clear-cart" type="button" data-cart-action="clear">Clear cart</button>
    </div>`
  :"<p>Your cart is empty. Explore the collection to find your fragrance.</p>");
localStorage.setItem("ondine-cart",JSON.stringify(bag));
}
S.forEach((s,i)=>{const b=document.createElement("button");b.textContent=s.n;b.onclick=()=>show(i);$("picks").append(b)});
$("add").onclick=()=>{bag[cur]++;drawBag()};
$("bag").onclick=e=>{
  if(e.target.id==="checkoutBtn"){
    e.target.textContent="Checkout is available in the full shop";
    e.target.disabled=true;
    return;
  }
  if(e.target.dataset.cartAction==="clear"){
    bag.fill(0);
    drawBag();
    return;
  }
  const i=Number(e.target.dataset.i);
  if(e.target.dataset.i===undefined)return;
  if(e.target.dataset.cartAction==="increase")bag[i]++;
  if(e.target.dataset.cartAction==="decrease")bag[i]=Math.max(0,bag[i]-1);
  if(e.target.dataset.cartAction==="remove")bag[i]=0;
  if(e.target.dataset.cartAction==="clear")bag.fill(0);
  drawBag();
};
$("bagBtn").onclick=()=>{
  const b=$("bag");
  b.hidden=!b.hidden;
  $("bagBtn").setAttribute("aria-expanded",!b.hidden);
  if(!b.hidden)$("wishlist").hidden=true,$("wishlistBtn").setAttribute("aria-expanded","false");
};

function drawWishlist(){
  $("wishlistBtn").textContent=`Wishlist (${wishlist.size})`;
  $("wishlist").innerHTML="<h2>Your wishlist</h2>"+(wishlist.size
    ?`<div class="wishlist-items">${[...wishlist].map(i=>`<div class="wishlist-item"><strong>${S[i].n}</strong><button data-remove-wishlist="${i}" type="button">Remove</button></div>`).join("")}</div>`
    :"<p>Your wishlist is empty. Save fragrances you would like to revisit.</p>");
}

$("wishlistBtn").onclick=()=>{
  const panel=$("wishlist");
  panel.hidden=!panel.hidden;
  $("wishlistBtn").setAttribute("aria-expanded",!panel.hidden);
  if(!panel.hidden)$("bag").hidden=true,$("bagBtn").setAttribute("aria-expanded","false");
};
$("wishlist").onclick=e=>{
  if(!e.target.matches("[data-remove-wishlist]"))return;
  const i=Number(e.target.dataset.removeWishlist);
  wishlist.delete(i);
  localStorage.setItem("ondine-wishlist",JSON.stringify([...wishlist]));
  drawWishlist();
  drawCatalog();
};

function drawCatalog(filter=activeFilter){
  activeFilter=filter;
  const query=$("searchInput").value.trim().toLowerCase();
  let matches=S.filter(s=>{
    const inFilter=filter==="all"||s.group===filter;
    const inPrice=activePrice==="all"
      ||(activePrice==="under110"&&s.p<110)
      ||(activePrice==="110to125"&&s.p>=110&&s.p<=125)
      ||(activePrice==="over125"&&s.p>125);
    const searchable=[s.n,s.m,s.t,s.h,s.b,s.group].join(" ").toLowerCase();
    return inFilter&&inPrice&&searchable.includes(query);
  });
  if(activeSort==="name")matches=[...matches].sort((a,b)=>a.n.localeCompare(b.n));
  if(activeSort==="price-low")matches=[...matches].sort((a,b)=>a.p-b.p);
  if(activeSort==="price-high")matches=[...matches].sort((a,b)=>b.p-a.p);
  $("clearSearch").hidden=query.length===0;
  $("resultCount").textContent=`${matches.length} ${matches.length===1?"fragrance":"fragrances"}`;
  $("productGrid").innerHTML=matches.length?matches.map(s=>{
    const realIndex=S.indexOf(s);
    return `<article class="product-card">
      <div class="product-art" style="--card-tint:${s.c};--card-liquid:${s.l}">
        <button class="wishlist-toggle" data-wishlist="${realIndex}" aria-label="${wishlist.has(realIndex)?`Remove ${s.n} from wishlist`:`Add ${s.n} to wishlist`}" aria-pressed="${wishlist.has(realIndex)}">${wishlist.has(realIndex)?"♥":"♡"}</button>
        <div class="mini-bottle"><span>${s.n}</span></div>
      </div>
      <div class="product-info">
        <div class="product-meta"><h3>${s.n}</h3><strong>$${s.p}</strong></div>
        <p class="product-notes">${s.t} · ${s.h} · ${s.b}</p>
        <button class="card-add" data-add="${realIndex}">Add 50 ml to bag</button>
      </div>
    </article>`;
  }).join(""):`<div class="no-results"><strong>No fragrances found</strong><p>Try another name or scent note.</p></div>`;
}

$("filters").onclick=e=>{
  if(!e.target.matches("[data-filter]"))return;
  document.querySelectorAll(".filter").forEach(b=>{
    const active=b===e.target;
    b.classList.toggle("active",active);
    b.setAttribute("aria-pressed",active);
  });
  drawCatalog(e.target.dataset.filter);
};
$("catalogSearch").onsubmit=e=>e.preventDefault();
$("searchInput").oninput=()=>drawCatalog();
$("clearSearch").onclick=()=>{
  $("searchInput").value="";
  $("searchInput").focus();
  drawCatalog();
};
$("priceFilter").onchange=e=>{
  activePrice=e.target.value;
  drawCatalog();
};
$("sortFilter").onchange=e=>{
  activeSort=e.target.value;
  drawCatalog();
};
$("resetFilters").onclick=()=>{
  activeFilter="all";
  activePrice="all";
  activeSort="featured";
  $("searchInput").value="";
  $("priceFilter").value="all";
  $("sortFilter").value="featured";
  document.querySelectorAll(".filter").forEach(button=>{
    const active=button.dataset.filter==="all";
    button.classList.toggle("active",active);
    button.setAttribute("aria-pressed",active);
  });
  drawCatalog();
};
document.querySelectorAll("[data-category]").forEach(card=>{
  card.onclick=()=>{
    const filter=card.dataset.category;
    document.querySelectorAll(".filter").forEach(button=>{
      const active=button.dataset.filter===filter;
      button.classList.toggle("active",active);
      button.setAttribute("aria-pressed",active);
    });
    drawCatalog(filter);
    $("catalog").scrollIntoView({behavior:"smooth"});
  };
});
$("productGrid").onclick=e=>{
  if(e.target.matches("[data-add]")){bag[Number(e.target.dataset.add)]++;drawBag()}
  if(e.target.matches("[data-wishlist]")){
    const i=Number(e.target.dataset.wishlist);
    wishlist.has(i)?wishlist.delete(i):wishlist.add(i);
    localStorage.setItem("ondine-wishlist",JSON.stringify([...wishlist]));
    drawWishlist();
    drawCatalog();
  }
};

drawCatalog();
drawWishlist();
show(0);drawBag();
