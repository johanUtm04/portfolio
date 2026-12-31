import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { verifyProjectFiles, readContactPolicy } from '../scripts/verify-html.mjs'

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
await import('../js/translations.js')
const dict = globalThis.JL_TRANSLATIONS

function decodeBasicEntities(s) {
  return s
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
}

test('config/contact-policy.json exists with boolean allowRealPersonalContact and defaults to private (false)', () => {
  const policyPath = path.join(rootDir, 'config', 'contact-policy.json')
  assert.equal(fs.existsSync(policyPath), true)
  const parsed = JSON.parse(fs.readFileSync(policyPath, 'utf8'))
  assert.equal(typeof parsed.allowRealPersonalContact, 'boolean')

  // Current stage: portfolio review without real personal contact exposed
  assert.equal(readContactPolicy(rootDir), false)
})

test('contact policy controls personal data blocking and never unblocks third-party corporate data', () => {
  const personal = 'johanlopezrey1@gmail.com'
  const corporate = 'marketing.caz@corporacionazul.com.mx'
  const html = (txt) => `<!DOCTYPE html><html lang="es"><body><p>${txt}</p></body></html>`
  // Use real stylesheet so CSS variable checks do not mask the HTML privacy rules under test
  const css = fs.readFileSync(path.join(rootDir, 'css', 'styles.css'), 'utf8')
  const fileExists = () => true

  assert.equal(verifyProjectFiles({ html: html(personal), css, allowRealContact: false, fileExists }).ok, false)
  assert.equal(verifyProjectFiles({ html: html(personal), css, allowRealContact: true, fileExists }).ok, true)
  assert.equal(verifyProjectFiles({ html: html(corporate), css, allowRealContact: true, fileExists }).ok, false)
})

test('initial Spanish text of every simple leaf [data-i18n] element matches es dictionary (no drift on ES->EN->ES)', () => {
  const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8').replace(/<!--[\s\S]*?-->/g, '')
  const re = /<([a-zA-Z0-9]+)\b[^>]*\bdata-i18n="([^"]+)"[^>]*>([^<]*)<\/\1>/g
  let m
  let checked = 0
  while ((m = re.exec(html)) !== null) {
    const key = m[2]
    if (!(key in dict.es)) continue // attributes-only elements handled separately
    const htmlText = decodeBasicEntities(m[3]).replace(/\s+/g, ' ').trim()
    const dictText = String(dict.es[key]).replace(/\s+/g, ' ').trim()
    assert.equal(htmlText, dictText, `Texto inicial ES desincronizado en clave "${key}": HTML="${htmlText}" vs dict="${dictText}"`)
    checked++
  }
  assert.ok(checked > 80, `Se esperaban >80 elementos hoja verificados (verificados: ${checked})`)
})

test('confirmed facts: Inglés B2 and UTM Tecnologías de la Información y Comunicaciones are present and CV is not linked', () => {
  assert.equal(dict.es['fact.langsVal'], 'Español · Inglés B2')
  assert.equal(dict.es['edu1.title'], 'Tecnologías de la Información y Comunicaciones')
  assert.equal(dict.en['edu1.title'], 'Information and Communication Technologies')
  assert.match(dict.es['edu1.place'], /Universidad Técnica de Morelia/)

  const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8')
  assert.equal(/assets\/cv\.pdf/i.test(html), false, 'Johan descartó el CV: no debe enlazarse cv.pdf')
})
