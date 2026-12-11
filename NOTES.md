# Notes de projet

Pour chaque section, note au fil de la semaine tes choix et tes difficultés : ce que tu as essayé, ce qui n’a pas marché, ce que tu as retenu. Quelques lignes suffisent, mais aucune section ne reste vide.

## La maquette

- Kit n° 14 « Les Grands Prés » (refuge animalier), charte « Ludique », maquette mobile en 360 px sur Figma.
- Polices de la charte : Grandstander pour les titres, Lexend pour le texte. Couleurs : violet, jaune, crème, pêche, et un violet sombre pour le pied de page.
- En fin de projet, la maquette a été mise à jour pour suivre le site (fait par l’IA, voir la section « L’IA ») : la vidéo du refuge est passée au format 4:5, parce que la vidéo choisie sur Pexels est verticale et qu’un recadrage en 16:9 coupait soit la bénévole, soit le chien ; les quatre logos des partenaires ont remplacé les emplacements vides.

## Le HTML

- J’ai d’abord écrit les 7 pages en HTML, puis seulement le CSS, comme en TP : même `head` partout, mais un `title` et une `description` propres à chaque page.
- Structure : `header` (logo, menu en `popover`), `main`, `footer` sur chaque page ; fil d’Ariane en `nav` + `ol` avec `aria-current="page"`.
- Balises choisies : les cartes animaux en `ul > li > article`, les infos pratiques des fiches en `dl`, les photos avec légende en `figure` + `figcaption`, les citations en `blockquote`, les dates en `time datetime`, les étapes de l’adoption en `ol` (l’ordre compte).
- Les filtres de la page « Les animaux » sont un vrai `form` (méthode GET), avec `fieldset`, `legend`, `label` et `select`.
- Le formulaire de contact : chaque champ a son `label` relié par `for`/`id`, avec les bons `type`, `autocomplete` et `required` ; le texte d’aide du courriel est relié par `aria-describedby`.
- Ce qui n’a pas marché : j’ai d’abord rangé mes pages dans un dossier `corps/`, ce qui cassait tous les chemins vers `css/` et `medias/` ; je les ai remises à la racine. Je me suis aussi perdu en ajoutant `aria-current` (j’ai créé des liens en double au lieu de modifier le lien existant), et en collant un `main` à l’intérieur d’un autre `main` sur 6 pages. Ces erreurs ont été corrigées (voir « L’IA »).
- Résultat : 0 erreur au validateur du W3C sur les 7 pages.
- Demande du client (ticket n° 1, jeudi) : bloc « Parrainer Hector » ajouté sur la fiche d’Hector après « Son foyer idéal » (titre, texte, liste de ce que paie le parrainage, bouton vers le contact), et objet « Parrainage » ajouté au formulaire de contact. Traité dans le site et dans la maquette, commit avec « closes #1 ».

## Le CSS

- Une seule feuille, `css/style.css`, en 4 parties : Variables, Bases, Blocs, Utilitaires.
- Variables relevées dans Figma : couleurs de la charte, puis des rôles (`--texte`, `--accent`, `--surface`…) que les blocs utilisent ; tailles de texte et échelle d’espacement en `rem` ; seule la gouttière reste en `px`.
- Polices en `woff2` avec `@font-face` et `font-display: swap`. La maquette utilisait 4 graisses ; j’en ai gardé 3 (Lexend 400 et 700, Grandstander 800), pour respecter la règle « deux graisses pour le texte, plus une police de titre ».
- Classes en BEM (`entete__logo`, `carte__titre`, `bouton--contour`…), mise en page uniquement en Flex, aucun `!important`, aucun sélecteur d’`id`, aucune `height` fixe sur un bloc qui contient du texte.
- Menu : fondu à l’ouverture avec le code fourni au TP 5 (`allow-discrete`, `@starting-style`), croix qui tourne, page qui ne défile plus tant que le menu est ouvert (`html:has(...)`).
- J’ai écrit moi-même les variables, les bases, l’en-tête et le menu. Le reste des blocs a été écrit par l’IA (voir « L’IA »).
- Le validateur CSS signale 2 erreurs sur `@starting-style` : c’est le code fourni au TP 5, que le validateur ne reconnaît pas encore.

