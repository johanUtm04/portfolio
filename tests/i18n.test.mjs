import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { checkHtmlIntegrity, stripHtmlComments } from '../scripts/lib/checks.mjs'

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

// Load classic dictionary script into Node global scope
await import('../js/translations.js')
const dict = globalThis.JL_TRANSLATIONS

const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8')
const htmlClean = stripHtmlComments(html)

test('bilingual dictionary defines es and en', () => {
  assert.ok(dict && typeof dict === 'object')
  assert.ok(dict.es && dict.en)
})

test('dictionary key parity: every es key exists in en and vice versa', () => {
  const esKeys = Object.keys(dict.es).sort()
  const enKeys = Object.keys(dict.en).sort()
  assert.deepEqual(enKeys, esKeys, 'Faltan claves en es/en (paridad bilingüe rota)')
})

test('all translation values are non-empty strings without HTML tags', () => {
  for (const lang of ['es', 'en']) {
    for (const [key, value] of Object.entries(dict[lang])) {
      assert.equal(typeof value, 'string', `${lang}.${key} no es string`)
      assert.ok(value.trim().length > 0, `${lang}.${key} está vacío`)
      assert.equal(/<\s*[a-zA-Z\/][^>]*>/.test(value), false, `${lang}.${key} contiene HTML (solo texto plano permitido)`)
    }
  }
})

test('every data-i18n and data-i18n-aria key in index.html exists in both dictionaries', () => {
  const usedKeys = new Set()
  for (const m of htmlClean.matchAll(/\bdata-i18n(?:-aria)?\s*=\s*"([^"]+)"/g)) {
    usedKeys.add(m[1])
  }

  assert.ok(usedKeys.size > 80, 'Se esperan muchas claves traducidas en el HTML (site completo bilingüe)')
  for (const key of usedKeys) {
    assert.ok(Object.prototype.hasOwnProperty.call(dict.es, key), `Clave HTML sin traducción ES: ${key}`)
    assert.ok(Object.prototype.hasOwnProperty.call(dict.en, key), `Clave HTML sin traducción EN: ${key}`)
  }

  // Reverse coverage: non-programmatic keys must be used in HTML (prevents orphan translations accumulating)
  const programmaticKeys = new Set(['meta.title', 'meta.description', 'ui.menuOpen', 'ui.menuClose'])
  for (const key of Object.keys(dict.es)) {
    if (programmaticKeys.has(key)) continue
    assert.ok(usedKeys.has(key), `Clave del diccionario huérfana (no usada en index.html): ${key}`)
  }
})

test('scripts use textContent-only translations (no innerHTML property access in site JS)', () => {
  for (const file of ['js/i18n.js', 'js/main.js']) {
    const raw = fs.readFileSync(path.join(rootDir, file), 'utf8')
    // Strip JS block and line comments so explanatory prose about innerHTML never triggers a false positive
    const code = raw.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '')
    assert.equal(/\.innerHTML\b/.test(code), false, `${file} usa .innerHTML — prohibido por blindaje XSS`)
  }
})

test('verifier blocks inline <script> tags (strict CSP compatibility)', () => {
  const withInline = '<!DOCTYPE html><html><body><script>alert(1)</script></body></html>'
  assert.equal(checkHtmlIntegrity(withInline).ok, false)

  const withExternal = '<!DOCTYPE html><html><body><script src="js/main.js" defer></script></body></html>'
  assert.equal(checkHtmlIntegrity(withExternal, { fileExists: () => true }).ok, true)
})
