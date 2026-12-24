const S=[
{n:"Oud & Saffron",m:"Rich, deep and quietly opulent.",d:"A luxurious oud fragrance warmed by saffron and resinous woods.",t:"Saffron, bergamot",h:"Rose, oud",b:"Amber, cedar",p:249.99,c:"#e6c3bd",l:"#9c3848",group:"warm",lasting:"8-10 hours",stock:8},
{n:"Berries Weekend Pink",m:"Bright, sweet and effortlessly playful.",d:"A fruity floral eau de parfum with a soft pink finish.",t:"Red berries, pink grapefruit",h:"Rose petals, peony",b:"Musk, vanilla",p:249.99,c:"#dccbd9",l:"#7d4f74",group:"floral",lasting:"6-8 hours",stock:12},
{n:"Nomads Land",m:"Earthy, smoky and made for the open road.",d:"A bold woody fragrance with smoky depth and warm spice.",t:"Spice, citrus",h:"Leather, amber",b:"Oud, sandalwood",p:249.99,c:"#d3c1a7",l:"#7d4c32",group:"warm",lasting:"8-10 hours",stock:3},
{n:"Oud & Vanilla",m:"Creamy, warm and softly mysterious.",d:"Smooth vanilla wrapped in golden oud and aromatic woods.",t:"Vanilla, orange",h:"Oud, resin",b:"Tonka, cedar",p:249.99,c:"#dccbd9",l:"#77718e",group:"warm",lasting:"7-9 hours",stock:6},
{n:"Oud Mood Silk",m:"Elegant silk with a warm oud heart.",d:"A refined woody fragrance balancing soft florals and golden oud.",t:"Pink pepper, plum",h:"Oud, iris",b:"Silk musk, amber",p:199.99,c:"#e6c3bd",l:"#9c3848",group:"warm",lasting:"8-10 hours",stock:2},
{n:"Ramz Silver",m:"Clean, crisp and confidently modern.",d:"A cool aromatic fragrance built around fresh woods and musk.",t:"Apple, bergamot",h:"Lavender, sage",b:"Oakmoss, musk",p:320.00,c:"#c9d9d3",l:"#5f8f84",group:"fresh",lasting:"6-8 hours",stock:10},
{n:"Ramz Gold",m:"Warm gold with a polished, smoky edge.",d:"A rich amber fragrance with spice, oud and a smooth woody base.",t:"Saffron, cardamom",h:"Leather, incense",b:"Oud, amber",p:320.00,c:"#d3c1a7",l:"#7d4c32",group:"warm",lasting:"9-11 hours",stock:4},
{n:"Club 2 Club",m:"Dark, energetic and made for the night.",d:"A masculine evening fragrance with aromatic freshness and a deep base.",t:"Mint, citrus",h:"Geranium, woods",b:"Leather, amber",p:280.00,c:"#bfcfb9",l:"#547151",group:"fresh",lasting:"7-9 hours",stock:7}];
const formatRand=n=>`R${n.toLocaleString("en-ZA")}`;
const $=id=>document.getElementById(id),bag=S.map(()=>0);let cur=0;
try{
  const savedBag=JSON.parse(localStorage.getItem("scentsphere-cart-v2")||"[]");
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
  wishlist=new Set(JSON.parse(localStorage.getItem("scentsphere-wishlist-v2")||"[]"));
}catch{
  wishlist=new Set();
}
function show(i){cur=i;const s=S[i];
for(const [k,v] of [["name",s.n],["mood",s.m],["top",s.t],["heart",s.h],["base",s.b]])$(k).textContent=v;
$("add").textContent=s.stock===0?`Out of stock · ${formatRand(s.p)}`:`Add 100 ml to bag, ${formatRand(s.p)}`;
$("add").disabled=s.stock===0;
document.documentElement.style.setProperty("--tint",s.c);
document.documentElement.style.setProperty("--liquid",s.l);
[...$("picks").children].forEach((b,j)=>b.setAttribute("aria-pressed",j==i))}
function drawBag(){
const count=bag.reduce((a,b)=>a+b,0),total=bag.reduce((a,q,i)=>a+q*S[i].p,0);
$("bagBtn").textContent=`Cart (${count})`;
$("bag").innerHTML="<h2>Your cart</h2>"+(count
  ?`<div class="cart-items">${bag.map((q,i)=>q?`<div class="cart-item">
      <div class="cart-item-info"><strong>${S[i].n}</strong><small>100 ml · ${formatRand(S[i].p)}</small></div>
      <div class="quantity-control" aria-label="Quantity for ${S[i].n}">
        <button type="button" data-cart-action="decrease" data-i="${i}" aria-label="Decrease ${S[i].n} quantity">&minus;</button>
        <span>${q}</span>
        <button type="button" data-cart-action="increase" data-i="${i}" aria-label="Increase ${S[i].n} quantity">&plus;</button>
      </div>
      <strong class="cart-line-total">${formatRand(q*S[i].p)}</strong>
      <button class="cart-remove" type="button" data-cart-action="remove" data-i="${i}">Remove</button>
    </div>`:"").join("")}</div>
    <div class="cart-summary">
      <div><span>Subtotal</span><strong>${formatRand(total)}</strong></div>
      <div><span>Shipping</span><strong>Calculated at checkout</strong></div>
      <button class="checkout-button" type="button" id="checkoutBtn">Continue to checkout</button>
      <button class="clear-cart" type="button" data-cart-action="clear">Clear cart</button>
    </div>`
  :"<p>Your cart is empty. Explore the collection to find your fragrance.</p>");
localStorage.setItem("scentsphere-cart-v2",JSON.stringify(bag));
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
  localStorage.setItem("scentsphere-wishlist-v2",JSON.stringify([...wishlist]));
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
        <span><small>Size</small>100 ml</span>
        <span><small>Wear</small>${s.lasting}</span>
        <span><small>Price</small>${formatRand(s.p)}</span>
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
    localStorage.setItem("scentsphere-wishlist-v2",JSON.stringify([...wishlist]));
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
      ||(activePrice==="under2000"&&s.p<2000)
      ||(activePrice==="2000to2200"&&s.p>=2000&&s.p<=2200)
      ||(activePrice==="over2200"&&s.p>2200);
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
        <div class="product-meta"><h3><button class="product-name-button" type="button" data-detail="${realIndex}">${s.n}</button></h3><strong>${formatRand(s.p)}</strong></div>
        <p class="product-notes">${s.t} · ${s.h} · ${s.b}</p>
        <p class="stock-status ${stockClass}"><span aria-hidden="true"></span>${stockLabel}</p>
        <button class="card-add" data-add="${realIndex}" ${s.stock===0?"disabled":""}>${s.stock===0?"Unavailable":"Add 100 ml to bag"}</button>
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
    localStorage.setItem("scentsphere-wishlist-v2",JSON.stringify([...wishlist]));
    drawWishlist();
    drawCatalog();
  }
};

drawCatalog();
drawWishlist();
show(0);drawBag();

function slug(s){return s.n.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}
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