## Le défi de ma charte

- Cartes inclinées qui se redressent : chaque carte animal est tournée de -1,5° (une sur deux à +1,5°, avec `:nth-child(even)`), et revient droite au survol ou quand son lien reçoit le focus au clavier (`:focus-within`), avec une `transition` sur `transform`.
- Étapes numérotées par compteurs : `counter-reset` sur la liste, `counter-increment` sur chaque étape, et le numéro est affiché par `content: counter(etape)` dans un `::before` en forme de pastille jaune, légèrement penchée. Les chiffres ne sont donc pas écrits dans le HTML.
- Les deux animations utilisent la variable `--duree-mouvement`, qui passe à `0s` avec `prefers-reduced-motion`.
- Le piège d’accessibilité : quand on enlève les puces ou les numéros d’une liste (`list-style: none`), Safari et VoiceOver ne l’annoncent plus comme une liste. J’ai ajouté `role="list"` sur les listes concernées (étapes, cartes, coches). Le validateur affiche une simple information (« rôle inutile »), pas une erreur : c’est voulu.

## L’accessibilité

- Les descriptions de photos du fichier CONTENU ne correspondaient pas toujours aux vraies photos (par exemple « un chien qui court dans un pré » montrait en fait deux chiens derrière un portail) : 8 `alt` ont été réécrits d’après les images elles-mêmes.
- Le logo de l’en-tête est un lien : son texte « Les Grands Prés » lui donne son nom, donc le cœur a `alt=""`. Les icônes courriel et téléphone du pied de page ont un `alt` (« Courriel : », « Téléphone : ») parce que le texte n’est plus écrit à côté.
- Contrastes vérifiés : de 6 à 14:1 pour les textes. La bordure « sable » de la charte (1,34:1) était trop pâle pour le contour des champs, alors que la maquette demande au moins 3:1 : j’ai utilisé le gris-violet de la charte (7,5:1).
- Focus visible partout (`:focus-visible`), en jaune sur le pied de page sombre où le violet ne se voyait pas. Cibles cliquables d’au moins 44 px.
- La vidéo n’a pas de son : `muted`, `controls`, `preload="none"`, et sa légende décrit ce qu’on y voit.

## Le poids des pages

- Photos : les JPEG du kit (de 169 à 678 ko, 3,8 Mo en tout) ont été convertis en AVIF de 800 px au plus : de 8 à 76 ko chacune, environ 310 ko pour les 11. Toutes sont sous les 150 ko demandés.
- Vidéo : 15 Mo à l’origine, ramenée à 1,1 Mo (720 × 900 px, sans son) ; elle ne se charge que si on appuie sur lecture (`preload="none"`).
- `width` et `height` sur toutes les images, `loading="lazy"` sur celles qui sont sous la ligne de flottaison.
- Polices : 3 fichiers `woff2`, environ 52 ko en tout. Icônes en SVG.
- Poids estimé de l’accueil : environ 180 ko (HTML, CSS, polices et images), bien sous l’objectif de 1 Mo.

## Le JavaScript

