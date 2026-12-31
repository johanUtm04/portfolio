/* Diccionario bilingüe ES / EN del portafolio de Johan Lopez.
 * Archivo clásico (sin export/import ES) para funcionar también con file:// (doble clic).
 * REGLA DE BLINDAJE:
 * - Toda clave de `es` debe existir exactamente igual en `en` (hay test de paridad en CI).
 * - Los valores se aplican SOLO mediante textContent (nunca HTML), así que no pongas etiquetas HTML aquí.
 * - meta.* y ui.menuOpen/menuClose se usan desde JavaScript (título, meta, rótulo de menú móvil);
 *   el resto de claves debe estar referenciada por data-i18n o data-i18n-aria en index.html.
 */
(function (root) {
  "use strict";

  root.JL_TRANSLATIONS = {
    es: {
      "meta.title": "Johan Lopez · Ingeniero en Sistemas",
      "meta.description":
        "Johan Lopez, Ingeniero en Sistemas y desarrollador web full-stack en Morelia. Titulado en Ingeniería en Desarrollo y Gestión de Software (Universidad Tecnológica de Morelia, UTM). Proyectos con React, TypeScript y Laravel.",

      "a11y.skip": "Saltar al contenido",
      "a11y.nav": "Navegación principal",
      "a11y.langGroup": "Idioma del sitio",
      "a11y.heroCard": "Identidad y metodología de trabajo",
      "a11y.process": "Flujo de trabajo: planificar, diseñar, desarrollar y lanzar",
      "a11y.services": "Áreas de especialidad",
      "a11y.esOption": "Ver sitio en Español",
      "a11y.enOption": "Ver sitio en Inglés",
      "ui.menuOpen": "Menú",
      "ui.menuClose": "Cerrar",

      "nav.inicio": "Inicio",
      "nav.trayectoria": "Trayectoria",
      "nav.conocimientos": "Conocimientos",
      "nav.proyectos": "Proyectos",
      "nav.contacto": "Contacto",

      "hero.status": "Disponible para nuevas oportunidades",
      "hero.role": "Ingeniero en Sistemas · Desarrollador web full-stack",
      "hero.text":
        "Construyo software confiable para proyectos modernos. Desarrollo aplicaciones web escalables con React, TypeScript y Laravel, integrando APIs, WordPress headless y procesos de CI/CD que llevan cada entrega con calidad.",
      "hero.svc1": "Desarrollo web",
      "hero.svc2": "Diseño UI/UX",
      "hero.svc3": "APIs y CMS headless",
      "hero.svc4": "Soluciones cloud",
      "hero.ctaProjects": "Ver proyectos",
      "hero.ctaContact": "Contáctame",
      "hero.loc": "Morelia, México",
      "hero.metaTags": "Web · APIs · Cloud",

      "sec.trayectoria.title": "Trayectoria",
      "sec.trayectoria.intro":
        "Desarrollo soluciones completas de principio a fin: desde interfaces claras hasta la lógica de negocio, las bases de datos y el despliegue automatizado.",

      "about.p1a": "Soy ",
      "about.name": "Johan Lopez",
      "about.p1b": ", Ingeniero en Sistemas y desarrollador web en ",
      "about.locBold": "Morelia, México",
      "about.p1c": ", egresado de la ",
      "about.utmBold": "Universidad Tecnológica de Morelia (UTM)",
      "about.p1d":
        ". Me apasiona resolver problemas reales con software mantenible y escalable. Apliqué mi formación en Ingeniería en Desarrollo y Gestión de Software en plataformas empresariales usando React, TypeScript, Laravel, MySQL y WordPress como CMS headless.",
      "about.p2":
        "Trabajo con un enfoque ordenado y orientado a entregas: control de versiones con Git, revisión de calidad mediante integración continua, pruebas y seguridad, y diseño cuidado para que lo técnico se traduzca en experiencias claras para quien las usa.",

      "fact.loc": "Ubicación",
      "fact.locVal": "Morelia, México",
      "fact.spec": "Título profesional",
      "fact.specVal": "Ingeniero en Sistemas",
      "fact.langs": "Idiomas",
      "fact.langsVal": "Español · Inglés Intermedio 3",
      "fact.mode": "Modalidad",
      "fact.modeVal": "Remoto o presencial",

      "block.exp": "Experiencia y proyectos profesionales",
      "block.edu": "Formación",

      "exp1.period": "sep. 2026 — Actual",
      "exp1.title": "Desarrollador full-stack · Plataforma Corporación Azul",
      "exp1.place": "Arquitectura desacoplada y comercio B2B",
      "exp1.text":
        "Desarrollo de una plataforma corporativa con frontend en React 19, TypeScript y Vite, API REST en Laravel 13 y WordPress headless administrado con plugins propios. Implementé catálogo de productos y marcas conectado al CMS, filtros y validación con Zod, proxy seguro de medios y pipelines de CI/CD en GitHub Actions con análisis de seguridad bloqueantes y despliegue en Cloudflare Pages.",

      "exp2.period": "nov. 2025 — ago. 2026",
      "exp2.title": "Desarrollador web · Sistemas de gestión para PIHCSA",
      "exp2.place": "Gestión empresarial en sector salud",
      "exp2.text":
        "Construcción de un sistema multiempresa en Laravel para administrar el ciclo de vida de activos tecnológicos, flotilla vehicular, flujos de mantenimiento y depreciación fiscal. También desarrollé formularios web digitales para clientes y proveedores, sustituyendo procesos manuales por registros centralizados.",

      "exp3.period": "ago. 2025 — oct. 2025",
      "exp3.title": "Desarrollador web · VetFormat para IMPA",
      "exp3.place": "Instituto Moreliano de Protección Animal",
      "exp3.text":
        "Desarrollo de una plataforma en Laravel y MySQL para digitalizar formatos veterinarios que se llevaban en Excel sin historial asociado, permitiendo llenarlos, vincularlos a formularios y consultar su historial.",

      "edu1.period": "Título obtenido",
      "edu1.title": "Licenciatura en Ingeniería en Desarrollo y Gestión de Software",
      "edu1.place": "Universidad Tecnológica de Morelia (UTM) · Morelia, México",
      "edu1.text":
        "Titulado como Ingeniero en Sistemas (Licenciatura en Ingeniería en Desarrollo y Gestión de Software) por la Universidad Tecnológica de Morelia (UTM), con formación en desarrollo de software, gestión de proyectos y sistemas empresariales. Apliqué estos conocimientos en plataformas web y soluciones reales para instituciones y empresas, además de proyectos de integración software-hardware como UTM ECOSCAN (monitoreo ambiental con React, Arduino y ESP32).",

      "edu2.period": "En curso · Sábados",
      "edu2.title": "Curso de Inglés · Nivel Intermedio 3",
      "edu2.place": "Universidad Tecnológica de Morelia (UTM)",
      "edu2.text":
        "Actualmente estudio inglés los sábados en el programa de la UTM, en el nivel Intermedio 3 dentro de la escala de niveles de la universidad (Principiante 1, 2 y 3; Intermedio 1, 2 y 3; y Avanzado 1, 2 y 3).",

      "edu3.period": "Formación continua",
      "edu3.title": "Desarrollo full-stack y arquitectura de software",
      "edu3.place": "Aprendizaje autodidacta y proyectos reales en producción",
      "edu3.text": "Formación práctica constante construyendo y desplegando sistemas completos, con enfoque en React, TypeScript, Laravel, bases de datos, APIs REST, seguridad web y pipelines de integración y despliegue continuo (CI/CD).",
      "sec.skills.title": "Conocimientos",
      "sec.skills.intro":
        "Tecnologías y herramientas con las que construyo, integro y despliego proyectos reales.",
      "sk1.title": "Frontend",
      "sk2.title": "Backend y CMS",
      "sk3.title": "DevOps y calidad",
      "sk4.title": "Diseño, IoT y validación",

      "tag.responsive": "Diseño responsivo",
      "tag.a11y": "Accesibilidad",
      "tag.customPlugins": "Plugins a medida",
      "tag.autoTests": "Pruebas automatizadas",
      "tag.analytics": "Analítica",

      "sec.projects.title": "Proyectos",
      "sec.projects.intro":
        "Sistemas y plataformas desarrollados para clientes, instituciones y proyectos propios. Cada tarjeta enlaza al código real y, cuando está disponible, a su demo en vivo.",
      "link.code": "Código",
      "link.demo": "Ver demo",

      "p1.title": "Corporación Azul Platform",
      "p1.year": "2026 — Actual",
      "p1.desc":
        "Plataforma corporativa desacoplada con catálogo de productos y marcas administrado desde WordPress como CMS. Integra frontend en React, API en Laravel con proxy de imágenes y pipeline CI/CD completo hacia staging.",

      "p2.title": "Gestión de Activos PIHCSA",
      "p2.year": "2025 — 2026",
      "p2.desc":
        "Sistema administrativo multiempresa en Laravel para equipos de cómputo, activos físicos y vehículos. Centraliza asignaciones, flotas, mantenimientos, depreciación fiscal y formularios de clientes y proveedores.",

      "p3.title": "Guadalajara Race",
      "p3.year": "2026",
      "p3.desc":
        "Aplicación web para evento deportivo construida con React y TypeScript. Forma parte de una línea de soluciones para carreras que también incluye una landing en Laravel para Carrera Toluca con cabeceras de seguridad.",

      "p4.title": "SmartMatch Analytics",
      "p4.year": "2026",
      "p4.desc":
        "Dashboard de inteligencia de mercado que monitorea la presencia de marcas, dinámica de precios y desempeño en puntos de venta para apoyar la toma de decisiones comerciales.",

      "p5.title": "UTM ECOSCAN",
      "p5.year": "2025",
      "p5.desc":
        "Monitoreo ambiental en tiempo real para espacios universitarios en la Universidad Tecnológica de Morelia. Conecta sensores con Arduino y módulos ESP32 a un panel web en React para consultar las mediciones.",

      "p6.title": "VetFormat IMPA",
      "p6.year": "2025",
      "p6.desc":
        "Plataforma web para el Instituto Moreliano de Protección Animal que reemplaza formatos en Excel sin historial por formularios veterinarios digitales asociados a su historial clínico.",

      "contact.title": "Hablemos de tu próximo proyecto",
      "contact.intro":
        "Estoy abierto a oportunidades laborales y proyectos donde pueda aportar en desarrollo web, arquitectura de software y despliegues confiables. Si buscas a alguien comprometido con la calidad y la mejora continua, conversemos.",
      "ch.phone": "Teléfono",
      "ch.linkedin": "LinkedIn",
      "ch.email": "Correo electrónico",
      "ch.loc": "Ubicación",
      "ch.locVal": "Morelia, México",

      "footer.loc": "Morelia, México",
      "footer.top": "Volver arriba"
    },

    en: {
      "meta.title": "Johan Lopez · Systems Engineer",
      "meta.description":
        "Johan Lopez, Systems Engineer and full-stack web developer in Morelia, Mexico. Degree in Software Development and Management Engineering (Technological University of Morelia, UTM). Projects with React, TypeScript and Laravel.",

      "a11y.skip": "Skip to content",
      "a11y.nav": "Main navigation",
      "a11y.langGroup": "Site language",
      "a11y.heroCard": "Brand identity and work methodology",
      "a11y.process": "Work process: plan, design, develop and launch",
      "a11y.services": "Areas of expertise",
      "a11y.esOption": "Switch site to Spanish",
      "a11y.enOption": "Switch site to English",
      "ui.menuOpen": "Menu",
      "ui.menuClose": "Close",

      "nav.inicio": "Home",
      "nav.trayectoria": "Experience",
      "nav.conocimientos": "Skills",
      "nav.proyectos": "Projects",
      "nav.contacto": "Contact",

      "hero.status": "Available for new opportunities",
      "hero.role": "Systems Engineer · Full-Stack Web Developer",
      "hero.text":
        "Building reliable software for the modern world. I develop scalable web applications with React, TypeScript and Laravel, integrating APIs, headless WordPress and CI/CD pipelines that deliver every release with quality.",
      "hero.svc1": "Web Development",
      "hero.svc2": "UI/UX Design",
      "hero.svc3": "APIs & Headless CMS",
      "hero.svc4": "Cloud Solutions",
      "hero.ctaProjects": "View projects",
      "hero.ctaContact": "Contact me",
      "hero.loc": "Morelia, Mexico",
      "hero.metaTags": "Web · APIs · Cloud",

      "sec.trayectoria.title": "Experience",
      "sec.trayectoria.intro":
        "End-to-end solutions from start to finish: from clear interfaces to business logic, databases and automated deployment.",

      "about.p1a": "I'm ",
      "about.name": "Johan Lopez",
      "about.p1b": ", a Systems Engineer and web developer based in ",
      "about.locBold": "Morelia, Mexico",
      "about.p1c": ", a graduate of the ",
      "about.utmBold": "Technological University of Morelia (UTM)",
      "about.p1d":
        ". I enjoy solving real-world problems with maintainable, scalable software, applying my background in Software Development and Management Engineering to enterprise platforms using React, TypeScript, Laravel, MySQL and WordPress as a headless CMS.",
      "about.p2":
        "I work in an organized, delivery-oriented way: Git version control, quality checks through continuous integration, testing and security, and thoughtful UI design that turns technical work into clear experiences for users.",

      "fact.loc": "Location",
      "fact.locVal": "Morelia, Mexico",
      "fact.spec": "Degree",
      "fact.specVal": "Systems Engineer",
      "fact.langs": "Languages",
      "fact.langsVal": "Spanish · English (Intermediate 3)",
      "fact.mode": "Work Mode",
      "fact.modeVal": "Remote or on-site",

      "block.exp": "Experience & Professional Projects",
      "block.edu": "Education",

      "exp1.period": "Sep 2026 — Present",
      "exp1.title": "Full-Stack Developer · Corporación Azul Platform",
      "exp1.place": "Decoupled architecture & B2B commerce",
      "exp1.text":
        "Built a corporate platform with a React 19, TypeScript and Vite frontend, a Laravel 13 REST API and headless WordPress managed through custom plugins. Implemented a CMS-driven product and brand catalog with filters and Zod validation, a secure media proxy, and GitHub Actions CI/CD pipelines with blocking security audits and Cloudflare Pages deployments.",

      "exp2.period": "Nov 2025 — Aug 2026",
      "exp2.title": "Web Developer · PIHCSA Management Systems",
      "exp2.place": "Enterprise operations in healthcare",
      "exp2.text":
        "Developed a multi-company Laravel system to manage the lifecycle of IT assets, vehicle fleets, maintenance workflows and fiscal depreciation. Also built digital web forms for clients and suppliers, replacing manual processes with centralized records.",

      "exp3.period": "Aug 2025 — Oct 2025",
      "exp3.title": "Web Developer · VetFormat for IMPA",
      "exp3.place": "Morelian Institute for Animal Protection",
      "exp3.text":
        "Built a Laravel and MySQL platform to digitize veterinary forms previously managed in disconnected Excel files, enabling digital form entry linked to records and accessible history.",

      "edu1.period": "Degree Earned",
      "edu1.title": "Bachelor's Degree in Software Development and Management Engineering",
      "edu1.place": "Technological University of Morelia (UTM) · Morelia, Mexico",
      "edu1.text":
        "Graduated as a Systems Engineer (Licenciatura in Software Development and Management Engineering) from the Technological University of Morelia (UTM), with training in software development, project management and enterprise systems. Applied this background to real web platforms and business solutions for companies and institutions, as well as software-hardware integration projects such as UTM ECOSCAN (real-time environmental monitoring with React, Arduino and ESP32).",

      "edu2.period": "In Progress · Saturdays",
      "edu2.title": "English Course · Intermediate Level 3",
      "edu2.place": "Technological University of Morelia (UTM)",
      "edu2.text":
        "Currently studying English on Saturdays in UTM's language program at Intermediate Level 3 within the university's level scale (Beginner 1, 2 and 3; Intermediate 1, 2 and 3; and Advanced 1, 2 and 3).",

      "edu3.period": "Continuous Learning",
      "edu3.title": "Full-Stack Development & Software Architecture",
      "edu3.place": "Self-directed learning and production projects",
      "edu3.text": "Ongoing hands-on training by building and deploying complete systems, focused on React, TypeScript, Laravel, databases, REST APIs, web security and continuous integration and delivery (CI/CD) pipelines.",
      "sec.skills.title": "Skills",
      "sec.skills.intro":
        "Technologies and tools I use to build, integrate and deploy real-world projects.",
      "sk1.title": "Frontend",
      "sk2.title": "Backend & CMS",
      "sk3.title": "DevOps & Quality",
      "sk4.title": "Design, IoT & Validation",

      "tag.responsive": "Responsive design",
      "tag.a11y": "Accessibility",
      "tag.customPlugins": "Custom plugins",
      "tag.autoTests": "Automated testing",
      "tag.analytics": "Analytics",

      "sec.projects.title": "Projects",
      "sec.projects.intro":
        "Systems and platforms built for clients, institutions and personal initiatives. Each card links to the real source code and, when available, a live demo.",
      "link.code": "Code",
      "link.demo": "Live demo",

      "p1.title": "Corporación Azul Platform",
      "p1.year": "2026 — Present",
      "p1.desc":
        "Decoupled corporate platform with a product and brand catalog managed from WordPress as a CMS. Combines a React frontend, a Laravel API with a media proxy and a complete CI/CD pipeline to staging.",

      "p2.title": "PIHCSA Asset Management",
      "p2.year": "2025 — 2026",
      "p2.desc":
        "Multi-company administrative system in Laravel for computers, physical assets and vehicles. Centralizes assignments, fleets, maintenance, fiscal depreciation and client and supplier forms.",

      "p3.title": "Guadalajara Race",
      "p3.year": "2026",
      "p3.desc":
        "Web application for a sports event built with React and TypeScript. Part of a line of race solutions that also includes a Laravel landing page for Carrera Toluca hardened with security headers.",

      "p4.title": "SmartMatch Analytics",
      "p4.year": "2026",
      "p4.desc":
        "Market intelligence dashboard that tracks brand presence, pricing dynamics and retail performance to support data-driven commercial decisions.",

      "p5.title": "UTM ECOSCAN",
      "p5.year": "2025",
      "p5.desc":
        "Real-time environmental monitoring for university spaces at the Technological University of Morelia. Connects sensors with Arduino and ESP32 modules to a React web dashboard.",

      "p6.title": "VetFormat IMPA",
      "p6.year": "2025",
      "p6.desc":
        "Web platform for the Morelian Institute for Animal Protection that replaces unstructured Excel sheets with digital veterinary forms linked to clinical history.",

      "contact.title": "Let's talk about your next project",
      "contact.intro":
        "I am open to career opportunities and projects where I can contribute in web development, software architecture and reliable deployments. If you are looking for someone committed to quality and continuous improvement, let's connect.",
      "ch.phone": "Phone",
      "ch.linkedin": "LinkedIn",
      "ch.email": "Email",
      "ch.loc": "Location",
      "ch.locVal": "Morelia, Mexico",

      "footer.loc": "Morelia, Mexico",
      "footer.top": "Back to top"
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
