(() => {
  "use strict";

  const TRANSLATIONS = {
    es: {
      pageTitle: "Hugo López de la Coba — Desarrollador Web & Multiplataforma",
      skip: "Saltar al contenido principal",
      "nav.aria": "Navegación principal",
      "nav.mobileAria": "Menú móvil",
      "nav.experience": "Experiencia",
      "nav.projects": "Proyectos",
      "nav.stack": "Stack",
      "nav.education": "Formación",
      "nav.contact": "Contacto",
      "nav.printCv": "Imprimir CV",
      "nav.printCvFull": "Imprimir / Guardar CV",
      "nav.toggleOpen": "Abrir menú de navegación",
      "nav.toggleClose": "Cerrar menú de navegación",
      "lang.aria": "Selector de idioma",
      "hero.status": "La Zubia, Granada · Disponible para oportunidades junior",
      "hero.thesis":
        "Desarrollador Web (DAW) y Multiplataforma (DAM) enfocado en arquitectura Backend, APIs y lógica de negocio.",
      "hero.summary":
        "Combino formación técnica en entornos web y multiplataforma con experiencia real en prácticas en FIDESOL y UGR Emprendedora. Disfruto entendiendo cómo funcionan los sistemas por dentro, estructurando código limpio y llevando interfaces a medida hasta producción.",
      "hero.ctaProjects": "Explorar proyectos",
      "hero.ctaContact": "Contactar",
      "hero.dossierAria": "Ficha técnica personal",
      "hero.photoAlt": "Retrato profesional de Hugo López de la Coba",
      "dossier.roleLabel": "Titulación",
      "dossier.roleVal": "Técnico Superior DAW · Estudiante DAM",
      "dossier.focusLabel": "Enfoque",
      "dossier.focusVal": "Backend, APIs REST y Frontend a medida",
      "dossier.stackLabel": "Núcleo",
      "dossier.langLabel": "Idiomas",
      "dossier.langVal": "Español (nativo) · Inglés (fluido)",
      "exp.title": "Experiencia laboral",
      "exp.lead":
        "Recorrido en desarrollo web corporativo, consumo de APIs y atención en entornos exigentes.",
      "exp.locationGranada": "Granada",
      "exp.ugr.date": "Feb 2026 – May 2026",
      "exp.ugr.role": "Desarrollador Web en Prácticas",
      "exp.ugr.p1":
        "Desarrollo, maquetación y administración de sitios web corporativos en WordPress.",
      "exp.ugr.p2":
        "Implementación de interfaces a medida con HTML, CSS y JavaScript adaptadas a cada proyecto.",
      "exp.fidesol.date": "Abr 2025 – May 2025",
      "exp.fidesol.role": "Desarrollador Web en Prácticas",
      "exp.fidesol.p1":
        "Desarrollo de interfaces Frontend a medida con HTML, CSS y JavaScript.",
      "exp.fidesol.p2":
        "Creación de un buscador interactivo de países consumiendo una API REST externa, con procesamiento asíncrono de JSON y renderizado dinámico del DOM.",
      "exp.pipe.date": "Nov 2024 – Mar 2025",
      "exp.pipe.role": "Camarero — Sector Servicios",
      "exp.pipe.p1":
        "Atención al cliente en entornos de alta demanda, resolución de incidencias en tiempo real y trabajo coordinado en equipo bajo presión.",
      "proj.title": "Proyectos seleccionados",
      "proj.lead":
        "Aplicaciones web y proyectos de software personal en desarrollo.",
      "proj.filterAria": "Filtrar proyectos por categoría",
      "proj.filterAll": "Todos",
      "proj.filterFrontend": "Frontend & UI",
      "proj.filterDesktop": "Apps de Escritorio",
      "proj.filterGame": "Videojuegos",
      "proj.stateLive": "Demo en vivo",
      "proj.stateLiveApp": "App publicada",
      "proj.stateOpenSource": "Código abierto",
      "proj.stateWip": "En desarrollo",
      "proj.openDemo": "Ver demo",
      "proj.openLive": "Ver en vivo",
      "proj.viewCode": "Código",
      "proj.viewRepo": "Ver en GitHub",
      "proj.djmyx.kind": "Estudio DJ Web & Motor de Audio",
      "proj.djmyx.previewAria":
        "Abrir la aplicación web de DJMyX en nueva pestaña",
      "proj.djmyx.alt":
        "Logotipo de DJMyX con icono de vinilo verde sobre fondo oscuro de cabina",
      "proj.djmyx.desc":
        "Estudio DJ y separador de stems de código abierto en el navegador, estructurado como monorepo con motor de audio propio en TypeScript (@djmyx/audio-engine) y frontend en React/TSX. Integra las APIs de Audius y Jamendo con validación automática de licencias y atribución, separación espectral 2-Stems (STFT/DSP) en Web Workers sin servidor propio, detección de BPM, exportación .WAV con metadatos RIFF y despliegue continuo mediante GitHub Actions.",
      "proj.djmyx.tagApis": "Uso de APIs",
      "proj.visitItaly.kind": "Portal Turístico Multipágina",
      "proj.visitItaly.previewAria":
        "Abrir vista previa de Visit Italy en nueva pestaña",
      "proj.visitItaly.alt":
        "Captura de portada del portal turístico Visit Italy con fotografía costera italiana y botones de acción",
      "proj.visitItaly.desc":
        "Plataforma web multipágina inspirada en un portal oficial de turismo nacional. Incluye galería en mosaico interactiva animada con GSAP Flip (expansión fluida entre estados de cuadrícula), línea temporal histórica, catálogo de destinos, rutas y mapa embebido en contacto.",
      "proj.cupula.kind": "Web Corporativa de Gastronomía",
      "proj.cupula.previewAria":
        "Abrir vista previa de La Cúpula en nueva pestaña",
      "proj.cupula.alt":
        "Captura de portada de La Cúpula con ambiente nocturno de restaurante en tonos cálidos y botón de reserva",
      "proj.cupula.desc":
        "Sitio web completo para un restaurante ficticio de alta cocina ambientado en Granada. Estructurado con 8 páginas HTML y 7 hojas CSS modulares, navegación responsive sin JavaScript, carta gastronómica, equipo dividido por áreas y página de reservas con mapa integrado.",
      "proj.chatController.kind": "App de Escritorio Windows",
      "proj.chatController.previewAria":
        "Abrir repositorio de Chat Game Controller en GitHub en nueva pestaña",
      "proj.chatController.alt":
        "Captura de la interfaz de Chat Game Controller con las tarjetas de Twitch y TikTok Live y los controles de inicio, parada y pausa con F12",
      "proj.chatController.desc":
        "Aplicación de escritorio para Windows desarrollada en Python que permite a los espectadores de Twitch (IRC anónimo) y TikTok Live controlar cualquier juego en tiempo real. Incluye botón del pánico (F12), modo por turnos y modo caos, aislamiento de ventana, colas asíncronas anti-spam, mapeo personalizado y permisos por rango.",
      "proj.godot.kind": "Desarrollo Multiplataforma",
      "proj.godot.title": "Devster",
      "proj.godot.alt":
        "Captura de Devster, un videojuego indie actualmente en desarrollo con Godot Engine",
      "proj.godot.desc":
        "Proyecto personal en curso para profundizar en arquitectura de sistemas, programación orientada a objetos, máquinas de estados, físicas y composición de escenas.",
      "proj.godot.private": "Repositorio privado — en desarrollo activo",
      "stack.title": "Stack técnico y competencias",
      "stack.lead":
        "Tecnologías con las que trabajo entre servidor, cliente, bases de datos y entorno de despliegue.",
      "stack.backend": "Backend y Lenguajes",
      "stack.frontend": "Frontend y UI",
      "stack.infra": "Bases de Datos y Sistemas",
      "stack.apiUsage": "Uso de APIs",
      "stack.tools": "Diseño, Motores y Flujo",
      "stack.aiAgents": "Agentes de IA",
      "comp.softTitle": "Competencias clave",
      "comp.softList":
        "Resolución de problemas · Aprendizaje rápido · Pensamiento crítico · Trabajo en equipo · Gestión del estrés y adaptabilidad",
      "comp.langTitle": "Idiomas",
      "comp.langList": "Español (Nativo) · Inglés (Fluidez oral y escrita)",
      "edu.title": "Formación académica",
      "edu.lead":
        "Base tecnológica y especialización progresiva en desarrollo web y multiplataforma.",
      "edu.dam.date": "2026 – Actualidad",
      "edu.dam.title": "CFGS Desarrollo de Aplicaciones Multiplataforma (DAM)",
      "edu.dam.note":
        "Ampliación hacia arquitectura multiplataforma, lógica orientada a objetos y acceso a datos.",
      "edu.daw.title": "CFGS Desarrollo de Aplicaciones Web (DAW)",
      "edu.daw.note":
        "Titulación de Técnico Superior centrada en desarrollo servidor, cliente, bases de datos y despliegue web.",
      "edu.bach.title": "Bachillerato Tecnológico",
      "edu.bach.note": "Itinerario científico-tecnológico.",
      "contact.title": "Hablemos sobre tu próximo proyecto o equipo",
      "contact.desc":
        "Estoy abierto a oportunidades como desarrollador junior (Backend, Full-Stack o Multiplataforma) y colaboraciones técnicas. Respondo rápido por correo o LinkedIn.",
      "contact.sendEmail": "Enviar correo",
      "contact.copyEmail": "Copiar dirección",
      "contact.emailLabel": "Correo",
      "contact.phoneLabel": "Teléfono",
      "contact.locationLabel": "Ubicación",
      "contact.locationVal": "La Zubia, Granada (España)",
      "contact.linksLabel": "Redes",
      "footer.rights": "© 2026 Hugo López de la Coba. Portfolio personal.",
      "footer.backTop": "Volver arriba",
      copiedMsg: "Dirección copiada al portapapeles: hugodelacoba06@gmail.com",
      copyErrorMsg:
        "No se pudo copiar automáticamente. Correo: hugodelacoba06@gmail.com",
      filterStatusMsg: "Mostrando {count} proyectos.",
    },
    en: {
      pageTitle: "Hugo López de la Coba — Web & Cross-Platform Developer",
      skip: "Skip to main content",
      "nav.aria": "Primary navigation",
      "nav.mobileAria": "Mobile menu",
      "nav.experience": "Experience",
      "nav.projects": "Projects",
      "nav.stack": "Stack",
      "nav.education": "Education",
      "nav.contact": "Contact",
      "nav.printCv": "Print CV",
      "nav.printCvFull": "Print / Save CV",
      "nav.toggleOpen": "Open navigation menu",
      "nav.toggleClose": "Close navigation menu",
      "lang.aria": "Language selector",
      "hero.status":
        "La Zubia, Granada (Spain) · Open to junior developer roles",
      "hero.thesis":
        "Web (DAW) & Cross-Platform (DAM) Developer focused on Backend architecture, REST APIs, and business logic.",
      "hero.summary":
        "I combine formal training in web and cross-platform software development with hands-on internship experience at FIDESOL and UGR Emprendedora. I enjoy understanding how systems work under the hood, writing clean code, and shipping custom interfaces to production.",
      "hero.ctaProjects": "Explore Projects",
      "hero.ctaContact": "Get in Touch",
      "hero.dossierAria": "Personal technical dossier",
      "hero.photoAlt": "Portrait of Hugo López de la Coba",
      "dossier.roleLabel": "Qualification",
      "dossier.roleVal": "Higher Technician in Web Dev (DAW) · DAM Student",
      "dossier.focusLabel": "Focus",
      "dossier.focusVal": "Backend, REST APIs & Custom Frontend",
      "dossier.stackLabel": "Core Stack",
      "dossier.langLabel": "Languages",
      "dossier.langVal": "Spanish (Native) · English (Fluent)",
      "exp.title": "Work Experience",
      "exp.lead":
        "Hands-on experience in corporate web development, API integration, and fast-paced teamwork.",
      "exp.locationGranada": "Granada, Spain",
      "exp.ugr.date": "Feb 2026 – May 2026",
      "exp.ugr.role": "Web Developer Intern",
      "exp.ugr.p1":
        "Development, layout, and administration of corporate WordPress websites.",
      "exp.ugr.p2":
        "Implementation of custom interfaces using HTML, CSS, and JavaScript tailored to each project.",
      "exp.fidesol.date": "Apr 2025 – May 2025",
      "exp.fidesol.role": "Web Developer Intern",
      "exp.fidesol.p1":
        "Development of custom Frontend interfaces with HTML, CSS, and JavaScript.",
      "exp.fidesol.p2":
        "Built an interactive country search application consuming an external REST API with asynchronous JSON processing and dynamic DOM rendering.",
      "exp.pipe.date": "Nov 2024 – Mar 2025",
      "exp.pipe.role": "Waiter — Hospitality Sector",
      "exp.pipe.p1":
        "Customer service in high-demand environments, real-time issue resolution, and coordinated teamwork under pressure.",
      "proj.title": "Selected Projects",
      "proj.lead":
        "Web applications and personal software projects in progress.",
      "proj.filterAria": "Filter projects by category",
      "proj.filterAll": "All",
      "proj.filterFrontend": "Frontend & UI",
      "proj.filterDesktop": "Desktop Apps",
      "proj.filterGame": "Game Dev",
      "proj.stateLive": "Live Demo",
      "proj.stateLiveApp": "Live App",
      "proj.stateOpenSource": "Open Source",
      "proj.stateWip": "In Development",
      "proj.openDemo": "Live Preview",
      "proj.openLive": "See It Live",
      "proj.viewCode": "Source",
      "proj.viewRepo": "View on GitHub",
      "proj.djmyx.kind": "Web DJ Studio & Audio Engine",
      "proj.djmyx.previewAria": "Open DJMyX live app in a new tab",
      "proj.djmyx.alt":
        "DJMyX logo featuring a green vinyl deck icon and dark studio backdrop",
      "proj.djmyx.desc":
        "Open-source browser-based DJ studio and stem separator structured as a monorepo with a custom TypeScript audio engine (@djmyx/audio-engine) and a React/TSX interface. Integrates Audius and Jamendo APIs with automated per-track license validation and attribution, local 2-stem spectral separation (STFT/DSP) via Web Workers with no backend required, BPM detection, .WAV export with RIFF metadata, and automated GitHub Actions deployment.",
      "proj.djmyx.tagApis": "API Integration",
      "proj.visitItaly.kind": "Multi-page Tourism Portal",
      "proj.visitItaly.previewAria":
        "Open Visit Italy live preview in a new tab",
      "proj.visitItaly.alt":
        "Screenshot of Visit Italy homepage featuring an Italian coastal cliffside town and primary action buttons",
      "proj.visitItaly.desc":
        "Multi-page website modeled after a national tourism office portal. Features an interactive mosaic gallery animated with GSAP Flip (smooth grid state transitions), a historical timeline, destination directory, curated routes, and an embedded contact map.",
      "proj.cupula.kind": "Fine Dining Corporate Site",
      "proj.cupula.previewAria": "Open La Cúpula live preview in a new tab",
      "proj.cupula.alt":
        "Screenshot of La Cúpula restaurant homepage with warm candlelight table photography and reservation button",
      "proj.cupula.desc":
        "Full multi-page website for a fictional fine-dining restaurant set in Granada. Built across 8 HTML pages and 7 modular CSS stylesheets, featuring CSS-only responsive navigation, tasting menus, department-based team pages, and a reservation view.",
      "proj.chatController.kind": "Windows Desktop App",
      "proj.chatController.previewAria":
        "Open Chat Game Controller repository on GitHub in a new tab",
      "proj.chatController.alt":
        "Screenshot of Chat Game Controller desktop interface showing Twitch and TikTok Live channel cards and start, stop, and F12 pause controls",
      "proj.chatController.desc":
        "Windows desktop application built in Python that lets Twitch (anonymous IRC) and TikTok Live viewers control any game in real time. Includes an F12 panic button, turn-based and chaos modes, window isolation, per-command async anti-spam queues, custom input mapping, and rank-based permissions.",
      "proj.godot.kind": "Cross-Platform Development",
      "proj.godot.title": "Devster",
      "proj.godot.alt":
        "Screenshot of Devster, an indie video game currently in development with Godot Engine",
      "proj.godot.desc":
        "Personal project currently in active development to deepen skills in systems architecture, object-oriented programming, state machines, physics, and scene composition beyond the browser.",
      "proj.godot.private": "Private repository — in active development",
      "stack.title": "Tech Stack & Competencies",
      "stack.lead":
        "Core languages, frameworks, databases, and deployment tools I use across the stack.",
      "stack.backend": "Backend & Languages",
      "stack.frontend": "Frontend & UI",
      "stack.infra": "Databases & Infrastructure",
      "stack.apiUsage": "API Integration",
      "stack.tools": "Design, Engines & Workflow",
      "stack.aiAgents": "AI Agent Workflows",
      "comp.softTitle": "Core Strengths",
      "comp.softList":
        "Problem Solving · Fast Learner · Critical Thinking · Teamwork · Stress Management & Adaptability",
      "comp.langTitle": "Languages",
      "comp.langList": "Spanish (Native) · English (Fluent oral and written)",
      "edu.title": "Education",
      "edu.lead":
        "Technical foundation and ongoing specialization in web and cross-platform engineering.",
      "edu.dam.date": "2026 – Present",
      "edu.dam.title": "CFGS Cross-Platform Application Development (DAM)",
      "edu.dam.note":
        "Expanding into multiplatform architecture, object-oriented logic, and data access layers.",
      "edu.daw.title": "CFGS Web Application Development (DAW)",
      "edu.daw.note":
        "Higher Technician degree focused on server-side development, client interfaces, databases, and web deployment.",
      "edu.bach.title": "Technological Baccalaureate",
      "edu.bach.note": "Science and technology track.",
      "contact.title": "Let's talk about your next project or team",
      "contact.desc":
        "I am open to junior developer opportunities (Backend, Full-Stack, or Cross-Platform) and technical collaborations. Quick replies via email or LinkedIn.",
      "contact.sendEmail": "Send Email",
      "contact.copyEmail": "Copy Address",
      "contact.emailLabel": "Email",
      "contact.phoneLabel": "Phone",
      "contact.locationLabel": "Location",
      "contact.locationVal": "La Zubia, Granada (Spain)",
      "contact.linksLabel": "Links",
      "footer.rights": "© 2026 Hugo López de la Coba. Personal portfolio.",
      "footer.backTop": "Back to top",
      copiedMsg: "Email copied to clipboard: hugodelacoba06@gmail.com",
      copyErrorMsg:
        "Could not copy automatically. Email: hugodelacoba06@gmail.com",
      filterStatusMsg: "Showing {count} projects.",
    },
  };

  let currentLang = "en";

  function applyLanguage(lang, persist = true) {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
    currentLang = lang in TRANSLATIONS ? lang : "en";

    document.documentElement.lang = currentLang;
    document.title = dict.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!(key in dict)) return;
      const span = el.querySelector(":scope > span");
      if (span && el.children.length >= 1) {
        span.textContent = dict[key];
      } else {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (key in dict) {
        el.setAttribute("aria-label", dict[key]);
      }
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const key = el.getAttribute("data-i18n-alt");
      if (key in dict) {
        el.setAttribute("alt", dict[key]);
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    if (persist) {
      try {
        localStorage.setItem("portfolio-lang", currentLang);
      } catch (_) {
        // Storage may be unavailable in restricted contexts.
      }
      const url = new URL(window.location.href);
      if (currentLang === "en") {
        url.searchParams.delete("lang");
      } else {
        url.searchParams.set("lang", currentLang);
      }
      window.history.replaceState({}, "", url);
    }
  }

  function initLanguage() {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get("lang");
    let savedLang = null;
    try {
      savedLang = localStorage.getItem("portfolio-lang");
    } catch (_) {
      savedLang = null;
    }

    const initial =
      paramLang === "en" || paramLang === "es"
        ? paramLang
        : savedLang === "en" || savedLang === "es"
          ? savedLang
          : "en";

    applyLanguage(initial, false);

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLanguage(btn.dataset.lang, true);
      });
    });
  }

  function initMobileNav() {
    const toggle = document.getElementById("nav-toggle");
    const drawer = document.getElementById("mobile-nav");
    if (!toggle || !drawer) return;

    function setOpen(isOpen) {
      toggle.setAttribute("aria-expanded", String(isOpen));
      const labelKey = isOpen ? "nav.toggleClose" : "nav.toggleOpen";
      toggle.setAttribute("aria-label", TRANSLATIONS[currentLang][labelKey]);
      drawer.hidden = !isOpen;
    }

    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      setOpen(!expanded);
    });

    drawer.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", () => setOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !drawer.hidden) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  function initProjectFilter() {
    const buttons = document.querySelectorAll(".filter-btn");
    const cards = document.querySelectorAll(".project-entry");
    const status = document.getElementById("filter-status");
    if (!buttons.length || !cards.length) return;

    function setFilter(category, syncUrl = true) {
      let visibleCount = 0;

      cards.forEach((card) => {
        const match = category === "all" || card.dataset.category === category;
        card.hidden = !match;
        if (match) visibleCount += 1;
      });

      buttons.forEach((btn) => {
        const active = btn.dataset.filter === category;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });

      if (status) {
        const tpl = TRANSLATIONS[currentLang].filterStatusMsg;
        status.textContent = tpl.replace("{count}", String(visibleCount));
      }

      if (syncUrl) {
        const url = new URL(window.location.href);
        if (category === "all") {
          url.searchParams.delete("category");
        } else {
          url.searchParams.set("category", category);
        }
        window.history.replaceState({}, "", url);
      }

      if (typeof ScrollTrigger !== "undefined") {
        ScrollTrigger.refresh();
      }
    }

    const params = new URLSearchParams(window.location.search);
    const initialCategory = params.get("category");
    const validCategories = ["all", "frontend", "desktop", "gamedev"];
    if (initialCategory && validCategories.includes(initialCategory)) {
      setFilter(initialCategory, false);
    }

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => setFilter(btn.dataset.filter, true));
    });
  }

  function initCopyAndPrint() {
    const copyBtn = document.getElementById("copy-email-btn");
    const feedback = document.getElementById("copy-feedback");

    if (copyBtn && feedback) {
      let clearTimer = null;
      copyBtn.addEventListener("click", async () => {
        const email = copyBtn.dataset.email || "hugodelacoba06@gmail.com";
        let copied = false;

        if (navigator.clipboard && window.isSecureContext) {
          try {
            await navigator.clipboard.writeText(email);
            copied = true;
          } catch (_) {
            copied = false;
          }
        }

        if (!copied) {
          const temp = document.createElement("textarea");
          temp.value = email;
          temp.setAttribute("readonly", "");
          temp.style.position = "absolute";
          temp.style.left = "-9999px";
          document.body.appendChild(temp);
          temp.select();
          try {
            copied = document.execCommand("copy");
          } catch (_) {
            copied = false;
          }
          document.body.removeChild(temp);
        }

        feedback.textContent = copied
          ? TRANSLATIONS[currentLang].copiedMsg
          : TRANSLATIONS[currentLang].copyErrorMsg;

        window.clearTimeout(clearTimer);
        clearTimer = window.setTimeout(() => {
          feedback.textContent = "";
        }, 4500);
      });
    }

    ["print-cv-btn", "mobile-print-cv-btn"].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener("click", () => {
          const link = document.createElement("a");
          link.href = "./CV _López_de_la_Coba_Hugo.pdf";
          link.download = "CV _López_de_la_Coba_Hugo.pdf";
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        });
      }
    });
  }

  function initMotion() {
    if (typeof gsap === "undefined") return;
    if (typeof ScrollTrigger !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);
    }

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".hero-reveal", {
        y: 18,
        autoAlpha: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity,visibility",
      });

      if (typeof ScrollTrigger !== "undefined") {
        ScrollTrigger.batch(".reveal-item", {
          once: true,
          start: "top 88%",
          onEnter: (batch) => {
            gsap.from(batch, {
              y: 20,
              autoAlpha: 0,
              duration: 0.55,
              stagger: 0.07,
              ease: "power2.out",
              clearProps: "transform,opacity,visibility",
            });
          },
        });
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initLanguage();
    initMobileNav();
    initProjectFilter();
    initCopyAndPrint();
    initMotion();
  });
})();
