# Instrucciones persistentes del proyecto — Portafolio de Johan Lopez

> Este archivo lo carga OpenCode automáticamente al iniciar sesión en `C:\laragon\www\johanPortfolio` y es la referencia oficial para **cualquier agente de IA** (o persona) que trabaje en este repositorio.
> **Léelo completo antes de tocar archivos.** Mantenlo actualizado cuando cambien reglas, estructura o estado, **sin incluir contraseñas, tokens ni datos personales reales**.

---

## ⚡ BLOQUE DE ARRANQUE — LEER PRIMERO (Playbook maestro de flujo de trabajo)

### Cómo te llega este contexto según desde dónde abras la sesión
- **Si abriste OpenCode en `C:\laragon\www\johanPortfolio`:** este `AGENTS.md` ya se cargó automáticamente. Igual léelo completo antes de actuar.
- **Si la sesión está abierta en OTRA carpeta (por ejemplo `C:\laragon\www\corporacion-azul-platform`)** y Johan dice *"sigue con mi portafolio"* o *"modifica johanPortfolio"*:
  1. Las reglas del `AGENTS.md` de la otra carpeta **NO aplican** a este proyecto (la otra tiene Laravel/React/CMS WordPress, rama `staging` y despliegues a HelioHost/Plesk que aquí NO existen).
  2. **Lee manualmente este archivo (`C:\laragon\www\johanPortfolio\AGENTS.md`)** antes de editar nada.
  3. En herramientas `shell` usa el parámetro `workdir: "C:\\laragon\\www\\johanPortfolio"` (o `Set-Location` al inicio del comando) y en `read`/`edit`/`write` usa rutas absolutas o relativas bien verificadas. **Nunca edites archivos de `corporacion-azul-platform` cuando Johan pidió su portafolio.**

### El ciclo estándar de trabajo (pasos 0 → 9)

**0. Alinea alcance y límites antes de tocar nada**
- Confirma con Johan qué quiere y hasta qué puerta llegar:
  - **Puerta A (por defecto en peticiones locales):** editar + verificar en local + commit + push de rama → reportar. **OJO:** hoy GitHub Pages publica en vivo automáticamente desde `feat/portfolio-redesign` — hacer push a esa rama **actualiza el sitio público en ~1–2 min** (exige tests en verde y verificación previa).
  - **Puerta B:** abrir PR hacia `main` (con CI en verde).
  - **Puerta C (publicación desde `main`):** merge a `main` y/o mover GitHub Pages a `main` — **requiere permiso explícito y separado de Johan**.
  - **Puerta D (contactos reales):** ya autorizados y publicados por orden explícita de Johan (Sección 5.5). Volver a ocultarlos o cambiarlos requiere nueva orden de Johan.
- Si Johan ya confirmó un paso concreto en esta conversación, ejecútalo tal cual sin volver a preguntar lo mismo y detente en el punto acordado.
- **Decisiones firmes que NO debes re-preguntar** salvo que Johan las cambie:
  - **CV en PDF: DESCARTADO** (prohibido enlazar `cv.pdf`; hay test que bloquea CI).
  - **Contactos personales REALES publicados con permiso de Johan:** Teléfono `+52 443 581 7229`, correo `johanlopezrey1@gmail.com`, LinkedIn `https://www.linkedin.com/in/johan-jael-lopez-reyes-developerbackend`, GitHub y Ubicación (`config/contact-policy.json` en `true`).
  - **`referencia-local/` jamás se commitea ni se enlaza en HTML/CSS.**

**1. Revisa Git y crea/cámbiate a la rama adecuada (nunca trabajes directo en `main` sin permiso)**
```powershell
Set-Location "C:\laragon\www\johanPortfolio"
git status --short
git branch --show-current
git fetch origin
```
- Si `git status` muestra cambios que **no hiciste tú**, no los sobrescribas ni los borres: investígalos y pregúntale a Johan.
- Para trabajo nuevo: `git switch -c feat/nombre-corto origin/main` (o continúa en la rama de feature vigente del proyecto si Johan pide seguir sobre ella — actualmente `feat/portfolio-redesign`).
- **Gotcha real del workflow de CI:** el trigger `push` de `.github/workflows/portfolio-ci.yml` solo escucha ramas `feat/**`, `fix/**` y `chore/**`. Si nombras una rama distinta (ej. `style/...`), haz push **y abre PR hacia `main`** porque `pull_request` corre con cualquier nombre de rama.

**2. Verifica la línea base ANTES de editar**
```powershell
cmd /c "npm run verify && npm test"
```
- En PowerShell de Laragon usa **siempre `cmd /c "npm ..."`** para esquivar la política de ejecución sobre `npm.ps1`.
- **No hace falta `npm install` ni `node_modules`:** `package.json` solo tiene scripts; todo corre con módulos nativos de Node 22.
- Deben pasar los **30 tests** y el verificador en `contactos personales autorizados (producción)` (o en `modo privado` si Johan pidió ocultarlos). Si ya fallan antes de tus cambios, avisa a Johan en vez de mezclar errores ajenos con los tuyos.

**3. Edita con las plantillas canónicas y respeta la identidad visual**
- Usa las plantillas de la **Sección 5** (ya traen `data-i18n`).
- **Regla bilingüe ES + EN (obligatoria):** por cada texto visible nuevo o editado actualiza **ambos mapas `es` y `en`** de `js/translations.js` y pon `data-i18n="clave"` (o `data-i18n-aria` para `aria-label`). Mantén el texto español inicial del HTML igual a `dict.es[clave]` (test de consistencia lo verifica). Todo valor traducido es **texto plano sin HTML**.
- **Tarjetas sin líneas:** nada de filetes `border` grises, barras `::before` arriba ni `border-top` divisores en tarjetas (usa variables `--card-grad-from/to` y `--card-shadow`). Excepción: las 4 cajas `.process-box` del flujo `Plan/Design/Develop/Launch` conservan su contorno azul del banner.
- **Marca de agua `JL`:** solo en sus 4 puntos definidos (Sección 4), nunca encima de texto, botones ni links.
- **Enlaces reales verificados:** antes de agregar un `href` externo (especialmente `Ver demo`), pruébalo con `curl.exe -s -o NUL -w "%{http_code}" -L -A "Mozilla/5.0" --max-time 20 <url>` sin token. Exige **HTTP 200**; si da 404 (como la vieja demo de `utmecoscan.vercel.app`), **no pongas botón de demo**, deja solo `Código`.
- Todo `target="_blank"` lleva `rel="noopener noreferrer"`, sin `http://` externo, rutas locales relativas sin `/` inicial (`css/styles.css`, `assets/...`), scripts externos clásicos con `defer` (nada de `<script>` inline ni `onclick=` ni `style="..."` inline).

