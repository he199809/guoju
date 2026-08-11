let decade="all", genre="", search="", sort="new";
const $=s=>document.querySelector(s), grid=$("#grid"), empty=$("#empty");
const years=[...new Set(DRAMAS.map(x=>Math.floor(x.year/10)*10))].sort((a,b)=>a-b);
const genres=[...new Set(DRAMAS.flatMap(x=>x.genres))].sort();

function init(){
  $("#count").textContent=DRAMAS.length;
  $("#decades").innerHTML='<button class="decade active" data-d="all">全部</button>'+years.map(y=>`<button class="decade" data-d="${y}">${y}s</button>`).join("");
  $("#genre").innerHTML='<option value="">全部类型</option>'+genres.map(g=>`<option>${g}</option>`).join("");
  $("#decades").addEventListener("click",e=>{if(!e.target.matches(".decade"))return;decade=e.target.dataset.d;document.querySelectorAll(".decade").forEach(x=>x.classList.remove("active"));e.target.classList.add("active");render()});
  $("#search").addEventListener("input",e=>{search=e.target.value.trim().toLowerCase();render()});
  $("#genre").addEventListener("change",e=>{genre=e.target.value;render()});
  $("#sort").addEventListener("change",e=>{sort=e.target.value;render()});
  $("#randomBtn").onclick=()=>openDetail(DRAMAS[Math.floor(Math.random()*DRAMAS.length)]);
  $("#themeBtn").onclick=()=>document.body.classList.toggle("light");
  render(); renderGenres();
}
function filtered(){
 return DRAMAS.filter(x=>(decade==="all"||Math.floor(x.year/10)*10==decade)&&(!genre||x.genres.includes(genre))&&(!search||[x.title,x.cast,x.director,...x.genres].join(" ").toLowerCase().includes(search)))
 .sort((a,b)=>sort==="rating"?b.rating-a.rating:sort==="old"?a.year-b.year:b.year-a.year)
}
function render(){
 const list=filtered();$("#resultCount").textContent=`${list.length} RESULTS`;
 grid.innerHTML=list.map(x=>`<article class="card" onclick="openDetail(DRAMAS.find(d=>d.id===${x.id}))">
 <div class="poster" style="--c1:${x.c1};--c2:${x.c2}"><span class="year-badge">${x.year}</span><strong class="poster-title">${x.title}</strong></div>
 <div class="card-body"><div class="card-title">${x.title}<span class="stars">★ ${x.rating}</span></div><div class="meta">${x.director} · ${x.cast.split(" / ")[0]}</div><div class="chips">${x.genres.map(g=>`<span class="chip">${g}</span>`).join("")}</div></div></article>`).join("");
 empty.hidden=list.length>0;
}
function renderGenres(){
 $("#genreMap").innerHTML=genres.map(g=>{let n=DRAMAS.filter(x=>x.genres.includes(g)).length;return `<div class="genre-item"><strong>${g}</strong><span>${n} 部收录作品</span><div class="genre-bar"></div></div>`}).join("");
}
function openDetail(x){
 if(!x)return;
 $("#detailPoster").style.cssText=`--c1:${x.c1};--c2:${x.c2};background:linear-gradient(145deg,var(--c1),var(--c2))`;
 $("#detailYear").textContent=`${x.year} · CHINESE DRAMA`;
 $("#detailTitle").textContent=x.title;
 $("#detailMeta").textContent=`★ ${x.rating}  /  ${x.year}`;
 $("#detailGenres").innerHTML=x.genres.map(g=>`<span class="chip">${g}</span>`).join("");
 $("#detailDesc").textContent=x.desc;
 $("#detailDirector").textContent=x.director;
 $("#detailCast").textContent=x.cast;
 $("#modal").classList.add("open");$("#modal").setAttribute("aria-hidden","false");
}
document.addEventListener("click",e=>{if(e.target.matches("[data-close]")){$("#modal").classList.remove("open");$("#modal").setAttribute("aria-hidden","true")}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){$("#modal").classList.remove("open")}});
init();
