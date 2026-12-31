# Portafolio de Johan Lopez · Software

Portafolio web personal de **Johan Lopez** (desarrollador web full-stack en Morelia, México).
Está hecho a mano con **HTML, CSS y JavaScript puros**: sin frameworks, sin dependencias y sin paso de compilación.

La identidad visual (azul acero `#286cb0`, azul vivo `#4c88f0`, tinta `#04142c`, diagonales geométricas, logo de monitor con nodos y flujo `Plan → Design → Develop → Launch`) está inspirada directamente en el banner de LinkedIn de Johan, usando la fuente normal del sistema.

## Cómo verlo en local

Con Laragon iniciado, abre:

- <http://localhost/johanPortfolio/>
- <http://johanportfolio.test> (si Laragon creó el host automáticamente)

O haz **doble clic en `index.html`**: también funciona directamente con `file://` sin servidor.

## Estructura del proyecto

```text
johanPortfolio/
├── index.html                     ← Contenido visible (una página con 5 secciones)
├── css/
│   └── styles.css                 ← Estilos y paleta (variables :root al inicio y modo oscuro)
├── js/
│   └── main.js                    ← Menú móvil, año automático y sección activa (scroll-spy)
├── assets/
│   └── favicon.svg                ← Icono de pestaña (monitor con nodos azul)
├── scripts/
│   ├── verify-html.mjs            ← Verificador de integridad HTML/CSS (CLI sin dependencias)
│   └── lib/
│       ├── checks.mjs             ← Reglas puras de validación
│       └── contrast.mjs           ← Cálculo de contraste WCAG AA
├── tests/
│   ├── htmlIntegrity.test.mjs     ← Tests de enlaces, privacidad y estructura
│   └── designTokens.test.mjs      ← Tests de contraste WCAG y paleta de marca
├── .github/workflows/
│   └── portfolio-ci.yml           ← CI bloqueante en GitHub Actions (Portfolio CI)
├── package.json                   ← Solo scripts (0 dependencias: no hace falta npm install)
├── AGENTS.md                      ← Manual detallado y reglas para agentes de IA (léelo al editar)
└── README.md                      ← Esta guía
```

## Verificación y pruebas automáticas (sin instalar nada)

Con Node 22 (ya instalado en el equipo) puedes correr todo **sin `npm install`**:

```powershell
cmd /c "npm run verify"
cmd /c "npm test"
```

O directamente con Node:

```powershell
node scripts/verify-html.mjs
node --test
```

Qué se protege automáticamente:
- Cero placeholders de plantilla (`[...]`, `tu-usuario`, etc.).
- Enlaces externos seguros (`https://` y `rel="noopener noreferrer"` en pestaña nueva), sin enlaces vacíos (`#`), con IDs únicos y anclas internas válidas.
- Existencia de todos los archivos locales (`css`, `js`, `img`, `pdf`...) para que ningún enlace quede roto.
- SVGs accesibles y `<img>` con `alt`.
- **Contraste mínimo WCAG AA (4.5:1)** en tema claro y oscuro, verificado sobre los hex de `styles.css`.
- **Privacidad:** bloquea publicar por accidente correos o teléfonos personales reales hasta que se autorice producción (y bloquea datos de contacto de terceros siempre).

También corre en GitHub Actions (`.github/workflows/portfolio-ci.yml`) en ramas `feat/**`, `fix/**`, `chore/**` y PRs hacia `main`.

## Cómo editar el contenido

La guía completa con **bloques HTML listos para copiar y pegar** está en **`AGENTS.md` (Sección 5)** — pensada tanto para personas como para agentes de IA (OpenCode carga `AGENTS.md` automáticamente al abrir esta carpeta).

Resumen rápido:
1. **Proyectos:** copia el bloque `<article class="project-card">` de `AGENTS.md` → 5.1 dentro de `.projects-grid`. Usa enlaces reales verificados (solo incluye botón de demo si la URL responde HTTP 200; si no tiene demo, borra ese enlace).
2. **Experiencia / Formación:** copia `<li class="timeline-item">` de `AGENTS.md` → 5.2 dentro de `<ol class="timeline">`.
3. **Conocimientos:** agrega `<li><span class="tag">...</span></li>` en `.tag-list` (solo tecnologías reales que domines).
4. **Colores:** cambia variables en `:root` (tema claro) y en `:root` dentro de `prefers-color-scheme: dark` en `css/styles.css`. Corre `npm test` para confirmar que el contraste sigue siendo ≥ 4.5:1.
5. **Contacto:** está en `#contacto` (`.channel-list`).

## Privacidad antes de publicar en producción

Por defecto el sitio usa **`correo@ejemplo.com`** y no publica teléfono ni LinkedIn, para evitar mensajes no deseados durante la etapa de portafolio/pruebas.

Cuando Johan autorice pasar a producción con sus datos reales:
1. Reemplaza el correo (y agrega LinkedIn/teléfono si quiere) en `#contacto`.
2. Ejecuta `node scripts/verify-html.mjs --allow-real-contact` para la validación local.
3. Revisa `AGENTS.md` → Sección 3 y 5.5 (y ajusta `tests/htmlIntegrity.test.mjs` solo para el proyecto real) antes de mergear.

> **Nota sobre `referencia-local/`:** carpeta solo local (excluida de Git en `.git/info/exclude` y protegida en CI) que guarda el banner original de referencia. **Nunca la subas a Git ni la enlaces desde `index.html`.**

## Cómo publicar (cuando se apruebe)

Al ser estático, se puede publicar en:
- **GitHub Pages:** una vez mergeado a `main` y con datos reales autorizados, activar en `Settings → Pages → Deploy from a branch` (`main` / `/ (root)`). Quedará en `https://johanutm04.github.io/portfolio/`. Todas las rutas usan rutas relativas para funcionar bajo subcarpetas. Se recomienda añadir un archivo `.nojekyll` vacío.
- **Netlify / Vercel:** arrastra la carpeta o conecta el repositorio (sin comando de build, directorio de salida `.`).

### Datos pendientes que puedes personalizar cuando quieras
- Carrera / institución / años exactos en **Formación** (hoy hay un texto editable marcado con comentario `EDITAR` en `index.html`).
- Confirmación de tipo de relación en experiencia (empleo, prácticas o freelance) y nivel de inglés.
- Correo real, LinkedIn y CV en PDF (`assets/cv.pdf`) para producción.
