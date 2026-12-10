const mouvementReduit = window.matchMedia("(prefers-reduced-motion: reduce)");

document.querySelectorAll("[data-fin]").forEach((element) => {
  if (new Date() >= new Date(element.dataset.fin)) {
    element.hidden = true;
  }
});

const boutonMenu = document.querySelector(".menu-bouton");

if (boutonMenu) {
  const fermerMenu = () => {
    boutonMenu.setAttribute("aria-expanded", "false");
  };

  boutonMenu.addEventListener("click", () => {
    const ouvert = boutonMenu.getAttribute("aria-expanded") === "true";
    boutonMenu.setAttribute("aria-expanded", String(!ouvert));
  });

  document.addEventListener("keydown", (evenement) => {
    if (evenement.key === "Escape" && boutonMenu.getAttribute("aria-expanded") === "true") {
      fermerMenu();
      boutonMenu.focus();
    }
  });

  document.addEventListener("click", (evenement) => {
    if (!evenement.target.closest(".entete")) {
      fermerMenu();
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
