# AGENTS.md — Bootstrap 6 From Noob To Ninja (BS6FNTN)

Tutoriel / site de formation en HTML statique construit avec **Bootstrap 6.0.0-alpha.2**.
Public : **des débutants qui découvrent Bootstrap directement avec la dernière version**.

## Objectif du contenu

- Reprendre **le même contenu et le même découpage en chapitres** que l'ancien tuto
  « Bootstrap From Noob To Ninja » (Bootstrap 5), adapté à Bootstrap 6. Pas une refonte
  pédagogique : on garde le fil, on met à jour les classes, les composants et les explications.
- On n'ajoute un chapitre que si BS6 introduit une notion sans équivalent dans l'ancien tuto
  (ex. Combobox, Datepicker), à valider au cas par cas.
- L'encart « BS5 → BS6 » est un bonus pour ceux qui viennent de BS5, pas le cœur du cours.

## Sources (LECTURE SEULE, ne jamais les modifier)

- Ancien tuto BS5 : `../Bootstrap/Bootstrap-from-noob-to-ninja_2025`
  (et non `../Bootstrap-from-noob-to-ninja_2025` comme prévu au départ).
- Design WPFNTN v4 : Figma https://www.figma.com/design/iTq7K0NUQQsoyatzKdswbr
  (page « 01 · Design system ») + intégration BS 5.3.9 dans `../WPFNTN/WPFNTN-V4`.

## Stack

- **pnpm uniquement**. Dernières versions stables (`pnpm view <paquet> version`), versions
  exactes dans package.json. Bootstrap épinglé à `6.0.0-alpha.2`.
- Vite (multi-pages : tout `.html` à la racine devient une page), `sass-embedded`, PostCSS.
- GSAP pour les animations, toujours via `gsap.matchMedia()` + `prefers-reduced-motion`.
- Peer deps de Bootstrap : `@floating-ui/dom` (Menu, Tooltip, Popover), `vanilla-calendar-pro` (Datepicker).
- Commandes : `pnpm dev`, `pnpm build`, `pnpm preview`, `pnpm check:css` (après build).

## Règles Bootstrap 6 alpha 2

- **Ne jamais deviner** une classe, un data-attribute ou un événement : lire la doc v6
  (https://getbootstrap.com/docs/6.0/) et le code dans `node_modules/bootstrap`
  (`scss/`, `js/src/*.ts`). Si l'info n'y est pas, le dire.
- **Sass en modules** : `@use "bootstrap/scss/bootstrap" with (...)` dans `src/scss/main.scss`
  UNIQUEMENT. Ailleurs : `@use "bootstrap/scss/bootstrap" as bs;` sans `with`. Pas d'`@import`, pas de `$prefix`.
- **Préfixe `--bs-`** : ajouté par `postcss-prefix-custom-properties` (postcss.config.js).
  Nos tokens `--fntn-*` sont exclus. `pnpm check:css` vérifie `--bs-spacer` et l'absence de `--bs-fntn-*`.
- **Cascade layers** (déclarées par Bootstrap) :
  `colors, config, root, reboot, layout, content, forms, components, custom, helpers, utilities`.
  Nos surcharges vont dans `@layer custom { … }`. Pas de `!important`.
- **Classes responsive en préfixe** : `md:d-none`, `lg:col-6`, `hover:link-50`.
  ⚠ `hover:opacity-50`, cité par le guide de migration, n'existe pas dans le CSS compilé de l'alpha 2.
  CSS : `.md\:d-block`. JS : `CSS.escape()`. Breakpoints : sm 576, md 768, **lg 1024**, **xl 1280**, **2xl 1536**.
- **Espacements** : nouvelle échelle 0–12 (`3` = .5rem, `5` = 1rem, `9` = 2rem, `12` = 3rem).
  Un `p-3` de BS5 (1rem) devient `p-5` en BS6.
- **Boutons** : variante + couleur → `btn-solid theme-primary`, `btn-outline theme-primary`,
  `btn-subtle`, `btn-text`, `btn-styled`, `btn-link`. Tailles `btn-xs|sm|lg`.
- **Couleurs** : `.theme-*` (primary, accent, secondary, success, danger, warning, info, inverse).
  `.text-*` → `.fg-*`. Palette en `oklch()`, mode sombre via `light-dark()` / `data-bs-theme`.
- **Composants** : Dialog (`<dialog class="dialog">`, `data-bs-toggle|dismiss="dialog"`),
  Drawer (`<dialog class="drawer drawer-start">`), Menu (`.menu` / `.menu-item`,
  `data-bs-toggle="menu"`), Accordion sur `<details name>/<summary>` (sans JS).
- **JS en ESM** : `import { Dialog } from 'bootstrap'`, scripts `type="module"`, pas de `window.bootstrap`.
  Importer un composant suffit à activer son data API.
- Navigateurs minimum : Chrome/Edge 138, Firefox 147, Safari 26.
- Chaque breaking change rencontré → `MIGRATION-NOTES.md`.

## Charte BS6FNTN (proposition, à valider en phase 2)

Famille « From Noob To Ninja » : socle commun avec WPFNTN v4, une couleur signature par formation.

| Rôle | WPFNTN v4 | BS6FNTN |
|---|---|---|
| Ink | `#0B1020` | `#0B1020` |
| Paper | `#F4F3EF` | `#F4F3EF` |
| Primary | `#1F4BFF` | `#6E3BFF` violet |
| Accent « Ninja » | `#FF2E88` | `#FF2E88` |
| Surligneur technique | `#FFE24A` (ACF) | `#2EE6A6` menthe (classes BS6) ; jaune réservé à la phase WP |

- Typo : Bricolage Grotesque (titres), Urbanist (texte), JetBrains Mono (code), Instrument Serif Italic (accent « Ninja »).
- Couleurs converties en `oklch()`. Contrastes AA vérifiés en clair ET en sombre
  (prévoir une variante plus claire du violet sur ink si besoin).
- Composants repris de WPFNTN v4 : Header, Footer « Created with ♥ », Button, Chip, DevTag,
  NavLink, LinkOut pointillé, Badge « New ! », Card/Article, eyebrow, nav mobile en bas d'écran.
- Composants du tuto : bloc de code + copie, « Démo live », encart « BS5 → BS6 », encart « Prérequis ».

## Conventions

- HTML sémantique et accessible : focus visible, `aria-*` utiles, contrastes AA, `lang="fr"`.
- Commentaires de code **en français**. En-tête de fichier + docstring sur chaque fonction JS.
- Tokens maison : `--fntn-*`. Classes maison : préfixe `fntn-` (sauf le provisoire `ks-` du kitchen sink).
- Zones futures dynamiques : commentaires `WP :` / `ACF :` / `CPT :` comme dans WPFNTN-V4.
- On avance par phases (voir `PLAN.md`) et on attend la validation entre chaque phase.
