# Notes de projet

Pour chaque section, note au fil de la semaine tes choix et tes difficultés : ce que tu as essayé, ce qui n’a pas marché, ce que tu as retenu. Quelques lignes suffisent, mais aucune section ne reste vide.

## La maquette

J’ai commencé par relever la charte « Contrasté énergique » dans les deux templates. Au final, il y a peu de couleurs : du blanc, un gris clair (`#F1F1EE`), un noir (`#0D0D0D`), un jaune (`#FFE600`), un rouge (`#D0182A`) et un gris pour le texte secondaire (`#4A4A4A`).

Je les ai mises en variables en les nommant par rôle (`surface`, `texte`, `bordure`…) plutôt que par couleur. Au début, je ne voyais pas l’intérêt d’avoir trois variables avec le même noir, mais en fait chacune a un rôle différent (fond, texte, contour), donc c’est logique.

En relevant les couleurs, je suis tombé sur une intruse : les coches de la fiche Lanterne étaient bleues, alors que le bleu n’existe nulle part ailleurs. Sur le site, je les ai mises en rouge. (Rectification: j'avais changer les couleurs des coches originales mais j'ai corrigé)

Pour les polices, c’est Barlow Condensed pour les titres et Barlow pour le texte. Ce qui m’a pris le plus de temps, c’est de comprendre la différence entre un style de texte et une variable, et comment relier les deux dans Figma.

Les boutons du carrousel, je les ai ratés la première fois : ils faisaient 15 × 9 px, sans fond ni contour. Je les ai refaits en 44 × 44 px pour respecter la taille minimale des cibles tactiles.


## Le HTML

Les 7 pages ont le même en-tête, le même menu et le même pied de page. J’ai essayé d’utiliser la bonne balise à chaque fois : `header`, `nav`, `main` et `footer` pour la structure, `article` pour les cartes, `figure` et `figcaption` pour les photos avec légende, `blockquote` pour les citations, `address` pour les coordonnées, et `dl` pour les infos pratiques des fiches.

Les textes viennent directement de `CONTENU.md`, avec les espaces insécables avant « : », « ; » et « ? ».

Deux choses que j’ai apprises :
- les mots en majuscules (étiquettes, labels) s’écrivent normalement dans le HTML, et c’est le CSS qui les passe en majuscules ;
- les « / » du fil d’Ariane sont dessinés en CSS, pour que les lecteurs d’écran ne les lisent pas.

Il y avait un piège dans les photos : 6 d’entre elles ne montrent pas ce que dit `CONTENU.md` (un petit train au lieu de dés, un échiquier sans joueurs…). Les `alt` décrivent donc ce qu’on voit vraiment sur les photos.

J’ai converti les photos en WebP, ce qui fait passer l’ensemble de 3,73 Mo à 1,38 Mo. Le HTML passe le validateur du W3C. La seule chose à corriger, c’était le champ « Objet » du formulaire : un `select` obligatoire doit commencer par une option vide, donc j’ai enlevé le `required`.

J’ai écrit le HTML avec l’aide de Claude (voir la section L’IA).

## Le CSS

Toutes les valeurs de ma charte Figma sont dans des variables en haut de la feuille de style (`:root`) : couleurs, polices, graisses, tailles et espacements. Comme ça, il n’y a presque aucune valeur écrite en dur.

Les polices sont hébergées sur le site, dans `fonts/`, plutôt que chargées depuis Google Fonts. C’est plus léger (88 Ko pour les 4 fichiers), et ça évite d’envoyer l’adresse IP des visiteurs à Google.

La maquette ne montrait que le mobile (360 px), donc j’ai ajouté trois points de rupture pour la tablette et l’ordinateur. Sur l’accueil, les cartes défilent à l’horizontale sur mobile, et se mettent sur 3 colonnes sur ordinateur.

J’ai fait attention aux cibles tactiles (44 px minimum) et aux contours des champs, en noir et en 2 px pour avoir un vrai contraste.

Au passage dans le validateur du W3C, j’ai eu une erreur sur la propriété `mask`, que j’utilisais pour dessiner les coches. Je l’ai remplacée par une image de fond, et j’ai corrigé trois avertissements. Les avertissements qui restent disent juste que le validateur ne peut pas vérifier les variables CSS, ce n’est pas une erreur.

