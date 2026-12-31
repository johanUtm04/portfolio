# Portafolio de Johan

Sitio web personal para presentar **trayectoria, proyectos y conocimientos**.
Está hecho a mano con **HTML, CSS y un poco de JavaScript**: sin frameworks,
sin instalación de dependencias y sin paso de compilación.

## Cómo verlo

Con Laragon iniciado, abre una de estas direcciones:

- <http://localhost/johanPortfolio/>
- <http://johanportfolio.test> (si Laragon creó el host automáticamente)

También puedes hacer doble clic en `index.html` y abrirlo directamente en el
navegador; no usa funciones que requieran un servidor.

## Estructura de archivos

```
johanPortfolio/
├── index.html          ← Todo el contenido y la estructura
├── css/
│   └── styles.css      ← Todos los estilos (colores al inicio)
├── js/
│   └── main.js         ← Menú móvil, año automático y sección activa
├── assets/
│   └── favicon.svg     ← Icono de la pestaña (la "J")
└── README.md
```

## Cómo actualizar el contenido

Todo el contenido visible está en `index.html`. Busca los corchetes `[...]`:
esos son los textos de ejemplo que debes reemplazar.

1. **Datos personales**: nombre, título, presentación, ubicación, idiomas y
   contacto están en las secciones `#inicio`, `#trayectoria` y `#contacto`.
2. **Experiencia y formación**: cada `<li class="timeline-item">` es un
   elemento de la línea de tiempo. Copia y pega uno para añadir más.
3. **Conocimientos**: cada etiqueta es
   `<li><span class="tag">Tecnología</span></li>`. Copia un
   `<article class="skill-group">` completo para crear un grupo nuevo.
4. **Proyectos**: dentro de `#proyectos` hay un bloque de comentario con la
   **plantilla copiable** de `<article class="project-card">`. Copia ese
   bloque, pégalo fuera del comentario y rellena los datos. Si un proyecto no
   tiene demo o repositorio, simplemente borra ese enlace.
5. **Enlaces de contacto**: cambia los `href` de correo, GitHub y LinkedIn.
   Elimina los `<li>` de los canales que Johan no use.
6. **CV en PDF (opcional)**: guarda el archivo como `assets/cv.pdf` y
   descomenta el botón de descarga en la sección de inicio (está entre
   comentarios `<!-- ... -->`).
7. **Foto de perfil (opcional)**: guarda una imagen en `assets/img/` y
   agrégala en el hero. Si quieres, se puede integrar sin romper el diseño.

## Cómo cambiar los colores

En `css/styles.css`, al inicio, están las variables `:root`. Por ejemplo, para
cambiar el color de acento (ahora verde):

```css
--accent: #0e6b4c;        /* color principal */
--accent-strong: #0a523a; /* color al pasar el cursor */
```

El modo oscuro se adapta solo con la preferencia del sistema
(`prefers-color-scheme`); sus variables están en el bloque
`@media (prefers-color-scheme: dark)`.

## Cómo publicar

Al ser archivos estáticos, se puede subir la carpeta tal cual a:

- **GitHub Pages**, **Netlify** o **Vercel**: arrastra la carpeta o conecta el
  repositorio (no hace falta comando de build; publica la raíz).
- **Hosting compartido / cPanel**: sube el contenido a `public_html/`.

## Checklist de información real (para reemplazar los ejemplos)

- [ ] Nombre completo y título profesional
- [ ] Presentación corta (2–3 líneas concretas)
- [ ] Ciudad/país, años de experiencia, idiomas, modalidad de trabajo
- [ ] Experiencia: cargo, empresa, fechas, logros con datos
- [ ] Formación: título, institución, fechas, certificaciones
- [ ] Lista real de conocimientos (¡solo lo que domine!)
- [ ] Proyectos: nombre, año, descripción, tecnologías, enlaces a código/demo
- [ ] Correo, GitHub, LinkedIn y otros canales
- [ ] (Opcional) CV en PDF y foto

> Nota: las tecnologías PHP, MySQL y WordPress se incluyeron como ejemplo
> porque en `C:\laragon\www` hay proyectos con ese stack. Ajústalas a los
> conocimientos reales de Johan.