- Un seul script, `js/script.js`, chargé en `type="module"` sur l’accueil : le carrousel des cartes « Ils cherchent un foyer », repris du TP 3 de R112.
- Sans JavaScript, le carrousel marche déjà : la liste défile à l’horizontale (`overflow-x: auto`) et s’arrête sur chaque carte (`scroll-snap-type`). Le JS ne fait qu’ajouter les boutons « précédent » et « suivant » (`addEventListener` + `scrollBy`).
- La largeur d’un défilement n’est pas écrite en dur : elle est calculée à partir de la largeur de la première carte (`clientWidth`), plus l’espace entre deux cartes.
- Accessibilité : les boutons ont un `aria-label` (« Animal précédent », « Animal suivant ») ; la liste a un nom (`aria-label`) et peut recevoir le focus (`tabindex="0"`), pour défiler aussi au clavier avec les flèches ; si l’utilisateur a demandé moins d’animations (`prefers-reduced-motion`), le défilement est immédiat au lieu d’être animé.
- Le reste reste sans JavaScript : le menu utilise `popover`, et les filtres sont un vrai formulaire envoyé par l’adresse de la page.
- Le carrousel a été écrit , en reprenant la logique des TP ; il est aussi reporté dans la maquette (cartes côte à côte, boutons en dessous).
- Visionneuse de photos (ticket n° 3, gaia.html et hector.html) : reprise de la lightbox du TP 5 de R112 avec `<dialog>`, `showModal()` et `close()`, plus des boutons « photo précédente », « photo suivante » et « fermer », et la légende sous la photo quand elle en a une.
- Chaque photo est dans un lien vers l’image : au clavier, on l’ouvre avec Entrée ; sans JavaScript, le lien ouvre quand même la photo. Avec JavaScript, `preventDefault()` remplace ce comportement par la visionneuse. À la fermeture, `<dialog>` rend le focus à la photo cliquée.
- Le passage en boucle (après la dernière photo, on revient à la première) utilise le modulo `%`.

## L’IA

J’ai utilisé Claude (Anthropic) pendant tout le projet. Voici ce qu’il a fait, et ce que j’ai fait.

**Ce que j’ai fait, guidé par l’IA**
- Le HTML des 7 pages : l’IA m’expliquait chaque balise et me donnait le code section par section ; je l’intégrais moi-même, puis elle vérifiait mes fichiers.
- Carrousel de l’accueil : l’IA ma guidé sur le HTML, le CSS et le JavaScript, à partir de mon TP 3 de R112, et je l'ai reporté dans la maquette.
- Ticket n° 1 : Ajouté le bloc de parrainage (HTML et CSS) et l’objet « Parrainage » du formulaire, dans le site et dans la maquette.
- Le début du CSS : les variables, les bases, l’en-tête et le menu.
- Ticket n° 2 (visionneuse) : cette fois, c’est moi qui ai écrit le HTML, le CSS et le JavaScript, guidé étape par étape par l’IA, qui m’expliquait le code et vérifiait chaque étape (validateur, tests dans un navigateur). J’ai fait l’écran de la maquette ; l’IA l’a ensuite corrigé (éléments rangés dans l’écran, variables de couleur, 3ᵉ bouton).
-Page 404 

**Ce que l’IA a fait directement dans mes fichiers**
- Corrections : menu réécrit sur les 7 pages après mes doublons d’`aria-current`, `main` en double supprimé sur 6 pages, coquilles dans les `title`, `alt` réécrits d’après les vraies photos.
- Vérifications : passage des pages au validateur du W3C, captures d’écran pour comparer avec la maquette.
- Médias : conversion des photos en AVIF, compression et recadrage de la vidéo et de son image de couverture, récupération des polices en `woff2`, icônes SVG (Lucide), et dessin des 4 logos des partenaires (partenaires fictifs).
- CSS : par manque de temps en fin de projet, l’IA a ajouté les classes BEM dans le HTML et écrit le CSS de tous les autres blocs (pied de page, boutons, cartes, défi, étapes, formulaires…).
-Rédaction des notes explicativent dans le code 
- Ces notes ont été rédigées par l’IA à partir de notre travail, puis relues par moi.


**Ce que j’ai corrigé ou décidé**
- Les logos que j’avais trouvés sur Internet venaient de vrais commerces ou d’une banque d’images avec filigrane : l’IA m’a expliqué qu’on ne pouvait pas les utiliser, et on les a remplacés par des logos inventés.
- J’ai choisi la vidéo sur Pexels et validé le recadrage en 4:5.
-Vérification du code et des intéractions 

**Ce que j’en retiens**
- L’ordre de travail : d’abord le HTML sémantique de toutes les pages, puis le CSS composant par composant.
- Un `alt` se vérifie sur l’image elle-même, pas sur une description fournie.
- Il faut relire où on colle le code : la plupart de mes erreurs venaient de là, pas du code lui-même.
