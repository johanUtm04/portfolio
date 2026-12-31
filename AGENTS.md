# Instrucciones persistentes del proyecto — Portafolio de Johan Lopez

> Este archivo lo carga OpenCode automáticamente al iniciar una sesión en `C:\laragon\www\johanPortfolio`, y es la referencia oficial para cualquier agente de IA (o persona) que edite este sitio.
> **Léelo completo antes de tocar archivos.** Mantenlo actualizado cuando cambien reglas, estructura o estado de publicación, sin incluir secretos ni datos personales reales.

---

## 1. Qué es este proyecto (arquitectura)

Portafolio personal de una sola página (`one-page`) de **Johan Lopez** (Morelia, México), desarrollador web full-stack.

- **Stack:** HTML semántico + CSS moderno + JavaScript clásico (`vanilla JS`).
- **Cero dependencias y cero build:** NO es React, NO tiene bundler y **no requiere `npm install`** para verse ni para probarse.
- **`package.json` solo define scripts** (`npm test` y `npm run verify` usando Node estándar). Nunca agregues dependencias a `package.json` sin permiso explícito del usuario.
- **Se ve de 3 formas locales (todas soportadas):**
  1. Doble clic a `index.html` (`file:///C:/laragon/www/johanPortfolio/index.html`) — sin módulos ES en el navegador que bloqueen `file://`.
  2. Laragon: **`http://localhost/johanPortfolio/`** (document root de Laragon apunta a `C:\laragon\www`).
  3. `http://johanportfolio.test` (si el host virtual de Laragon está creado).
- **Repo GitHub público:** `https://github.com/johanUtm04/portfolio.git`.
- **Estado de publicación:** GitHub Pages NO está activado al crear esta guía (`https://johanutm04.github.io/portfolio/` respondía HTTP 404). Aun así, **nunca hagas push a `main` sin autorización explícita** porque `main` podría activarse en Pages más adelante.

### Mapa de archivos

| Archivo / Carpeta | Función | ¿Quién lo edita? |
|---|---|---|
| `index.html` | Todo el contenido visible y estructura semántica (una sola página con anclas `#inicio`, `#trayectoria`, `#conocimientos`, `#proyectos`, `#contacto`). | Edición directa con bloques copiables (Sección 5) |
| `css/styles.css` | Todos los estilos, variables `:root` de tema claro, `:root` de tema oscuro (`prefers-color-scheme`), responsive, `prefers-reduced-motion` y `@media print`. | Variables para colores; reglas por componente |
| `js/main.js` | IIFE clásico (`defer`): (1) año automático `#year`, (2) menú móvil `aria-expanded` + Escape + cierre al hacer clic, (3) scroll-spy con `IntersectionObserver` que marca `.is-active` y `aria-current="location"`. | Mantener hooks DOM intactos |
| `assets/favicon.svg` | Favicon SVG del logo monitor con nodos en azul de marca (`#286cb0`). | Vector editable |
| `scripts/verify-html.mjs` | Verificador CLI de integridad HTML/CSS (sin dependencias). Exporta `verifyProjectFiles`. | Solo si cambian reglas de validación (actualiza tests) |
| `scripts/lib/checks.mjs` | Lógica pura de validación HTML/CSS (sin `fs` — fácil de testear). | Con tests obligatorios |
| `scripts/lib/contrast.mjs` | Cálculo puro de luminancia/contraste WCAG y parser de bloques `:root`. | Con tests obligatorios |
| `tests/*.test.mjs` | Tests con `node:test` y `node:assert/strict` (integridad + contraste WCAG + identidad de marca). | Mantenerlos siempre en verde |
| `.github/workflows/portfolio-ci.yml` | CI bloqueante en GitHub Actions (`Portfolio CI` → job `Static Integrity & Tests (Node 22)`). Acciones fijadas por SHA. | Cambios mínimos y justificados |
| `AGENTS.md` | Este archivo (reglas persistentes para agentes). | Mantener actualizado |
| `README.md` | Guía humana del repo. | Sincronizada con `AGENTS.md` |
| `referencia-local/` | **CARPETA PRIVADA LOCAL** con el banner original de LinkedIn (`banner-linkedin.png`). Excluida de Git mediante `.git/info/exclude`. | **Nunca commitear ni enlazar en el sitio público** |

