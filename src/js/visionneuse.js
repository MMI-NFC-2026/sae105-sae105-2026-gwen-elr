/*
  Visionneuse : agrandit les photos d'une fiche de jeu.
  Pages où on la voit :
    - lanterne.html
    - archipel.html
*/

const liensPhotos = [...document.querySelectorAll(".agrandir")];

if (liensPhotos.length > 0) {
  const icone = (chemin) =>
    `<svg class="icone" aria-hidden="true" focusable="false" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${chemin}</svg>`;

  const titreFiche = document.querySelector("h1")?.textContent.trim() || "la fiche";

  const visionneuse = document.createElement("dialog");
  visionneuse.className = "visionneuse";
  visionneuse.setAttribute("aria-label", `Photos de ${titreFiche}`);
  visionneuse.innerHTML = `
    <button class="bouton-carrousel visionneuse__fermer" type="button" aria-label="Fermer et revenir à la fiche">
      ${icone('<path d="M18 6 6 18"/><path d="m6 6 12 12"/>')}
    </button>
    <figure class="visionneuse__figure">
      <img class="visionneuse__image" src="" alt="">
      <figcaption class="visionneuse__legende"></figcaption>
    </figure>
    <div class="visionneuse__commandes">
      <button class="bouton-carrousel" type="button" data-sens="-1" aria-label="Photo précédente">
        ${icone('<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>')}
      </button>
      <p class="visionneuse__compteur" aria-live="polite"></p>
      <button class="bouton-carrousel" type="button" data-sens="1" aria-label="Photo suivante">
        ${icone('<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>')}
      </button>
    </div>
  `;
  document.body.append(visionneuse);

  const image = visionneuse.querySelector(".visionneuse__image");
  const legende = visionneuse.querySelector(".visionneuse__legende");
  const compteur = visionneuse.querySelector(".visionneuse__compteur");
  const boutonFermer = visionneuse.querySelector(".visionneuse__fermer");

  let position = 0;
  let lienOrigine = null;

  const afficher = (index) => {
    position = (index + liensPhotos.length) % liensPhotos.length;
    const lien = liensPhotos[position];
    const miniature = lien.querySelector("img");
    const texteLegende = lien.closest("figure")?.querySelector("figcaption")?.textContent.trim() || "";

    image.src = lien.href;
    image.alt = miniature ? miniature.alt : "";
    legende.textContent = texteLegende;
    legende.hidden = texteLegende === "";
    compteur.textContent = `Photo ${position + 1} sur ${liensPhotos.length}`;
  };

  const ouvrir = (index) => {
    lienOrigine = liensPhotos[index];
    afficher(index);
    document.documentElement.classList.add("visionneuse-ouverte");
    visionneuse.showModal();
    boutonFermer.focus();
  };

  liensPhotos.forEach((lien, index) => {
    lien.addEventListener("click", (evenement) => {
      evenement.preventDefault();
      ouvrir(index);
    });
  });

  visionneuse.querySelectorAll("[data-sens]").forEach((bouton) => {
    bouton.addEventListener("click", () => {
      afficher(position + Number(bouton.dataset.sens));
    });
  });

  boutonFermer.addEventListener("click", () => {
    visionneuse.close();
  });

  visionneuse.addEventListener("click", (evenement) => {
    if (evenement.target === visionneuse) {
      visionneuse.close();
    }
  });

  visionneuse.addEventListener("keydown", (evenement) => {
    if (evenement.key === "ArrowLeft") {
      afficher(position - 1);
    } else if (evenement.key === "ArrowRight") {
      afficher(position + 1);
    }
  });

  visionneuse.addEventListener("close", () => {
    document.documentElement.classList.remove("visionneuse-ouverte");
    if (lienOrigine) {
      lienOrigine.focus({ preventScroll: true });
    }
  });
}
