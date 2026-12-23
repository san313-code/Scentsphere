const S=[
{n:"Tidewater",m:"Cool and clean, like linen dried beside the sea.",d:"A bright eau de parfum for slow mornings and open windows.",t:"Bergamot, sea salt",h:"Sage, iris",b:"Driftwood, white musk",p:95,c:"#c9d9d3",l:"#5f8f84",group:"fresh",lasting:"6-8 hours",stock:12},
{n:"Fig Hour",m:"Green and milky, a late afternoon under the tree.",d:"A soft, leafy fragrance with a creamy heart and warm woody finish.",t:"Fig leaf, mandarin",h:"Fig fruit, violet",b:"Sandalwood, tonka",p:110,c:"#dccbd9",l:"#7d4f74",group:"floral",lasting:"7-9 hours",stock:3},
{n:"Ember Rose",m:"Warm and smoky, made for evenings.",d:"Damask rose meets glowing spice and resin in a deep evening perfume.",t:"Pink pepper, plum",h:"Damask rose, clove",b:"Oud, amber",p:125,c:"#e6c3bd",l:"#9c3848",group:"warm",lasting:"8-10 hours",stock:8},
{n:"Green Room",m:"A quiet garden after the morning rain.",d:"Herbal and fresh, with crisp leaves and the calm of wet earth.",t:"Cucumber, basil",h:"Neroli, tomato leaf",b:"Oak moss, cedar",p:105,c:"#bfcfb9",l:"#547151",group:"fresh",lasting:"6-8 hours",stock:0},
{n:"Quiet Iris",m:"Powdered petals, pale woods and soft skin.",d:"An intimate floral with pear brightness and a cashmere-soft base.",t:"Pear, violet leaf",h:"Iris, magnolia",b:"Cashmere, vanilla",p:115,c:"#d8d4e2",l:"#77718e",group:"floral",lasting:"7-9 hours",stock:6},
{n:"Velvet Nocturne",m:"Dark amber for the hours after midnight.",d:"A rich, enveloping blend of spice, incense and polished amber.",t:"Cardamom, orange peel",h:"Incense, tobacco",b:"Amber, labdanum",p:135,c:"#d3c1a7",l:"#7d4c32",group:"warm",lasting:"9-11 hours",stock:2}];
const $=id=>document.getElementById(id),bag=S.map(()=>0);let cur=0;
try{
  const savedBag=JSON.parse(localStorage.getItem("scentsphere-cart")||localStorage.getItem("ondine-cart"));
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
  wishlist=new Set(JSON.parse(localStorage.getItem("scentsphere-wishlist")||localStorage.getItem("ondine-wishlist"))||[]);
}catch{
  wishlist=new Set();
}
function show(i){cur=i;const s=S[i];
for(const [k,v] of [["name",s.n],["mood",s.m],["top",s.t],["heart",s.h],["base",s.b]])$(k).textContent=v;
$("add").textContent=s.stock===0?`Out of stock · $${s.p}`:`Add 50 ml to bag, $${s.p}`;
$("add").disabled=s.stock===0;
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
localStorage.setItem("scentsphere-cart",JSON.stringify(bag));
}
S.forEach((s,i)=>{const b=document.createElement("button");b.textContent=s.n;b.onclick=()=>show(i);$("picks").append(b)});
$("add").onclick=()=>{if(bag[cur]<S[cur].stock)bag[cur]++;drawBag()};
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
  if(e.target.dataset.cartAction==="increase"){
    if(bag[i]<S[i].stock)bag[i]++;
  }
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
  localStorage.setItem("scentsphere-wishlist",JSON.stringify([...wishlist]));
  drawWishlist();
  drawCatalog();
};

function openProductDetails(i){
  const s=S[i];
  const stockLabel=s.stock===0?"Out of stock":s.stock<=3?`Only ${s.stock} left in stock`:"In stock";
  const stockClass=s.stock===0?"out":s.stock<=3?"low":"";
  $("productDetails").innerHTML=`<div class="detail-view" style="--detail-tint:${s.c}">
    <div class="detail-art">
      <img src="assets/${slug(s)}.jpg" alt="${s.n} bottle">
    </div>
    <div class="detail-copy">
      <p class="eyebrow">${s.group} eau de parfum</p>
      <h2 id="detailName">${s.n}</h2>
      <p class="detail-mood">${s.d}</p>
      <dl class="detail-notes">
        <dt>Top</dt><dd>${s.t}</dd>
        <dt>Heart</dt><dd>${s.h}</dd>
        <dt>Base</dt><dd>${s.b}</dd>
      </dl>
      <div class="detail-meta">
        <span><small>Size</small>50 ml</span>
        <span><small>Wear</small>${s.lasting}</span>
        <span><small>Price</small>$${s.p}</span>
      </div>
      <p class="stock-status ${stockClass}"><span aria-hidden="true"></span>${stockLabel}</p>
      <div class="detail-actions">
        <button class="detail-add" type="button" data-detail-add="${i}" ${s.stock===0?"disabled":""}>${s.stock===0?"Out of stock":"Add to cart"}</button>
        <button class="detail-wishlist" type="button" data-detail-wishlist="${i}" aria-label="${wishlist.has(i)?`Remove ${s.n} from wishlist`:`Add ${s.n} to wishlist`}">${wishlist.has(i)?"♥":"♡"}</button>
      </div>
    </div>
  </div>`;
  $("productDialog").showModal();
}

