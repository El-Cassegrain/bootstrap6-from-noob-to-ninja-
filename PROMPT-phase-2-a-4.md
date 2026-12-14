# Prompt — BS6FNTN, phases 2 à 4 (cours puis chapitres)

> À coller dans Claude Code, lancé dans ce dossier.

---

Changement de cap sur la structure : on reprend **exactement la technique de ma formation Bootstrap 5**.
**D'abord le cours** (théorie, pages HTML), **ensuite les chapitres** (TP) que les étudiants font
dans l'ordre, l'un après l'autre. J'ai mis à jour `PLAN.md` : lis-le en premier, c'est la référence.

## 1. Mets à jour `CLAUDE.md`

Ajoute une section « Structure pédagogique » qui reprend la structure cible de `PLAN.md`, et ces règles :

- **Le site Vite** (racine : `index.html`, `cours/*.html`, `styleguide.html`, `kitchen-sink.html`)
  porte la charte BS6FNTN. C'est la vitrine et le support de cours.
- **`chapitres/` est hors du build Vite.** Chaque chapitre est un dossier autonome qu'un débutant
  ouvre avec Live Server, sans Node ni pnpm (sauf le chapitre 7). Exclus-le de Vite.
- Dans les chapitres 1 à 6, la page de l'étudiant utilise **Bootstrap 6 sans personnalisation** :
  il découvre le rendu par défaut. La charte arrive au chapitre 7 (theming), où il l'applique lui-même.
- Le `index.html` de chaque chapitre est le **point de départ** du chapitre et donc la **solution du précédent**.
  `Chapitre-6_Final` est le corrigé du chapitre 6.
- Conserve le ton de mes `consignes.md` BS5 : humour, « testez, cassez, réparez », la doc comme meilleure amie,
  l'ordre de déblocage (consignes → HTML → doc → IA → prof), **Newbie Challenge** (obligatoire)
  puis **Ninja Challenge** (bonus).

Commit.

## 2. Phase 2 — Charte et design system (site du cours)

Comme prévu dans `PLAN.md`, plus deux gabarits : accueil/sommaire (Partie 1 Cours, Partie 2 Chapitres)
et **page de cours** (fil d'Ariane, sommaire de la page, précédent/suivant, bloc code + copie, rendu live,
encart « Si vous venez de BS5 »). Montre-moi `styleguide.html` et les deux gabarits, puis **attends ma validation**.

## 3. Phase 3 — Partie 1 : le cours

Ton audit de la phase 1 a raté mon ancien cours théorique :
`../Bootstrap/bs-from-noob-to-ninja-old/bs-from-noob-to-ninja/Chapitre-1-Cours`
(`index.html` + `cours-couleurs-typographies`, `cours-boutons`, `cours-classes-utiles`,
`cours-containers`, `cours-grille`). Lecture seule.

1. Audite-le (ajoute une section 5 à `AUDIT.md`) : notions, exemples, ce qui casse en BS6.
2. Réécris-le en 6 pages dans `cours/`, **même ordre, même esprit**, pour BS6 :
   - `01-introduction` : Bootstrap, ses versions (3 → 6), ce qui change en v6 (ESM, classes en préfixe,
     composants natifs, navigateurs minimum), comment lire la doc v6.
   - `02-couleurs-typographie` : `.theme-*`, `.fg-*`, `bg-1…4`, échelle `fs-*`, mode sombre `data-bs-theme`.
   - `03-boutons` : `btn-solid` / `btn-outline` / `btn-subtle` / `btn-text` + `.theme-*`, tailles.
   - `04-classes-utiles` : espacements avec **la nouvelle échelle 0–12** (le piège n° 1 : un tableau
     d'équivalence clair), bordures, display, classes en préfixe (`md:d-none`).
   - `05-containers` : containers, `sm:container`, container queries.
   - `06-grille` : 12 colonnes, `container → row → col`, `lg:col-6`, mobile-first, gap natif et `g-*`.
     Breakpoints à jour (lg 1024, xl 1280, 2xl 1536).
3. Chaque exemple de code s'affiche **avec son rendu** dans la page. Vérifie chaque classe dans le CSS compilé.
4. La dernière page renvoie vers le chapitre 1.

Montre-moi les 6 pages, puis **attends ma validation**.

## 4. Phase 4 — Partie 2 : les chapitres

1. `scripts/sync-chapitres.mjs` + `pnpm sync:chapitres` : copie `bootstrap.min.css` et
   `bootstrap.bundle.min.js` (+ leurs `.map`) de `node_modules/bootstrap/dist` dans `assets/` de chaque chapitre.
   Si on passe à l'alpha 3, une commande suffit.
2. Construis les chapitres **dans l'ordre**, à partir des dossiers BS5
   (`../Bootstrap/Bootstrap-from-noob-to-ninja_2025`) et du tableau de décision de `AUDIT.md` :
   même projet fil rouge (« Bootstrap Ninja »), mêmes notions, classes et composants BS6,
   défauts relevés dans l'audit corrigés. Le chapitre 5 devient `Chapitre-5_Dialog-Engage` (Modal → Dialog).
3. Dans chaque `index.html` de chapitre, garde la mécanique BS5 : titre du chapitre, lien vers la doc v6,
   Newbie Challenge, Ninja Challenge, bouton « Résultat attendu » qui ouvre un **Dialog** avec la capture.
4. Le **chapitre 1** doit rendre Live Server obligatoire et expliquer pourquoi en une phrase
   (le JS de Bootstrap 6 est un module ESM, qui ne se charge pas en `file://`).
5. Captures « résultat attendu » générées avec Playwright à partir de la solution (mobile 390px + desktop 1280px ;
   GIF pour le burger et le Dialog si c'est simple, sinon deux captures).
6. Teste chaque chapitre **ouvert seul** (serveur statique sur le dossier du chapitre, aucune erreur console).
7. Rythme : fais le **chapitre 1** et **attends ma validation** (il sert de modèle), puis 2+3, 4+5, 6+Final, 7,
   avec une validation après chaque paire.

Le chapitre 7 (theming) est le seul avec un `package.json` : Sass (`@use … with`) + PostCSS pour le préfixe
`--bs-`, `@layer custom`. L'étudiant y applique la charte BS6FNTN (violet, rose « Ninja », typos) à son projet :
c'est là qu'il voit que le site du cours et son exercice sortent du même Bootstrap.

## Contraintes

- Sources en lecture seule : `../Bootstrap/**`, `../WPFNTN/**`.
- Ne devine jamais une classe ou un événement BS6 : doc v6 + `node_modules/bootstrap`. Si l'info manque, dis-le.
- Chaque breaking change rencontré → `MIGRATION-NOTES.md`.
- Commit à la fin de chaque étape validée.

Commence par l'étape 1 (`CLAUDE.md`), puis la phase 2.
