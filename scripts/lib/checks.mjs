// Pure integrity checks for the static portfolio.
// No external dependencies; unit-tested directly via node --test.

export function stripHtmlComments(html) {
  return html.replace(/<!--[\s\S]*?-->/g, '')
}

export function stripCssComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, '')
}

// Placeholders that must never reach the public page (templates use HTML comments, which are stripped first).
export const PLACEHOLDER_RULES = [
  { pattern: /\[Apellido\]|\[Tu\s|\[Ciudad|\[Cargo|\[Título|\[Titulo|\[Inglés|\[Aplicación|\[Sitio|\[Tema/i, label: 'placeholder de texto entre corchetes sin reemplazar' },
  { pattern: /tu-usuario|nombre-proyecto|URL_DEL_|https:\/\/example\.com/i, label: 'enlace o texto de plantilla sin reemplazar' },
]

// Private reference folder that must never be linked from public HTML.
export const PRIVATE_PATH_RULES = [
  { pattern: /referencia-local\//i, label: 'referencia a referencia-local/ (carpeta privada con datos personales)' },
]

// Corporate colleague contacts that must NEVER appear as Johan's personal portfolio contact (even in production).
export const CORPORATE_CONTACT_RULES = [
  { pattern: /marketing\.caz@corporacionazul\.com\.mx/i, label: 'correo real de Corporación Azul (no pertenece al contacto personal de este portafolio)' },
  { pattern: /33[\s-]*1601[\s-]*6092|443[\s-]*383[\s-]*0216/, label: 'teléfono real de Corporación Azul (no pertenece al contacto personal de este portafolio)' },
]

// Johan's own personal contacts: blocked during staging/portfolio review until he explicitly approves production data.
export function getPersonalContactRules({ allowRealContact = false } = {}) {
  const personalRules = allowRealContact
    ? []
    : [
        { pattern: /johanlopezrey1@gmail\.com/i, label: 'correo personal real de Johan bloqueado hasta producción autorizada (usa --allow-real-contact solo con permiso)' },
        { pattern: /443[\s-]*581[\s-]*7229/, label: 'teléfono personal real de Johan bloqueado hasta producción autorizada (usa --allow-real-contact solo con permiso)' },
      ]

  return [...CORPORATE_CONTACT_RULES, ...personalRules]
}

export function getAttribute(tag, name) {
  const re = new RegExp(`\\b${name}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i')
  const match = tag.match(re)
  if (!match) return null
  return match[2] ?? match[3] ?? match[4] ?? ''
}

export function checkHtmlIntegrity(rawHtml, { allowRealContact = false, fileExists = () => true } = {}) {
  const errors = []
  const html = stripHtmlComments(rawHtml)

  // 1. Placeholders, private paths and personal contact leaks (attributes + visible text)
  const allRules = [
    ...PLACEHOLDER_RULES,
    ...PRIVATE_PATH_RULES,
    ...getPersonalContactRules({ allowRealContact }),
  ]
  for (const rule of allRules) {
    if (rule.pattern.test(html)) {
      errors.push(`Contenido bloqueado en HTML: ${rule.label}`)
    }
  }

  // 2. Unique IDs and valid anchor targets
  const idMatches = [...html.matchAll(/\bid\s*=\s*["']([^"']+)["']/gi)].map(m => m[1])
  const idCounts = new Map()
  for (const id of idMatches) idCounts.set(id, (idCounts.get(id) || 0) + 1)
  for (const [id, count] of idCounts) {
    if (count > 1) errors.push(`Atributo id duplicado en HTML: "${id}" aparece ${count} veces`)
  }

  // 3. Anchors, links, local assets and external security attributes
  const anchorTags = html.match(/<a\b[^>]*>/gi) || []
  for (const tag of anchorTags) {
    const href = getAttribute(tag, 'href')
    const target = getAttribute(tag, 'target')
    const rel = getAttribute(tag, 'rel') || ''

    if (!href || href.trim() === '#') {
      errors.push(`Enlace <a> sin destino válido (href vacío o "#"): ${tag.slice(0, 90)}`)
      continue
    }

    if (href.startsWith('#')) {
      const targetId = decodeURIComponent(href.slice(1))
      if (!idCounts.has(targetId)) {
        errors.push(`Ancla interna apunta a un id inexistente: href="${href}"`)
      }
    } else if (/^https?:\/\//i.test(href)) {
      if (href.toLowerCase().startsWith('http://')) {
        errors.push(`Enlace externo sin HTTPS seguro: ${href}`)
      }
      if (target === '_blank' && !(rel.includes('noopener') && rel.includes('noreferrer'))) {
        errors.push(`Enlace target="_blank" requiere rel="noopener noreferrer": ${href}`)
      }
    } else if (/^(mailto:|tel:|data:)/i.test(href)) {
      // Explicitly allowed URI schemes (contact / inline assets)
    } else {
      const cleanPath = href.split('?')[0].split('#')[0]
      if (cleanPath && !fileExists(cleanPath)) {
        errors.push(`Recurso local referenciado en href no existe en disco: ${href}`)
      }
    }
  }

  const srcTags = html.match(/<(?:img|script|link|source)\b[^>]*>/gi) || []
  for (const tag of srcTags) {
    if (/^<script\b/i.test(tag) && !getAttribute(tag, 'src')) {
      errors.push('Script inline no permitido (blindaje CSP / anti-XSS): usa siempre un archivo .js externo con src.')
    }

    const src = getAttribute(tag, 'src') || getAttribute(tag, 'href')
    if (!src) continue

    if (/^http:\/\//i.test(src)) {
      errors.push(`Recurso cargado sin HTTPS: ${src}`)
    }

    if (!/^(https?:|data:|mailto:|tel:)/i.test(src)) {
      const cleanPath = src.split('?')[0].split('#')[0]
      if (cleanPath && !fileExists(cleanPath)) {
        errors.push(`Recurso local (src/href) no existe en disco: ${src}`)
      }
    }

    if (/^<img\b/i.test(tag) && getAttribute(tag, 'alt') === null) {
      errors.push(`Imagen <img> sin atributo alt (puede ser vacío alt="" si es decorativa): ${src}`)
    }
  }

  // 4. Inline SVG accessibility: hidden on the <svg> itself or an enclosing aria-hidden <span>, or labeled
  const hiddenSpans = []
  const spanRe = /<span\b[^>]*\baria-hidden\s*=\s*["']true["'][^>]*>[\s\S]*?<\/span>/gi
  let spanMatch
  while ((spanMatch = spanRe.exec(html)) !== null) {
    hiddenSpans.push({ start: spanMatch.index, end: spanMatch.index + spanMatch[0].length })
  }

  const svgRe = /<svg\b[^>]*>/gi
  let svgMatch
  let svgIndex = 0
  while ((svgMatch = svgRe.exec(html)) !== null) {
    svgIndex++
    const tag = svgMatch[0]
    const isHidden = getAttribute(tag, 'aria-hidden') === 'true'
    const hasLabel = Boolean(getAttribute(tag, 'aria-label')) || getAttribute(tag, 'role') === 'img'
    const isInsideHiddenSpan = hiddenSpans.some(
      (r) => svgMatch.index > r.start && svgMatch.index < r.end
    )
    if (!isHidden && !hasLabel && !isInsideHiddenSpan) {
      errors.push(`SVG #${svgIndex} sin aria-hidden="true" (propio o en <span> contenedor) ni aria-label/role="img"`)
    }
  }

  return { ok: errors.length === 0, errors }
}

// Resolves a relative CSS url(...) against css/styles.css location ('css/' folder).
export function resolveCssAssetPath(rawUrl) {
  const clean = rawUrl
    .replace(/^['"]|['"]$/g, '')
    .trim()
    .split('?')[0]
    .split('#')[0]

  if (!clean || /^(https?:|data:)/i.test(clean)) return null

  const parts = ('css/' + clean).split('/')
  const resolved = []
  for (const part of parts) {
    if (!part || part === '.') continue
    if (part === '..') {
      if (resolved.length === 0) return '../' + part
      resolved.pop()
    } else {
      resolved.push(part)
    }
  }
  return resolved.join('/')
}

export function checkCssIntegrity(rawCss, { fileExists = () => true } = {}) {
  const errors = []
  const css = stripCssComments(rawCss)

  const opens = (css.match(/\{/g) || []).length
  const closes = (css.match(/\}/g) || []).length
  if (opens !== closes) {
    errors.push(`Llaves CSS desbalanceadas: ${opens} "{" contra ${closes} "}"`)
  }

  const requiredVars = [
    '--bg', '--surface', '--surface-2', '--text', '--heading', '--muted',
    '--border', '--accent', '--accent-btn', '--accent-btn-hover', '--font', '--container', '--header-height',
  ]
  for (const variable of requiredVars) {
    if (!css.includes(`${variable}:`)) {
      errors.push(`Variable de diseño requerida faltante en CSS: ${variable}`)
    }
  }

  if (css.includes('referencia-local/')) {
    errors.push('El CSS no debe cargar archivos desde referencia-local/ (privado)')
  }

  // Verify local url(...) assets (watermarks, background images) exist on disk
  const urlRe = /url\(\s*([^)]+?)\s*\)/gi
  let urlMatch
  while ((urlMatch = urlRe.exec(css)) !== null) {
    const relPath = resolveCssAssetPath(urlMatch[1])
    if (relPath === null) continue // external https or inline data URI
    if (relPath.startsWith('..')) {
      errors.push(`Ruta CSS url() sale fuera de la raíz del proyecto: ${urlMatch[1]}`)
    } else if (!fileExists(relPath)) {
      errors.push(`Recurso local en CSS url() no existe en disco: ${urlMatch[1]} (resuelto como ${relPath})`)
    }
  }

  return { ok: errors.length === 0, errors }
}
