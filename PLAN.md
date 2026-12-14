# PLAN — BS6FNTN

Même technique que la version Bootstrap 5 : **d'abord le cours (théorie), ensuite les chapitres (TP)**,
que les étudiants font dans l'ordre, l'un après l'autre. Validation d'Etienne entre chaque phase.

## Structure cible

```
bootstrap6-from-noob-to-ninja-/
├─ README.md                  ← programme complet (même format que le README BS5)
├─ index.html                 ← accueil de la formation + sommaire (site Vite, charte BS6FNTN)
├─ cours/                     ← PARTIE 1 : le cours, pages HTML dans la charte BS6FNTN
│  ├─ 01-introduction.html        Bootstrap, ses versions, ce qui change en v6
│  ├─ 02-couleurs-typographie.html
│  ├─ 03-boutons.html
│  ├─ 04-classes-utiles.html      espacements (nouvelle échelle 0–12), bordures, display
│  ├─ 05-containers.html          containers + container queries
│  └─ 06-grille.html              grille 12 colonnes, classes en préfixe, gap
├─ chapitres/                 ← PARTIE 2 : les TP, HORS build Vite, ouverts avec Live Server
│  ├─ Chapitre-1_Importez-Bootstrap/
│  ├─ Chapitre-2_Simple-navbar/
│  ├─ Chapitre-3_Utiliser-icones/
│  ├─ Chapitre-4_Hero-Section-Responsive/
│  ├─ Chapitre-5_Dialog-Engage/
│  ├─ Chapitre-6_Grid-Responsive-Cards/
│  ├─ Chapitre-6_Final/           corrigé du chapitre 6
│  └─ Chapitre-7_Theming-with-Sass/   seul chapitre avec pnpm (Sass + PostCSS)
├─ styleguide.html, kitchen-sink.html   ← outils internes
└─ scripts/sync-chapitres.mjs   ← recopie dist/ de Bootstrap dans chaque chapitre
```

Chaque dossier de chapitre (comme en BS5) :
`index.html` (point de départ = solution du chapitre précédent) · `consignes.md` ·
`resultat-attendu_*.png/gif` · `assets/css/bootstrap.min.css` · `assets/js/bootstrap.bundle.min.js` · `assets/img/`.

## Phase 0 — Mise en place ✅
## Phase 1 — Audit ✅ (voir `AUDIT.md`, + audit complémentaire du cours en phase 3)

## Phase 2 — Charte et design system (pour le site du cours)
- [ ] `src/scss/_tokens.scss` (tokens `--fntn-*`) + config Bootstrap dans `main.scss` (`@use … with`)
- [ ] Couleurs en `oklch()`, contrastes AA clair/sombre
- [ ] `styleguide.html`
- [ ] Gabarits : accueil/sommaire, page de cours (avec navigation précédent/suivant)

## Phase 3 — Partie 1 : le cours
- [ ] Audit de l'ancien cours `../Bootstrap/bs-from-noob-to-ninja-old/bs-from-noob-to-ninja/Chapitre-1-Cours`
- [ ] 6 pages de cours, même ordre et même esprit, réécrites pour BS6
- [ ] Chaque notion : explication, exemple de code + rendu live, encart « Si vous venez de BS5 »
- [ ] Fin de cours : lien vers le chapitre 1

## Phase 4 — Partie 2 : les chapitres (dans l'ordre, chaque solution = départ du suivant)
- [ ] `scripts/sync-chapitres.mjs` + commande `pnpm sync:chapitres`
- [ ] Chapitre 1 → **validation d'Etienne** (il fixe le modèle des suivants)
- [ ] Chapitres 2 et 3
- [ ] Chapitres 4 et 5
- [ ] Chapitre 6 + `Chapitre-6_Final`
- [ ] Chapitre 7 (theming Sass : l'étudiant applique la charte BS6FNTN à son projet)
- [ ] Captures « résultat attendu » (Playwright, mobile + desktop)

## Phase 5 — Livraison
- [ ] README programme (format BS5), liens doc v6
- [ ] Zip étudiant (`chapitres/` seul) + vérification de chaque chapitre ouvert seul avec Live Server

## Phase 6 — Passerelle WordPress (à rediscuter)
- [ ] Exercice final : thème WP (CPT `galerie`, taxonomie `portfolio_category`, champs ACF de WPFNTN v4)
