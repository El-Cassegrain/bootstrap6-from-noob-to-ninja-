# Bootstrap 6 From Noob To Ninja (BS6FNTN)

Tutoriel pour découvrir Bootstrap avec sa dernière version, **Bootstrap 6.0.0-alpha.2**.
Même contenu et même découpage que « Bootstrap From Noob To Ninja » (Bootstrap 5), adapté à BS6.

## Démarrer

Prérequis : Node.js 22+ et pnpm.

```sh
pnpm install
pnpm dev          # serveur de développement
pnpm build        # build de production dans dist/
pnpm check:css    # contrôle du CSS compilé (préfixe --bs-, tokens --fntn-*)
pnpm preview      # sert le build
```

## Structure

```text
├── index.html            # accueil (provisoire)
├── kitchen-sink.html     # page de contrôle technique
├── src/
│   ├── scss/main.scss    # SEUL fichier qui configure Bootstrap (@use … with)
│   ├── scss/_custom.scss # nos surcharges, dans @layer custom
│   └── js/               # modules ES (main.js, animations.js)
├── public/               # fichiers copiés tels quels (favicon…)
├── scripts/check-css.mjs
├── postcss.config.js     # préfixe --bs- (sauf --fntn-*)
└── vite.config.js        # multi-pages : chaque .html de la racine
```

Voir `CLAUDE.md` (règles du projet), `PLAN.md` (avancement), `MIGRATION-NOTES.md` (BS5 → BS6).
