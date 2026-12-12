# PLAN — BS6FNTN

Validation d'Etienne entre chaque phase.

## Phase 0 — Mise en place
- [x] `CLAUDE.md` et `PLAN.md`
- [x] `pnpm init`, Vite multi-pages, sass-embedded + PostCSS, Bootstrap 6.0.0-alpha.2, GSAP
- [x] `.gitignore`, `README.md`, `MIGRATION-NOTES.md`, `git init` + premier commit
- [x] `kitchen-sink.html` : grille, boutons `.theme-*`, Dialog, Drawer, Menu, Accordion
- [x] Contrôle du CSS compilé (`pnpm check:css`) et test des composants dans le navigateur

## Phase 1 — Audit (lecture seule)
- [x] Ancien tuto : chapitres/leçons, démos, assets, ce qui est obsolète en BS6
- [x] WPFNTN-V4 : composants, tokens, structure des pages, commentaires WP/ACF
- [x] Tableau chapitre (voir `AUDIT.md`) → garder / réécrire / supprimer / nouveau.
      Base : **même découpage que le tuto BS5**, chaque chapitre adapté à BS6.
      Nouveaux chapitres seulement si BS6 n'a pas d'équivalent dans l'ancien tuto.

## Phase 2 — Charte et design system
- [ ] `src/scss/_tokens.scss` (tokens `--fntn-*`) + config Bootstrap dans `main.scss` (`@use … with`)
- [ ] Couleurs en `oklch()`, contrôle des contrastes AA clair/sombre
- [ ] `styleguide.html` : couleurs (clair/sombre), typo, composants de la charte

## Phase 3 — Gabarits
- [ ] Accueil (présentation de la formation)
- [ ] Sommaire des chapitres
- [ ] Gabarit de leçon
- [ ] Fiche mémo « Migrer de BS5 à BS6 »
- [ ] Mobile-first, nav mobile en bas d'écran

## Phase 4 — Contenu
- [ ] Migrer / réécrire les chapitres un par un selon le tableau de la phase 1
- [ ] Chaque leçon : objectif, explication, démo live, encart BS5 → BS6, exercice

## Phase 5 — Passerelle WordPress (à rediscuter)
- [ ] Gabarit de l'exercice final (CPT `galerie`, taxonomie `portfolio_category`, champs ACF de WPFNTN v4)
