// Static project verifier (HTML + CSS integrity). Zero external dependencies.
// Usage:
//   node scripts/verify-html.mjs
//   node scripts/verify-html.mjs --allow-real-contact   (only when production contact data is approved)

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { checkHtmlIntegrity, checkCssIntegrity } from './lib/checks.mjs'

export function verifyProjectFiles({
  html,
  css,
  fileExists = () => true,
  allowRealContact = false,
} = {}) {
  const htmlResult = checkHtmlIntegrity(html, { allowRealContact, fileExists })
  const cssResult = checkCssIntegrity(css, { fileExists })
  const errors = [...htmlResult.errors, ...cssResult.errors]
  return { ok: errors.length === 0, errors }
}

const isDirectRun =
  process.argv[1] &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href

if (isDirectRun) {
  const scriptDir = path.dirname(fileURLToPath(import.meta.url))
  const rootDir = path.resolve(scriptDir, '..')
  const allowRealContact =
    process.argv.includes('--allow-real-contact') ||
    process.env.ALLOW_REAL_CONTACT === 'true'

  const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8')
  const css = fs.readFileSync(path.join(rootDir, 'css', 'styles.css'), 'utf8')

  const result = verifyProjectFiles({
    html,
    css,
    allowRealContact,
    fileExists: (relPath) => {
      const safePath = path.resolve(rootDir, relPath)
      // Prevent path traversal outside repository root
      if (!safePath.startsWith(rootDir)) return false
      return fs.existsSync(safePath) && fs.statSync(safePath).isFile()
    },
  })

  if (!result.ok) {
    console.error(`\n❌ Verificación de integridad FALLÓ (${result.errors.length} error(es)):\n`)
    result.errors.forEach((err, i) => console.error(`  ${i + 1}. ${err}`))
    process.exitCode = 1
  } else {
    console.log('✅ Verificación de integridad HTML/CSS en verde (sin placeholders, enlaces seguros, anclas y assets válidos).')
  }
}
