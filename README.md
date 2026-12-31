# Portafolio de Johan Lopez · Software

Portafolio web personal de **Johan Lopez** — **Ingeniero en Sistemas** y desarrollador web full-stack en Morelia, México, titulado en la **Licenciatura en Ingeniería en Desarrollo y Gestión de Software** por la **Universidad Tecnológica de Morelia (UTM)**. Actualmente estudia **inglés (nivel Intermedio 3)** los **sábados** en la misma UTM.

Hecho a mano con **HTML, CSS y JavaScript puros**: sin frameworks, sin dependencias y sin paso de compilación.

- **Identidad visual:** tomada del banner de LinkedIn de Johan (azul acero `#286cb0`, azul vivo `#4c88f0`, tinta `#04142c`, logo monitor con nodos, cintas diagonales, flujo `Plan → Design → Develop → Launch`), con fuente normal del sistema, tarjetas sin líneas basadas en degradados azules suaves y su marca de agua **`JL`** en puntos concretos.
- **Bilingüe ES / EN:** selector fino `ES | EN` en el encabezado (visible en escritorio y móvil) que recuerda la elección del visitante.

## Cómo verlo en local

Con Laragon iniciado:

- <http://localhost/johanPortfolio/>
- <http://johanportfolio.test> (si Laragon creó el host automáticamente)

O haz **doble clic en `index.html`** (`file://`): funciona completo (incluido el cambio ES↔EN) sin servidor.

## Estructura del proyecto

```text
johanPortfolio/
├── index.html                     ← Estructura semántica y textos iniciales (data-i18n)
├── css/
│   └── styles.css                 ← Estilos, tarjetas sin líneas, watermarks JL, modo oscuro e impresión
├── js/
│   ├── translations.js            ← Diccionario bilingüe ES / EN (texto plano)
│   ├── i18n.js                    ← Selector ES | EN (solo textContent, localStorage)
│   └── main.js                    ← Menú móvil bilingüe, año automático y scroll-spy
├── assets/
│   ├── favicon.svg                ← Icono de pestaña (monitor con nodos azul)
│   └── jl-watermark.svg           ← Monograma vectorial JL para marcas de agua
├── config/
│   └── contact-policy.json        ← Política única para permitir/bloquear contactos reales
├── scripts/
│   ├── verify-html.mjs            ← Verificador de integridad HTML/CSS (sin dependencias)
│   └── lib/
│       ├── checks.mjs             ← Reglas puras de validación
│       └── contrast.mjs           ← Cálculo de contraste WCAG AA
├── tests/
│   ├── htmlIntegrity.test.mjs     ← Enlaces, privacidad, scripts inline y url() CSS
│   ├── designTokens.test.mjs      ← Contraste WCAG y paleta del banner
│   ├── i18n.test.mjs              ← Paridad ES/EN, cobertura de claves y anti-XSS
│   └── consistency.test.mjs       ← Política de privacidad, sincronía ES, grado titulado y datos confirmados
├── .github/workflows/
│   └── portfolio-ci.yml           ← CI bloqueante en GitHub Actions (Portfolio CI)
├── package.json                   ← Solo scripts (0 dependencias: no requiere npm install)
├── AGENTS.md                      ← Manual y Playbook maestro para agentes de IA (léelo primero)
└── README.md                      ← Esta guía humana
```

## Verificación y tests automáticos (sin instalar nada)

Con Node 22 se corre **30 tests** + verificador **sin `npm install`**:

```powershell
cmd /c "npm run verify"
cmd /c "npm test"
```

(o directo con `node scripts/verify-html.mjs` y `node --test`).

Qué protegen automáticamente:
- Cero placeholders de plantilla (`[...]`, `tu-usuario`...), cero scripts inline (`<script>` sin `src`) y cero `.innerHTML` en JS del sitio.
- Enlaces `https://` seguros (`noopener noreferrer` en pestaña nueva), anclas válidas, IDs únicos y archivos locales existentes (tanto en HTML como en `url()` de CSS).
- **Contraste WCAG AA (≥ 4.5:1)** en tema claro y oscuro.
- **Bilingüe ES/EN consistente:** paridad de claves entre `es` y `en`, cobertura exacta con el HTML sin claves huérfanas y texto inicial en español sincronizado con el diccionario.
- **Privacidad:** contactos personales bloqueados por defecto según `config/contact-policy.json`, datos de terceros siempre bloqueados, CV descartado y carpeta privada `referencia-local/` fuera de Git y de CI.
- **Datos personales correctos:** grado titulado (no estudiante de carrera), nombre oficial UTM, curso de inglés Intermedio 3 sábados.

## Cómo editar contenido y estilos

