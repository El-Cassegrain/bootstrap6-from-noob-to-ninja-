/**
 * Configuration Vite — BS6FNTN
 *
 * Build multi-pages : chaque fichier .html à la racine du projet devient
 * une entrée de build. Ajouter une page = créer le fichier .html, rien d'autre.
 * Sass est compilé par sass-embedded (API moderne), puis PostCSS
 * (voir postcss.config.js) ajoute le préfixe --bs- aux variables Bootstrap.
 */
import { readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'

const root = import.meta.dirname

// Toutes les pages HTML de la racine → entrées Rollup { nom: chemin }
const pages = Object.fromEntries(
  readdirSync(root)
    .filter(file => file.endsWith('.html'))
    .map(file => [file.replace(/\.html$/, ''), resolve(root, file)])
)

export default defineConfig({
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: { input: pages }
  },
  css: {
    preprocessorOptions: {
      scss: {
        // Bootstrap 6 est entièrement en modules Sass : pas d'avertissement @import à masquer.
        // On garde les avertissements des dépendances discrets pour lire les nôtres.
        quietDeps: true
      }
    }
  },
  server: { port: 5173, open: false }
})