**4. Pasa los escudos locales**
```powershell
cmd /c "npm run verify && npm test"
```
- Si algo falla, corrige la causa. **Nunca** borres tests, relajes contraste WCAG 4.5:1, desactives reglas de privacidad ni pongas `continue-on-error: true`.

**5. Verificación visual y funcional real en Chrome (obligatoria antes de commit)**
- Laragon sirve la rama en vivo: `http://localhost/johanPortfolio/`. Confirma que Laragon responde (`curl.exe -s -o NUL -w "%{http_code}" http://localhost/johanPortfolio/` → 200). Prueba también apertura directa `file:///C:/laragon/www/johanPortfolio/index.html` (doble clic sin servidor).
- **Disciplina de archivos temporales:** guarda scripts temporales `.mjs`, perfiles temporales de Chrome y capturas PNG en **`C:\Users\Usuario\AppData\Local\Temp\opencode\`** — **jamás dentro del repo**.
- Chrome en esta PC: `C:\Program Files\Google\Chrome\Application\chrome.exe`. Para automatizar con CDP lanza `--headless=new --disable-gpu --no-first-run --hide-scrollbars --remote-debugging-port=<puerto> --user-data-dir=<carpeta-temp>` y conéctate al WebSocket de `/json/list` con el `WebSocket` nativo de Node 22.
- Comprueba mínimo:
  - **1440px tema claro** y **1440px tema oscuro** (`Emulation.setEmulatedMedia` con feature `prefers-color-scheme` = `dark`/`light`).
  - **390px móvil:** `document.documentElement.scrollWidth === window.innerWidth` (cero scroll horizontal) y el header muestra marca + `ES | EN` + `Menú` sin traslapes.
  - **Switch ES↔EN:** al hacer clic en `[data-lang="en"]` cambian textos, `document.documentElement.lang === 'en'`, `<title>` y meta description; el scroll no salta al tope; tras recargar (`Page.navigate` a la misma URL) **se mantiene el idioma elegido**.
  - **Menú móvil bilingüe:** abrir en ES muestra `Cerrar`, cambiar a EN con menú abierto cambia rótulo a `Close` sin cerrarlo, `Escape` lo cierra con foco de regreso en `.nav-toggle` y rótulo `Menu`/`Menú` según idioma.
  - **0 excepciones JS** (`Runtime.exceptionThrown` vacío).
- Toma capturas **dentro del viewport** para secciones puntuales (el header es `sticky`: evita artefactos de costura de `captureBeyondViewport` sobre elementos sticky) y **revísalas con visión (`read`)** para corregir cortes o solapes antes de commit.

**6. Commit limpio en inglés (Conventional Commits)**
```powershell
git add <rutas-explicitas-que-editaste>
git diff --cached --name-only
git commit -m "feat(portfolio): ..."
```
- Revisa que en staged NO estén `referencia-local/`, capturas temporales ni archivos de la otra carpeta. Nunca uses `git add -f`.
- Prefijos válidos: `feat(portfolio):`, `fix(portfolio):`, `style(portfolio):`, `test(ci):`, `docs(...)`, `chore(...)`. Títulos de PR y ramas en inglés; conversación con Johan en español.

**7. Push de rama con Git Credential Manager (sin popups ni cuelgues)**
```powershell
$env:GIT_TERMINAL_PROMPT='0'; $env:GCM_INTERACTIVE='Never'
git -c "credential.helper=" -c "credential.helper=C:/laragon/bin/git/mingw64/bin/git-credential-manager.exe" push -u origin <rama>
```
- El primer `-c "credential.helper="` vacío es obligatorio: limpia el `helper-selector` multi-valor de Laragon. Nunca uses `git push --force` sin permiso expreso.

**8. Verifica `Portfolio CI` en GitHub Actions en la nube (no basta con tests locales)**
- Usa el helper `gh()` de la **Sección 7.1** para consultar `/actions/runs?branch=<rama>&per_page=10` y buscar el run con tu `head_sha`.
- Espera hasta `status === "completed"` y exige **`conclusion === "success"`** (también puedes mirar `/commits/{sha}/check-runs`, check `Static Integrity & Tests (Node 22)`).
- Si falla CI: consulta `/actions/runs/{run_id}/jobs` para ubicar el job/paso fallido, corrige en local, pasa escudos locales, haz commit nuevo y push (sin force push) y repite hasta verde.

**9. Entrega al usuario y puertas siguientes (solo con permiso explícito)**
- **Entrega por defecto:** reporta en español, claro y breve: qué cambió, cómo verlo en local (`http://localhost/johanPortfolio/` con `Ctrl+F5` o doble clic a `index.html`), nombre de rama + commit + link del run de CI verde, y pendientes opcionales. **Detente ahí.**
- **Abrir PR (`POST /pulls`):** solo si Johan lo autoriza. `base: "main"`, `head` tu rama, título y cuerpo en inglés. Espera CI `success` y `mergeable_state === "clean"`. Merge (`PUT /pulls/{n}/merge` con `{"merge_method":"merge"}`) **solo tras permiso explícito**.
- **Activar GitHub Pages o poner contactos reales:** solo tras permiso explícito de Johan, siguiendo exactamente **Sección 8** (Pages) y **Sección 5.5** (contactos con `config/contact-policy.json`).

---

## 1. Qué es este proyecto (arquitectura y mapa de archivos)

Portafolio personal de una página (`one-page`) de **Johan Lopez** (Morelia, México), Ingeniero en Sistemas** titulado en la **Licenciatura en Ingeniería en Desarrollo y Gestión de Software** por la **Universidad Tecnológica de Morelia (UTM)** (además estudia inglés nivel Intermedio 3 los sábados en la misma UTM).

- **Stack:** HTML semántico + CSS moderno + JavaScript clásico (`vanilla JS`).
- **Cero dependencias y cero build:** NO usa frameworks ni bundler. **`package.json` solo contiene scripts** (`test` → `node --test` y `verify` → `node scripts/verify-html.mjs`). Nunca agregues dependencias sin permiso expreso de Johan.
- **Tres formas de verlo localmente (todas soportadas y probadas):**
  1. `http://localhost/johanPortfolio/` (Laragon con Apache/Nginx corriendo).
  2. Doble clic en `index.html` (`file:///C:/laragon/www/johanPortfolio/index.html`) — por eso los scripts del navegador son **scripts clásicos** y no módulos `type="module"` (los módulos ES fallan por CORS en `file://`).
  3. `http://johanportfolio.test` (si el host virtual existe en Laragon).