---

## 2. Reglas de colaboración obligatorias

1. **Confirmación antes de actuar:** pregunta y espera confirmación explícita del usuario antes de editar/crear archivos, crear ramas, hacer commit, push, abrir PR o activar publicación. (Excepción: si el usuario ya confirmó explícitamente el alcance concreto en la conversación actual, ejecuta exactamente ese alcance y detente en el punto acordado).
2. **Idiomas:**
   - Conversación con Johan: **español** claro y directo.
   - Nombres de ramas, mensajes de commit (**Conventional Commits**: `feat(portfolio): ...`, `fix(assets): ...`, `style(css): ...`, `test(ci): ...`, `docs(readme): ...`, `chore(ci): ...`) y títulos/cuerpos de PR: **en inglés**.
   - Contenido visible de la página web: **español** (salvo nombres propios o términos de marca como `Plan`, `Design`, `Develop`, `Launch` en el diagrama del banner).
3. **Flujo Git seguro (blindado):**
   - Parte de una rama limpia (`feat/...`, `fix/...`, `chore/...`) desde `main` actualizado.
   - Abre PR hacia `main` y espera que el check de CI **`Static Integrity & Tests (Node 22)` salga `success`** antes de mergear. **Nunca mergees con CI en rojo.**
   - Nunca `git push --force`, ni `git reset --hard` sobre trabajo del usuario, ni reescritura de historial sin permiso explícito.
   - Para hacer push desde PowerShell en esta PC (Laragon + GCM), usa:
     ```powershell
     $env:GIT_TERMINAL_PROMPT='0'; $env:GCM_INTERACTIVE='Never'
     git -c "credential.helper=" -c "credential.helper=C:/laragon/bin/git/mingw64/bin/git-credential-manager.exe" push origin <rama>
     ```
     Nunca imprimas tokens ni encabezados `Authorization` en la salida.
4. **No instalar dependencias ni frameworks sin permiso:** este sitio funciona con HTML/CSS/JS puros y `node --test`. No agregues React/Vue/Tailwind/Bootstrap/Google Fonts externas ni corras `npm install <paquete>` sin autorización expresa de Johan.
5. **Conservar features existentes:** mantén funcionando el menú móvil accesible, el año automático, el scroll-spy de la navegación, el enlace "Saltar al contenido", el modo oscuro automático por sistema, `prefers-reduced-motion` y los estilos `@media print` (permite exportar el portafolio a PDF limpio desde el navegador).

---

## 3. Privacidad y datos personales (REGLA CRÍTICA)

Este portafolio es público. Johan pidió proteger sus contactos reales hasta que el proyecto pase a producción con su aprobación.

1. **Estado seguro por defecto:**
   - Correo público: **`correo@ejemplo.com`** (es el único correo de ejemplo explícitamente permitido por el verificador).
   - Teléfono: **no se publica**.
   - LinkedIn: **no se publica enlace inventado** — solo se agrega si Johan pasa su URL exacta de LinkedIn.
   - GitHub: sí se publica el real (`https://github.com/johanUtm04`).
   - Ubicación: `Morelia, México`.
2. **El verificador bloquea fugas de datos reales:**
   - `scripts/lib/checks.mjs` bloquea automáticamente el Gmail personal real y el teléfono personal real de Johan en HTML.
   - El flag `--allow-real-contact` (o `ALLOW_REAL_CONTACT=true`) **solo se usa cuando Johan autorice explícitamente pasar a producción con sus datos reales**.
   - **Los datos de contacto reales de terceros (empleadores, compañeros o clientes corporativos) están bloqueados SIEMPRE**, incluso con `--allow-real-contact` (el test lo comprueba).
3. **`referencia-local/` jamás se publica ni se commitea:**
   - La imagen original de su banner (`referencia-local/banner-linkedin.png`) **contiene su teléfono y correo reales**.
   - Está protegida por dos candados: (a) línea `/referencia-local/` en `.git/info/exclude`, y (b) step bloqueante en CI que falla si `git ls-files` incluye `referencia-local/`.
   - Además el verificador rechaza cualquier `href`, `src` o mención a `referencia-local/` dentro de `index.html` o `css/styles.css`.
   - Nunca borres `.git/info/exclude` ni esa entrada; no uses `git add -f` para forzarla.

