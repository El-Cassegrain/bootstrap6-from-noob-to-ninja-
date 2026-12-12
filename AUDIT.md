# AUDIT — Phase 1

Audit en lecture seule de l'ancien tuto (BS5) et de WPFNTN-V4. Aucun fichier source modifié.
Chaque « absent en BS6 » a été vérifié dans le CSS compilé de Bootstrap 6.0.0-alpha.2 (`dist/assets/*.css`),
pas déduit de la doc.

---

## 1. Ancien tuto — `../Bootstrap/Bootstrap-from-noob-to-ninja_2025`

### Principe pédagogique (à conserver tel quel)

- **Un seul projet qui grandit** : la page « Bootstrap Ninja » (header + hero, puis modale, puis cards).
  Le `index.html` de chaque chapitre est le **point de départ** du chapitre et donc la **solution du précédent**.
- Chaque chapitre = `consignes.md` + `index.html` + capture/GIF « résultat attendu ».
- Dans la page : titre du chapitre, lien vers la doc, **Newbie Challenge** (consignes obligatoires),
  **Ninja Challenge** (bonus en `list-group-numbered`), bouton « Résultat attendu » qui ouvre une modale.
- Ton : humour, « cassez, réparez », « la doc est votre meilleure amie », ordre de déblocage (consignes → HTML → doc → IA → prof).
- Sans outil de build jusqu'au ch. 7 : CSS/JS minifiés en local, ouverture avec Live Server.

### Chapitres

| # | Dossier | Notions | Démo / livrable |
|---|---|---|---|
| 1 | `Chapitre-1_Importez-Bootstrap` | importer CSS + JS en local, classes utilitaires, `btn-primary` → `btn-success` | page titre + bouton |
| 2 | `Chapitre-2_Simple-navbar` | navbar copiée de la doc, `navbar-expand-lg`, burger, `ms-auto`, dropdown, disabled, `container-sm` | navbar responsive |
| 3 | `Chapitre-3_Utiliser-icones` | Bootstrap Icons (CDN 1.13.1), `bi bi-*`, taille = font-size, bouton Contact `ms-lg-3` | navbar avec icônes |
| 4 | `Chapitre-4_Hero-Section-Responsive` | grille 12 col, `col-12 col-lg-6`, `flex-column-reverse flex-lg-row`, `img-fluid`, `d-none d-lg-block`, `text-center text-lg-start`, `min-vh-100`, `fixed-top` | hero responsive |
| 5 | `Chapitre-5_Modale-Engage` | modale `data-bs-toggle/target`, formulaire (`form-control`, `form-select`, `type="email"`, `required`), grille dans le form, `shown.bs.modal` + `.focus()` | modale de contact |
| 6 | `Chapitre-6_Grid-Responsive-Cards` | `.card` + `card-body/title/text/img-top`, `col-12 col-md-6 col-xxl-4`, espacements `my-2`, mobile-first | 4 cards responsive |
| — | `Exercice-6_Final` | corrigé du ch. 6 (page complète) | — |
| 7 | `Exercice7-theming-with-Sass` | Sass, `_variables.scss` chargé avant Bootstrap, `$primary`, compilation, `data-bs-theme="dark"`, footer « Created with ❤️ » | page « Theming » + vidéo Grafikart |

### Assets

