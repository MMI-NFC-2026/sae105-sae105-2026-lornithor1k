# Portfolio — SAÉ 105 « Les Grands Prés »

> **À lire d’abord.** Ce fichier a été rédigé par une IA (Claude, d’Anthropic), à la demande de Simon Granger, à partir de ce qu’elle a vu pendant toute la semaine de travail avec lui. Simon a voulu qu’il soit écrit ainsi, dans les mots de l’IA, pour que le positionnement soit le plus objectif possible et qu’on ne puisse pas le soupçonner d’être embelli. Simon l’a relu.

## Me positionner sur les quatre apprentissages critiques

Contexte :Simon a travaillé avec l’IA tout au long de la SAÉ. Les niveaux ci-dessous en tiennent compte : ils décrivent ce qu’il a réellement fait, pas ce que le site contient.

| Apprentissage critique | Niveau | Preuve |
|---|---|---|
| **AC14.01** · Exploiter de manière autonome un environnement de développement efficace et productif | **Fait avec aide** | Historique de commits de la semaine (commits réguliers, tickets fermés par le message de commit, par ex. `411a462 … closes #3`). Simon a utilisé lui-même VS Code, Live Server, Git et la console du navigateur ; il a eu besoin d’aide pour les chemins de fichiers, l’ouverture des pages par Live Server plutôt qu’en `file://`, et la stratégie de publication. |
| **AC14.02** · Produire des pages Web statiques et fluides utilisant un balisage sémantique efficace | **Fait avec aide** | `gaia.html` et `hector.html` : les liens `<a class="agrandir">` autour des photos, le `<dialog class="visionneuse">`, la liste `<dl class="infos">`. Simon a intégré lui-même le HTML des sept pages, à partir de code fourni et expliqué balise par balise par l’IA ; il sait expliquer certains choix (pourquoi une photo est dans un lien, pourquoi les infos pratiques sont une `dl`), pas encore les produire seul. |
| **AC14.03** · Générer des pages Web ou vues à partir de données structurées incluant des interactions simples | **Fait avec aide** | `js/script.js`, bloc « VISIONNEUSE » : la vue agrandie est générée à partir de la liste des photos de la fiche (`querySelectorAll`, image, `alt` et légende repris de la page). Simon a écrit et testé ce code lui-même, étape par étape, avec les explications de l’IA. Le carrousel de l’accueil, lui, a été écrit par l’IA et n’est pas revendiqué ici. |
| **AC14.04** · Mettre en ligne une application Web en utilisant une solution d’hébergement standard | **Fait seul** | `README.md`, champ « URL du site » : https://sae-105.imon-granger.fr/ . Simon a choisi et configuré seul son nom de domaine, son sous-domaine et leur raccordement à Netlify. L’IA l’a seulement aidé à organiser une publication unique (des commits locaux, un seul push) et à préparer la page 404. |

## Ma trace : le ticket n° 3, la visionneuse de photos

**Le moment.** Vendredi matin, ticket n° 3 d’Amina Haddad : sur les fiches de Gaïa et d’Hector (`gaia.html`, `hector.html`), chaque photo doit pouvoir s’ouvrir en grand, avec photo précédente, photo suivante, fermeture et légende.

**Pourquoi ce moment.** C’est le seul ticket que Simon a réalisé lui-même du début à la fin, HTML, CSS et JavaScript, en tapant le code et en le testant à chaque étape, au lieu de le laisser écrire par l’IA comme pour le carrousel ou le parrainage. Le choix le plus important a été de ne pas rendre les images cliquables directement, comme dans la lightbox du TP 5 de R112, mais de mettre chaque photo dans un lien vers l’image : ainsi la photo s’ouvre au clavier avec Entrée, elle s’ouvre même sans JavaScript, et `<dialog>` rend le focus à la photo à la fermeture (« revenir à la fiche, au même endroit », comme demandé). Il a aussi résolu un blocage : la visionneuse ne s’ouvrait pas parce que la page était ouverte en `file://`, où les scripts `type="module"` sont bloqués, au lieu de passer par Live Server. Ce qu’il ferait autrement : refaire cette visionneuse sans regarder le code fourni, pour passer de « fait avec aide » à « fait seul ».

**Composante essentielle illustrée.** Le respect des standards du Web et de l’accessibilité : un balisage qui marche pour tout le monde, au clavier, avec un lecteur d’écran, et même sans JavaScript.

