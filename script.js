/* ==========================================================================
   ATLAS DEL DIBUJO TÉCNICO — LÓGICA INTERACTIVA Y DIAGRAMAS SVG
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. TEMA DUAL (PAPEL TÉCNICO / BLUEPRINT), PROGRESO Y NAVEGACIÓN
     ------------------------------------------------------------------------ */
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const themeLabel = document.getElementById("themeLabel");

  function applyTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    const isBlueprint = theme === "blueprint";
    themeIcon.textContent = isBlueprint ? "📄" : "📐";
    themeLabel.textContent = isBlueprint ? "Papel Técnico" : "Modo Blueprint";
    try {
      localStorage.setItem("dt_theme", theme);
    } catch (_) {
      /* Ignorar si el almacenamiento está restringido */
    }
  }

  try {
    const savedTheme = localStorage.getItem("dt_theme");
    if (savedTheme === "blueprint" || savedTheme === "paper") {
      applyTheme(savedTheme);
    }
  } catch (_) {
    /* Sin acceso a localStorage */
  }

  themeToggle.addEventListener("click", () => {
    const current = htmlEl.getAttribute("data-theme");
    applyTheme(current === "blueprint" ? "paper" : "blueprint");
  });

  // Menú móvil
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");
  const navLinks = Array.from(document.querySelectorAll(".nav__link"));

  navToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Barra de progreso de lectura + enlace activo
  const progressBar = document.getElementById("readingProgressBar");
  const sections = Array.from(document.querySelectorAll("main section[id]"));

  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    progressBar.style.width = `${pct.toFixed(1)}%`;

    let activeId = "";
    sections.forEach((sec) => {
      if (scrollTop >= sec.offsetTop - 130) {
        activeId = sec.id;
      }
    });
    navLinks.forEach((link) => {
      const target = link.getAttribute("href").slice(1);
      link.classList.toggle("is-active", target === activeId);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Coordenadas dinámicas en el SVG del Hero
  const heroSvg = document.querySelector(".hero-svg");
  const heroCoord = document.getElementById("heroCoord");
  if (heroSvg && heroCoord) {
    heroSvg.addEventListener("mousemove", (e) => {
      const rect = heroSvg.getBoundingClientRect();
      const x = (((e.clientX - rect.left) / rect.width) * 460).toFixed(1);
      const y = (((e.clientY - rect.top) / rect.height) * 380).toFixed(1);
      heroCoord.textContent = `X: ${x} · Y: ${y}`;
    });
  }

  /* ------------------------------------------------------------------------
     2. LÍNEA DE TIEMPO HISTÓRICA INTERACTIVA
     ------------------------------------------------------------------------ */
  const TIMELINE_DATA = [
    {
      id: "mesopotamia",
      era: "antiguedad",
      eraLabel: "Antigüedad",
      year: "~2130 a.C.",
      title: "Gudea de Lagash: el primer plano arquitectónico",
      subtitle: "Mesopotamia — Planta grabada en diorita",
      summary:
        "La estatua conocida como 'El arquitecto con plano' muestra sobre las rodillas del gobernador Gudea de Lagash una tablilla grabada con la planta de un templo fortificado, acompañada de un estilete y una regla graduada.",
      highlights: [
        "Representación en vista superior (planta) con muros, torres y accesos proporcionados.",
        "Incluye una regla de medición grabada con subdivisiones que anticipa el uso de escalas.",
        "En Egipto también se usaron retículas cuadriculadas y cuerdas anudadas para trazar templos."
      ],
      svg: `
        <svg viewBox="0 0 380 170" role="img" aria-label="Esquema de tablilla con planta de templo antiguo y regla graduada">
          <rect x="20" y="18" width="220" height="134" rx="6" fill="var(--svg-fill-3)" stroke="currentColor" stroke-width="1.8"/>
          <path d="M55 42 H195 V128 H55 Z M55 72 H45 M55 98 H45 M195 72 H205 M195 98 H205 M112 42 V32 M138 42 V32 M112 128 V138 M138 128 V138" fill="none" stroke="currentColor" stroke-width="3"/>
          <rect x="95" y="65" width="60" height="40" fill="var(--svg-fill-1)" stroke="currentColor" stroke-width="1.5"/>
          <rect x="262" y="34" width="95" height="26" fill="var(--svg-fill-2)" stroke="currentColor" stroke-width="1.5"/>
          <path d="M272 34 V44 M282 34 V41 M292 34 V44 M302 34 V41 M312 34 V44 M322 34 V41 M332 34 V44 M342 34 V41" stroke="currentColor" stroke-width="1.2"/>
          <text x="262" y="84" class="mono" font-size="10.5" fill="var(--accent-strong)">REGLA GRADUADA</text>
          <text x="262" y="102" class="mono" font-size="9.5" fill="currentColor">PLANTA DE TEMPLO</text>
          <text x="262" y="118" class="mono" font-size="9.5" fill="currentColor">LAGASH (~2130 a.C.)</text>
        </svg>`
    },
    {
      id: "vitruvio",
      era: "antiguedad",
      eraLabel: "Antigüedad",
      year: "Siglo I a.C.",
      title: "Vitruvio y los tres pilares de la representación",
      subtitle: "Roma — Tratado 'De Architectura'",
      summary:
        "El ingeniero y arquitecto romano Marco Vitruvio sistematizó el dibujo constructivo al definir tres modos de representación en su tratado 'De Architectura': Ichnographia (planta), Orthographia (alzado) y Scaenographia (perspectiva).",
      highlights: [
        "Ichnographia: trazado en planta del terreno mediante regla y compás.",
        "Orthographia: alzado vertical que muestra proporciones y alturas de fachada.",
        "Sentó las bases conceptuales que retomaron los arquitectos del Renacimiento."
      ],
      svg: `
        <svg viewBox="0 0 380 170" role="img" aria-label="Triada vitruviana: planta, alzado y perspectiva">
          <g stroke="currentColor" stroke-width="1.6" fill="var(--svg-fill-1)">
            <rect x="28" y="36" width="84" height="84"/>
            <line x1="28" y1="78" x2="112" y2="78" stroke-dasharray="4 3"/>
            <line x1="70" y1="36" x2="70" y2="120" stroke-dasharray="4 3"/>
            <polygon points="148,120 148,58 190,32 232,58 232,120"/>
            <polygon points="274,114 316,124 352,102 352,46 316,36 274,52"/>
            <line x1="316" y1="36" x2="316" y2="124"/>
          </g>
          <g class="mono" font-size="9.5" fill="var(--accent-strong)">
            <text x="32" y="142">ICHNOGRAPHIA</text>
            <text x="148" y="142">ORTHOGRAPHIA</text>
            <text x="274" y="142">SCAENOGRAPHIA</text>
          </g>
        </svg>`
    },
    {
      id: "renacimiento",
      era: "renacimiento",
      eraLabel: "Renacimiento",
      year: "1415 – 1519",
      title: "Brunelleschi y Leonardo: perspectiva y máquinas",
      subtitle: "Italia — Perspectiva cónica y vistas explotadas",
      summary:
        "Filippo Brunelleschi descubrió las leyes matemáticas de la perspectiva lineal, mientras Leonardo da Vinci revolucionó el dibujo de ingeniería al introducir vistas en corte, sombreado tridimensional y despieces explotados para sus máquinas.",
      highlights: [
        "Consolidación de la perspectiva cónica con punto de fuga geométrico.",
        "Leonardo combinó vistas múltiples y secciones transversales para mostrar mecanismos internos.",
        "El dibujo dejó de ser solo decorativo para convertirse en herramienta de invención técnica."
      ],
      svg: `
        <svg viewBox="0 0 380 170" role="img" aria-label="Perspectiva lineal y vista explotada de eje y engranaje">
          <line x1="20" y1="40" x2="195" y2="40" stroke="var(--accent-strong)" stroke-dasharray="5 3"/>
          <circle cx="170" cy="40" r="3" fill="var(--accent-strong)"/>
          <line x1="38" y1="130" x2="170" y2="40" stroke="currentColor" stroke-opacity="0.35"/>
          <line x1="38" y1="70" x2="170" y2="40" stroke="currentColor" stroke-opacity="0.35"/>
          <rect x="38" y="70" width="50" height="60" fill="var(--svg-fill-1)" stroke="currentColor" stroke-width="1.6"/>
          <!-- Despiece mecánico -->
          <line x1="210" y1="95" x2="356" y2="95" stroke="var(--accent-strong)" stroke-dasharray="12 3 2 3"/>
          <rect x="225" y="83" width="44" height="24" rx="2" fill="var(--svg-fill-2)" stroke="currentColor" stroke-width="1.6"/>
          <ellipse cx="298" cy="95" rx="11" ry="26" fill="var(--svg-fill-1)" stroke="currentColor" stroke-width="1.8"/>
          <rect x="326" y="87" width="18" height="16" fill="var(--svg-fill-3)" stroke="currentColor" stroke-width="1.6"/>
          <text x="35" y="154" class="mono" font-size="9.5" fill="var(--accent-strong)">PERSPECTIVA CÓNICA</text>
          <text x="222" y="154" class="mono" font-size="9.5" fill="var(--accent-strong)">DESPIECE EXPLOTADO</text>
        </svg>`
    },
    {
      id: "monge",
      era: "industrial",
      eraLabel: "Ciencia e Industria",
      year: "1795",
      title: "Gaspard Monge y la Geometría Descriptiva",
      subtitle: "Francia — Nacimiento del sistema diédrico moderno",
      summary:
        "El matemático francés Gaspard Monge publicó 'Géométrie Descriptive', formalizando la proyección ortogonal sobre dos planos perpendiculares (vertical y horizontal). Su método unificó el lenguaje técnico militar, civil y mecánico.",
      highlights: [
        "Permite resolver problemas espaciales 3D usando únicamente construcciones exactas en 2D.",
        "Fue considerado secreto militar francés durante años por su precisión en fortificaciones.",
        "Sigue siendo la base de todos los planos ortogonales actuales (Alzado, Planta y Perfil)."
      ],
      svg: `
        <svg viewBox="0 0 380 170" role="img" aria-label="Planos perpendicular vertical y horizontal de Gaspard Monge">
          <!-- Plano Vertical y Horizontal en diedro -->
          <polygon points="85,22 250,22 220,95 55,95" fill="var(--svg-fill-1)" stroke="currentColor" stroke-width="1.6"/>
          <polygon points="55,95 220,95 290,145 125,145" fill="var(--svg-fill-2)" stroke="currentColor" stroke-width="1.6"/>
          <line x1="55" y1="95" x2="220" y2="95" stroke="var(--accent-strong)" stroke-width="2.5"/>
          <circle cx="155" cy="70" r="6" fill="var(--accent-strong)"/>
          <line x1="155" y1="70" x2="155" y2="122" stroke="currentColor" stroke-dasharray="4 3"/>
          <line x1="155" y1="70" x2="132" y2="54" stroke="currentColor" stroke-dasharray="4 3"/>
          <circle cx="155" cy="122" r="3.5" fill="currentColor"/>
          <circle cx="132" cy="54" r="3.5" fill="currentColor"/>
          <text x="234" y="42" class="mono" font-size="10" fill="currentColor">PLANO VERTICAL (PV)</text>
          <text x="260" y="128" class="mono" font-size="10" fill="currentColor">PLANO HORIZONTAL (PH)</text>
          <text x="20" y="156" class="mono" font-size="9.5" fill="var(--accent-strong)">LÍNEA DE TIERRA (LT) — SISTEMA DIÉDRICO</text>
        </svg>`
    },
    {
      id: "industria",
      era: "industrial",
      eraLabel: "Ciencia e Industria",
      year: "1842 – 1950",
      title: "Cianotipos (Blueprints) y normas DIN / ISO",
      subtitle: "Revolución Industrial — Estandarización global",
      summary:
        "La fabricación en serie exigía piezas intercambiables entre fábricas. John Herschel inventó en 1842 la cianotipia (copias blancas sobre fondo azul o 'blueprints'), y en el siglo XX nacieron las normas DIN (1917) e ISO (1947).",
      highlights: [
        "Reproducción rápida y económica de planos en talleres y astilleros mediante papel fotosensible.",
        "Estandarización de formatos de papel (Serie A), rotulación, tipos de línea y tolerancias.",
        "Consolidación de herramientas clásicas: tecnígrafo, regla T, escuadras, compás y rapidógrafo."
      ],
      svg: `
        <svg viewBox="0 0 380 170" role="img" aria-label="Copia blueprint y normas DIN e ISO">
          <rect x="26" y="24" width="160" height="118" rx="4" fill="#0b3b75" stroke="#8cd1ff" stroke-width="2"/>
          <g stroke="#e6f2ff" fill="none" stroke-width="1.3">
            <rect x="42" y="40" width="90" height="58"/>
            <circle cx="87" cy="69" r="18"/>
            <line x1="62" y1="69" x2="112" y2="69" stroke-dasharray="8 3 2 3"/>
            <rect x="122" y="106" width="54" height="24"/>
          </g>
          <text x="42" y="124" class="mono" font-size="8.5" fill="#8cd1ff">BLUEPRINT 1842</text>
          <g class="mono" fill="currentColor">
            <rect x="208" y="30" width="146" height="32" rx="5" fill="var(--svg-fill-1)" stroke="currentColor"/>
            <text x="220" y="50" font-size="11">DIN (1917) · SERIE A</text>
            <rect x="208" y="72" width="146" height="32" rx="5" fill="var(--svg-fill-2)" stroke="currentColor"/>
            <text x="220" y="92" font-size="11">ISO (1947) · NORMA</text>
            <rect x="208" y="114" width="146" height="32" rx="5" fill="var(--svg-fill-3)" stroke="currentColor"/>
            <text x="220" y="134" font-size="11">ANSI / ASME Y14.5</text>
          </g>
        </svg>`
    },
    {
      id: "digital",
      era: "digital",
      eraLabel: "Era Digital (CAD/BIM)",
      year: "1963 – Hoy",
      title: "De Sketchpad al CAD 3D, BIM e IA Generativa",
      subtitle: "Revolución Digital — Diseño paramétrico y gemelos virtuales",
      summary:
        "En 1963 Ivan Sutherland creó 'Sketchpad', el primer sistema gráfico interactivo. En 1982 llegó AutoCAD a los PC y, posteriormente, el modelado paramétrico 3D y la metodología BIM integraron planos, costos y simulaciones físicas en un único modelo.",
      highlights: [
        "Sketchpad (MIT, 1963): dibujo directo en pantalla con lápiz óptico y restricciones geométricas.",
        "CAD 2D/3D (1980s–1990s): capas, bloques reutilizables y precisión matemática sin borrones.",
        "BIM, impresión 3D y diseño generativo actual: el plano es una vista viva del modelo inteligente."
      ],
      svg: `
        <svg viewBox="0 0 380 170" role="img" aria-label="Estación CAD digital con malla 3D paramétrica">
          <rect x="26" y="20" width="215" height="128" rx="8" fill="var(--bg-surface)" stroke="currentColor" stroke-width="2"/>
          <rect x="36" y="30" width="195" height="96" fill="var(--svg-fill-3)" stroke="currentColor" stroke-opacity="0.4"/>
          <polygon points="133,44 185,68 133,92 81,68" fill="var(--svg-fill-1)" stroke="var(--accent-strong)" stroke-width="1.6"/>
          <polygon points="81,68 133,92 133,116 81,92" fill="var(--svg-fill-2)" stroke="var(--accent-strong)" stroke-width="1.6"/>
          <polygon points="133,92 185,68 185,92 133,116" fill="var(--svg-fill-1)" stroke="var(--accent-strong)" stroke-width="1.6"/>
          <g class="mono" font-size="10" fill="var(--accent-strong)">
            <text x="258" y="46">1963: SKETCHPAD</text>
            <text x="258" y="72">1982: AUTOCAD</text>
            <text x="258" y="98">2000+: CAD 3D / BIM</text>
            <text x="258" y="124">HOY: GEMELO DIGITAL</text>
          </g>
        </svg>`
    }
  ];

  const timelineList = document.getElementById("timelineList");
  const timelineDetail = document.getElementById("timelineDetail");
  const filterBtns = Array.from(document.querySelectorAll(".filter-btn"));

  let currentEra = "all";
  let selectedId = TIMELINE_DATA[0].id;

  function renderTimelineDetail(item) {
    const bullets = item.highlights.map((h) => `<li>${h}</li>`).join("");
    timelineDetail.innerHTML = `
      <div class="timeline-detail__meta">
        <span class="era-pill mono">${item.eraLabel} · ${item.year}</span>
        <span class="mono label">${item.subtitle}</span>
      </div>
      <h3>${item.title}</h3>
      <div class="timeline-detail__svg">${item.svg}</div>
      <p>${item.summary}</p>
      <ul class="timeline-highlights">${bullets}</ul>
    `;
  }

  function renderTimelineList() {
    const filtered =
      currentEra === "all"
        ? TIMELINE_DATA
        : TIMELINE_DATA.filter((item) => item.era === currentEra);

    if (!filtered.some((item) => item.id === selectedId)) {
      selectedId = filtered[0].id;
    }

    timelineList.innerHTML = filtered
      .map(
        (item) => `
      <button type="button" class="timeline-item ${item.id === selectedId ? "is-selected" : ""}" data-id="${item.id}" role="listitem">
        <span class="timeline-item__year mono">${item.year} · ${item.eraLabel.toUpperCase()}</span>
        <span class="timeline-item__title">${item.title}</span>
        <span class="timeline-item__sub">${item.subtitle}</span>
      </button>
    `
      )
      .join("");

    const activeItem = filtered.find((item) => item.id === selectedId) || filtered[0];
    renderTimelineDetail(activeItem);
  }

  timelineList.addEventListener("click", (e) => {
    const btn = e.target.closest(".timeline-item");
    if (!btn) return;
    selectedId = btn.dataset.id;
    renderTimelineList();
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentEra = btn.dataset.era;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderTimelineList();
    });
  });

  renderTimelineList();

  /* ------------------------------------------------------------------------
     3. EXPLORADOR DE PROYECCIONES (ISO-E / ISO-A Y CARAS 2D ↔ 3D)
     ------------------------------------------------------------------------ */
  const orthoViewsGroup = document.getElementById("orthoViewsGroup");
  const diedroSymbol = document.getElementById("diedroSymbol");
  const systemNote = document.getElementById("systemNote");
  const systemSymbolLabel = document.getElementById("systemSymbolLabel");
  const systemBtns = Array.from(document.querySelectorAll("#systemToggle .segmented__btn"));
  const faceChips = Array.from(document.querySelectorAll("#faceSelector .chip"));
  const isoInteractiveSvg = document.getElementById("isoInteractiveSvg");

  let activeSystem = "iso-e";
  let activeFace = "all";

  function drawOrthoSystem(sys) {
    const isEuro = sys === "iso-e";
    systemSymbolLabel.textContent = isEuro ? "ISO-E (1.er Diedro)" : "ISO-A (3.er Diedro)";

    systemNote.innerHTML = isEuro
      ? "<strong>Sistema Europeo (1.er Diedro):</strong> El objeto se sitúa entre el observador y el plano de proyección. Por eso, la vista superior (Planta) se dibuja <em>debajo</em> del Alzado y el Perfil izquierdo se dibuja a la <em>derecha</em>."
      : "<strong>Sistema Americano (3.er Diedro):</strong> El plano de proyección está entre el observador y el objeto (como una caja de cristal). Por eso, la Planta se dibuja <em>arriba</em> del Alzado y el Perfil derecho a su <em>derecha</em>.";

    // Posiciones de las 3 vistas del bloque escalonado (ancho 75, alto 70, prof 65)
    // En ISO-E: Alzado arriba-izq, Planta abajo-izq, Perfil arriba-der
    // En ISO-A: Planta arriba-izq, Alzado abajo-izq, Perfil abajo-der
    const alzadoY = isEuro ? 36 : 132;
    const plantaY = isEuro ? 132 : 36;
    const perfilX = 164;

    orthoViewsGroup.innerHTML = `
      <!-- ALZADO (Frontal) -->
      <g transform="translate(60, ${alzadoY})">
        <polygon class="ortho-face" data-face="front" points="0,0 38,0 38,35 75,35 75,70 0,70" stroke="currentColor" stroke-width="2" />
        <text x="0" y="-6" class="mono" font-size="9.5" fill="var(--accent-strong)">ALZADO</text>
      </g>

      <!-- PLANTA (Superior) -->
      <g transform="translate(60, ${plantaY})">
        <rect class="ortho-face" data-face="top" x="0" y="0" width="38" height="65" stroke="currentColor" stroke-width="2" />
        <rect class="ortho-face" data-face="top" x="38" y="0" width="37" height="65" stroke="currentColor" stroke-width="2" />
        <text x="0" y="-6" class="mono" font-size="9.5" fill="var(--accent-strong)">PLANTA</text>
      </g>

      <!-- PERFIL (Lateral) -->
      <g transform="translate(${perfilX}, ${alzadoY})">
        <rect class="ortho-face" data-face="side" x="0" y="0" width="65" height="35" stroke="currentColor" stroke-width="2" />
        <rect class="ortho-face" data-face="side" x="0" y="35" width="65" height="35" stroke="currentColor" stroke-width="2" />
        <text x="0" y="-6" class="mono" font-size="9.5" fill="var(--accent-strong)">PERFIL</text>
      </g>
    `;

    // Símbolo normalizado del sistema (tronco de cono + circunferencias)
    if (isEuro) {
      diedroSymbol.innerHTML = `
        <polygon points="0,8 28,2 28,28 0,22" fill="none" stroke="currentColor" stroke-width="1.5"/>
        <circle cx="48" cy="15" r="13" fill="none" stroke="currentColor" stroke-width="1.5"/>
        <circle cx="48" cy="15" r="6" fill="none" stroke="currentColor" stroke-width="1.5"/>
        <line x1="-6" y1="15" x2="66" y2="15" stroke="var(--accent-strong)" stroke-dasharray="6 2 1 2" stroke-width="1"/>
      `;
    } else {
      diedroSymbol.innerHTML = `
        <circle cx="15" cy="15" r="13" fill="none" stroke="currentColor" stroke-width="1.5"/>
        <circle cx="15" cy="15" r="6" fill="none" stroke="currentColor" stroke-width="1.5"/>
        <polygon points="36,2 64,8 64,22 36,28" fill="none" stroke="currentColor" stroke-width="1.5"/>
        <line x1="-2" y1="15" x2="70" y2="15" stroke="var(--accent-strong)" stroke-dasharray="6 2 1 2" stroke-width="1"/>
      `;
    }

    applyFaceHighlight(activeFace);
  }

  function applyFaceHighlight(face) {
    activeFace = face;
    faceChips.forEach((c) => c.classList.toggle("is-active", c.dataset.face === face));

    const allFaces = document.querySelectorAll(".iso-face, .ortho-face");
    allFaces.forEach((el) => {
      if (face === "all") {
        el.classList.remove("is-highlighted", "is-dimmed");
      } else if (el.dataset.face === face) {
        el.classList.add("is-highlighted");
        el.classList.remove("is-dimmed");
      } else {
        el.classList.remove("is-highlighted");
        el.classList.add("is-dimmed");
      }
    });
  }

  systemBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeSystem = btn.dataset.sys;
      systemBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      drawOrthoSystem(activeSystem);
    });
  });

  faceChips.forEach((chip) => {
    chip.addEventListener("click", () => applyFaceHighlight(chip.dataset.face));
  });

  // Interacción directa al hacer clic o pasar por encima de las caras 2D/3D
  [isoInteractiveSvg, orthoViewsGroup].forEach((container) => {
    container.addEventListener("mouseover", (e) => {
      const faceEl = e.target.closest("[data-face]");
      if (faceEl) applyFaceHighlight(faceEl.dataset.face);
    });
    container.addEventListener("click", (e) => {
      const faceEl = e.target.closest("[data-face]");
      if (faceEl) {
        const next = activeFace === faceEl.dataset.face ? "all" : faceEl.dataset.face;
        applyFaceHighlight(next);
      }
    });
  });

  drawOrthoSystem(activeSystem);

  /* ------------------------------------------------------------------------
     4. COMPARADOR DE FORMATOS DE PAPEL SERIE A (ISO 216)
     ------------------------------------------------------------------------ */
  const PAPER_DATA = {
    A0: {
      dims: "841 × 1189 mm",
      area: "1.00 m² (1 000 000 mm²)",
      ratio: "Formato base de la serie A",
      use: "Planos maestros de urbanismo, ingeniería civil, plantas industriales y grandes conjuntos."
    },
    A1: {
      dims: "594 × 841 mm",
      area: "0.50 m² (½ de A0)",
      ratio: "Mitad exacta de un pliego A0",
      use: "Planos arquitectónicos completos, estructuras, instalaciones de edificios y maquinaria."
    },
    A2: {
      dims: "420 × 594 mm",
      area: "0.25 m² (¼ de A0)",
      ratio: "Mitad exacta de un pliego A1",
      use: "Láminas académicas, conjuntos mecánicos medianos, detalles constructivos."
    },
    A3: {
      dims: "297 × 420 mm",
      area: "0.125 m² (⅛ de A0)",
      ratio: "Doble de un folio A4",
      use: "El formato más práctico en taller y obra para piezas mecánicas, esquemas eléctricos y entregas."
    },
    A4: {
      dims: "210 × 297 mm",
      area: "0.0625 m² (1/16 de A0)",
      ratio: "Formato estándar de oficina",
      use: "Despieces pequeños, memorias descriptivas, listas de materiales y croquis acotados."
    }
  };

  const paperRects = Array.from(document.querySelectorAll(".paper-rect"));
  const paperBtns = Array.from(document.querySelectorAll(".paper-btn"));
  const paperInfo = document.getElementById("paperInfo");

  function selectPaper(size) {
    const info = PAPER_DATA[size];
    if (!info) return;

    paperRects.forEach((r) => r.classList.toggle("is-selected", r.dataset.paper === size));
    paperBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.paper === size));

    paperInfo.innerHTML = `
      <div><strong>Formato ${size}</strong> · Dimensiones: <span class="mono">${info.dims}</span></div>
      <div>Superficie: <span class="mono">${info.area}</span> · ${info.ratio}</div>
      <div style="margin-top:0.3rem; color: var(--text-muted);"><strong>Uso habitual:</strong> ${info.use}</div>
    `;
  }

  paperRects.forEach((r) => r.addEventListener("click", () => selectPaper(r.dataset.paper)));
  paperBtns.forEach((b) => b.addEventListener("click", () => selectPaper(b.dataset.paper)));
  selectPaper("A0");

  /* ------------------------------------------------------------------------
     5. SIMULADOR DE ESCALAS NORMALIZADAS
     ------------------------------------------------------------------------ */
  const scaleButtons = Array.from(document.querySelectorAll("#scalePresets .chip"));
  const realLengthInput = document.getElementById("realLengthInput");
  const realLengthVal = document.getElementById("realLengthVal");
  const activeScaleText = document.getElementById("activeScaleText");
  const drawnLengthText = document.getElementById("drawnLengthText");
  const scaleExplain = document.getElementById("scaleExplain");

  let activeScale = "1:1";

  function updateScaleCalculator() {
    const realMm = Number(realLengthInput.value);
    const [numStr, denStr] = activeScale.split(":");
    const num = Number(numStr);
    const den = Number(denStr);
    const factor = num / den;
    const drawnMm = realMm * factor;

    realLengthVal.textContent = `${realMm} mm (${(realMm / 1000).toFixed(2)} m)`;
    drawnLengthText.textContent = `${drawnMm.toFixed(1)} mm (${(drawnMm / 10).toFixed(2)} cm)`;

    if (num > den) {
      activeScaleText.textContent = `${activeScale} — Ampliación`;
      scaleExplain.textContent = `Cada milímetro real se multiplica por ${num} en el plano. Ideal para piezas de relojería, microcomponentes o electrónica.`;
    } else if (num < den) {
      activeScaleText.textContent = `${activeScale} — Reducción`;
      scaleExplain.textContent = `El tamaño real se divide entre ${den} para que quepa en el papel. Muy usada en arquitectura, carpintería y topografía.`;
    } else {
      activeScaleText.textContent = "1:1 — Natural";
      scaleExplain.textContent = "El objeto se representa exactamente con su tamaño real. Ideal para piezas mecánicas pequeñas o medianas.";
    }
  }

  scaleButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeScale = btn.dataset.scale;
      scaleButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
      updateScaleCalculator();
    });
  });

  realLengthInput.addEventListener("input", updateScaleCalculator);
  updateScaleCalculator();

  /* ------------------------------------------------------------------------
     6. TIPOS DE PLANOS Y MODAL DETALLADO
     ------------------------------------------------------------------------ */
  const PLANS_DATA = [
    {
      id: "arquitectonico",
      code: "PLN-ARQ // 01",
      title: "Plano Arquitectónico",
      scale: "Esc. 1:50 – 1:100",
      summary: "Define la distribución espacial de edificaciones: plantas, fachadas, cortes, cotas de ambientes, puertas, ventanas y mobiliario.",
      elements: [
        "Muros de carga y tabiquería con espesores reales.",
        "Barrido de apertura de puertas, ventanas y escaleras con flecha de subida.",
        "Cotas parciales, cotas totales y niveles de piso terminado (NPT)."
      ],
      svg: `
        <svg viewBox="0 0 280 160" aria-hidden="true">
          <rect x="24" y="20" width="232" height="120" fill="none" stroke="currentColor" stroke-width="3.5"/>
          <line x1="130" y1="20" x2="130" y2="100" stroke="currentColor" stroke-width="2.6"/>
          <line x1="130" y1="75" x2="256" y2="75" stroke="currentColor" stroke-width="2.6"/>
          <!-- Puerta abatida -->
          <line x1="130" y1="100" x2="130" y2="136" stroke="var(--bg-elevated)" stroke-width="5"/>
          <line x1="130" y1="102" x2="160" y2="102" stroke="var(--accent-strong)" stroke-width="1.5"/>
          <path d="M160 102 A 30 30 0 0 1 130 132" fill="none" stroke="var(--accent-strong)" stroke-dasharray="3 2"/>
          <!-- Ventana -->
          <rect x="60" y="17" width="44" height="6" fill="var(--bg-surface)" stroke="var(--accent-strong)" stroke-width="1.4"/>
          <text x="52" y="84" class="mono" font-size="9.5" fill="currentColor">SALA</text>
          <text x="168" y="52" class="mono" font-size="9.5" fill="currentColor">ESTUDIO</text>
          <text x="168" y="112" class="mono" font-size="9.5" fill="currentColor">ACCESO</text>
        </svg>`
    },
    {
      id: "mecanico",
      code: "PLN-MEC // 02",
      title: "Plano Mecánico / Industrial",
      scale: "Esc. 1:1 – 2:1",
      summary: "Detalla piezas de maquinaria, conjuntos y mecanismos con vistas ortogonales, cortes rayados, roscas, acabados superficiales y tolerancias.",
      elements: [
        "Vistas normalizadas y secciones con rayado a 45° para mostrar cavidades internas.",
        "Ejes de simetría en línea de trazo y punto.",
        "Tolerancias dimensionales y geométricas (GD&T) para mecanizado CNC o torno."
      ],
      svg: `
        <svg viewBox="0 0 280 160" aria-hidden="true">
          <defs>
            <pattern id="hatch" width="8" height="8" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="8" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.2"/>
            </pattern>
          </defs>
          <!-- Vista lateral brida -->
          <circle cx="72" cy="80" r="42" fill="var(--svg-fill-3)" stroke="currentColor" stroke-width="2"/>
          <circle cx="72" cy="80" r="16" fill="var(--bg-elevated)" stroke="currentColor" stroke-width="1.8"/>
          <circle cx="72" cy="80" r="30" fill="none" stroke="var(--accent-strong)" stroke-dasharray="10 3 2 3"/>
          <line x1="20" y1="80" x2="258" y2="80" stroke="var(--accent-strong)" stroke-dasharray="12 3 2 3"/>
          <line x1="72" y1="26" x2="72" y2="134" stroke="var(--accent-strong)" stroke-dasharray="12 3 2 3"/>
          <!-- Corte A-A -->
          <rect x="150" y="38" width="24" height="26" fill="url(#hatch)" stroke="currentColor" stroke-width="1.8"/>
          <rect x="150" y="96" width="24" height="26" fill="url(#hatch)" stroke="currentColor" stroke-width="1.8"/>
          <rect x="174" y="58" width="58" height="44" fill="var(--svg-fill-1)" stroke="currentColor" stroke-width="1.8"/>
          <rect x="150" y="64" width="82" height="32" fill="var(--bg-elevated)" stroke="currentColor" stroke-width="1.4"/>
        </svg>`
    },
    {
      id: "electrico",
      code: "PLN-ELE // 03",
      title: "Plano Eléctrico y Electrónico",
      scale: "Esquemático / S/E",
      summary: "Representa circuitos de potencia, iluminación, tableros de distribución, puesta a tierra o esquemas electrónicos mediante simbología normalizada.",
      elements: [
        "Diagramas unifilares y multifilares según normas IEC o ANSI/IEEE.",
        "Simbología estándar para interruptores, luminarias, motores y protecciones.",
        "Calibre de conductores, circuitos independientes y cuadro de cargas."
      ],
      svg: `
        <svg viewBox="0 0 280 160" aria-hidden="true">
          <rect x="28" y="54" width="38" height="52" fill="var(--svg-fill-2)" stroke="currentColor" stroke-width="1.8"/>
          <text x="34" y="84" class="mono" font-size="10" fill="currentColor">T.G.</text>
          <polyline points="66,70 120,70 120,42 185,42" fill="none" stroke="var(--accent-strong)" stroke-width="2"/>
          <polyline points="66,94 150,94 150,122 218,122" fill="none" stroke="currentColor" stroke-width="1.8"/>
          <!-- Símbolo luminaria -->
          <circle cx="198" cy="42" r="12" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.8"/>
          <line x1="190" y1="34" x2="206" y2="50" stroke="currentColor" stroke-width="1.6"/>
          <line x1="206" y1="34" x2="190" y2="50" stroke="currentColor" stroke-width="1.6"/>
          <!-- Símbolo toma -->
          <circle cx="230" cy="122" r="10" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.8"/>
          <line x1="230" y1="112" x2="230" y2="132" stroke="currentColor" stroke-width="1.8"/>
          <text x="172" y="24" class="mono" font-size="9" fill="var(--accent-strong)">LUMINARIA 2x18W</text>
          <text x="175" y="146" class="mono" font-size="9" fill="currentColor">TOMA DOBLE + T</text>
        </svg>`
    },
    {
      id: "topografico",
      code: "PLN-TOP // 04",
      title: "Plano Topográfico",
      scale: "Esc. 1:500 – 1:5000",
      summary: "Describe con exactitud las características físicas del relieve de un terreno: curvas de nivel, pendientes, linderos, cursos de agua y coordenadas geográficas.",
      elements: [
        "Curvas de nivel maestras e intermedias con su cota de altitud sobre el nivel del mar.",
        "Rosa de los vientos / Norte geográfico o magnético y cuadro de coordenadas UTM.",
        "Delimitación de parcelas, caminos existentes, taludes y accidentes geográficos."
      ],
      svg: `
        <svg viewBox="0 0 280 160" aria-hidden="true">
          <g fill="none" stroke="currentColor">
            <path d="M20 130 Q 95 100, 145 120 T 260 96" stroke-width="1.3" stroke-opacity="0.65"/>
            <path d="M25 102 Q 100 66, 155 88 T 255 64" stroke-width="1.8" stroke="var(--accent-strong)"/>
            <path d="M40 72 Q 108 38, 165 56 T 242 36" stroke-width="1.3" stroke-opacity="0.7"/>
            <ellipse cx="145" cy="48" rx="44" ry="18" fill="var(--svg-fill-1)" stroke="var(--accent-strong)" stroke-width="1.6"/>
          </g>
          <g class="mono" font-size="9" fill="var(--accent-strong)">
            <text x="130" y="51">+125 m</text>
            <text x="190" y="84">+115 m</text>
            <text x="208" y="122">+105 m</text>
          </g>
          <!-- Norte -->
          <polygon points="246,18 252,36 246,32 240,36" fill="var(--accent-strong)"/>
          <text x="242" y="14" class="mono" font-size="9.5" fill="currentColor">N</text>
        </svg>`
    },
    {
      id: "instalaciones",
      code: "PLN-INS // 05",
      title: "Plano de Instalaciones (Hidrosanitario / HVAC)",
      scale: "Esc. 1:50 – 1:100",
      summary: "Muestra el recorrido de tuberías de agua fría, agua caliente, desagües, gas, protección contra incendios y ductos de climatización.",
      elements: [
        "Líneas diferenciadas por código de color o trazo según fluido (AF, AC, D, GAS).",
        "Pendientes mínimas en tuberías sanitarias, diámetros nominales y sentido de flujo.",
        "Isometrías sanitarias o hidráulicas para visualizar montantes verticales."
      ],
      svg: `
        <svg viewBox="0 0 280 160" aria-hidden="true">
          <!-- Red isométrica de tuberías -->
          <polyline points="40,120 110,120 110,55 210,55" fill="none" stroke="var(--accent-strong)" stroke-width="3"/>
          <polyline points="40,136 142,136 142,88 232,88" fill="none" stroke="currentColor" stroke-width="2.2" stroke-dasharray="8 4"/>
          <!-- Válvula -->
          <polygon points="154,47 170,55 154,63" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.6"/>
          <polygon points="186,47 170,55 186,63" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.6"/>
          <line x1="170" y1="55" x2="170" y2="38" stroke="currentColor" stroke-width="1.6"/>
          <line x1="162" y1="38" x2="178" y2="38" stroke="currentColor" stroke-width="2"/>
          <text x="40" y="108" class="mono" font-size="9" fill="var(--accent-strong)">AGUA FRÍA Ø1"</text>
          <text x="150" y="110" class="mono" font-size="9" fill="currentColor">DESAGÜE PVC Ø4" (2%)</text>
        </svg>`
    },
    {
      id: "estructural",
      code: "PLN-EST // 06",
      title: "Plano Estructural y Urbanístico",
      scale: "Esc. 1:50 – 1:2000",
      summary: "Incluye planos de cimentaciones, columnas, vigas y armaduras de acero en obra civil, así como planos urbanísticos de zonificación, vías y lotes.",
      elements: [
        "Ejes estructurales alfanuméricos (1, 2, 3 / A, B, C) para ubicar columnas y zapatas.",
        "Despiece de acero de refuerzo (varillas, estribos, longitudes de anclaje).",
        "En urbanismo: uso de suelo, perfiles viales, áreas verdes y servicios públicos."
      ],
      svg: `
        <svg viewBox="0 0 280 160" aria-hidden="true">
          <!-- Ejes estructurales -->
          <g stroke="var(--accent-strong)" stroke-dasharray="10 3 2 3" stroke-width="1">
            <line x1="65" y1="22" x2="65" y2="142"/>
            <line x1="215" y1="22" x2="215" y2="142"/>
            <line x1="30" y1="48" x2="250" y2="48"/>
            <line x1="30" y1="118" x2="250" y2="118"/>
          </g>
          <!-- Zapatas y columnas -->
          <g fill="var(--svg-fill-1)" stroke="currentColor" stroke-width="1.6">
            <rect x="48" y="31" width="34" height="34"/>
            <rect x="198" y="31" width="34" height="34"/>
            <rect x="48" y="101" width="34" height="34"/>
            <rect x="198" y="101" width="34" height="34"/>
          </g>
          <g fill="currentColor">
            <rect x="59" y="42" width="12" height="12"/>
            <rect x="209" y="42" width="12" height="12"/>
            <rect x="59" y="112" width="12" height="12"/>
            <rect x="209" y="112" width="12" height="12"/>
          </g>
          <!-- Vigas de enlace -->
          <rect x="71" y="45" width="138" height="6" fill="var(--svg-fill-2)" stroke="currentColor" stroke-width="1"/>
          <rect x="71" y="115" width="138" height="6" fill="var(--svg-fill-2)" stroke="currentColor" stroke-width="1"/>
          <text x="61" y="16" class="mono" font-size="9.5" fill="var(--accent-strong)">A</text>
          <text x="211" y="16" class="mono" font-size="9.5" fill="var(--accent-strong)">B</text>
        </svg>`
    }
  ];

  const plansGrid = document.getElementById("plansGrid");
  const planModal = document.getElementById("planModal");
  const modalBody = document.getElementById("modalBody");
  const modalClose = document.getElementById("modalClose");
  const modalBackdrop = document.getElementById("modalBackdrop");

  plansGrid.innerHTML = PLANS_DATA.map(
    (plan) => `
    <article class="plan-card">
      <div class="plan-card__preview">${plan.svg}</div>
      <div class="plan-card__body">
        <span class="plan-card__code mono">${plan.code}</span>
        <h3>${plan.title}</h3>
        <p>${plan.summary}</p>
        <div class="plan-card__footer">
          <span class="plan-card__scale mono">${plan.scale}</span>
          <button class="plan-card__btn" type="button" data-plan-id="${plan.id}">Ver ficha técnica</button>
        </div>
      </div>
    </article>
  `
  ).join("");

  function openPlanModal(planId) {
    const plan = PLANS_DATA.find((p) => p.id === planId);
    if (!plan) return;

    modalBody.innerHTML = `
      <span class="era-pill mono">${plan.code} · ${plan.scale}</span>
      <h2 id="modalTitle" style="margin: 0.7rem 0 0.45rem;">${plan.title}</h2>
      <p style="margin:0; color: var(--text-muted);">${plan.summary}</p>
      <div class="modal__svg-box">${plan.svg}</div>
      <h4 style="margin: 0 0 0.35rem;">Elementos característicos que incluye:</h4>
      <ul class="modal__list">
        ${plan.elements.map((el) => `<li>${el}</li>`).join("")}
      </ul>
    `;
    planModal.hidden = false;
    modalClose.focus();
  }

  function closePlanModal() {
    planModal.hidden = true;
  }

  plansGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-plan-id]");
    if (btn) openPlanModal(btn.dataset.planId);
  });

  modalClose.addEventListener("click", closePlanModal);
  modalBackdrop.addEventListener("click", closePlanModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !planModal.hidden) {
      closePlanModal();
    }
  });
})();