| Asset | Où | Sort |
|---|---|---|
| `logo.svg`, `hero-img.svg`, `ninja_gradient.svg`, `lucide_baby.svg` | ch. 2→7 | **garder** (logo/hero de la page projet) |
| `bootstrap.min.css`, `bootstrap.bundle.min.js` (5.3) | chaque chapitre | **remplacer** par ceux de BS6 (`dist/css`, `dist/js`) |
| `resultat-attendu*.jpg/gif`, `burger-menu-fonctionnel.gif`, `assets/screens/*` | ch. 1→6, ex. 7 | **refaire** : le rendu BS6 change (couleurs, espacements, navbar) |
| `Architecture-bootstrap-sass.jpg`, `variables.png` | ex. 7 | **refaire** (montrent l'architecture `@import` / `$primary` de BS5) |
| `logo-bs-5.svg` | ex. 7 | **supprimer** (non utilisé dans la page ; à remplacer si besoin) |
| `logo-sass.svg` | ex. 7 | garder |
| `sources/scss/bootstrap/` (45 partiels BS5 copiés) | ex. 7 | **supprimer** : en BS6 on passe par `node_modules` |
| vidéo YouTube Grafikart (theming BS5) | ex. 7 | à remplacer ou retirer (montre `@import`) |
| GIF Tenor « Matrix » | ch. 5 | garder (clin d'œil) |

### Défauts relevés dans l'ancien tuto (à corriger au passage)

- `Exercice-6_Final` : bouton vers `#bravo-modal` inexistant ; `assets/js/script.js` et `assets/screens/` absents du dossier.
- Images de cards avec **deux attributs `class`** (`class="card-img-top" … class="img-fluid"`) : le second est ignoré.
- Solution ch. 5 : `<label for="name">` alors que l'input a `id="nom"` (label non relié) ; `class="form-floating"` posé sur `<form>` sans effet.
- Liens doc vers la **5.0** dans `Exercice-6_Final` (le reste pointe vers la 5.3).
- `</div>` orphelin après `</nav>` dans le header (ch. 4 → ex. 7).
- Ch. 2 : « changez `ms-auto` par `ml-auto` » (classe BS4, ne marche plus depuis BS5). Bonne idée pédagogique à garder, en expliquant pourquoi ça casse.

---

## 2. Ce qui casse en BS6, chapitre par chapitre

### Tables de conversion transversales

**Espacements** (mêmes noms, valeurs différentes — piège n° 1) :

| BS5 | valeur | BS6 équivalent |
|---|---|---|
| `*-1` | .25rem | `*-1` |
| `*-2` | .5rem | `*-3` |
| `*-3` | 1rem | `*-5` |
| `*-4` | 1.5rem | `*-7` |
| `*-5` | 3rem | `*-12` |

Marges négatives : BS6 ne fournit que `ms--1`, `ms--2`, `me--1`, `me--2`. **`mt-n5` n'existe plus.**

**Tailles de texte** : `.lead`, `.display-1…6`, `.fs-1…6` absents. BS6 : `fs-xs` (.75rem), `fs-sm`, `fs-md` (1rem),
`fs-lg`, `fs-xl`, `fs-2xl`, `fs-3xl`, `fs-4xl`, `fs-5xl` (3rem), `fs-6xl` (3.75rem), fluides via `clamp()`.

**Couleurs** : `btn-primary` → `btn-solid theme-primary` ; `btn-outline-dark` → `btn-outline theme-…` ;
`text-light/dark` → `fg-*` ; `bg-dark`, `bg-body-tertiary` absents → `bg-1…4` (adaptatifs clair/sombre) ou `data-bs-theme="dark"`.
Il n'y a plus de couleur `dark` / `light` : le choix entre `theme-inverse` et `theme-secondary` pour remplacer
`outline-dark` se fera au rendu (phase 4).

**Breakpoints** : `lg` 992 → **1024px**, `xl` 1200 → 1280px, `xxl` → **`2xl`** 1536px. Les consignes qui citent « 992px » sont à mettre à jour.

### Par chapitre

| # | Ce qui change en BS6 |
|---|---|
| 1 | CSS local : identique (`dist/css/bootstrap.min.css`). **JS : `bootstrap.bundle.min.js` est maintenant un module ESM** → `<script type="module" src="…">`. Un module ne se charge pas en `file://` : **Live Server devient obligatoire** (il n'était que recommandé). `btn btn-primary` → `btn-solid theme-primary`. `.lead` disparaît. |
| 2 | **Le plus gros chantier.** `navbar-expand-lg` → `lg:navbar-expand` ; `navbar-collapse` + Collapse supprimés : le burger ouvre un **Drawer** (`data-bs-toggle="drawer"`) ; l'expansion de la navbar passe par des **container queries**. Dropdown → **Menu** (`.menu`, `.menu-item`, `.menu-divider`, plus de wrapper `.dropdown` ni `.dropdown-toggle`). `container-sm` → `sm:container`, `mb-lg-0` → `lg:mb-0`, `bg-body-tertiary` → `bg-1`/`bg-2`. `ms-auto` et `.nav-link.disabled` existent toujours. |
| 3 | Bootstrap Icons est une bibliothèque séparée : rien ne change côté icônes (dernière version 1.13.2). `ms-lg-3` → `lg:ms-3`, `btn-outline-dark` → voir couleurs. Je n'ai rien trouvé dans la doc v6 sur une nouvelle recommandation d'icônes. |
| 4 | Toutes les classes responsive passent en préfixe : `lg:col-6`, `lg:flex-row`, `lg:align-items-start`, `lg:d-block`, `lg:text-start`, `lg:text-end`, `lg:mt-0`. `display-2`, `fs-2`, `.lead` → échelle `fs-*`. `mt-n5` absent. `img-fluid`, `min-vh-100`, `h-100`, `fixed-top`, `flex-column-reverse` existent. Les dégradés en `style=""` peuvent rester (ou devenir une classe dans `@layer custom`). |
| 5 | Modal → **Dialog** : `<dialog class="dialog dialog-lg">`, **structure aplatie** (plus de `modal-dialog` / `modal-content`), `data-bs-toggle="dialog"`, `data-bs-dismiss="dialog"`, `shown.bs.modal` → **`shown.bs.dialog`**. `form-select` → `form-control` sur le `<select>`. `form-check` → `check`/`radio`/`switch`. Bonus autofocus : l'attribut HTML `autofocus` fonctionne nativement dans un `<dialog>` ; on peut garder la version JS (`shown.bs.dialog` + `.focus()`) pour l'apprentissage des événements. `modal-header bg-dark text-light` → `data-bs-theme="dark"` sur l'en-tête ou `bg-inverse` + `fg-contrast-inverse` (à trancher au rendu). |
| 6 | **`card-title` et `card-text` n'existent plus** (restent `card-body`, `card-header`, `card-footer`, `card-subtitle`, `card-img-top`…) : le titre devient un simple titre dans `.card-body`. `col-md-6 col-xxl-4` → `md:col-6 2xl:col-4`. Les seuils changent (xxl 1400 → 2xl 1536). `my-2` → `my-3` (même rendu). Bonus badge : `badge bg-primary` → `badge theme-primary`. Ouverture possible : `.card-group` et `.contains-inline` (container queries). |
| Ex. 6 | Corrigé à reconstruire avec les classes BS6 + corrections des défauts ci-dessus. |
| 7 | **À réécrire entièrement.** `@import` → `@use "bootstrap/scss/bootstrap" with (…)`. `$primary: …` ne suffit plus : les couleurs sont des **cartes** (`$theme-colors`, fusionnées par `defaults()`) avec 9 clés par couleur (`base`, `fg`, `bg`, `bg-subtle`…). Les sources ne sont plus copiées dans le projet : on les lit dans `node_modules`. Il faut **PostCSS** après Sass pour le préfixe `--bs-`. Nouvelle notion : `@layer custom` au lieu d'écraser par l'ordre de chargement. Le `_variables.scss` « chargé avant Bootstrap » disparaît au profit du `with (…)`. |

---

## 3. WPFNTN-V4 — `../WPFNTN/WPFNTN-V4`

### Tokens (`_variables.scss` / `_tokens.scss`)

- Palette : ink `#0B1020`, ink-2 `#151B2E`, ink-line `#2A3147`, paper `#F4F3EF`, white, line `#DDDAD2`,
  gray `#6E7487`, gray-light `#A9AEBD`, primary `#1F4BFF`, primary-soft `#E3E9FF`, accent `#FF2E88`, acf `#FFE24A`.
- Variables CSS `--fntn-*` (mêmes noms que la « code syntax » Figma) + `--fntn-font-headings/mono/serif`,
  `--fntn-header-h` (6rem), `--fntn-ease`, `--project-color` (ACF `couleur_projet`).
- Typo : Urbanist (texte, 17px, interligne 1.6), Bricolage Grotesque (titres, graisse 800, interligne 1.05),
  JetBrains Mono, Instrument Serif. Lead 1.5rem / 500.
- Rayons : .5 / .75 / 1.25 / 1.75rem, pilule pour les boutons. Boutons pilule, majuscules, 700, bordure 1.5px.
- Formulaires : fond paper, bordure line, rayon .75rem. Modale : rayon 1.75rem, backdrop ink à 80 %.

### Composants

Header (`.site-header`, logo deux lignes `.brand-*`, menu `.nav-fntn` / `.nav-link-fntn`, `.version-tag`),
boutons (`.btn-arrow` flèche mono qui glisse, variantes pour fond sombre, `.btn-with-badge` + `.badge-new` « NEW ! »),
liens (`.link-out` pointillé, `.big-link`), `.eyebrow`, titres `.display-xxl/xl`, `.title-h2/h3`, `.serif-accent` (« Ninja »),
`.code-pill`, `.line-mask` (GSAP), encadré prérequis `.prereq`, cartes `.step-card`, `.card-article`, `.card-galerie`,
filtres, formulaire de contact (Contact Form 7, en page et en modale), single projet, `.post-nav`, footer
(`.footer-wordmark` contour, « Created with ♥ » rose), nav mobile en bas d'écran `.mobile-nav`, `::selection` rose.

### Structure des pages

| Page | Futur template | Sections |
|---|---|---|
| `index.html` | `front-page.php` | hero sombre + skull, prérequis, mission (3 étapes), 3 derniers articles, 8 dernières créations, contact |
| `portfolio.html` | `archive-galerie.php` | page-hero, filtres `portfolio_category`, grille, pagination, bandeau CTA |
| `projet-ceraform.html` | `single-galerie.php` | project-hero, champs ACF, galerie, précédent/suivant, projets similaires |
| `blog.html` | `home.php` | page-hero, catégories, liste, pagination |

Header, footer, nav mobile et modale de contact répétés dans chaque page (→ `header.php` / `footer.php`).

### Commentaires WP / ACF (convention à reprendre telle quelle)

`<!-- WP : the_title() -->`, `<!-- ACF : get_field('client') -->`, `<!-- CPT : … -->`, `<!-- TAX : get_the_terms(…, 'portfolio_category') -->`,
`<!-- BOUCLE WP : while (have_posts()) : the_post(); -->` … `<!-- FIN BOUCLE : endwhile; -->` (seule la 1ʳᵉ carte compte).
Champs ACF : `portfolio_subtitle`, `client`, `annee`, `role`, `stack`, `duree`, `lien_projet`, `couleur_projet`, `galerie`,
`article_subtitle`, `hero_titre`, `hero_lead`, répéteur `prerequis` (`numero` / `texte`).

### Ce qui ne se transpose pas tel quel en BS6

- **`.theme-dark`** (classe maison) : nom en conflit avec les classes `.theme-*` de BS6, qui désignent une couleur.
  À remplacer par `data-bs-theme="dark"`, natif en BS6.
- **`$spacers` redéfini** sur l'échelle BS5 (0–5) + 6 (4.5rem) et 7 (8rem) : incompatible avec l'échelle BS6 (0–12).
  À décider en phase 2 : garder l'échelle BS6 et ajouter 2 grands paliers, ou repartir de la WPFNTN.
- `$theme-colors` simples (`"primary": $primary`) → cartes à 9 clés en BS6. `accent` existe déjà en BS6 (indigo par défaut).
- Variables `$btn-*`, `$input-*`, `$modal-*` → cartes de tokens (`$button-tokens`…) ; modale de contact → Dialog.
- `@import` partout, GSAP + ScrollTrigger par CDN (→ pnpm), `d-lg-none` / `row-cols-md-2` → préfixes.
- Figma (« 01 · Design system ») non consulté à ce stade : prévu en phase 2 pour vérifier les tokens.

---

## 4. Tableau de décision

Principe validé : **même découpage, même projet fil rouge**, chaque chapitre adapté à BS6.
Les nouveautés BS6 sans équivalent passent en **Ninja Challenge** dans le chapitre le plus proche, pas en chapitres à part.

| # | Chapitre | Décision | Travail principal |
|---|---|---|---|
| 1 | Importer Bootstrap | **Réécrire (léger)** | `type="module"`, Live Server obligatoire, `btn-solid theme-*` (le jeu « changez la couleur » devient `theme-primary` → `theme-success`) |
| 2 | Simple Navbar | **Réécrire** | navbar BS6 : `lg:navbar-expand`, burger → Drawer, Dropdown → Menu, container queries |
| 3 | Les icônes | **Garder** | Bootstrap Icons 1.13.2, classes en préfixe, couleur du bouton Contact |
| 4 | Hero Section Responsive | **Réécrire (classes)** | classes en préfixe, `fs-*` au lieu de `display-*`/`lead`, espacements convertis, remplacer `mt-n5` |
| 5 | Modale Engage | **Réécrire** | Dialog natif, `form-control` sur `<select>`, `shown.bs.dialog`, `autofocus` natif |
| 6 | Card Time | **Réécrire (classes)** | sans `card-title`/`card-text`, `md:col-6 2xl:col-4`, nouveaux seuils |
| Ex. 6 | Corrigé final | **Garder** (reconstruit) | corrigé BS6 + correction des défauts relevés |
| 7 | Theming with Sass | **Réécrire entièrement** | `@use … with`, cartes `$theme-colors`, PostCSS `--bs-`, `@layer custom` |

Nouveautés BS6 proposées en **Ninja Challenge** (pas de nouveau chapitre) :

| Nouveauté BS6 | Où | Pourquoi là |
|---|---|---|
| Classes en préfixe (`md:`, `hover:`) | ch. 1 (découverte) + ch. 4 | c'est la base du responsive BS6 |
| `.theme-*` et variantes de boutons | ch. 1 | remplace le jeu `btn-primary` → `btn-success` |
| Menu (ex-Dropdown) | ch. 2 | déjà dans la navbar de la doc |
| Drawer (ex-Offcanvas) | ch. 2 | c'est le nouveau menu burger |
| Mode sombre `data-bs-theme` / `light-dark()` | ch. 3 ou 7 | déjà effleuré dans l'ex. 7 |
| Accordion sur `<details>` | ch. 5 | « composant sans JS » en contrepoint de la modale |
| Combobox, Datepicker | ch. 5 | ce sont des champs de formulaire |
| Container queries (`.contains-inline`, `.card-group`) | ch. 6 | prolonge « plusieurs breakpoints » |
| Sass modules, cascade layers | ch. 7 | cœur du chapitre réécrit |

**Supprimé** : rien côté contenu. Supprimés côté fichiers : les sources BS5 copiées (ex. 7), `logo-bs-5.svg`, les captures BS5.