---

## 4. Identidad visual oficial (medida del banner de LinkedIn)

La identidad proviene del banner personal de **JOHAN LOPEZ SOFTWARE**. No la cambies por otra paleta salvo petición explícita de Johan.

### Paleta exacta

| Variable CSS | Tema claro (`:root`) | Tema oscuro (`prefers-color-scheme: dark`) | Uso |
|---|---|---|---|
| `--accent` | `#286cb0` (azul acero) | `#69aaf6` | Enlaces, iconos, cajas de icono, rótulos, bordes activos |
| `--accent-strong` | `#1d538c` | `#8ec3ff` | Hover de texto / acento fuerte |
| `--accent-bright` | `#4c88f0` (azul vivo) | `#4c88f0` | Cintas diagonales, círculo geométrico, detalles decorativos |
| `--heading` | `#04142c` (tinta del banner) | `#f5f9ff` | `h1`–`h4`, textos de marca |
| `--text` | `#1d2d42` | `#dbe6f5` | Texto de cuerpo |
| `--muted` | `#4f5f75` | `#a7b8d0` | Texto secundario (siempre ≥4.5:1 de contraste) |
| `--bg` / `--surface` | `#ffffff` | `#0b1729` / `#111f36` | Fondos base y tarjetas |
| `--surface-2` | `#f3f7fd` | `#0e1b30` | Secciones alternas y chips |
| `--accent-btn` / `--accent-btn-hover` | `#286cb0` / `#1d538c` | `#286cb0` / `#1d538c` (igual en ambos temas para conservar contraste con blanco) | Botón primario con texto blanco |

### Reglas de estilo

- **Tipografía normal del sistema:** `--font: system-ui, -apple-system, "Segoe UI", Roboto, ...`. Johan pidió explícitamente fuente normal: **no añadas Google Fonts ni fuentes externas** sin permiso. Hay un test que falla si detecta `fonts.googleapis.com`.
- **Logo monitor con nodos:** SVG lineal (usado en header y gran versión en tarjeta del hero, y en `assets/favicon.svg`).
- **Regla azul bajo títulos:** `.section-title::after` dibuja la barra azul de 44px bajo el título (igual que bajo `SOFTWARE` en el banner).
- **Motivos geométricos:** `.hero-geo` contiene el círculo suave azul izquierdo y las cintas diagonales dobles en los extremos (el `.hero` tiene `overflow: hidden` para que jamás causen scroll horizontal). Mantenlos decorativos con `aria-hidden="true"` y baja opacidad en pantallas <1100px para no invadir el texto.
- **Flujo `Plan → Design → Develop → Launch`:** `.process-flow` con `.process-box` de borde azul redondeado, iconos lineales y línea punteada conectora.
- **Canales de contacto:** iconos dentro de círculos azules (`.channel-icon`) alineados a la izquierda del texto, como la columna de contacto del banner.
- **Contraste WCAG AA obligatorio:** todos los textos y enlaces deben tener ratio **≥ 4.5:1** en tema claro y oscuro (`tests/designTokens.test.mjs` lo verifica automáticamente sobre los valores hex de `styles.css`).
- **Compatibilidad CSP (seguridad "tan blindada como Corporación Azul"):** no uses scripts inline, `onclick=` ni atributos `style="..."` en `index.html`. Todo JavaScript va en `js/main.js` y todo CSS en `css/styles.css` para permitir una cabecera CSP estricta (`default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; object-src 'none'`).

---

## 5. Recetas exactas de edición (bloques canónicos copiables)

> Estas plantillas son la **única fuente de verdad**. Si editas el HTML directamente, copia de aquí. **Nunca dejes corchetes `[...]` fuera de comentarios HTML** (el verificador los bloquea).

### 5.1 Añadir una tarjeta de proyecto

Pega este bloque dentro de `<div class="projects-grid">` en `index.html`. Cambia textos, año, tecnologías y URLs **verificadas públicamente**:

```html
<article class="project-card">
  <div class="project-head-row">
    <span class="project-badge" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 21h8M12 18v3"/></svg>
    </span>
    <span class="project-year">2026</span>
  </div>
  <h3 class="project-title">Nombre real del proyecto</h3>
  <p class="project-desc">
    Qué problema resuelve, para quién y qué construiste tú (2 o 3 líneas concretas, sin relleno).
  </p>
  <ul class="tag-list project-tags">
    <li><span class="tag">React</span></li>
    <li><span class="tag">TypeScript</span></li>
    <li><span class="tag">Laravel</span></li>
  </ul>
  <div class="project-links">
    <a class="project-link project-link--code" href="https://github.com/johanUtm04/REPO_REAL" target="_blank" rel="noopener noreferrer">
      Código <span class="arrow" aria-hidden="true">↗</span>
    </a>
    <a class="project-link project-link--demo" href="https://URL_DEMO_VERIFICADA" target="_blank" rel="noopener noreferrer">
      Ver demo <span class="arrow" aria-hidden="true">↗</span>
    </a>
  </div>
</article>
```

Reglas de proyectos:
- **Sin enlaces rotos ni falsos:** antes de poner un `href` externo (sobre todo `Ver demo` o `Código`), verifícalo con una petición GET (`curl.exe -s -o NUL -w "%{http_code}" -L -A "Mozilla/5.0" <url>`). Exige **HTTP 200**. Si la demo da 404 o ya no existe, **borra el enlace `Ver demo` y deja solo `Código`** (como hacemos con `UTM ECOSCAN`, cuya demo antigua de Vercel dio 404).
- Todo `target="_blank"` **debe** llevar `rel="noopener noreferrer"` (lo verifica CI).
- Para tarjeta destacada usa además la clase `project-card--featured` en el `<article>`.

### 5.2 Añadir Experiencia o Formación (`timeline-item`)

Pega dentro del `<ol class="timeline">` correspondiente. Para Formación no inventes títulos ni universidades: pide a Johan el dato real o deja un comentario `<!-- TODO (Johan): confirmar ... -->` con texto honesto.

```html
<li class="timeline-item">
  <span class="timeline-period">2025 — 2026</span>
  <div class="timeline-body">
    <h4>Cargo o rol · Proyecto / Institución</h4>
    <p class="timeline-place">Contexto, ciudad o tipo de trabajo</p>
    <p>Qué hiciste y qué lograste con hechos concretos y tecnologías reales.</p>
  </div>
</li>
```

### 5.3 Añadir Conocimientos

- Etiqueta individual dentro de `.tag-list`: `<li><span class="tag">NuevaTecnología</span></li>` (máximo ~8 por grupo para que no se vea saturado; pon **solo tecnologías que Johan realmente usa**).
- Grupo nuevo: copia un `<article class="skill-group">` completo conservando `.skill-icon` con `aria-hidden="true"` (o `aria-hidden="true"` directo en el `<svg>`).

### 5.4 Cambiar colores sin romper legibilidad

1. Edita las variables en el primer `:root` (tema claro) **y** en el `:root` dentro de `@media (prefers-color-scheme: dark)` de `css/styles.css`.
2. Recuerda: el primer `:root` = tema claro, el segundo `:root` = tema oscuro (los tests los leen por ese orden; `@media print` va al final).
3. Ejecuta `cmd /c "npm test"`. Si cambiaste un color y el contraste baja de **4.5:1**, `tests/designTokens.test.mjs` fallará indicando exactamente qué variable y par de fondo tienes que ajustar. **Corrige el hex — nunca borres ni relajes el test.**
4. Si cambias la paleta principal a propósito (nueva identidad de marca), actualiza también el test `brand palette matches...` y la tabla de la Sección 4 de este `AGENTS.md` con confirmación de Johan.

### 5.5 Cambiar datos de contacto o pasar a producción con contactos reales

- Los canales están en `#contacto` → `<ul class="channel-list">`.
- Para cambiar el correo público temporal por el correo real de Johan cuando él lo autorice:
  1. Reemplaza `mailto:correo@ejemplo.com` y el texto `correo@ejemplo.com` (y el correo en el modal/aviso si aplica).
  2. Localmente verifica con `node scripts/verify-html.mjs --allow-real-contact` y `node --test` (el test de integridad del proyecto real pasa `allowRealContact` desde `tests/htmlIntegrity.test.mjs` — si agregas datos personales reales al `index.html` final, actualiza `readRealProject()` o `verifyProjectFiles` en ese test únicamente cuando Johan haya autorizado producción).
  3. Para LinkedIn: agrega un `<li>` nuevo con el mismo patrón `.channel`, icono en círculo azul y la URL real `https://www.linkedin.com/in/...` con `target="_blank" rel="noopener noreferrer"`.