$("dialogClose").onclick=()=>$("productDialog").close();
$("productDialog").onclick=e=>{
  if(e.target===e.currentTarget)$("productDialog").close();
  if(e.target.matches("[data-detail-add]")){
    const i=Number(e.target.dataset.detailAdd);
    if(S[i].stock>0&&bag[i]<S[i].stock){bag[i]++;drawBag()}
  }
  if(e.target.matches("[data-detail-wishlist]")){
    const i=Number(e.target.dataset.detailWishlist);
    wishlist.has(i)?wishlist.delete(i):wishlist.add(i);
    localStorage.setItem("scentsphere-wishlist",JSON.stringify([...wishlist]));
    drawWishlist();
    drawCatalog();
    openProductDetails(i);
  }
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
    const stockClass=s.stock===0?"out":s.stock<=3?"low":"";
    const stockLabel=s.stock===0?"Out of stock":s.stock<=3?`Only ${s.stock} left`:"In stock";
    return `<article class="product-card">
      <div class="product-art" style="--card-tint:${s.c};--card-liquid:${s.l}">
        <button class="wishlist-toggle" data-wishlist="${realIndex}" aria-label="${wishlist.has(realIndex)?`Remove ${s.n} from wishlist`:`Add ${s.n} to wishlist`}" aria-pressed="${wishlist.has(realIndex)}">${wishlist.has(realIndex)?"♥":"♡"}</button>
        <button class="detail-trigger" type="button" data-detail="${realIndex}" aria-label="View ${s.n} details"><img src="assets/${slug(s)}.jpg" srcset="assets/${slug(s)}-450.jpg 450w, assets/${slug(s)}.jpg 900w" sizes="(max-width:500px) 92vw, (max-width:960px) 46vw, 340px" width="900" height="1125" loading="lazy" alt=""><span>View details</span></button>
      </div>
      <div class="product-info">
        <div class="product-meta"><h3><button class="product-name-button" type="button" data-detail="${realIndex}">${s.n}</button></h3><strong>$${s.p}</strong></div>
        <p class="product-notes">${s.t} · ${s.h} · ${s.b}</p>
        <p class="stock-status ${stockClass}"><span aria-hidden="true"></span>${stockLabel}</p>
        <button class="card-add" data-add="${realIndex}" ${s.stock===0?"disabled":""}>${s.stock===0?"Unavailable":"Add 50 ml to bag"}</button>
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
  if(e.target.closest("[data-detail]")){
    openProductDetails(Number(e.target.closest("[data-detail]").dataset.detail));
  }
  if(e.target.matches("[data-add]")){
    const i=Number(e.target.dataset.add);
    if(S[i].stock>0&&bag[i]<S[i].stock){bag[i]++;drawBag()}
  }
  if(e.target.matches("[data-wishlist]")){
    const i=Number(e.target.dataset.wishlist);
    wishlist.has(i)?wishlist.delete(i):wishlist.add(i);
    localStorage.setItem("scentsphere-wishlist",JSON.stringify([...wishlist]));
    drawWishlist();
    drawCatalog();
  }
};

drawCatalog();
drawWishlist();
show(0);drawBag();

function slug(s){return s.n.toLowerCase().replace(/ /g,"-")}
const video=$("heroVideo"),toggle=$("videoToggle");
const label=()=>toggle.textContent=video.paused?"Play video":"Pause video";
video.onplay=video.onpause=label;
toggle.onclick=()=>video.paused?video.play():video.pause();
if(matchMedia("(prefers-reduced-motion: reduce)").matches){video.removeAttribute("autoplay");video.pause()}
label();
if("IntersectionObserver" in window&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{rootMargin:"0px 0px -8% 0px"});
  document.querySelectorAll(".section-heading,.category-grid,.catalog-heading,.review-grid,.story>div,.service-card,.contact-checkout>article").forEach(el=>{el.classList.add("reveal");io.observe(el)});
}
