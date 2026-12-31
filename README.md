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
│   ├── translations.js            ← Diccionario bilingüe ES / EN (textos planos)
│   ├── i18n.js                    ← Selector ES | EN (solo textContent, memoria localStorage)
│   └── main.js                    ← Menú móvil (sincronizado con idioma), año automático y scroll-spy
├── assets/
│   ├── favicon.svg                ← Icono de pestaña (monitor con nodos azul)
│   └── jl-watermark.svg           ← Monograma JL para marcas de agua decorativas
├── scripts/
│   ├── verify-html.mjs            ← Verificador de integridad HTML/CSS (CLI sin dependencias)
│   └── lib/
│       ├── checks.mjs             ← Reglas puras de validación
│       └── contrast.mjs           ← Cálculo de contraste WCAG AA
├── tests/
│   ├── htmlIntegrity.test.mjs     ← Tests de enlaces, privacidad, scripts inline y url() CSS
│   ├── designTokens.test.mjs      ← Tests de contraste WCAG y paleta de marca
│   └── i18n.test.mjs              ← Tests de paridad ES/EN, cobertura de claves y anti-XSS
├── .github/workflows/
│   └── portfolio-ci.yml           ← CI bloqueante en GitHub Actions (Portfolio CI)
├── package.json                   ← Solo scripts (0 dependencias: no hace falta npm install)
├── AGENTS.md                      ← Manual detallado y reglas para agentes de IA (léelo al editar)
└── README.md                      ← Esta guía
```

## Verificación y pruebas automáticas (sin instalar nada)

Actualmente hay **26 tests** automáticos. Con Node 22 (ya instalado en el equipo) puedes correr todo **sin `npm install`:**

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
- Enlaces externos seguros (`https://` y `rel="noopener noreferrer"`), anclas válidas e IDs únicos, sin `href="#"` vacíos.
- Existencia de todos los archivos locales (`src`/`href` HTML y `url(...)` de CSS — incluida la marca de agua `JL`).
- SVGs accesibles e imágenes con `alt`; cero scripts inline (`<script>` sin `src`, compatible con CSP estricta).
- **Contraste WCAG AA (≥ 4.5:1)** en tema claro y oscuro calculado desde los hex de `styles.css`.
- **Bilingüe ES/EN consistente:** paridad total de claves entre `es` y `en` en `js/translations.js`, cobertura exacta con `index.html` sin claves huérfanas, valores sin HTML y traducciones solo con `textContent` (prohibido `innerHTML`).
- **Privacidad:** bloquea publicar por accidente correos o teléfonos personales reales hasta producción autorizada (y datos de terceros siempre).

También corre en GitHub Actions (`.github/workflows/portfolio-ci.yml`) en ramas `feat/**`, `fix/**`, `chore/**` y PRs hacia `main`.

## Cómo editar el contenido

La guía completa con **bloques HTML listos para copiar y pegar** está en **`AGENTS.md` (Sección 5)** — pensada tanto para personas como para agentes de IA (OpenCode carga `AGENTS.md` automáticamente al abrir esta carpeta).

Resumen rápido:
1. **Idiomas ES / EN:** switch fino `ES | EN` en el header que recuerda tu elección (`localStorage`), cambia textos, `aria-label`, `<title>` y meta description sin mover el scroll. Para agregar o cambiar textos visibles, edita **ambos mapas (`es` y `en`) en `js/translations.js`** y referencia la clave con `data-i18n` en `index.html` (los tests verifican paridad y cobertura). Nunca uses etiquetas HTML en traducciones (se aplican con `textContent`).
2. **Proyectos:** copia el bloque `<article class="project-card">` (ya con `data-i18n`) de `AGENTS.md` → 5.1 dentro de `.projects-grid` y agrega sus claves `pN.*` en `es` y `en`. Usa enlaces verificados HTTP 200 (si no hay demo activa, borra `Ver demo`).
3. **Experiencia / Formación:** copia `<li class="timeline-item">` con `data-i18n` de `AGENTS.md` → 5.2 y agrega sus 4 claves en ambos idiomas.
4. **Conocimientos:** nombres propios (`React`, `MySQL`...) van directos en `<span class="tag">`; palabras traducibles llevan `data-i18n="tag.clave"` en `es` y `en`.
5. **Tarjetas y marcas de agua JL:** las tarjetas usan degradados suaves azules del banner sin filetes ni líneas divisorias (variables `--card-grad-from/to`, `--card-shadow`). El monograma `JL` (`assets/jl-watermark.svg`) aparece solo en 4 puntos discretos documentados en `AGENTS.md` → Sección 4 (ajusta su `opacity` ahí, nunca sobre textos).
6. **Colores:** cambia variables en `:root` (tema claro) y en `:root` dentro de `prefers-color-scheme: dark` en `css/styles.css`. Corre `npm test` para confirmar contraste ≥ 4.5:1.
7. **Contacto:** valores idénticos en ambos idiomas (correo `correo@ejemplo.com`, GitHub) van directos en `index.html` sin `data-i18n`; rótulos usan `ch.email`, `ch.loc`.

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

### Datos ya confirmados y personalizados
- **Idiomas:** `Español · Inglés B2` (`Spanish · English B2` en EN).
- **Estudios actuales:** estudiante en curso en la **Universidad Técnica de Morelia (UTM)** (más bloque de formación continua).
- **Tarjetas** sin líneas basadas en degradados azules del banner y **marca de agua JL** discreta en 4 puntos concretos.
- **Bilingüe ES/EN** completo con switch `ES | EN` persistente.

### Datos opcionales pendientes (cuando quieras)
- Nombre exacto de la carrera y año de ingreso en la UTM (editar claves `edu1.*` en `js/translations.js`, en `es` y `en`).
- Confirmación de tipo de relación en experiencia (empleo formal, prácticas o freelance).
- URL real de LinkedIn (si deseas mostrarla) y CV en PDF (`assets/cv.pdf`).
- Correo y teléfono reales solo cuando se autorice pasar a producción.
