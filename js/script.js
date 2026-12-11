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
