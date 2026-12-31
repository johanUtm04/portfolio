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

  assert.equal(readContactPolicy(rootDir), false)
})

test('contact policy controls personal data blocking and never unblocks third-party corporate data', () => {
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

test('confirmed facts: titulado Ingeniero en Sistemas (no estudiante de carrera), curso Inglés Intermedio 3 sábados en UTM, UTM oficial y CV descartado', () => {
  // Titulado en Ingeniería / Licenciatura exacta
  assert.equal(dict.es['edu1.title'], 'Licenciatura en Ingeniería en Desarrollo y Gestión de Software')
  assert.equal(dict.es['edu1.period'], 'Título obtenido')
  assert.match(dict.es['edu1.place'], /Universidad Tecnológica de Morelia \(UTM\)/)
  assert.match(dict.es['hero.role'], /Ingeniero en Sistemas/)
  assert.match(dict.es['fact.specVal'], /Ingeniero en Sistemas/)

  // Inglés en curso en UTM sábados, nivel Intermedio 3 en escala UTM
  assert.match(dict.es['edu2.title'], /Inglés.*Intermedio 3/)
  assert.match(dict.es['edu2.period'], /Sábados/)
  assert.match(dict.es['edu2.place'], /Universidad Tecnológica de Morelia/)
  assert.match(dict.es['edu2.text'], /Principiante/)
  assert.match(dict.es['edu2.text'], /Intermedio/)
  assert.match(dict.es['edu2.text'], /Avanzado/)
  assert.equal(dict.es['fact.langsVal'], 'Español · Inglés Intermedio 3')

  // Formación tiene 3 bloques consecutivos (edu1, edu2, edu3) en HTML
  const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8')
  assert.ok(html.includes('data-i18n="edu1.title"'))
  assert.ok(html.includes('data-i18n="edu2.title"'))
  assert.ok(html.includes('data-i18n="edu3.title"'))

  const corpus = html + '\n' + JSON.stringify(dict)

  // Bloquear que vuelva a decirse estudiante de la carrera de ingeniería
  assert.equal(
    /actualmente curso la carrera|curso la carrera de|estudiante en la Universidad|estudiante en curso de|current student|currently pursuing a degree/i.test(corpus),
    false,
    'Johan ya es Ingeniero titulado: solo el inglés está en curso, no la carrera'
  )

  // Nombre oficial de la universidad
  const wrongInst = 'Universidad T' + 'écnica de Morelia'
  assert.equal(corpus.includes(wrongInst), false, 'Nombre oficial es Universidad Tecnológica de Morelia')

  // CV descartado
  assert.equal(/assets\/cv\.pdf/i.test(html), false, 'Johan descartó el CV: no debe enlazarse cv.pdf')
})
