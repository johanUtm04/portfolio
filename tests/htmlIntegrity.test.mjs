import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  checkHtmlIntegrity,
  checkCssIntegrity,
  stripHtmlComments,
  resolveCssAssetPath,
} from '../scripts/lib/checks.mjs'
import { verifyProjectFiles, readContactPolicy } from '../scripts/verify-html.mjs'

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

function readRealProject() {
  const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8')
  const css = fs.readFileSync(path.join(rootDir, 'css', 'styles.css'), 'utf8')
  return {
    html,
    css,
    fileExists: (relPath) => fs.existsSync(path.join(rootDir, relPath)),
  }
}

const BASE_HTML = `<!DOCTYPE html><html lang="es"><head><link rel="stylesheet" href="css/styles.css"></head><body>
<div id="inicio"></div><a href="#inicio">Inicio</a>
</body></html>`

test('real portfolio passes full HTML and CSS integrity verification', () => {
  const result = verifyProjectFiles({
    ...readRealProject(),
    allowRealContact: readContactPolicy(rootDir),
  })
  assert.deepEqual(result.errors, [])
  assert.equal(result.ok, true)
})

test('HTML comments are stripped so documented copy templates never trigger placeholder errors', () => {
  assert.equal(stripHtmlComments('a<!-- [Apellido] -->b'), 'ab')
  const withComment = BASE_HTML.replace('</body>', '<!-- <h1>[Apellido]</h1> --></body>')
  assert.equal(checkHtmlIntegrity(withComment).ok, true)
})

test('detects leftover template placeholders', () => {
  const html = BASE_HTML.replace('<div id="inicio">', '<div id="inicio">Johan [Apellido]')
  const result = checkHtmlIntegrity(html)
  assert.equal(result.ok, false)
  assert.ok(result.errors.some(e => e.includes('placeholder')))
})

test('enforces rel="noopener noreferrer" on target="_blank" links', () => {
  const bad = BASE_HTML.replace('</body>', '<a href="https://github.com/johanUtm04" target="_blank">GH</a></body>')
  assert.equal(checkHtmlIntegrity(bad).ok, false)

  const good = BASE_HTML.replace('</body>', '<a href="https://github.com/johanUtm04" target="_blank" rel="noopener noreferrer">GH</a></body>')
  assert.equal(checkHtmlIntegrity(good).ok, true)
})

test('rejects insecure http:// external links and dead empty href="#" links', () => {
  const httpLink = BASE_HTML.replace('</body>', '<a href="http://example.org">x</a></body>')
  assert.equal(checkHtmlIntegrity(httpLink).ok, false)

  const deadHash = BASE_HTML.replace('</body>', '<a href="#">x</a></body>')
  assert.equal(checkHtmlIntegrity(deadHash).ok, false)
})

test('rejects missing anchor targets, duplicate IDs and missing local files', () => {
  const brokenAnchor = BASE_HTML.replace('href="#inicio"', 'href="#trayectoria"')
  assert.equal(checkHtmlIntegrity(brokenAnchor).ok, false)

  const dupId = BASE_HTML.replace('<div id="inicio">', '<div id="inicio"></div><p id="inicio">')
  assert.equal(checkHtmlIntegrity(dupId).ok, false)

  const missingAsset = BASE_HTML.replace('css/styles.css', 'css/missing-file.css')
  assert.equal(checkHtmlIntegrity(missingAsset, { fileExists: () => false }).ok, false)
})

test('blocks real personal/corporate contacts by default and allows them only with explicit flag', () => {
  const withRealEmail = BASE_HTML.replace('</body>', '<p>johanlopezrey1@gmail.com</p></body>')
  assert.equal(checkHtmlIntegrity(withRealEmail).ok, false)
  assert.equal(checkHtmlIntegrity(withRealEmail, { allowRealContact: true }).ok, true)

  const withRealPhone = BASE_HTML.replace('</body>', '<p>+52 443 581 7229</p></body>')
  assert.equal(checkHtmlIntegrity(withRealPhone).ok, false)

  // Corporate colleague data stays blocked even under personal contact flag
  const corpEmail = BASE_HTML.replace('</body>', '<p>marketing.caz@corporacionazul.com.mx</p></body>')
  assert.equal(checkHtmlIntegrity(corpEmail).ok, false)
  assert.equal(checkHtmlIntegrity(corpEmail, { allowRealContact: true }).ok, false)
})

test('blocks any reference to the private referencia-local folder in public HTML', () => {
  const html = BASE_HTML.replace('</body>', '<img src="referencia-local/banner-linkedin.png" alt="banner"></body>')
  assert.equal(checkHtmlIntegrity(html).ok, false)
})

test('checks img alt attribute and SVG accessibility metadata', () => {
  const noAlt = BASE_HTML.replace('</body>', '<img src="css/styles.css"></body>')
  assert.equal(checkHtmlIntegrity(noAlt).ok, false)

  const svgNoAria = BASE_HTML.replace('</body>', '<svg viewBox="0 0 10 10"></svg></body>')
  assert.equal(checkHtmlIntegrity(svgNoAria).ok, false)

  const svgHidden = BASE_HTML.replace('</body>', '<svg aria-hidden="true" viewBox="0 0 10 10"></svg></body>')
  assert.equal(checkHtmlIntegrity(svgHidden).ok, true)

  const svgParentHidden = BASE_HTML.replace('</body>', '<span class="icon" aria-hidden="true"><svg viewBox="0 0 10 10"></svg></span></body>')
  assert.equal(checkHtmlIntegrity(svgParentHidden).ok, true)
})

test('checkCssIntegrity catches unbalanced braces and missing required variables', () => {
  const css = readRealProject().css
  assert.equal(checkCssIntegrity(css, { fileExists: () => true }).ok, true)
  assert.equal(checkCssIntegrity(css + '{', { fileExists: () => true }).ok, false)
  assert.equal(checkCssIntegrity('body { color: red; }', { fileExists: () => true }).ok, false)
})

test('checkCssIntegrity validates local url(...) assets referenced in CSS', () => {
  assert.equal(resolveCssAssetPath("'../assets/jl-watermark.svg'"), 'assets/jl-watermark.svg')
  assert.equal(resolveCssAssetPath('https://cdn.example.org/bg.png'), null)

  const { css, fileExists } = readRealProject()
  // Real CSS references ../assets/jl-watermark.svg which must exist on disk
  assert.equal(checkCssIntegrity(css, { fileExists }).ok, true)

  const brokenCss = css + "\n.fake { background-image: url('../assets/missing-watermark.svg'); }\n"
  const result = checkCssIntegrity(brokenCss, { fileExists })
  assert.equal(result.ok, false)
  assert.ok(result.errors.some(e => e.includes('missing-watermark.svg')))
})

test('JL watermark SVG asset exists and is valid vector markup', () => {
  const svgPath = path.join(rootDir, 'assets', 'jl-watermark.svg')
  assert.equal(fs.existsSync(svgPath), true)
  const svg = fs.readFileSync(svgPath, 'utf8')
  assert.match(svg, /viewBox="0 0 116 64"/)
  assert.match(svg, /<path /)
})
