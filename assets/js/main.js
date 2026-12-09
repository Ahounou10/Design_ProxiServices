const header=document.querySelector("#site-header");
const menuButton=document.querySelector(".menu-toggle");
const toast=document.querySelector("#toast");
const progress=document.querySelector(".scroll-progress span");
const aura=document.querySelector(".cursor-aura");
let toastTimer;

function showMessage(message){
 if(!toast)return;
 toast.textContent=message;
 toast.classList.add("visible");
 window.clearTimeout(toastTimer);
 toastTimer=window.setTimeout(()=>toast.classList.remove("visible"),3600);
}

// Navigation mobile accessible, refermée après sélection ou touche Échap.
if(header&&menuButton){
 const getMenu=()=>{
  let nav=header.querySelector(".mobile-nav");
  if(!nav){
   nav=document.createElement("nav");
   nav.className="mobile-nav";
   nav.setAttribute("aria-label","Navigation mobile");
   nav.innerHTML='<a href="#accueil">Accueil</a><a href="#domaines">Les domaines</a><a href="#fonctionnement">Le concept</a><a href="#professionnels">Espace professionnel</a><a href="#connexion">Se connecter</a>';
   header.appendChild(nav);
  }
  return nav;
 };
 const closeMenu=()=>{
  header.classList.remove("menu-open");
  menuButton.setAttribute("aria-expanded","false");
  menuButton.setAttribute("aria-label","Ouvrir le menu");
  getMenu().hidden=true;
 };
 menuButton.addEventListener("click",()=>{
  const open=menuButton.getAttribute("aria-expanded")!=="true";
  menuButton.setAttribute("aria-expanded",String(open));
  menuButton.setAttribute("aria-label",open?"Fermer le menu":"Ouvrir le menu");
  header.classList.toggle("menu-open",open);
  getMenu().hidden=!open;
 });
 getMenu().addEventListener("click",event=>{if(event.target.closest("a"))closeMenu();});
 document.addEventListener("keydown",event=>{if(event.key==="Escape")closeMenu();});
 window.addEventListener("resize",()=>{if(window.innerWidth>780)closeMenu();},{passive:true});
}

// Une seule lecture du scroll pilote l'en-tête et la progression globale.
let scrollQueued=false;
function updateScroll(){
 const max=document.documentElement.scrollHeight-window.innerHeight;
 const amount=max>0?(window.scrollY/max)*100:0;
 if(progress)progress.style.width=amount+"%";
 if(header)header.classList.toggle("is-scrolled",window.scrollY>24);
 scrollQueued=false;
}
window.addEventListener("scroll",()=>{
 if(!scrollQueued){window.requestAnimationFrame(updateScroll);scrollQueued=true;}
},{passive:true});
updateScroll();

// Apparitions séquencées, sans bloquer le contenu si l'API n'existe pas.
const revealItems=document.querySelectorAll(".reveal");
if("IntersectionObserver"in window&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
 const observer=new IntersectionObserver((entries,instance)=>{
  entries.forEach(entry=>{
   if(entry.isIntersecting){entry.target.classList.add("is-visible");instance.unobserve(entry.target);}
  });
 },{threshold:.12,rootMargin:"0px 0px -28px 0px"});
 revealItems.forEach(item=>observer.observe(item));
}else revealItems.forEach(item=>item.classList.add("is-visible"));

// Suggestions et domaines préremplissent la recherche sans déclencher de fausse navigation.
const serviceInput=document.querySelector("#service-query");
document.querySelectorAll(".suggestion").forEach(button=>button.addEventListener("click",()=>{
 if(serviceInput){serviceInput.value=button.dataset.query||"";serviceInput.focus();}
}));
document.querySelectorAll(".domain-card").forEach(card=>card.addEventListener("click",()=>{
 if(serviceInput)serviceInput.value=card.dataset.category||"";
}));

// Recherche de démonstration : aucun résultat fictif n'est affiché.
const searchForm=document.querySelector("#search-form");
if(searchForm)searchForm.addEventListener("submit",event=>{
 event.preventDefault();
 const service=serviceInput?.value.trim();
 const location=document.querySelector("#location-query")?.value;
 showMessage("La recherche de "+(service||"tous les services")+(location?" à "+location:"")+" sera disponible dès le branchement de l'annuaire.");
});

// Léger mouvement de profondeur sur grand écran uniquement.
const stage=document.querySelector("[data-parallax]");
if(stage&&window.matchMedia("(hover:hover) and (pointer:fine)").matches&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
 let frame=0;
 stage.addEventListener("pointermove",event=>{
  if(frame)return;
  frame=window.requestAnimationFrame(()=>{
   const rect=stage.getBoundingClientRect();
   const x=(event.clientX-rect.left)/rect.width-.5;
   const y=(event.clientY-rect.top)/rect.height-.5;
   stage.style.setProperty("--tilt-x",(y*-2.4).toFixed(2)+"deg");
   stage.style.setProperty("--tilt-y",(x*2.8).toFixed(2)+"deg");
   stage.style.transform="perspective(1000px) rotateX(var(--tilt-x)) rotateY(var(--tilt-y))";
   frame=0;
  });
 });
 stage.addEventListener("pointerleave",()=>{
  stage.style.transform="perspective(1000px) rotateX(0) rotateY(0)";
 });
}
if(aura&&window.matchMedia("(hover:hover) and (pointer:fine)").matches){
 window.addEventListener("pointermove",event=>{
  aura.style.left=event.clientX+"px";
  aura.style.top=event.clientY+"px";
 },{passive:true});
}

// Navigation active selon la section visible.
if("IntersectionObserver"in window){
 const sections=[...document.querySelectorAll("main section[id]")];
 const links=[...document.querySelectorAll(".desktop-nav a")];
 const navObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
   if(!entry.isIntersecting)return;
   links.forEach(link=>link.classList.toggle("is-active",link.getAttribute("href")==="#"+entry.target.id));
  });
 },{rootMargin:"-35% 0px -55% 0px"});
 sections.forEach(section=>navObserver.observe(section));
}
