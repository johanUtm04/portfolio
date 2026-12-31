import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { contrastRatio, parseRootBlocks } from '../scripts/lib/contrast.mjs'

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const css = fs.readFileSync(path.join(rootDir, 'css', 'styles.css'), 'utf8')
const blocks = parseRootBlocks(css)

test('contrastRatio math matches WCAG reference values', () => {
  assert.equal(contrastRatio('#000000', '#ffffff'), 21)
  assert.equal(contrastRatio('#ffffff', '#ffffff'), 1)
  assert.throws(() => contrastRatio('not-a-color', '#ffffff'), /Color hexadecimal/)
})

test('light theme :root and dark theme :root blocks exist separately', () => {
  // Order in styles.css: [0] base light, [1] prefers-color-scheme dark, [2+] optional print overrides.
  assert.ok(blocks.length >= 2, 'Se esperaba :root de tema claro y :root dentro de prefers-color-scheme: dark')
  assert.ok(blocks[0]['--bg'] && blocks[1]['--bg'])
  assert.notEqual(blocks[0]['--bg'], blocks[1]['--bg'])
})

for (const [label, vars] of [['tema claro', blocks[0]], ['tema oscuro', blocks[1]]]) {
  test(`WCAG AA contrast >= 4.5:1 en ${label} (textos, rótulos y enlaces)`, () => {
    assert.ok(vars, `Faltan variables para ${label}`)
    const pairs = [
      ['--text', '--bg'],
      ['--text', '--surface'],
      ['--text', '--surface-2'],
      ['--heading', '--bg'],
      ['--heading', '--surface'],
      ['--muted', '--bg'],
      ['--muted', '--surface'],
      ['--muted', '--surface-2'],
      ['--accent', '--bg'],
      ['--accent', '--surface'],
      ['--accent', '--surface-2'],
    ]
    for (const [fgKey, bgKey] of pairs) {
      const ratio = contrastRatio(vars[fgKey], vars[bgKey])
      assert.ok(
        ratio >= 4.5,
        `${label}: contraste insuficiente entre ${fgKey} (${vars[fgKey]}) y ${bgKey} (${vars[bgKey]}): ${ratio} < 4.5`
      )
    }
  })

  test(`Botones primarios con texto blanco legibles en ${label} (>= 4.5:1)`, () => {
    const normal = contrastRatio('#ffffff', vars['--accent-btn'])
    const hover = contrastRatio('#ffffff', vars['--accent-btn-hover'])
    assert.ok(normal >= 4.5, `Botón primario contraste ${normal} < 4.5`)
    assert.ok(hover >= 4.5, `Botón hover contraste ${hover} < 4.5`)
  })
}

test('brand palette matches LinkedIn banner blue identity (no legacy green template)', () => {
  assert.equal(css.toLowerCase().includes('#0e6b4c'), false, 'Quedó el verde viejo de la plantilla (#0e6b4c)')
  assert.equal(blocks[0]['--accent'].toLowerCase(), '#286cb0')
  assert.equal(blocks[0]['--accent-bright'].toLowerCase(), '#4c88f0')
})

test('index.html uses system normal font and has no external font dependencies', () => {
  const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8')
  assert.equal(/fonts\.googleapis\.com|fonts\.gstatic\.com/i.test(html), false)
  assert.ok(css.includes('system-ui'), 'La pila tipográfica debe usar la fuente normal del sistema (system-ui)')
})
