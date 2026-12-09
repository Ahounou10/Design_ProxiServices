const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-toggle");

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
      mobileNav.innerHTML = '<a href="#accueil">Accueil</a><a href="#categories">Explorer les services</a><a href="#comment-ca-marche">Comment ça marche</a><a href="#inscription">Référencer mon activité</a>';
      header.appendChild(mobileNav);
    }
    mobileNav.hidden = !isOpen;
  });
}

const toast = document.querySelector("#toast");
let toastTimer;

function showMessage(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 3200);
}

document.querySelectorAll(".suggestion").forEach((button) => {
  button.addEventListener("click", () => {
    const input = document.querySelector("#service-query");
    if (input) {
      input.value = button.dataset.query || "";
      input.focus();
    }
  });
});

document.querySelectorAll(".category-card").forEach((card) => {
  card.addEventListener("click", () => {
    const input = document.querySelector("#service-query");
    if (input) input.value = card.dataset.category || "";
  });
});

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
