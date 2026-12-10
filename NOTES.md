# Notes de projet

Pour chaque section, note au fil de la semaine tes choix et tes difficultés : ce que tu as essayé, ce qui n’a pas marché, ce que tu as retenu. Quelques lignes suffisent, mais aucune section ne reste vide.

## La maquette

- J’ai relevé la charte « Contrasté énergique » dans les deux templates fournis : 5 couleurs franches (blanc, gris clair `#F1F1EE`, noir `#0D0D0D`, jaune `#FFE600`, rouge `#D0182A`) et un gris secondaire `#4A4A4A`.
- Je les ai posées en variables nommées par rôle (`surface`, `texte`, `bordure`…) et pas par teinte. Le jaune et le noir jouent plusieurs rôles : une seule valeur, mais une variable par rôle.
- J’ai trouvé une couleur intruse : les coches bleues de la fiche Lanterne, qui ne correspondent à aucun rôle. Sur le site, elles sont en rouge accent.
- Pour la typographie : Barlow Condensed pour les titres, Barlow pour le texte. Les polices, les graisses et les tailles (40, 28, 20, 16, 14) sont aussi en variables, et reliées aux styles de texte.
- Difficulté : comprendre la différence entre un style de texte et une variable, et comment relier les deux dans Figma.
- J’ai dessiné les boutons du carrousel en composant à variantes (Direction et État), en 44 × 44 px. Ma première version faisait 15 × 9 px, sans fond ni contour : je l’ai refaite.
- À reprendre : mes pages déclinées gardent des restes des wireframes (gris `#6E6E6E`, coins arrondis, contours de champs `#BDBDBD` qui ne font que 1,9:1, texte Inter en 12-13 px), la 56 px du grand titre n’a pas de variable, et ma page 404 n’est pas finie.

## Le HTML

- Les 7 pages partagent le même en-tête, le même menu et le même pied de page. J’utilise les balises sémantiques : `header`, `nav`, `main`, `footer`, `section`, `article` pour les cartes, `figure` et `figcaption`, `blockquote`, `address`, `dl` pour les infos pratiques.
- Tous les textes sont copiés depuis `CONTENU.md` avec leurs espaces insécables (avant « : », « ; », « ? »).
- Ce que j’ai appris : les mots en majuscules (étiquettes, labels) sont écrits normalement dans le HTML et passés en majuscules en CSS. Les séparateurs du fil d’Ariane viennent aussi du CSS, pour que les lecteurs d’écran ne lisent pas les « / ».
- Piège trouvé : 6 photos ne montrent pas ce que dit `CONTENU.md` (un petit train au lieu de dés, un échiquier sans joueurs…). J’ai écrit les `alt` d’après ce que montrent vraiment les photos.
- Les icônes sont décoratives (`aria-hidden="true"`). Le texte qu’elles remplacent (« Courriel : », « Durée : ») est ajouté pour les lecteurs d’écran avec une classe `sr-only`.
- Le formulaire de contact : chaque champ a son `label`, avec `autocomplete` et `required`. Le texte d’aide du courriel est relié au champ par `aria-describedby`.
- J’ai converti les photos en WebP (3,73 Mo → 1,38 Mo) et j’ai remplacé les chemins dans le HTML.
- Le HTML passe le validateur W3C sans erreur. La seule correction nécessaire : un `select` obligatoire doit commencer par une option vide, alors j’ai retiré `required` du champ « Objet ».
- J’ai écrit le HTML avec l’aide de Claude (voir la section L’IA).

## Le CSS

- Les variables de ma charte Figma sont reprises dans `:root` (couleurs par rôle, polices, graisses, tailles), pour ne jamais écrire une valeur en dur.
- Les polices sont hébergées sur le site, dans `fonts/` (4 fichiers WOFF2, environ 90 Ko au total), au lieu d’être chargées depuis Google Fonts. C’est plus léger, et l’adresse IP des visiteurs n’est pas envoyée à Google.
- La mise en page part du mobile (360 px, comme la maquette), avec trois points de rupture (40em, 48em, 64em) pour les tablettes et les ordinateurs, qui n’étaient pas dessinés dans la maquette.
- Sur l’accueil, les cartes défilent à l’horizontale sur mobile avec `scroll-snap`, et s’affichent sur 3 colonnes sur ordinateur, où les boutons du carrousel sont masqués.
- J’ai respecté les cibles tactiles de 44 px (liens du menu et du pied de page, boutons) et les contours de champs à 2 px en noir, pour atteindre le contraste de 3:1.
- Sans JavaScript, le menu reste affiché en liens dans l’en-tête. Le bouton menu n’apparaît que si le script ajoute la classe `js`.
- Validation W3C : une erreur sur la propriété `mask` utilisée pour les coches. Je l’ai remplacée par une image de fond. J’ai aussi corrigé trois avertissements (`-webkit-text-size-adjust`, `clip` déconseillé, couleurs identiques au survol). Les avertissements restants concernent les variables CSS, que le validateur ne peut pas vérifier : ce n’est pas une erreur.
- J’ai écrit le CSS avec l’aide de Claude, à partir de ma maquette Figma.

## Le défi de ma charte

## L’accessibilité

## Le poids des pages

## Le JavaScript

## L’IA
