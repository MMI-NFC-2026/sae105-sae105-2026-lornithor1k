// Interactions du site Les Grands Prés
// - Carrousel des cartes : index.html
// - Visionneuse de photos : gaia.html, hector.html

// *** CARROUSEL des cartes de l'accueil (repris du TP 3 de R112) ***
const carrousel = document.querySelector(".carrousel__piste");
const boutonPrecedent = document.querySelector(".carrousel__bouton--precedent");
const boutonSuivant = document.querySelector(".carrousel__bouton--suivant");

if (carrousel) {
  // Si l'utilisateur a demandé moins d'animations, le défilement est immédiat
  const mouvementReduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const comportement = mouvementReduit ? "auto" : "smooth";

  // Largeur d'un défilement : la largeur d'une carte, plus l'espace entre deux cartes
  function largeurDefilement() {
    const premiereCarte = carrousel.querySelector("li");
    const ecart = parseFloat(getComputedStyle(carrousel).columnGap) || 0;
    return premiereCarte.clientWidth + ecart;
  }

  // Scroll au clic sur le bouton précédent
  boutonPrecedent.addEventListener("click", () => {
    carrousel.scrollBy({ left: -largeurDefilement(), behavior: comportement });
  });

  // Scroll au clic sur le bouton suivant
  boutonSuivant.addEventListener("click", () => {
    carrousel.scrollBy({ left: largeurDefilement(), behavior: comportement });
  });
}
// *** VISIONNEUSE de photos des fiches (reprise de la lightbox du TP 5 de R112) ***
// Pages : gaia.html, hector.html
const visionneuse = document.querySelector(".visionneuse");

if (visionneuse) {
  const imageGrande = visionneuse.querySelector(".visionneuse__image");
  const legende = visionneuse.querySelector(".visionneuse__legende");
  const boutonPhotoPrecedente = visionneuse.querySelector(".visionneuse__bouton--precedent");
  const boutonPhotoSuivante = visionneuse.querySelector(".visionneuse__bouton--suivant");
  const boutonFermer = visionneuse.querySelector(".visionneuse__bouton--fermer");

  // Toutes les photos cliquables de la fiche, dans l'ordre de la page
  const liens = document.querySelectorAll(".agrandir");

  // Le numéro de la photo affichée (0 = la première)
  let position = 0;

  // Affiche dans la visionneuse la photo numéro « numero »
  function afficher(numero) {
    // Après la dernière, on revient à la première (et inversement)
    position = (numero + liens.length) % liens.length;

    const lien = liens[position];
    const vignette = lien.querySelector("img");

    imageGrande.src = lien.href;
    imageGrande.alt = vignette.alt;

    // La légende de la fiche, si la photo en a une
    const legendeFiche = lien.closest("figure").querySelector("figcaption");
    legende.textContent = legendeFiche ? legendeFiche.textContent : "";
  }

  // Clic sur une photo de la fiche : on ouvre la visionneuse
  liens.forEach((lien, numero) => {
    lien.addEventListener("click", (evt) => {
      evt.preventDefault(); // le lien n'ouvre plus l'image dans l'onglet
      afficher(numero);
      visionneuse.showModal();
    });
  });

  // Les trois boutons
  boutonPhotoPrecedente.addEventListener("click", () => afficher(position - 1));
  boutonPhotoSuivante.addEventListener("click", () => afficher(position + 1));
  boutonFermer.addEventListener("click", () => visionneuse.close());
}