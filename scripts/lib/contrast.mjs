// Pure WCAG color contrast and CSS custom property helpers (no dependencies).

export function parseHexColor(hex) {
  if (typeof hex !== 'string') return null
  const clean = hex.trim().replace(/^#/, '')
  if (/^[0-9a-fA-F]{6}$/.test(clean)) {
    return [
      parseInt(clean.slice(0, 2), 16),
      parseInt(clean.slice(2, 4), 16),
      parseInt(clean.slice(4, 6), 16),
    ]
  }
  if (/^[0-9a-fA-F]{3}$/.test(clean)) {
    return [
      parseInt(clean[0] + clean[0], 16),
      parseInt(clean[1] + clean[1], 16),
      parseInt(clean[2] + clean[2], 16),
    ]
  }
  return null
}

function channelToLinear(value) {
  const c = value / 255
  return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
}

export function relativeLuminance(rgb) {
  const [r, g, b] = rgb
  return 0.2126 * channelToLinear(r) + 0.7152 * channelToLinear(g) + 0.0722 * channelToLinear(b)
}

export function contrastRatio(hexA, hexB) {
  const a = parseHexColor(hexA)
  const b = parseHexColor(hexB)
  if (!a || !b) throw new Error(`Color hexadecimal inválido: ${hexA} / ${hexB}`)
  const la = relativeLuminance(a)
  const lb = relativeLuminance(b)
  const lighter = Math.max(la, lb)
  const darker = Math.min(la, lb)
  return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(3))
}

// Returns every `:root { ... }` variable map in source order:
// index 0 = light theme (:root base), index 1 = dark theme (@media prefers-color-scheme: dark).
export function parseRootBlocks(cssText) {
  const withoutComments = cssText.replace(/\/\*[\s\S]*?\*\//g, '')
  const blocks = []
  const blockRe = /:root\s*\{([^}]*)\}/g
  let match

  while ((match = blockRe.exec(withoutComments)) !== null) {
    const vars = {}
    const varRe = /(--[a-zA-Z0-9-]+)\s*:\s*([^;]+);/g
    let v
    while ((v = varRe.exec(match[1])) !== null) {
      vars[v[1]] = v[2].trim()
    }
    blocks.push(vars)
  }

  return blocks
}
