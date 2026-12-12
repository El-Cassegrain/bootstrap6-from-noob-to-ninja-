# MIGRATION-NOTES — Bootstrap 5 → 6.0.0-alpha.2

Journal des breaking changes **rencontrés dans ce projet**, avec la source de chaque constat.
Sources : doc v6 (getbootstrap.com/docs/6.0, guide de migration) et code de `node_modules/bootstrap`.

## Installation et outillage

- **Peer dependencies** : `@floating-ui/dom` (remplace `@popperjs/core`) et `vanilla-calendar-pro`
  (Datepicker). *Source : package.json de bootstrap.*
- **ESM uniquement** : plus de bundle UMD ni de `window.bootstrap`. `import { Dialog } from 'bootstrap'`.
  Importer le module enregistre le data API (`data-bs-toggle`). *Source : js/src/*.ts (blocs `static`).*
- `show()`, `hide()`, `toggle()` renvoient des promesses. *Source : doc migration.*

## Sass

- `@use` / `@forward` partout, `@import` impossible. Configuration via
  `@use "bootstrap/scss/bootstrap" with (...)`, valable au **premier** chargement seulement.
- `$prefix` supprimé. *Source : doc migration.*
- `$grid-breakpoints` → `$breakpoints`. *Source : scss/_config.scss.*
- Personnalisation par cartes de tokens (`$root-tokens`, `$button-tokens`…) et cartes fusionnées
  via `defaults()` : une clé à `null` supprime l'entrée. *Source : scss/_config.scss.*

## Variables CSS et préfixe `--bs-`

- Les sources Sass écrivent les variables **sans préfixe** (`--spacer`, `--primary-bg`).
  Le préfixe `--bs-` est ajouté après coup par `postcss-prefix-custom-properties`.
  Si on compile les sources sans ce plugin, le JS (qui lit `--bs-carousel-interval`, `--bs-range-fill`,
  `--bs-menu-stack-submenus`, `--bs-breakpoint-*`…) ne trouve rien, sans erreur.
  *Source : js/src/carousel.ts, range.ts, menu.ts, nav-overflow.ts.*
- **Bug de l'alpha 2** : `js/src/drawer.ts` lit `--drawer-inline` **sans préfixe**,
  alors que le CSS publié (`dist/css/bootstrap.css`) déclare `--bs-drawer-inline`.
  Les drawers responsive (`.lg:drawer`…) ne savent donc pas qu'ils sont affichés en ligne.
  **Contournement** : `ignore: ['drawer-inline']` dans `postcss.config.js` (déclaration et
  lecture restent non préfixées). *Constaté dans le code ; pas encore testé dans le navigateur
  avec un drawer responsive (prévu en phase 3, nav mobile).*

## Cascade layers

- Ordre déclaré dans `scss/_root.scss` :
  `colors, config, root, reboot, layout, content, forms, components, custom, helpers, utilities`.
- Une layer **`custom`** existe déjà, entre `components` et `helpers` : nos surcharges y battent
  les composants, mais les utilitaires gardent le dernier mot. Plus besoin de `!important`.

## Breakpoints et classes responsive

- `lg` 992 → **1024px**, `xl` 1200 → **1280px**, `xxl` → **`2xl` 1536px**. *Source : scss/_config.scss.*
- Infixes → préfixes : `.col-md-6` → `.md:col-6`, `.d-md-none` → `.md:d-none`. En CSS on échappe
  le deux-points (`.md\:col-6`) ; un nom qui commence par un chiffre devient `.\32 xl\:…` dans le CSS compilé.

## Espacements

- Nouvelle échelle **0 à 12** : `1` = .25rem, `2` = .375rem, `3` = .5rem, `4` = .75rem, `5` = 1rem,
  `6` = 1.25rem, `7` = 1.5rem, `8` = 1.75rem, `9` = 2rem, `10` = 2.25rem, `11` = 2.5rem, `12` = 3rem.
  ⚠ Mêmes noms de classes que BS5, valeurs différentes : `p-3` (1rem en BS5) ≈ `p-5` en BS6,
  `p-5` (3rem en BS5) ≈ `p-12` en BS6. Piège n° 1 de la migration du contenu.
  *Source : scss/_config.scss ($spacers).*

## Boutons et couleurs

- `.btn .btn-primary` → `.btn-solid .theme-primary` (`.btn` seul = bouton neutre).
  Variantes : `btn-solid`, `btn-outline`, `btn-subtle`, `btn-text`, `btn-styled`, `btn-link`, `btn-icon`.
  *Source : scss/buttons/_button.scss.*
- Couleurs thème : primary, accent, secondary, success, danger, warning, info, inverse.
  Chaque couleur a `base, fg, fg-emphasis, bg, bg-subtle, bg-muted, border, focus-ring, contrast`.
  *Source : scss/_theme.scss.*

- Opacité des fonds : `.bg-opacity-10` à `.bg-opacity-100`, **par pas de 10**. Les `.bg-opacity-25`
  et `.bg-opacity-75` de BS5 n'existent plus (→ `-20`/`-30`, `-70`/`-80`). *Source : CSS compilé.*
- États en préfixe : `hover:link-10…100`, `hover:underline-opacity-*` et `hover:underline-offset-*` existent.
  En revanche **`hover:opacity-50` est absent** du CSS compilé, alors que le guide de migration présente
  `.opacity-50-hover` → `.hover:opacity-50`. La doc et l'alpha 2 ne concordent pas. *Source : CSS compilé.*

## Composants

- Modal → **Dialog** : `<dialog class="dialog">`, `data-bs-toggle="dialog"`, `data-bs-dismiss="dialog"`.
- Offcanvas → **Drawer** : `<dialog class="drawer drawer-start">`, `data-bs-toggle|dismiss="drawer"`.
- Dropdown → **Menu** : plus de wrapper `.dropdown` ; `.menu`, `.menu-item`, `.menu-header`,
  `.menu-divider` ; `data-bs-toggle="menu"`.
- Accordion → `<details class="accordion-item" name="…">` + `<summary class="accordion-header">`,
  **sans JS** ; `name` remplace `data-bs-parent`.

## Hors Bootstrap (outillage)

- pnpm 10+ bloque les scripts d'installation : `@parcel/watcher` (dépendance optionnelle de sass)
  est déclaré dans `pnpm-workspace.yaml` (`allowBuilds`), sinon `pnpm build` échoue sur l'install préalable.