1. **Textos bilingües:** edita `index.html` con `data-i18n` y actualiza **ambos mapas `es` y `en`** en `js/translations.js` con texto plano (ver recetas y plantillas completas en `AGENTS.md` → Sección 5).
2. **Agregar proyectos / experiencia / conocimientos:** usa las plantillas canónicas de `AGENTS.md` → Sección 5.1–5.3. Solo enlaces externos verificados HTTP 200 y botón `Ver demo` únicamente si la demo responde.
3. **Tarjetas y marcas de agua `JL`:** las tarjetas usan degradados (`--card-grad-from/to`, `--card-shadow`) sin filetes ni líneas divisorias. La marca de agua `JL` (`assets/jl-watermark.svg`) está solo en 4 puntos documentados en `AGENTS.md` → Sección 4.
4. **Colores:** cambia variables en `:root` claro y oscuro en `css/styles.css` y corre `npm test` para validar contraste WCAG AA.
5. **Contacto:** el correo y URL de GitHub van directos en `index.html` sin `data-i18n`; los rótulos se traducen con `ch.email`, `ch.loc`, etc.

## Privacidad y producción (`config/contact-policy.json`)

**Estado actual (autorizado por Johan):** el portafolio publica **sus datos reales de contacto** con `config/contact-policy.json` en `"allowRealPersonalContact": true`. Los 5 canales en `#contacto` (con logo en círculo azul como GitHub) son: **Teléfono** (`+52 443 581 7229`), **Correo electrónico** (`johanlopezrey1@gmail.com`), **LinkedIn** (`https://www.linkedin.com/in/johan-jael-lopez-reyes-developerbackend`), **GitHub** (`github.com/johanUtm04`) y **Ubicación** (`Morelia, México`). Verificador, tests y CI respetan automáticamente la bandera.

Para volver a modo privado (solo si Johan lo pide): sigue `AGENTS.md` → Sección 5.5 (revertir valores a placeholders, quitar claves `ch.phone`/`ch.linkedin` en ambos idiomas y poner `"allowRealPersonalContact": false`).

> **Nota sobre `referencia-local/`:** carpeta exclusivamente local (excluida en `.git/info/exclude` y bloqueada por verificador y CI) que guarda el banner original de referencia. Nunca la subas a Git ni la enlaces en el HTML.

## Flujo de trabajo y publicación para el próximo agente de IA

Lee **`AGENTS.md`** empezando por la sección **`⚡ BLOQUE DE ARRANQUE — LEER PRIMERO`** (al principio del documento). Contiene:
- El **Playbook de 10 pasos (0 → 9)** desde recibir el pedido hasta commit, push con Git Credential Manager y espera de GitHub Actions en verde.
- Los snippets exactos para esta PC (PowerShell de Laragon, Node 22, GCM y GitHub API con token en memoria sin imprimirlo, Chrome headless CDP para verificación visual y funcional).
- Las puertas de permiso para abrir PR a `main`, mergear y activar **GitHub Pages** (`https://johanutm04.github.io/portfolio/`, procedimiento completo en `AGENTS.md` → Sección 8).
- Las trampas ya resueltas para no repetirlas.

## Datos confirmados y estado actual

- **Nombre / marca:** Johan Lopez · `JOHAN LOPEZ SOFTWARE` — Morelia, México.
- **Título profesional (titulado):** **Ingeniero en Sistemas** — **Licenciatura en Ingeniería en Desarrollo y Gestión de Software**, Universidad Tecnológica de Morelia (UTM).
- **En curso (solo inglés):** **Inglés nivel Intermedio 3** los **sábados** en la UTM (escala UTM: Principiante 1–3, Intermedio 1–3, Avanzado 1–3).
- **Idiomas mostrados:** `Español · Inglés Intermedio 3`.
- **CV en PDF:** **descartado por el autor** (no agregar; bloqueado por test).
- **Contactos públicos (autorizados por Johan):** Teléfono `+52 443 581 7229`, correo `johanlopezrey1@gmail.com`, LinkedIn (`linkedin.com/in/johan-jael-lopez-reyes-developerbackend`), GitHub (`github.com/johanUtm04`) y Ubicación (`Morelia, México`), cada uno con su icono en círculo azul.
- **En vivo (GitHub Pages):** publicado desde la rama `feat/portfolio-redesign` en **https://johanutm04.github.io/portfolio/** (con `.nojekyll`; cada push a esa rama actualiza el sitio en 1–2 min). `main` sigue en su commit original hasta que Johan autorice PR y merge.

Datos opcionales que Johan podría aportar más adelante si desea: mostrar equivalencia B2 junto a Intermedio 3, fecha de titulación en vez de "Título obtenido", modalidad laboral de proyectos (empleo formal/prácticas/freelance), o su URL exacta de LinkedIn.
