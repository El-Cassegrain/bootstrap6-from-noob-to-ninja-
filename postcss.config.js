/**
 * Configuration PostCSS — BS6FNTN
 *
 * Bootstrap 6 écrit ses variables CSS SANS préfixe dans ses sources Sass
 * (--spacer, --primary-bg…). C'est ce plugin, lancé après Sass, qui ajoute
 * « --bs- » : sans lui, le JS de Bootstrap (Range, Carousel, Menu…) lit
 * --bs-* dans le CSS et ne trouve rien, sans aucune erreur.
 *
 * Exceptions (ignore) :
 *  - /^fntn-/      : nos tokens maison restent --fntn-* (et non --bs-fntn-*).
 *  - drawer-inline : bug de l'alpha 2 — drawer.js lit « --drawer-inline » sans
 *                    préfixe alors que le CSS publié déclare --bs-drawer-inline.
 *                    En le laissant non préfixé, déclaration et lecture concordent.
 *                    Voir MIGRATION-NOTES.md.
 */
import prefixCustomProperties from 'postcss-prefix-custom-properties'

export default {
  plugins: [
    prefixCustomProperties({
      prefix: 'bs-',
      ignore: [/^fntn-/, 'drawer-inline']
    })
  ]
}
