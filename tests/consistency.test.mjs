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

test('config/contact-policy.json exists with boolean allowRealPersonalContact (currently true = Johan approved real contacts)', () => {
  const policyPath = path.join(rootDir, 'config', 'contact-policy.json')
  assert.equal(fs.existsSync(policyPath), true)
  const parsed = JSON.parse(fs.readFileSync(policyPath, 'utf8'))
  assert.equal(typeof parsed.allowRealPersonalContact, 'boolean')
  assert.equal(parsed.allowRealPersonalContact, true)
  assert.equal(readContactPolicy(rootDir), true)
})

test('contact policy blocks personal data when false and never unblocks third-party corporate data', () => {
  const personal = 'johanlopezrey1@gmail.com'
  const corporate = 'marketing.caz@corporacionazul.com.mx'
  const html = (txt) => `<!DOCTYPE html><html lang="es"><body><p>${txt}</p></body></html>`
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
    if (!(key in dict.es)) continue
    const htmlText = decodeBasicEntities(m[3]).replace(/\s+/g, ' ').trim()
    const dictText = String(dict.es[key]).replace(/\s+/g, ' ').trim()
    assert.equal(htmlText, dictText, `Texto inicial ES desincronizado en clave "${key}": HTML="${htmlText}" vs dict="${dictText}"`)
    checked++
  }
  assert.ok(checked > 80, `Se esperaban >80 elementos hoja verificados (verificados: ${checked})`)
})

test('confirmed facts: titulado Ingeniero en Sistemas, Inglés Intermedio 3 sábados, contactos reales autorizados (correo, teléfono, LinkedIn) y CV descartado', () => {
  assert.equal(dict.es['edu1.title'], 'Licenciatura en Ingeniería en Desarrollo y Gestión de Software')
  assert.match(dict.es['hero.role'], /Ingeniero en Sistemas/)
  assert.match(dict.es['edu2.title'], /Inglés.*Intermedio 3/)
  assert.match(dict.es['edu2.period'], /Sábados/)
  assert.equal(dict.es['fact.langsVal'], 'Español · Inglés Intermedio 3')

  const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8')
  const corpus = html + '\n' + JSON.stringify(dict)

  assert.equal(
    /actualmente curso la carrera|curso la carrera de|estudiante en la Universidad|current student|currently pursuing a degree/i.test(corpus),
    false
  )

  const wrongInst = 'Universidad T' + 'écnica de Morelia'
  assert.equal(corpus.includes(wrongInst), false)

  // Johan explicitly approved publishing his real contact channels on his portfolio
  assert.ok(html.includes('mailto:johanlopezrey1@gmail.com'), 'Falta mailto de correo real')
  assert.ok(html.includes('johanlopezrey1@gmail.com'), 'Falta texto de correo real')
  assert.ok(html.includes('tel:+524435817229'), 'Falta enlace tel: del teléfono real')
  assert.ok(html.includes('+52 443 581 7229'), 'Falta texto formateado del teléfono real')
  assert.ok(
    html.includes('href="https://www.linkedin.com/in/johan-jael-lopez-reyes-developerbackend"'),
    'Falta URL exacta de LinkedIn de Johan'
  )
  assert.equal(html.includes('correo@ejemplo.com'), false, 'Ya no debe quedar correo placeholder en el portafolio')

  // 5 channel cards in contact list
  const listBlock = html.slice(html.indexOf('<ul class="channel-list">'), html.indexOf('</ul>', html.indexOf('<ul class="channel-list">')))
  assert.equal((listBlock.match(/class="channel"/g) || []).length, 5, 'Se esperan 5 canales de contacto')

  // CV still discarded
  assert.equal(/assets\/cv\.pdf/i.test(html), false, 'CV sigue descartado')
})