- **Repo GitHub público:** `https://github.com/johanUtm04/portfolio.git`.
- **Estado de publicación:** GitHub Pages **ACTIVO** sirviendo la rama **`feat/portfolio-redesign`** en `https://johanutm04.github.io/portfolio/` (cada push a esa rama publica en vivo). `main` sigue sin publicarse y **nunca hagas push a `main` sin permiso**.

### Mapa de archivos completo

| Ruta | Función y contratos importantes |
|---|---|
| `index.html` | Estructura semántica y textos iniciales en español con `data-i18n` / `data-i18n-aria`. 5 anclas: `#inicio`, `#trayectoria`, `#conocimientos`, `#proyectos`, `#contacto` (más `#contenido` para skip-link). |
| `css/styles.css` | Variables `:root` (claro), `:root` dentro de `prefers-color-scheme: dark` (oscuro) y `:root` en `@media print` (impresión). Tarjetas sin líneas (`--card-grad-*`), watermarks `JL`, switch `.lang-switch`, responsive y `prefers-reduced-motion`. |
| `js/translations.js` | Diccionario `window.JL_TRANSLATIONS` con `es` y `en` en script clásico (IIFE sobre `window`/`globalThis`). Compatible con navegador normal, `file://` e importable desde tests de Node. |
| `js/i18n.js` | Selector ES/EN. **Solo usa `textContent` y `setAttribute('aria-label')`** (jamás `.innerHTML`). Cambia `<html lang>`, `<title>`, meta `description`, persiste en `localStorage` clave `jl-portfolio-lang-v1` con `try/catch`, y sincroniza `data-label-open`/`data-label-closed` del botón móvil. |
| `js/main.js` | IIFE clásico: (1) año automático `#year`, (2) menú móvil accesible que lee rótulos de `data-label-open`/`data-label-closed` (fallback `Cerrar`/`Menú`), cierra con Escape y devuelve foco, (3) scroll-spy con `IntersectionObserver` (`.is-active`, `aria-current="location"`). |
| `assets/favicon.svg` | Favicon vectorial del logo monitor con nodos azul (`#286cb0`). |
| `assets/jl-watermark.svg` | Monograma vectorial **JL** (`viewBox="0 0 116 64"`, relleno `#286cb0`) usado como imagen CSS por las 4 marcas de agua. La opacidad se controla en CSS, no en el SVG. |
| `config/contact-policy.json` | **Política única de privacidad** (actualmente `{"allowRealPersonalContact": true}` autorizado por Johan). La leen verificador CLI, tests y GitHub Actions CI. Debe ser booleano (`false` = modo seguro sin datos personales). |
| `scripts/verify-html.mjs` | Verificador CLI y exportaciones `verifyProjectFiles(...)` y `readContactPolicy(rootDir)` (si el archivo de política falta o es inválido, devuelve `false` — falla cerrado en privacidad). |
| `scripts/lib/checks.mjs` | Reglas puras de validación HTML/CSS (sin `fs`, fáciles de testear). |
| `scripts/lib/contrast.mjs` | Luminancia y ratio de contraste WCAG + `parseRootBlocks` (índice 0 = claro, 1 = oscuro, 2 = impresión). |
| `tests/htmlIntegrity.test.mjs` | Integridad HTML/CSS, privacidad, scripts inline, `url()` CSS y proyecto real según `readContactPolicy`. |
| `tests/designTokens.test.mjs` | Contraste WCAG AA ≥ 4.5:1 en claro y oscuro, paleta azul del banner, fuente normal sin Google Fonts. |
| `tests/i18n.test.mjs` | Paridad de claves `es`/`en`, valores planos sin HTML, cobertura exacta con `index.html` (sin huérfanas), sin `.innerHTML` en código JS (ignora comentarios), sin `<script>` inline. |
| `tests/consistency.test.mjs` | Validez de `config/contact-policy.json`, privacidad de terceros siempre bloqueada, texto inicial ES hoja idéntico a `dict.es`, datos confirmados (B2, Licenciatura en Ingeniería en Desarrollo y Gestión de Software UTM) y CV bloqueado. |
| `.github/workflows/portfolio-ci.yml` | CI `Portfolio CI` (job `Static Integrity & Tests (Node 22)`), acciones fijadas por SHA. Corre `verify`, `node --test` y chequeo de que Git no rastrea `referencia-local/`. |
| `AGENTS.md` / `README.md` | Guía para agentes (este archivo) y guía humana — mantenerlas sincronizadas. |
| `referencia-local/` | **CARPETA PRIVADA LOCAL** con `banner-linkedin.png` (contiene el teléfono y Gmail reales de Johan). Protegida en `.git/info/exclude` y en CI. |

---

## 2. Reglas de colaboración con Johan

1. **Confirmación antes de actuar:** pide confirmación antes de editar/crear archivos, crear ramas, commit, push, PR o publicar — salvo que ya te haya autorizado explícitamente ese alcance en la conversación actual. En ese caso ejecuta exactamente lo confirmado y detente en el punto acordado.
2. **Idiomas:** conversación con Johan **en español** (claro, conciso, sin muros de texto). Ramas, commits (Conventional Commits), PRs en **inglés**. Contenido de la web en español e inglés mediante el sistema i18n.
3. **No instalar nada sin permiso:** no ejecutes `npm install <paquete>` ni agregues frameworks, Tailwind, Bootstrap, fuentes de Google Fonts ni librerías i18n externas. Todo el sistema bilingüe, tests y verificador ya funcionan sin instalar una sola dependencia.
4. **No destructivo:** nunca `git push --force`, `git reset --hard` sobre trabajo de Johan ni reescribas historial sin autorización expresa. No edites ni borres archivos de otros proyectos en `C:\laragon\www` cuando te pidan trabajar aquí.
5. **Mantén features existentes funcionando:** skip-link "Saltar al contenido", menú móvil accesible con Escape/foco, scroll-spy, año automático, modo oscuro por sistema, `prefers-reduced-motion`, modo impresión limpio (`@media print` — exportar a PDF por navegador sigue funcionando aunque el archivo CV esté descartado) y el selector bilingüe.

---

## 3. Privacidad, contactos personales y carpeta privada (REGLA CRÍTICA)