### 5.6 Foto de perfil o CV en PDF (opcionales)

- Guarda fotos en `assets/img/` (por ejemplo `assets/img/foto.webp`, formato WebP/AVIF ligero, local — nunca URLs externas de Facebook/LinkedIn que caducan).
- Toda `<img>` debe tener `alt` descriptivo (`alt=""` solo si es puramente decorativa) — CI lo verifica.
- Para CV: guarda `assets/cv.pdf` y añade en `.hero-actions` `<a class="btn btn-secondary" href="assets/cv.pdf" download>Descargar CV</a>` (el verificador comprueba que el archivo exista en disco).

---

## 6. Qué hacen los escudos automáticos (y cómo arreglarlos)

### `npm run verify` (`node scripts/verify-html.mjs`)

Sin dependencias. Bloquea (exit code 1) si detecta:
- Placeholders de plantilla (`[Apellido]`, `tu-usuario`, `https://example.com`, etc. — los comentarios `<!-- ... -->` se ignoran).
- Referencias a `referencia-local/` o filtrado de datos personales reales no autorizados.
- Enlaces `href` vacíos o `href="#"`, `http://` sin HTTPS, `target="_blank"` sin `noopener noreferrer`, anclas internas a IDs inexistentes, IDs duplicados.
- Archivos locales referenciados (`src`/`href`) que no existen en disco (evita rutas rotas; verifica rutas relativas desde la raíz del repo, sin iniciar con `/` para que funcione en subcarpetas de GitHub Pages como `/portfolio/`).
- Imágenes `<img>` sin `alt` o SVGs sin `aria-hidden="true"` (propio o en `<span>` padre) ni etiqueta accesible.
- CSS con llaves `{` `}` desbalanceadas o sin las variables requeridas.

> **Importante sobre rutas:** usa rutas relativas (`css/styles.css`, `assets/...`) sin `/` inicial, para que el sitio funcione tanto en `http://localhost/johanPortfolio/` como en `https://johanutm04.github.io/portfolio/` (subruta) y con doble clic (`file://`).

### `npm test` (`node --test`)

Corre los archivos `tests/*.test.mjs` (18 tests actualmente, ~0.15 s). **Nunca** pongas `continue-on-error: true` en CI, ni borres tests para pasar CI, ni suavices umbrales de contraste o privacidad sin permiso explícito de Johan.

---

## 7. CI/CD en GitHub Actions (`Portfolio CI`)

Archivo: `.github/workflows/portfolio-ci.yml` (name: `Portfolio CI`).

- **Se dispara en:** PRs hacia `main`, `push` a ramas `feat/**`, `fix/**`, `chore/**` y manualmente (`workflow_dispatch`).
- **Jobs / checks:**
  - Job: `Static Integrity & Tests (Node 22)` (contexto en PR: `Static Integrity & Tests (Node 22)`).
  - Pasos: checkout (SHA fijado) → setup-node `22.23.4` (SHA fijado) → `node scripts/verify-html.mjs` → `node --test` → verificación de que Git no rastrea `referencia-local/`.
- **No corre `npm ci`** porque no hay dependencias que instalar (~8 segundos total).
- Flujo recomendado para un cambio:
  1. Trabajar en `feat/...` y pasar checks locales (`cmd /c "npm run verify && npm test"`).
  2. Commit en inglés, push con GCM (ver Sección 2).
  3. Verificar en GitHub API (`GET /repos/johanUtm04/portfolio/actions/runs?branch=<rama>` o `commits/{sha}/check-runs`) que el run de `Portfolio CI` termine en `success` antes de abrir/mergear PR a `main`.

---

## 8. Publicación futura (cuándo y cómo)

Hoy **GitHub Pages NO está activo** (`https://johanutm04.github.io/portfolio/` da 404). Si Johan pide publicar el portafolio para entrevistas:

1. **GitHub Pages (opción natural para repo estático):** una vez mergeado a `main` y con datos aprobados, activar Pages en `Settings → Pages → Deploy from a branch` → rama `main`, carpeta `/ (root)` (vía API `POST /repos/johanUtm04/portfolio/pages` con permiso del usuario).
   - ⚠️ **Advertencia obligatoria:** desde el momento en que Pages apunta a `main`, **cualquier merge a `main` publica en internet**. Antes de eso, confirma con Johan que el correo/contacto público, proyectos, experiencia y formación están listos para mostrarse.
   - URL resultante por defecto: `https://johanutm04.github.io/portfolio/`. Todas las rutas del sitio ya son relativas y compatibles con esta subruta.
   - Opcional en GitHub Pages (Jekyll no procesa nada): puedes añadir archivo `.nojekyll` vacío para servir todo directo sin proceso de Jekyll.
2. **Netlify / Vercel (alternativa con headers de seguridad):** despliegue de sitio estático sin comando de build, publicando directorio raíz (`.`), con cabeceras CSP/referrer/X-Content-Type-Options configurables. Pedir confirmación antes de crear cuentas/proyectos externos.

---

## 9. Entorno local de esta PC (Windows + Laragon)

- PowerShell en Laragon: ejecuta `npm` a través de `cmd /c` para evitar bloqueos de política con `npm.ps1`:
  `cmd /c "npm run verify && npm test"` (funciona sin `node_modules` porque no hay dependencias).
- Node instalado: `v22.24.0` (soporta `node --test` y ESM `.mjs` nativos sin flags).
- Chrome instalado en `C:\Program Files\Google\Chrome\Application\chrome.exe` (puedes renderizar capturas con `--headless=new` + CDP para revisar cambios visuales en `http://localhost/johanPortfolio/` antes de push).
- Rama `main` inicial original: `1d7219a`. Rediseño visual en rama `feat/portfolio-redesign`.

---

## 10. Estado actual del contenido y pendientes de Johan (para que ningún agente adivine)

**Datos reales ya verificados y puestos:**
- Nombre público: **Johan Lopez** (marca `JOHAN LOPEZ SOFTWARE`), ubicación **Morelia, México**.
- GitHub real: `https://github.com/johanUtm04` (HTTP 200 verificado).
- 6 proyectos reales con tecnologías y fechas tomadas de sus repos públicos y enlaces verificados HTTP 200 (sin token):
  1. `Corporación Azul Platform` → repo + demo en vivo `https://corporacion-azul-platform.pages.dev/`
  2. `Gestión de Activos PIHCSA` → repo `gestion_activos_pihcsa`
  3. `Guadalajara Race` → repo + demo en vivo `https://guadalajara-race-three.vercel.app/` (menciona relación con Carrera Toluca)
  4. `SmartMatch Analytics` → repo `SmartMatch-Analytics-Corporacion-Azul`
  5. `UTM ECOSCAN` → solo repo `UTMECOSCAN` (**sin enlace de demo**: `utmecoscan.vercel.app` daba HTTP 404)
  6. `VetFormat IMPA` → repo `VetFormat-IMPA`
- Experiencia redactada a partir de proyectos reales con fechas de repos GitHub (`sep. 2026`, `nov. 2025`, `ago. 2025`).

**Ya confirmado por Johan (puesto en `index.html` y sincronizado en `js/translations.js` ES/EN):**
- Idiomas: **Español · Inglés B2** (`fact.langsVal`).
- Estudios actuales: **Estudiante en la Universidad Técnica de Morelia (UTM), en curso** (`edu1.*`, mencionado también en Sobre mí).

**Pendientes que solo Johan debe confirmar (no inventar):**
- Nombre exacto de su carrera en la UTM y año de ingreso (opcional — hoy dice "Estudiante · Universidad Técnica de Morelia (UTM)" sin inventar carrera; editar claves `edu1.*` en `es` y `en`).
- Confirmar si las experiencias de proyectos fueron empleo formal, prácticas, freelance o proyectos por cuenta propia (hoy título neutral "Experiencia y proyectos profesionales").
- URL real de LinkedIn (si quiere que la agreguemos) y CV PDF en `assets/cv.pdf`.
- Correo real y teléfono (si quiere mostrarlo) → se activan **solo** cuando Johan autorice producción (Sección 5.5).
