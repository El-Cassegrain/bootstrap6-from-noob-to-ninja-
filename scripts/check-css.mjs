/**
 * check-css.mjs — vérifie le CSS compilé dans dist/ (lancer après `pnpm build`).
 *
 * Contrôles :
 *  1. --bs-spacer est déclaré (sinon Range/Carousel cassent sans erreur) ;
 *  2. aucun --bs-fntn-* : nos tokens --fntn-* ne doivent pas être préfixés ;
 *  3. --fntn-ink est bien présent ;
 *  4. aucune variable Bootstrap restée sans préfixe (ex. « --spacer: ») ;
 *  5. --drawer-inline reste non préfixé (contournement du bug de l'alpha 2).
 * Code de sortie 1 si un contrôle échoue.
 */
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const dir = join(import.meta.dirname, '..', 'dist', 'assets')
const files = readdirSync(dir).filter(f => f.endsWith('.css'))
if (!files.length) {
  console.error('✗ Aucun CSS dans dist/assets : lancer `pnpm build` d’abord.')
  process.exit(1)
}
const css = files.map(f => readFileSync(join(dir, f), 'utf8')).join('\n')

const checks = [
  ['--bs-spacer déclaré', /--bs-spacer\s*:/.test(css)],
  ['aucun --bs-fntn-*', !/--bs-fntn-/.test(css)],
  ['--fntn-ink présent', /--fntn-ink\s*:/.test(css)],
  ['aucun --spacer non préfixé', !/(?<![\w-])--spacer\s*:/.test(css)],
  ['--drawer-inline non préfixé', /(?<![\w-])--drawer-inline\s*:/.test(css) && !/--bs-drawer-inline/.test(css)]
]

let ok = true
for (const [label, pass] of checks) {
  console.log(`${pass ? '✓' : '✗'} ${label}`)
  if (!pass) ok = false
}
process.exit(ok ? 0 : 1)