1. **Estado actual AUTORIZADO por Johan para su portafolio público (`allowRealPersonalContact: true`):**
   Johan dio orden explícita de publicar **sus propios datos reales** en su portafolio:
   - **Teléfono:** `+52 443 581 7229` (`href="tel:+524435817229"`, clave de rótulo `ch.phone` = `Teléfono` / `Phone`).
   - **Correo electrónico:** `johanlopezrey1@gmail.com` (`href="mailto:johanlopezrey1@gmail.com"`, rótulo `ch.email`).
   - **LinkedIn (con logo oficial `in` en círculo azul):** `https://www.linkedin.com/in/johan-jael-lopez-reyes-developerbackend` (rótulo `ch.linkedin` = `LinkedIn` en ES y EN; `target="_blank" rel="noopener noreferrer"`).
   - **GitHub:** `https://github.com/johanUtm04` (con logo octocat) y **Ubicación:** `Morelia, México` — forman los **5 canales** de `#contacto` con iconos en círculos azules.
2. **Mecanismo de política (`config/contact-policy.json`):**
   - Valor actual: `{"allowRealPersonalContact": true}`. Lo leen verificador CLI (`npm run verify`), tests (`npm test`) y GitHub Actions CI (falla cerrado en `false` si el archivo falta o es inválido).
   - Si se vuelve a poner en `false`, el verificador **bloqueará** en HTML el Gmail y teléfono personales reales de Johan — por eso al revertir política a `false` hay que revertir también los canales en `index.html` a placeholders (y quitar `ch.phone`/`ch.linkedin` de HTML y de AMBOS mapas en `js/translations.js` para mantener cobertura i18n).
   - **Datos de terceros (empleadores / Corporación Azul)** están bloqueados SIEMPRE en tests, sin importar el modo.
3. **`referencia-local/` — sigue PRIVADA (tres candados, nunca romper):**
   - Excluida en `.git/info/exclude`, prohibida en HTML/CSS por el verificador y bloqueada por step en GitHub Actions (`git ls-files`). Aunque Johan ya autorizó su correo/teléfono en texto, **nunca subas el banner PNG** ni lo enlaces en `assets/`.
4. **Sin secretos:** jamás escribas tokens ni contraseñas en código, docs, commits o PRs. Los contactos públicos autorizados por Johan (arriba) sí están documentados y protegidos por tests.


## 4. Identidad visual oficial (extraída del banner de LinkedIn)

Paleta medida píxel a píxel del banner **JOHAN LOPEZ SOFTWARE**:

| Variable | Tema claro (`:root` índice 0) | Tema oscuro (`:root` índice 1) | Uso |
|---|---|---|---|
| `--accent` | `#286cb0` (azul acero) | `#69aaf6` | Enlaces, iconos, rótulos, acentos |
| `--accent-strong` | `#1d538c` | `#8ec3ff` | Hover de texto |
| `--accent-bright` | `#4c88f0` (azul vivo) | `#4c88f0` | Cintas diagonales, círculo geométrico |
| `--heading` | `#04142c` (tinta banner) | `#f5f9ff` | Títulos `h1`–`h4` |
| `--text` | `#1d2d42` | `#dbe6f5` | Cuerpo de texto |
| `--muted` | `#4f5f75` | `#a7b8d0` | Texto secundario (siempre contraste ≥4.5:1) |
| `--bg` / `--surface` | `#ffffff` | `#0b1729` / `#111f36` | Fondos base y canales |
| `--surface-2` | `#f3f7fd` | `#0e1b30` | Secciones alternas y switch idioma |
| `--accent-btn` / `--accent-btn-hover` | `#286cb0` / `#1d538c` | `#286cb0` / `#1d538c` (mismos en ambos temas para contraste blanco AA) | Botón primario y círculos de contacto |

Variables de superficies suaves de tarjetas (definidas también en oscuro y print):
- `--card-grad-from` / `--card-grad-to` (claro: `#ffffff` → `#eef5ff`; oscuro: `#142843` → `#0e1d34`).
- `--featured-grad-from` / `--featured-grad-to` (tarjeta destacada).
- `--channel-bg`, `--tag-bg` y `--card-shadow`.

### Reglas de estilo obligatorias
- **Tipografía normal del sistema:** `--font: system-ui, -apple-system, "Segoe UI", Roboto, ...`. Prohibido agregar Google Fonts sin permiso (hay test que falla si aparece `fonts.googleapis.com`).
- **Logo monitor con nodos:** SVG vectorial en `.brand-mark` del header y gran versión `.lockup-icon` en tarjeta del hero + favicon.
- **Regla azul bajo títulos:** `.section-title::after` (barra azul de 44px debajo de cada `h2.section-title`, como bajo `SOFTWARE` en el banner).
- **Tarjetas SIN líneas (pedido expreso de Johan):** `.project-card`, `.skill-group`, `.fact`, `.contact-panel`, `.channel` y `.hero-card` usan **fondos degradados suaves (`linear-gradient`) + sombra suave (`--card-shadow`), SIN `border` grises, SIN barras superiores `::before` y SIN `border-top` divisorio en `.project-links`**. Los iconos `.skill-icon` y `.project-badge` van sobre fondo azul suave (`--accent-soft`) **sin borde delineado**.
  - **Excepción de identidad:** `.process-box` (`Plan`, `Design`, `Develop`, `Launch`) **SÍ conserva su contorno azul de 2px y línea punteada conectora**, porque reproduce las cajas de iconos de su banner.
  - Tampoco pongas divisores en `.hero-card-meta` (sin `border-top`, solo separación limpia).
- **Motivos geométricos del hero (`.hero-geo`):** círculo izquierdo y cintas diagonales dobles. `.hero` tiene `overflow: hidden` y `body` `overflow-x: clip`; en `<1100px` se baja opacidad de las cintas para no invadir el texto.
- **Marca de agua `JL` — 4 puntos exactos (no invaden textos):**
  1. `.jl-watermark--hero`: span dentro de `.hero-geo` (esquina inferior izquierda del hero, `opacity: 0.065` claro / `0.12` oscuro; en `<1100px` se mueve a derecha tenue).
  2. `.hero-card::after`: sello pequeño de `38px` en esquina superior derecha de la tarjeta del hero (`top: 22px; right: 24px; opacity: 0.28` claro / `0.45` oscuro).
  3. `.contact-watermark`: `<div class="contact-watermark" aria-hidden="true"></div>` dentro de `.contact-copy` **debajo** de `.contact-intro` (usa el espacio libre bajo el párrafo, `126×70px`, `opacity: 0.2`).
  4. `.footer-mark`: span de `30px` dentro de `.footer-brandline` al inicio del `<p>` del footer junto al `©` (`opacity: 0.9`).
  - Todos usan `background-image: url("../assets/jl-watermark.svg")`, `pointer-events: none` y decoración oculta a lectores de pantalla. Para ajustar intensidad cambia solo `opacity` de esas clases; nunca pongas marcas de agua encima de títulos, datos o botones.