J’ai écrit le CSS avec l’aide de Claude pour corriger les éventuels erreur ainsi que les cours de TD de la compétence Developper, à partir de ma maquette Figma.

## Le défi de ma charte

Le défi de « Contrasté énergique », c’est d’écrire en blanc sur une photo plein cadre et que ça reste lisible, avec des fonds superposés (`linear-gradient()` + `url()`).

Sur l’accueil, l’accroche a deux fonds l’un sur l’autre : un voile noir en dégradé, puis la photo. Sur les fiches, le même voile passe par-dessus la grande photo.

Le piège, c’est que le contraste doit tenir partout, même si la photo a une zone presque blanche. 



## L’accessibilité

Chaque page a un seul `h1` et des titres dans l’ordre. Un lien « Aller au contenu » apparaît quand on appuie sur Tab, pour sauter le menu.

Les `alt` décrivent ce qu’on voit vraiment sur les photos. Les icônes sont cachées aux lecteurs d’écran, et quand une icône remplace un mot (« Courriel », « Durée »), ce mot est ajouté en texte invisible à l’écran.



## Le poids des pages

Ce qui a le plus allégé le site :
- les photos en WebP : de 3,73 Mo à 1,38 Mo ;
- la vidéo, réduite en 1280 × 720 et sans sa piste son (qui était vide de toute façon) : de 2,8 Mo à 330 Ko. Elle ne se télécharge que si on clique sur lecture : avant, on ne charge que son image d’aperçu (30 Ko) ;
- les polices : 4 petits fichiers, seulement avec les graisses et les caractères dont j’ai besoin.

Les images plus bas dans la page ne se chargent que quand on s’en approche (`loading="lazy"`), et les scripts ne bloquent pas l’affichage (`defer`).

Voici le poids de chaque page, en comptant tout ce qu’elle charge :

| Page | Poids |
|---|---|
| Accueil | 680 Ko |
| Les jeux | 790 Ko |
| Lanterne | 864 Ko |
| Archipel | 607 Ko |
| La ludothèque | 194 Ko |
| Contact | 137 Ko |
| Mentions légales | 123 Ko |



## Le JavaScript

Tout le code est dans `src/js/`, et chaque fichier commence par un commentaire qui dit sur quelles pages il sert.

**Le menu** (toutes les pages) : sur mobile, le bouton ouvre et ferme le menu. On peut aussi le fermer avec Échap ou en cliquant ailleurs. Sans JavaScript, les liens restent simplement affichés dans l’en-tête : c’est le script qui ajoute la classe `js` sur la page, et c’est elle qui fait apparaître le bouton.

**Le carrousel** (accueil) : les flèches font défiler les cartes une par une, et se grisent sur la première et la dernière carte, même quand on fait défiler au doigt.

**Le bandeau** (accueil) : il annonce l’ouverture du dimanche et disparaît tout seul à partir du 1er mars 2027.

**La visionneuse** (fiches Lanterne et Archipel), demandée dans le ticket #3 : on touche une photo et elle s’ouvre en grand. On passe d’une photo à l’autre avec les boutons ou les flèches du clavier, et on la ferme avec le bouton, la touche Échap ou un clic sur le fond. En la fermant, on revient exactement au même endroit de la fiche. Elle utilise l’élément `<dialog>`, qui gère déjà une bonne partie de l’accessibilité. Sans JavaScript, chaque photo s’ouvre simplement dans le navigateur.

Tout a été testé dans un navigateur, sans erreur dans la console.

## L’IA

J’ai utilisé Claude (Anthropic) pendant toute la SAÉ. Voici, honnêtement, qui a fait quoi.

- **Maquette** : Claude m’a expliqué comment relever la charte, relier les variables pour créer les style et relisait mes captures pour me dire ce qui n’allait pas. 
- **HTML** : Claude a relu mes différentes lignes de code afin de corriger les erreurs.
- **CSS** : Claude a relu mes différentes lignes de code afin de corriger les erreurs. J’ai passé le CSS dans le validateur du W3C, et Claude a corrigé l’erreur trouvée.
- **JavaScript** :Claude a relu mes différentes lignes de code afin de corriger les erreurs.
- **Tickets client** Claude a relu mes différentes lignes de code afin de corriger les erreurs.
- **Médias** : 

## Ce que j’en retiens :
Avec cette SAE j'ai pu apprendre à produire une charte graphique pour un site web et à coder tout un site avec ses éléments graphique prédéfinis


