/**
 * animations.js — animations GSAP de BS6FNTN.
 *
 * Toutes les animations passent par gsap.matchMedia() : si l'utilisateur a
 * demandé « réduire les animations » (prefers-reduced-motion: reduce), rien
 * ne bouge et le contenu est affiché directement.
 */
import { gsap } from 'gsap'

/**
 * Fait apparaître en fondu les éléments marqués [data-fntn-reveal].
 * Sans effet si l'utilisateur préfère réduire les animations.
 */
export function initAnimations() {
  const targets = document.querySelectorAll('[data-fntn-reveal]')
  if (!targets.length) return

  const mm = gsap.matchMedia()

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.from(targets, {
      autoAlpha: 0,
      y: 16,
      duration: 0.5,
      ease: 'power2.out',
      stagger: 0.06
    })
  })
}