- **Switch de idioma (`ES | EN`):** `.lang-switch` dentro de `.header-tools` (junto a `.nav-toggle`). Contenedor fino con `background: var(--surface-2)`, `border-radius: 9px`, botones `.lang-option` pequeños (`ES` y `EN` en mayúsculas sin `data-i18n`) y activo `.is-active` con fondo `var(--surface)` y texto `var(--accent)`. En móvil (`<480px`) el brand se compacta para que quepa sin solapes.
- **Contraste WCAG AA:** todo texto y enlace debe tener ratio ≥ 4.5:1 en claro y oscuro (`designTokens.test.mjs`).
- **Impresión (`@media print`):** limpia fondos a blanco, oculta navegación/botones/decoraciones y evita cortar tarjetas entre páginas (permite exportar PDF desde el navegador).
- **Compatibilidad CSP:** cero scripts inline, cero `onclick=`, cero `style="..."` inline. Compatible con `default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; object-src 'none'`.

---

## 5. Recetas exactas de edición (plantillas canónicas copiables)

> Estas plantillas son la **única fuente de verdad** y **ya incluyen `data-i18n`**. Cópialas desde aquí.
>
> **Regla de oro bilingüe ES + EN:**
> 1. En `index.html`, elemento con `data-i18n="clave"` (solo texto) o `data-i18n-aria="clave"` (`aria-label`).
> 2. En `js/translations.js`, añade `"clave"` en el mapa **`es`** y en el mapa **`en`**, con **texto plano** (sin `<b>`, `<strong>`, `<br>` ni ningún tag HTML).
>
> **Lo que los tests (`i18n.test.mjs` y `consistency.test.mjs`) bloquean en CI:**
> - Clave presente en `es` pero ausente en `en` (o viceversa).
> - Clave del HTML que falte en el diccionario, o clave del diccionario **huérfana** (no usada en `index.html`). Excepciones permitidas porque las usa JS directamente: `meta.title`, `meta.description`, `ui.menuOpen`, `ui.menuClose`.
> - Valores vacíos o con etiquetas HTML.
> - `.innerHTML` en el código de `js/i18n.js` o `js/main.js` (los comentarios explicativos se ignoran en el test).
> - **Desincronía del español inicial:** en todo elemento hoja simple `<tag data-i18n="clave">...</tag>` (sin etiquetas hijas), el texto dentro del HTML debe ser **exactamente** `dict.es[clave]` (salvo espacios múltiples y `&amp;`). Para negritas o partes en otro idioma dentro de un párrafo, divide en spans hermanos cada uno con su `data-i18n` (ejemplo real: `about.p1a`, `about.name` en `<strong>`, `about.p1b`, `about.locBold` en `<strong>`, etc.). Así alternar ES→EN→ES devuelve exactamente el texto original.
> - **Atributos que reconoce `js/i18n.js` (no inventes otros sin extender script y tests):** `data-i18n` (`textContent`) y `data-i18n-aria` (`aria-label`). Además actualiza `meta.title`, `meta.description`, botones de idioma y rótulos móviles `ui.menuOpen`/`ui.menuClose` mediante `data-label-open`/`data-label-closed`.
> - **Valores idénticos en ES y EN** (URLs, correo, GitHub, nombres propios de tecnologías como `React` o `Laravel`, `Plan`, `Design`, `Develop`, `Launch`, `JOHAN LOPEZ`) van directos en el HTML **sin `data-i18n`**.

### 5.1 Añadir una tarjeta de proyecto (sin líneas)

Pega dentro de `<div class="projects-grid">` en `index.html` (sustituye `p7` por el siguiente número libre, p. ej. `p7` si hoy existen `p1`–`p6`), verifica URLs con HTTP 200 y añade las claves en `es` y `en`:

```html
<article class="project-card">
  <div class="project-head-row">
    <span class="project-badge" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 21h8M12 18v3"/></svg>
    </span>
    <span class="project-year" data-i18n="p7.year">2026</span>
  </div>
  <h3 class="project-title" data-i18n="p7.title">Nombre real del proyecto</h3>
  <p class="project-desc" data-i18n="p7.desc">Descripción concreta del problema y la solución en español.</p>
  <ul class="tag-list project-tags">
    <li><span class="tag">React</span></li>
    <li><span class="tag">TypeScript</span></li>
    <li><span class="tag">Laravel</span></li>
  </ul>
  <div class="project-links">
    <a class="project-link project-link--code" href="https://github.com/johanUtm04/REPO_REAL" target="_blank" rel="noopener noreferrer">
      <span data-i18n="link.code">Código</span> <span class="arrow" aria-hidden="true">↗</span>
    </a>
    <a class="project-link project-link--demo" href="https://URL_DEMO_VERIFICADA" target="_blank" rel="noopener noreferrer">
      <span data-i18n="link.demo">Ver demo</span> <span class="arrow" aria-hidden="true">↗</span>
    </a>
  </div>
</article>
```

- Claves nuevas en `js/translations.js` (`es` y `en`): **`p7.year`**, **`p7.title`**, **`p7.desc`** (asegúrate de poner el texto español del diccionario en el HTML inicial). `link.code` y `link.demo` **ya existen** — reutilízalos en cada tarjeta sin duplicarlos en el diccionario.
- Si no hay demo activa HTTP 200, omite el segundo `<a>` (`project-link--demo`) y deja solo `Código`. Para destacar una tarjeta usa `class="project-card project-card--featured"` (sin añadir barras ni bordes).

### 5.2 Añadir Experiencia o Formación (`timeline-item`)

Pega en el `<ol class="timeline">` correspondiente (prefijos libres: `exp4` para experiencia, `edu3` para formación) y añade sus **4 claves** (`period`, `title`, `place`, `text`) en `es` y `en`:

```html
<li class="timeline-item">
  <span class="timeline-period" data-i18n="exp4.period">2025 — 2026</span>
  <div class="timeline-body">
    <h4 data-i18n="exp4.title">Rol · Proyecto / Institución</h4>
    <p class="timeline-place" data-i18n="exp4.place">Contexto · Ciudad</p>
    <p data-i18n="exp4.text">Logro concreto real con tecnologías que Johan usó.</p>
  </div>
</li>
```

Notas:
- Para no romper la regla de texto inicial ES, puedes editar el texto en español en `js/translations.js` y **copiar exactamente ese mismo string** dentro de las etiquetas en `index.html` (o sincronizar con script leyendo `JL_TRANSLATIONS.es`). Los `<span class="timeline-period">` usan líneas punteadas/puntos solo de la línea de tiempo (`timeline-body`), que es intencional y NO es una tarjeta (no quitar salvo pedido de Johan).
- Para Formación nunca inventes títulos universitarios, fechas ni instituciones (la carrera real confirmada ya está en `edu1`).

