/**
 * main.js — point d'entrée JS commun à toutes les pages BS6FNTN.
 *
 * Bootstrap 6 est ESM uniquement : pas de window.bootstrap, pas de jQuery.
 * On importe seulement les composants utilisés ; importer un composant suffit
 * à activer son « data API » (data-bs-toggle="…"), enregistré à l'import.
 */
import '../scss/main.scss'
import { Dialog, Drawer, Menu } from 'bootstrap'
import { initAnimations } from './animations.js'

// Référencés pour que le bundler conserve les modules (et leurs data API).
export const components = { Dialog, Drawer, Menu }

initAnimations()
