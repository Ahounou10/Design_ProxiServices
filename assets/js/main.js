const header = document.querySelector("#site-header");
const menuButton = document.querySelector(".menu-toggle");
const toast = document.querySelector("#toast");
let toastTimer;

function showMessage(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 3400);
}

// Navigation mobile : création à la demande et fermeture après sélection.
if (header && menuButton) {
  menuButton.addEventListener("click", () => {
    const isOpen = header.classList.toggle("menu-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Fermer le menu" : "Ouvrir le menu");

    let mobileNav = header.querySelector(".mobile-nav");
    if (!mobileNav) {
      mobileNav = document.createElement("nav");
      mobileNav.className = "mobile-nav";
      mobileNav.setAttribute("aria-label", "Navigation mobile");
      mobileNav.innerHTML = '<a href="#accueil">Accueil</a><a href="#domaines">Les domaines</a><a href="#fonctionnement">Le concept</a><a href="#professionnels">Espace professionnel</a><a href="#connexion">Se connecter</a>';
      header.appendChild(mobileNav);
    }
    mobileNav.hidden = !isOpen;
  });

  header.addEventListener("click", (event) => {
    if (event.target.closest(".mobile-nav a")) {
      header.classList.remove("menu-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Ouvrir le menu");
      const mobileNav = header.querySelector(".mobile-nav");
      if (mobileNav) mobileNav.hidden = true;
    }
  });
}

// En-tête légèrement resserré lorsque la page défile.
let lastScrollY = 0;
window.addEventListener("scroll", () => {
  const currentScrollY = window.scrollY;
  if (header) header.classList.toggle("is-scrolled", currentScrollY > 24);
  lastScrollY = currentScrollY;
}, { passive: true });

// Apparition progressive des sections au fil du défilement.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14, rootMargin: "0px 0px -35px 0px" });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

// Les suggestions remplissent le champ de recherche.
document.querySelectorAll(".suggestion").forEach((button) => {
  button.addEventListener("click", () => {
    const input = document.querySelector("#service-query");
    if (input) {
      input.value = button.dataset.query || "";
      input.focus();
    }
  });
});

// Les domaines sélectionnés préremplissent la recherche.
document.querySelectorAll(".domain-card").forEach((card) => {
  card.addEventListener("click", () => {
    const input = document.querySelector("#service-query");
    if (input) input.value = card.dataset.category || "";
  });
});

// Recherche de démonstration, en attendant le branchement à l'annuaire.
const searchForm = document.querySelector("#search-form");
if (searchForm) {
  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const service = document.querySelector("#service-query")?.value.trim();
    const location = document.querySelector("#location-query")?.value;
    const query = service || "tous les services";
    const area = location ? " à " + location : "";
    showMessage("Recherche de démonstration : " + query + area + ". L'annuaire sera connecté à la base de données ensuite.");
  });
}