### 5.3 Añadir Conocimientos

- Nombre propio de tecnología (`React`, `Docker`, `PostgreSQL`): `<li><span class="tag">Nombre</span></li>` (sin `data-i18n`).
- Etiqueta traducible: `<li><span class="tag" data-i18n="tag.nueva">Español</span></li>` + entrada `"tag.nueva"` en `es` y `en` (si el español tiene tilde, escribe el texto exacto del diccionario).
- Máximo ~8 etiquetas por grupo para mantener tarjetas limpias. Solo tecnologías que Johan realmente domina.
- Grupo nuevo: `<article class="skill-group">` con `.skill-icon` dentro de `<span aria-hidden="true">` (sin borde) y título `<span data-i18n="sk5.title">...</span>` agregando `sk5.title` en ambos idiomas.

### 5.4 Cambiar colores o fondos de tarjetas sin perder contraste

1. Edita variables en el primer `:root` (claro) **y** en el `:root` de `@media (prefers-color-scheme: dark)` (oscuro) — si tocas fondos de tarjetas actualiza también `@media print` para mantener impresión blanca.
2. Orden de bloques `:root` que esperan los tests: `[0]` base claro, `[1]` oscuro (`prefers-color-scheme`), `[2]` impresión.
3. Corre `cmd /c "npm test"`. Si un cambio baja contraste por debajo de **4.5:1**, `designTokens.test.mjs` te dice exactamente qué variables (`fg`/`bg`) fallaron. Corrige el hex — nunca borres el test.
4. Si Johan pide un cambio de marca completo que ya no use los azules del banner, actualiza también `designTokens.test.mjs` (test de paleta de marca) y la Sección 4 aquí.

### 5.5 Cambiar o revertir los contactos reales autorizados (política unificada)

- **Estado actual:** los 5 canales en `#contacto` (`<ul class="channel-list">`) ya tienen los **datos reales autorizados por Johan**: Teléfono, Correo, LinkedIn (con logo), GitHub y Ubicación, todos con su icono en círculo azul (`.channel-icon`). `config/contact-policy.json` está en `true`. Los valores de contacto (número, correo, URLs) van **sin `data-i18n`**; los rótulos usan `ch.phone`, `ch.email`, `ch.linkedin`, `ch.loc` (ya en `es` y `en`).
- **Revertir a modo privado (solo si Johan lo pide):**
  1. Reemplaza en `index.html` correo real por `correo@ejemplo.com` (`mailto:correo@ejemplo.com`), quita los `<li>` de Teléfono y LinkedIn (dejando Correo, GitHub y Ubicación).
  2. Quita las claves `ch.phone` y `ch.linkedin` de **ambos** mapas (`es` y `en`) en `js/translations.js` (para que el test de cobertura i18n no detecte claves huérfanas).
  3. Pon `"allowRealPersonalContact": false` en `config/contact-policy.json` y corre `cmd /c "npm run verify && npm test"`.
- **Tests que protegen el estado actual:** `tests/consistency.test.mjs` verifica que están presentes el correo real, teléfono (`tel:+524435817229`) y URL exacta de LinkedIn, y que NO vuelva a aparecer `correo@ejemplo.com` mientras la política sea `true`.


### 5.6 Foto de perfil (opcional) — CV DESCARTADO

- **CV en PDF: DESCARTADO por Johan.** No agregues `assets/cv.pdf`, no pongas botón de descarga de CV y no se lo ofrezcas proactivamente. Existe un test bloqueante en `tests/consistency.test.mjs` que **falla CI si `index.html` menciona `assets/cv.pdf`**.
- **Foto (solo si Johan la pide):** guarda archivo optimizado local en `assets/img/` (WebP ligero, ruta relativa `assets/img/foto.webp`), nunca URLs externas que caducan. Toda `<img>` lleva `alt` estático descriptivo (texto plano — el verificador exige atributo `alt`). Verifica con `npm run verify` que la ruta exista en disco y con capturas Chrome que no rompe la cuadrícula.

---

## 6. Qué hacen los escudos automáticos

### `npm run verify` → `node scripts/verify-html.mjs`
Sin dependencias. Falla (exit code 1) si detecta:
- Placeholders (`[Apellido]`, `tu-usuario`, `example.com`...) fuera de comentarios `<!-- ... -->`.
- Menciones a `referencia-local/` o filtrado de contactos personales reales no permitidos por `config/contact-policy.json`.
- `href` vacío/`#`, `http://` inseguro, `target="_blank"` sin `noopener noreferrer`, anclas internas rotas, IDs duplicados.
- Archivos locales inexistentes en `src`/`href` (resueltos relativos a raíz del repo), imágenes sin `alt` ni SVGs accesibles.
- **`<script>` sin `src`** (scripts inline prohibidos por seguridad/CSP).
- CSS con llaves desbalanceadas, variables requeridas ausentes o `url(...)` locales inexistentes en disco (rutas en `url()` relativas a la carpeta `css/`).

### `npm test` → `node --test`
Ejecuta **30 tests** en 4 archivos (`tests/htmlIntegrity.test.mjs`, `designTokens.test.mjs`, `i18n.test.mjs`, `consistency.test.mjs`) en ~0.15–0.25 s. No usa `node_modules`. Nunca desactives estos checks ni los relajes sin permiso expreso de Johan.

---

## 7. CI en GitHub Actions (`Portfolio CI`) y acceso a la API

Workflow: `.github/workflows/portfolio-ci.yml` (nombre: **`Portfolio CI`**).
- **Se dispara en:** `pull_request` a `main` (cualquier rama), `push` a ramas `feat/**`, `fix/**`, `chore/**` y `workflow_dispatch`.
- **Check / job name:** **`Static Integrity & Tests (Node 22)`**.
- **Pasos:** checkout y setup-node **fijados por SHA** (seguridad de cadena de suministro igual que Corporación Azul), `node scripts/verify-html.mjs`, `node --test` y bloqueo a `referencia-local/` en Git.
- **No corre `npm ci`** (0 dependencias): tarda ~10–20 segundos en verde.
- Contexto útil para Branch Protection futuro en `main` (solo si Johan la pide): check name `Static Integrity & Tests (Node 22)`. Puedes configurarlo con API (`PUT /repos/.../branches/main/protection`) **solo con permiso expreso de Johan**.

### 7.1 Helper Node para GitHub API con token en memoria (GCM)

