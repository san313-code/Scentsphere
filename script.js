const S=[
{n:"Tidewater",m:"Cool and clean, like linen dried beside the sea.",t:"Bergamot, sea salt",h:"Sage, iris",b:"Driftwood, white musk",p:95,c:"#c9d9d3",l:"#5f8f84"},
{n:"Fig Hour",m:"Green and milky, a late afternoon under the tree.",t:"Fig leaf, mandarin",h:"Fig fruit, violet",b:"Sandalwood, tonka",p:110,c:"#dccbd9",l:"#7d4f74"},
{n:"Ember Rose",m:"Warm and smoky, made for evenings.",t:"Pink pepper, plum",h:"Damask rose, clove",b:"Oud, amber",p:125,c:"#e6c3bd",l:"#9c3848"}];
const $=id=>document.getElementById(id),bag=S.map(()=>0);let cur=0;
function show(i){cur=i;const s=S[i];
for(const [k,v] of [["name",s.n],["label",s.n],["mood",s.m],["top",s.t],["heart",s.h],["base",s.b]])$(k).textContent=v;
$("add").textContent=`Add 50 ml to bag, $${s.p}`;
document.documentElement.style.setProperty("--tint",s.c);
document.documentElement.style.setProperty("--liquid",s.l);
[...$("picks").children].forEach((b,j)=>b.setAttribute("aria-pressed",j==i))}
function drawBag(){
const count=bag.reduce((a,b)=>a+b,0),total=bag.reduce((a,q,i)=>a+q*S[i].p,0);
$("bagBtn").textContent=`Bag (${count})`;
$("bag").innerHTML="<h2>Your bag</h2>"+(count?bag.map((q,i)=>q?`<p>${S[i].n} × ${q}, $${q*S[i].p} <button data-i="${i}">Remove one</button></p>`:"").join("")+`<p><strong>Total $${total}</strong></p>`:"<p>Your bag is empty. Choose a scent below.</p>")}
S.forEach((s,i)=>{const b=document.createElement("button");b.textContent=s.n;b.onclick=()=>show(i);$("picks").append(b)});
$("add").onclick=()=>{bag[cur]++;drawBag()};
$("bag").onclick=e=>{const i=e.target.dataset.i;if(i!==undefined){bag[i]--;drawBag()}};
$("bagBtn").onclick=()=>{const b=$("bag");b.hidden=!b.hidden;$("bagBtn").setAttribute("aria-expanded",!b.hidden)};
show(0);drawBag();
