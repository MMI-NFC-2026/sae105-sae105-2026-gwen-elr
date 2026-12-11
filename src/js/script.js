/*
  Menu (toutes les pages), carrousel des coups de cœur et bandeau temporaire (accueil).
  Pages où on les voit :
    - index.html : menu, carrousel, bandeau
    - jeux.html, lanterne.html, archipel.html, la-ludotheque.html, contact.html, mentions-legales.html : menu
*/

const mouvementReduit = window.matchMedia("(prefers-reduced-motion: reduce)");

document.querySelectorAll("[data-fin]").forEach((element) => {
  if (new Date() >= new Date(element.dataset.fin)) {
    element.hidden = true;
  }
});

const boutonMenu = document.querySelector(".menu-bouton");

if (boutonMenu) {
  const horsMenu = document.querySelectorAll("main, footer");

  const basculerMenu = (ouvrir) => {
    boutonMenu.setAttribute("aria-expanded", String(ouvrir));
    document.documentElement.classList.toggle("menu-ouvert", ouvrir);
    horsMenu.forEach((zone) => {
      zone.inert = ouvrir;
    });
  };

  boutonMenu.addEventListener("click", () => {
    basculerMenu(boutonMenu.getAttribute("aria-expanded") !== "true");
  });

  document.addEventListener("keydown", (evenement) => {
    if (evenement.key === "Escape" && boutonMenu.getAttribute("aria-expanded") === "true") {
      basculerMenu(false);
      boutonMenu.focus();
    }
  });

  window.matchMedia("(min-width: 48em)").addEventListener("change", (requete) => {
    if (requete.matches) {
      basculerMenu(false);
    }
  });
}

const carrousel = document.querySelector(".cartes--carrousel");

if (carrousel) {
  const [precedent, suivant] = document.querySelectorAll(
    `.bouton-carrousel[aria-controls="${carrousel.id}"]`
  );

  const pas = () => {
    const carte = carrousel.querySelector(".cartes__item");
    const ecart = parseFloat(getComputedStyle(carrousel).columnGap) || 0;
    return carte.getBoundingClientRect().width + ecart;
  };

  const defiler = (sens) => {
    carrousel.scrollBy({
      left: sens * pas(),
      behavior: mouvementReduit.matches ? "auto" : "smooth",
    });
  };

  const mettreAJour = () => {
    const fin = carrousel.scrollWidth - carrousel.clientWidth;
    precedent.setAttribute("aria-disabled", String(carrousel.scrollLeft <= 1));
    suivant.setAttribute("aria-disabled", String(carrousel.scrollLeft >= fin - 1));
  };

  precedent.addEventListener("click", () => {
    if (precedent.getAttribute("aria-disabled") !== "true") {
      defiler(-1);
    }
  });

  suivant.addEventListener("click", () => {
    if (suivant.getAttribute("aria-disabled") !== "true") {
      defiler(1);
    }
  });

  carrousel.addEventListener("scroll", mettreAJour, { passive: true });
  window.addEventListener("resize", mettreAJour);
  mettreAJour();
}