Crea un archivo temporal en `C:\Users\Usuario\AppData\Local\Temp\opencode\gh.mjs` con este contenido y ejecútalo con `node <ruta> [SHA] [rama]` para esperar CI, o impórtalo/reutiliza `gh()` dentro de tu script temporal para abrir PRs, mergear o consultar Pages. **Nunca guardes este helper dentro del repo ni imprimas `token`:**

```javascript
import { execFileSync } from 'node:child_process'

const GCM = 'C:/laragon/bin/git/mingw64/bin/git-credential-manager.exe'
const raw = execFileSync('git', ['-c', 'credential.helper=', '-c', 'credential.helper=' + GCM, 'credential', 'fill'], {
  input: 'protocol=https\nhost=github.com\n\n',
  encoding: 'utf8',
})
const token = raw.split(/\r?\n/).find(l => l.startsWith('password='))?.slice('password='.length)
if (!token) throw new Error('GCM no devolvió token')

const BASE = 'https://api.github.com/repos/johanUtm04/portfolio'
export async function gh(path, method = 'GET', body) {
  const res = await fetch(BASE + path, {
    method,
    headers: {
      Authorization: 'Bearer ' + token,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  })
  const data = await res.json().catch(() => null)
  return { status: res.status, data }
}

if (process.argv[2] && process.argv[3]) {
  const SHA = process.argv[2]
  const branch = process.argv[3]
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
  for (let i = 0; i < 50; i++) {
    const { data } = await gh('/actions/runs?branch=' + encodeURIComponent(branch) + '&per_page=10')
    const run = (data?.workflow_runs || []).find((r) => r.head_sha === SHA)
    if (run && run.status === 'completed') {
      console.log(JSON.stringify({ id: run.id, url: run.html_url, conclusion: run.conclusion }))
      process.exit(run.conclusion === 'success' ? 0 : 1)
    }
    await sleep(5000)
  }
}
```

---

## 8. Publicación en internet (GitHub Pages / Netlify) — estado y procedimiento

**Estado actual (publicado por confirmación de Johan):**
GitHub Pages está **ACTIVO** con fuente en la rama **`feat/portfolio-redesign`** (carpeta `/ (root)`, archivo `.nojekyll` presente). URL pública: **`https://johanutm04.github.io/portfolio/`**.

### Reglas mientras Pages apunte a `feat/portfolio-redesign`
1. **Cada push a `feat/portfolio-redesign` publica en vivo automáticamente en 1–2 min.** Por eso: nunca pushees a esa rama sin haber corrido `cmd /c "npm run verify && npm test"` en verde y verificado visualmente en Chrome.
2. La configuración de contacto actual se mantiene (datos reales autorizados de Johan: teléfono, correo y LinkedIn, con `config/contact-policy.json` en `true`) salvo que Johan ordene cambiarla.
3. Para vigilar builds de Pages desde GitHub API:
   - `gh('/pages')` → estado de configuración (`source.branch`, `html_url`, `status`).
   - `gh('/pages/builds/latest')` → `status` (`building`/`queued` → `built`; si `errored` revisa `error.message`).
   - Además corre el workflow automático de GitHub (`actions/runs` de nombre tipo `pages build and deployment`).
4. **Verificación en vivo obligatoria tras cada publicación:** comprobar con `fetch`/`curl.exe` (sin caché) HTTP 200 en `https://johanutm04.github.io/portfolio/`, `.../css/styles.css`, `.../js/translations.js`, `.../assets/jl-watermark.svg`, y abrir la URL en Chrome headless verificando carga de estilos, switch ES↔EN, 6 proyectos, watermarks `JL`, cero errores JS y ausencia de datos reales no autorizados.

### Si Johan pide mover la fuente de Pages a `main` (procedimiento futuro, con permiso)
1. Preguntar/verificar si saldrá con correo de prueba o si autorizó contactos reales (Sección 5.5).
2. Abrir PR de `feat/portfolio-redesign` → `main` (incluye `.nojekyll` en el mismo PR), exigir CI `success` y `mergeable_state === "clean"` y mergear **solo con permiso explícito** (`gh('/pulls/' + n + '/merge', 'PUT', { merge_method: 'merge' })`).
3. Cambiar fuente de Pages a `main` con permiso: `gh('/pages', 'PUT', { source: { branch: 'main', path: '/' } })` (o `POST /pages` si no existiera). A partir de ahí, cada merge a `main` publicará en vivo.

Alternativas: **Netlify / Vercel** (sin comando de build, carpeta de publicación raíz `.`, permite cabeceras de seguridad CSP fáciles). Pide permiso antes de conectar cuentas externas.

## 9. Entorno local de esta PC (Windows + Laragon) — trucos y trampas conocidas

- **PowerShell y `npm`:** usa `cmd /c "npm run verify && npm test"`. Nunca intentes `npm install` (no hay dependencias).
- **Node:** `v22.24.0` (`node --test` nativo, `fetch` y `WebSocket` nativos para CDP y GitHub API).
- **Git push con GCM:** siempre usa el reset `-c "credential.helper="` seguido del path de GCM (Sección Bloque de Arranque paso 7). Sin eso Laragon abre `helper-selector` o falla con `could not read Username`.
- **Codificación de archivos — lección importante:**
  - La herramienta `write` escribe **UTF-8 limpio** directamente: úsala para crear/editar archivos con acentos (`á é í ó ú ñ`).
  - En PowerShell 5.1, `Get-Content`/`Select-String` **sin `-Encoding UTF8`** muestran acentos como caracteres de reemplazo (`U+FFFD`) aunque el archivo esté bien en UTF-8. Para revisar texto con acentos desde consola, lee con Node (`fs.readFileSync(ruta, 'utf8')`) o pasa `-Encoding UTF8`.
  - Evita meter literales con tildes dentro de here-strings `Set-Content` de PowerShell para generar scripts `.mjs`: pueden llegar con codificación ANSI y hacer fallar comparaciones. Escribe scripts con `write` o usa anclas ASCII.
- **Scripts y capturas temporales:** siempre en `C:\Users\Usuario\AppData\Local\Temp\opencode\` (fuera del repo).
- **Chrome headless en esta PC:** `C:\Program Files\Google\Chrome\Application\chrome.exe`. Mata el proceso del Chrome de prueba al terminar (`proc.kill()` y `taskkill /F /T /PID ...`) para no dejar perfiles colgados.

### Errores que ya se cometieron y NO debes repetir
1. **Div invisible dentro de CSS Grid:** un `<div class="contact-geo">` sin `position: absolute` dentro de `.contact-panel` (`display: grid`) ocupó la primera celda del grid y descuadró todo Contacto. Por eso `.contact-geo` y `.hero-geo` son decorativos en capa `position: absolute` fuera del flujo de grid. Nunca metas wrappers decorativos sin posicionar dentro de grids.
2. **Conflicto de idioma en el botón móvil:** `js/main.js` original ponía `"Cerrar"`/`"Menú"` fijos en español. Por eso se cambió a leer `data-label-open`/`data-label-closed` que actualiza `i18n.js`. No vuelvas a hardcodear español en `main.js`.
3. **`innerHTML` en comentarios:** un test que busca `includes('innerHTML')` sobre el código crudo da falso positivo por comentarios que explican la regla. El test ya quita comentarios JS y busca `.innerHTML` (propiedad real). Mantenlo así.
4. **Misma variable CSS mal usada en fixtures de tests:** al probar `verifyProjectFiles` para reglas HTML de privacidad, pasa el `styles.css` **real** en `css` (un mini-CSS de mentira sin variables requeridas hace que el check de CSS falle y oculte lo que quieres probar en HTML).
5. **Enlaces de demos viejas:** nunca reutilices `homepage` de GitHub sin probarla (`utmecoscan.vercel.app` daba 404). Verifica siempre HTTP 200.
6. **Nunca pases código JS multilínea como argumento a `node -e "..."` desde PowerShell** (PowerShell aplasta saltos de línea y comillas y el script resultante hace cosas raras sin avisar). Escribe los scripts en archivos `.mjs` con la herramienta `write` en `Temp\opencode\` y ejecuta `node <ruta-del-archivo>`.

---

## 10. Estado actual confirmado y decisiones de Johan (no adivinar ni re-preguntar)

**Datos personales y profesionales confirmados por Johan (fuente de verdad):**
- Nombre/marca: **Johan Lopez** (`JOHAN LOPEZ SOFTWARE`), **Morelia, México**, GitHub **`https://github.com/johanUtm04`**.
- **Título profesional (YA TITULADO — NO es estudiante de la carrera):** **Ingeniero en Sistemas** — **Licenciatura en Ingeniería en Desarrollo y Gestión de Software**, obtenida en la **Universidad Tecnológica de Morelia (UTM)** (nombre oficial verificado en SEP/ut-morelia.edu.mx: *Universidad **Tecnológica** de Morelia*, NO "Técnica"). Bloques UI:
  - `edu1` (Formación 1): `period` = `"Título obtenido"` / `"Degree Earned"`, `title` = `"Licenciatura en Ingeniería en Desarrollo y Gestión de Software"` (EN `"Bachelor's Degree in Software Development and Management Engineering"`), `place` = universidad UTM.
  - `hero.role` = `Ingeniero en Sistemas · Desarrollador web full-stack` (EN `Systems Engineer · Full-Stack Web Developer`); `fact.spec` / `fact.specVal` = `Título profesional` / `Ingeniero en Sistemas`.
- **Lo que SÍ está en curso — Inglés los sábados en la UTM:** Johan **está estudiando inglés los sábados en la misma Universidad Tecnológica de Morelia (UTM)**, nivel **Intermedio 3** dentro de la escala oficial que él indicó: **Principiante 1, 2 y 3; Intermedio 1, 2 y 3; Avanzado 1, 2 y 3**.
  - `edu2` (Formación 2): `period` = `"En curso · Sábados"` / `"In Progress · Saturdays"`, `title` = `"Curso de Inglés · Nivel Intermedio 3"` (EN `"English Course · Intermediate Level 3"`), `text` explica su nivel y la escala UTM.
  - `fact.langsVal` (tarjeta Idiomas) = `"Español · Inglés Intermedio 3"` (EN `"Spanish · English (Intermediate 3)"`). Nota de contexto: antes Johan mencionó "Inglés B2" y luego aclaró con precisión que su nivel en UTM es Intermedio 3 y su estructura de niveles. Dejamos el nivel oficial UTM `Intermedio 3`; **solo** agregar "(B2)" adicional si Johan lo pide.
  - `edu3` (Formación 3): formación continua autodidacta en desarrollo full-stack (conservada como tercer bloque).
- **Tests que protegen este estado (`tests/consistency.test.mjs`):** bloquean decir que cursa la carrera de ingeniería ("actualmente curso la carrera", "estudiante en la Universidad", "current student", etc.), bloquean el nombre incorrecto "Universidad Técnica de Morelia", exigen Inglés Intermedio 3 en `edu2` con sábados y bloquean `cv.pdf`. Permiten y requieren el curso de inglés en curso.
- **Idiomas y nivel:** `Español · Inglés Intermedio 3`.
- **6 proyectos reales** (enlaces verificados HTTP 200): Corporación Azul Platform (con demo), Gestión de Activos PIHCSA (repo), Guadalajara Race (con demo), SmartMatch Analytics (repo), UTM ECOSCAN (solo repo por demo 404), VetFormat IMPA (repo).
- **Experiencia profesional:** 3 bloques reales basados en proyectos (Corporación Azul sep. 2026–actual, PIHCSA nov. 2025–ago. 2026, VetFormat IMPA ago.–oct. 2025) bajo título neutral "Experiencia y proyectos profesionales".

**Decisiones firmes de diseño y privacidad ya confirmadas (no re-preguntar):**
- Identidad del banner LinkedIn (`#286cb0`, `#4c88f0`, `#04142c`), fuente normal del sistema, **tarjetas sin líneas** con degradados azules y **marca de agua `JL`** en sus 4 puntos.
- **Switch bilingüe `ES | EN`** en header.
- **CV en PDF: DESCARTADO** (bloqueado por test).
- **Contactos personales REALES publicados con permiso de Johan** (`config/contact-policy.json` en `true`): Teléfono `+52 443 581 7229` (`tel:+524435817229`), correo `johanlopezrey1@gmail.com`, LinkedIn `https://www.linkedin.com/in/johan-jael-lopez-reyes-developerbackend` (con logo `in`), GitHub `https://github.com/johanUtm04` y Ubicación `Morelia, México` (5 canales en círculos azules).
- **`referencia-local/` privada** fuera de Git (banner original con datos reales).

**Únicos pendientes opcionales que dependen de Johan (solo actuar si él los pide):**
- Mostrar "B2" junto a Intermedio 3 si lo desea, o poner año/fecha de titulación en `edu1.period` en vez de `Título obtenido` (siempre en `es` y `en` sincronizado).
- Confirmar modalidad de experiencia (empleo formal / prácticas / freelance) o dar URL exacta de LinkedIn.
- Orden de abrir PR `feat/portfolio-redesign` → `main` y mergear a `main`, y (opcional) mover fuente de GitHub Pages (ya publicado desde `feat/portfolio-redesign` en `https://johanutm04.github.io/portfolio/`) hacia `main` — cada puerta con permiso explícito (Sección 8).
