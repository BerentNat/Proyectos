/* ==========================================================================
   MOCK DATABASE & INITIAL STATE
   ========================================================================== */

const COURSES_DATA = [
    {
        id: "c1",
        schoolId: "s1",
        schoolName: "Escuela de Frontend Moderno",
        title: "React 19 Essentials",
        type: "formal", // Formal course
        tag: "Curso Obligatorio",
        desc: "Domina Server Components, el hook use, Actions nativos y las nuevas optimizaciones de compilación de React 19.",
        badgeId: "react-badge",
        badgeName: "Maestro de React",
        badgeDesc: "Aprobó el examen teórico y práctico de React 19.",
        badgeIcon: "code-2",
        classes: [
            { id: "c1-1", title: "Introducción y React Server Components (RSC)", duration: "05:15", durationSec: 315 },
            { id: "c1-2", title: "El nuevo Hook 'use' para Promesas y Contexto", duration: "07:30", durationSec: 450 },
            { id: "c1-3", title: "Actions y Atributo 'action' en Formularios", duration: "06:45", durationSec: 405 },
            { id: "c1-4", title: "Transiciones Avanzadas y useOptimistic", duration: "08:12", durationSec: 492 }
        ],
        evaluationType: "exam",
        examQuestions: [
            {
                q: "¿Cuál es una de las principales ventajas de los React Server Components (RSC)?",
                options: [
                    "Reducen el tamaño del código JavaScript enviado al navegador cliente.",
                    "Permiten usar useState y useEffect en componentes de servidor sin declarar directivas.",
                    "Reemplazan por completo a la base de datos SQL del servidor."
                ],
                correct: 0
            },
            {
                q: "En React 19, ¿qué permite hacer el nuevo hook 'use' a diferencia de los hooks tradicionales?",
                options: [
                    "Se puede llamar condicionalmente y dentro de bucles o declaraciones if.",
                    "Se ejecuta únicamente en el servidor remoto.",
                    "Es el único hook que no causa re-renderizados."
                ],
                correct: 0
            },
            {
                q: "¿Qué problema resuelven los 'Actions' en los formularios de React 19?",
                options: [
                    "Administran automáticamente el estado de envío, errores y optimismo sin control manual.",
                    "Previenen que se use CSS en el formulario.",
                    "Permiten enviar datos sin conexión a internet."
                ],
                correct: 0
            }
        ]
    },
    {
        id: "c2",
        schoolId: "s1",
        schoolName: "Escuela de Frontend Moderno",
        title: "CSS Animaciones Avanzadas",
        type: "informal", // Informal workshop
        tag: "Taller Electivo",
        desc: "Diseña micro-interacciones premium usando aceleración por hardware, variables dinámicas y la View Transitions API.",
        badgeId: "css-badge",
        badgeName: "Mago de CSS",
        badgeDesc: "Entregó un proyecto con View Transitions API.",
        badgeIcon: "wand-2",
        classes: [
            { id: "c2-1", title: "Custom Properties y Funciones Matemáticas Calc", duration: "06:20", durationSec: 380 },
            { id: "c2-2", title: "Orquestación de Keyframes con Aceleración GPU", duration: "08:05", durationSec: 485 },
            { id: "c2-3", title: "View Transitions API para Navegaciones Fluidas", duration: "09:30", durationSec: 570 }
        ],
        evaluationType: "project",
        projectBrief: {
            title: "Taller de Transiciones de Vista Fluidas",
            desc: "Crea una galería de productos interactiva donde el usuario pueda hacer clic en una tarjeta y ver cómo la imagen se expande suavemente a la vista de detalle utilizando la API nativa de 'document.startViewTransition'.",
            requirements: [
                "Utilizar la View Transitions API de CSS/JS.",
                "Estructura semántica HTML5 y estilos limpios.",
                "Subir código fuente a un repositorio público en GitHub."
            ]
        }
    },
    {
        id: "c3",
        schoolId: "s1",
        schoolName: "Escuela de Frontend Moderno",
        title: "Actualización: Tailwind CSS v4",
        type: "informal", // Update
        tag: "Actualización Tecnológica",
        desc: "Descubre el nuevo compilador nativo ultra rápido escrito en Rust y la arquitectura sin archivos de configuración JS.",
        badgeId: "tailwind-badge",
        badgeName: "Ninja de Tailwind",
        badgeDesc: "Completó la actualización rápida de Tailwind v4.",
        badgeIcon: "wind",
        classes: [
            { id: "c3-1", title: "Compilación Nativa Oxide y Configuración Cero", duration: "05:10", durationSec: 310 },
            { id: "c3-2", title: "Directivas CSS y Declaración del Tema con @theme", duration: "06:40", durationSec: 400 }
        ],
        evaluationType: "exam",
        examQuestions: [
            {
                q: "¿Cómo se personaliza el tema (colores, fuentes) en Tailwind CSS v4?",
                options: [
                    "Creando un archivo javascript tailwind.config.js.",
                    "Directamente en el archivo CSS usando la directiva @theme y variables CSS estándar.",
                    "Mediante parámetros en la URL de instalación."
                ],
                correct: 1
            },
            {
                q: "¿Cuál es el motor de compilación que impulsa Tailwind v4?",
                options: [
                    "Oxide, un motor nativo de alto rendimiento desarrollado en Rust.",
                    "PostCSS con Webpack tradicional.",
                    "Babel y SWC combinados."
                ],
                correct: 0
            }
        ]
    },
    {
        id: "c4",
        schoolId: "s2",
        schoolName: "Escuela de Inteligencia Artificial & Datos",
        title: "Fundamentos de LLMs y Prompting",
        type: "formal", // Formal
        tag: "Curso Obligatorio",
        desc: "Aprende el funcionamiento interno del mecanismo de atención y las técnicas avanzadas de prompting sistémico.",
        badgeId: "prompt-badge",
        badgeName: "Experto en Prompts",
        badgeDesc: "Aprobó el examen técnico de prompting sistémico.",
        badgeIcon: "brain-circuit",
        classes: [
            { id: "c4-1", title: "Arquitectura Transformer: Atención es todo lo que necesitas", duration: "07:15", durationSec: 435 },
            { id: "c4-2", title: "Prompting de Cadena de Pensamiento (Chain of Thought)", duration: "08:45", durationSec: 525 },
            { id: "c4-3", title: "Few-Shot Prompting y Delimitadores Estructurados", duration: "06:50", durationSec: 410 }
        ],
        evaluationType: "exam",
        examQuestions: [
            {
                q: "¿Qué hace el mecanismo de auto-atención (self-attention) en un Transformer?",
                options: [
                    "Permite que el modelo asocie palabras en una oración sin importar su posición relativa física.",
                    "Previene que el modelo consuma mucha memoria RAM.",
                    "Traduce el texto a código binario directamente."
                ],
                correct: 0
            },
            {
                q: "¿Cuál es el objetivo principal del Prompting de Cadena de Pensamiento (CoT)?",
                options: [
                    "Forzar al modelo a escribir una explicación lógica y secuencial de su razonamiento antes de dar la respuesta.",
                    "Hacer que el modelo sea más rápido en responder.",
                    "Permitir la traducción automática de lenguajes."
                ],
                correct: 0
            }
        ]
    },
    {
        id: "c5",
        schoolId: "s2",
        schoolName: "Escuela de Inteligencia Artificial & Datos",
        title: "Agentes Autónomos con LangChain",
        type: "informal", // Workshop
        tag: "Taller Electivo",
        desc: "Desarrolla sistemas con autonomía para tomar decisiones llamando herramientas locales y de APIs externas.",
        badgeId: "langchain-badge",
        badgeName: "Creador de Agentes",
        badgeDesc: "Entregó el proyecto de agente con acceso a herramientas.",
        badgeIcon: "cpu",
        classes: [
            { id: "c5-1", title: "Concepto del bucle de Razonamiento y Acción (ReAct)", duration: "06:12", durationSec: 372 },
            { id: "c5-2", title: "Binding de Herramientas y Tool Calling nativo", duration: "08:24", durationSec: 504 }
        ],
        evaluationType: "project",
        projectBrief: {
            title: "Agente LangChain Multi-Herramientas",
            desc: "Construye un agente de IA en Node.js o Python usando LangChain que cuente con dos herramientas: un buscador web simulado y una calculadora matemática. El agente debe razonar qué herramienta usar para responder preguntas del tipo: 'Busca el precio del litio hoy y calcula cuánto costarían 5 toneladas'.",
            requirements: [
                "Utilizar la estructura de agente ReAct en LangChain.",
                "Crear al menos dos herramientas funcionales independientes.",
                "Proporcionar código en GitHub e instrucciones de inicio."
            ]
        }
    }
];

const INITIAL_COMMENTS = {
    "c1-1": [
        {
            id: "com-1",
            name: "Sofía Martínez",
            avatar: "SM",
            role: "mentor",
            time: "hace 2 horas",
            body: "¡Bienvenidos a la clase inaugural de React 19! Recordatorio importante: Los Server Components por defecto no envían código JS al cliente. Si necesitan interactividad mediante eventos (como onClick) o hooks de estado, agreguen la directiva 'use client' en la parte superior.",
            replies: [
                {
                    id: "rep-1",
                    name: "Daniel Castro",
                    avatar: "DC",
                    role: "student",
                    time: "hace 1 hora",
                    body: "Excelente aclaración Sofía. Me costó entender que no todo componente necesita interactividad."
                }
            ]
        },
        {
            id: "com-2",
            name: "Alejandro Pérez",
            avatar: "AP",
            role: "student",
            time: "hace 45 minutos",
            body: "Pregunta: ¿Se pueden realizar consultas directas a bases de datos dentro de un Server Component?",
            replies: []
        }
    ],
    "c1-2": [
        {
            id: "com-3",
            name: "Sofía Martínez",
            avatar: "SM",
            role: "mentor",
            time: "hace 1 día",
            body: "El hook 'use' es genial porque rompe con las restricciones de los hooks tradicionales. Pueden meterlo dentro de bloques if o bucles para cargar datos en base a condiciones.",
            replies: []
        }
    ],
    "c2-1": [
        {
            id: "com-4",
            name: "Esteban López",
            avatar: "EL",
            role: "mentor",
            time: "hace 3 días",
            body: "Para este taller, traten de usar variables CSS locales (`--mi-color`) y manipúlenlas con Javascript en respuesta al cursor. El rendimiento es infinitamente mejor.",
            replies: []
        }
    ]
};

// Global App State
let appState = {
    user: {
        username: "Natta",
        rank: "Codificador Inicial",
        xp: 1250,
        streak: 5,
        completedClasses: ["c1-1"], // Default starting classes
        completedCourses: [],
        submittedProjects: [],
        unlockedBadges: ["welcome-badge"], // Default badge
        theme: "dark"
    },
    activeView: "dashboard",
    activeCourseId: "c1",
    activeClassIndex: 0,
    video: {
        isPlaying: false,
        currentTime: 0,
        playbackSpeed: 1,
        intervalId: null
    },
    exam: {
        currentQuestionIndex: 0,
        selectedAnswers: [],
        activeCourseId: null
    },
    projectSubmit: {
        activeCourseId: null,
        status: "idle", // idle, submitting, success
        currentStep: 0
    }
};

/* ==========================================================================
   APP INITIALIZATION & ROUTING
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    // Load state from localStorage if exists
    loadState();
    
    // Sync Initial Theme
    document.body.setAttribute("data-theme", appState.user.theme);
    syncThemeButtons();

    // Render Sidebars status
    updateSidebarUserStatus();
    updateHeaderStats();

    // Render default view
    renderView(appState.activeView);

    // Initialize Global Nav Events
    document.querySelectorAll(".nav-item").forEach(item => {
        item.addEventListener("click", (e) => {
            e.preventDefault();
            const view = item.getAttribute("data-view");
            if (view === "class-player") {
                // Navigate to current active course class
                navigateToClass(appState.activeCourseId, appState.activeClassIndex);
            } else {
                navigate(view);
            }
        });
    });

    // Theme Switcher Event
    document.getElementById("theme-toggle").addEventListener("click", toggleTheme);

    // AI Helper Tutor events
    const helperAvatar = document.getElementById("helper-avatar");
    const helperBubble = document.getElementById("helper-bubble");
    const helperClose = document.getElementById("helper-close");
    const helperBtn = document.getElementById("helper-btn");

    helperAvatar.addEventListener("click", () => {
        // Generate contextual tip based on active view and state
        updateAITutorTip();
        helperBubble.classList.toggle("active");
    });

    helperClose.addEventListener("click", (e) => {
        e.stopPropagation();
        helperBubble.classList.remove("active");
    });

    helperBtn.addEventListener("click", () => {
        helperBubble.classList.remove("active");
        handleAITutorRecommendation();
    });

    // Setup Lucide icons
    lucide.createIcons();

    // Check streak notification on load
    showToast(`🔥 ¡Bienvenido de nuevo! Mantienes tu racha de ${appState.user.streak} días.`, "info");
});

// Navigation Engine
function navigate(viewName) {
    appState.activeView = viewName;
    saveState();

    // Update active nav item class
    document.querySelectorAll(".nav-item").forEach(item => {
        item.classList.remove("active");
        if (item.getAttribute("data-view") === viewName || (viewName === "class-player" && item.id === "nav-class-player")) {
            item.classList.add("active");
        }
    });

    // Stop video player if changing view
    if (viewName !== "class-player") {
        pauseVideo();
    }

    renderView(viewName);
}

function renderView(viewName) {
    const container = document.getElementById("view-container");
    container.innerHTML = ""; // Clear

    switch (viewName) {
        case "dashboard":
            renderDashboard(container);
            break;
        case "paths":
            renderPaths(container);
            break;
        case "class-player":
            renderClassPlayer(container);
            break;
        case "credentials":
            renderCredentials(container);
            break;
        case "exam":
            renderExam(container);
            break;
        case "project-submit":
            renderProjectSubmit(container);
            break;
        default:
            renderDashboard(container);
    }
    
    // Refresh Icons
    lucide.createIcons();
}

/* ==========================================================================
   STATE PERSISTENCE
   ========================================================================== */
function saveState() {
    localStorage.setItem("ava_app_state", JSON.stringify(appState));
}

function loadState() {
    const saved = localStorage.getItem("ava_app_state");
    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            // Deep merge user and settings
            appState.user = { ...appState.user, ...parsed.user };
            appState.activeCourseId = parsed.activeCourseId || appState.activeCourseId;
            appState.activeClassIndex = parsed.activeClassIndex !== undefined ? parsed.activeClassIndex : appState.activeClassIndex;
            appState.activeView = parsed.activeView || appState.activeView;
        } catch (e) {
            console.error("Error restoring local storage state", e);
        }
    }
}

/* ==========================================================================
   THEMING SYSTEM
   ========================================================================== */
function toggleTheme() {
    appState.user.theme = appState.user.theme === "dark" ? "light" : "dark";
    saveState();
    document.body.setAttribute("data-theme", appState.user.theme);
    syncThemeButtons();
}

function syncThemeButtons() {
    const sunIcon = document.getElementById("theme-icon-sun");
    const moonIcon = document.getElementById("theme-icon-moon");
    if (appState.user.theme === "dark") {
        sunIcon.classList.remove("hidden");
        moonIcon.classList.add("hidden");
    } else {
        sunIcon.classList.add("hidden");
        moonIcon.classList.remove("hidden");
    }
}

/* ==========================================================================
   GAMIFICATION SYSTEM (XP, STREAKS, LEVEL)
   ========================================================================== */
function addXP(amount) {
    const prevLevel = getLevel(appState.user.xp);
    appState.user.xp += amount;
    const newLevel = getLevel(appState.user.xp);

    saveState();
    updateHeaderStats();
    updateSidebarUserStatus();

    showToast(`✨ +${amount} XP ganados`, "xp-toast");

    if (newLevel > prevLevel) {
        // LEVEL UP!
        showToast(`🎉 ¡SUBISTE DE NIVEL! Ahora eres Nivel ${newLevel} 🚀`, "success");
        triggerConfetti();
        updateUserRank();
    }
}

function getLevel(xp) {
    return Math.floor(xp / 1000) + 1;
}

function getXPProgress(xp) {
    const level = getLevel(xp);
    const xpInThisLevel = xp - (level - 1) * 1000;
    return (xpInThisLevel / 1000) * 1000; // Returns absolute XP inside level out of 1000
}

function updateUserRank() {
    const lvl = getLevel(appState.user.xp);
    let rank = "Codificador Inicial";
    if (lvl >= 2) rank = "Aspirante Frontend";
    if (lvl >= 3) rank = "Desarrollador Junior";
    if (lvl >= 4) rank = "Arquitecto de Código";
    if (lvl >= 5) rank = "Científico de Sistemas";
    
    appState.user.rank = rank;
    saveState();
    updateSidebarUserStatus();
}

function updateSidebarUserStatus() {
    document.getElementById("sidebar-username").innerText = appState.user.username;
    document.getElementById("sidebar-userrank").innerText = appState.user.rank;
    
    const lvl = getLevel(appState.user.xp);
    const xpInLvl = appState.user.xp - (lvl - 1) * 1000;
    
    document.getElementById("sidebar-xp-text").innerText = `${xpInLvl}/1000 XP`;
    document.getElementById("sidebar-level-text").innerText = `Nivel ${lvl}`;
    document.getElementById("sidebar-xp-fill").style.width = `${(xpInLvl / 1000) * 1000 / 10}%`;

    // Sidebar Avatar letter
    document.getElementById("sidebar-avatar").innerText = appState.user.username.charAt(0).toUpperCase();
}

function updateHeaderStats() {
    document.getElementById("header-xp").innerText = `${appState.user.xp.toLocaleString()} XP`;
    document.getElementById("header-streak").innerText = `${appState.user.streak} días`;
}

// Toast alerts utility
function showToast(message, type = "info") {
    const container = document.getElementById("toast-container");
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    
    let iconName = "info";
    if (type === "success") iconName = "check-circle";
    if (type === "xp-toast") iconName = "sparkles";
    if (type === "error") iconName = "alert-triangle";

    toast.innerHTML = `
        <i data-lucide="${iconName}"></i>
        <span class="toast-text">${message}</span>
    `;
    container.appendChild(toast);
    lucide.createIcons();

    setTimeout(() => {
        toast.style.animation = "slideInToast 0.3s reverse forwards";
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

/* ==========================================================================
   VIEW RENDERING: DASHBOARD
   ========================================================================== */
function renderDashboard(container) {
    const lvl = getLevel(appState.user.xp);
    const completedCoursesCount = appState.user.completedCourses.length;
    
    // Get Recommendations
    const recommendations = getSmartRecommendations();

    let recHTML = "";
    recommendations.forEach(rec => {
        const isFormal = rec.course.type === "formal";
        const tagClass = isFormal ? "tag-formal" : "tag-informal";
        const iconName = isFormal ? "graduation-cap" : "rocket";
        const colorClass = isFormal ? "" : "informal";

        recHTML += `
            <div class="recommendation-item">
                <div class="rec-content">
                    <div class="rec-icon ${colorClass}">
                        <i data-lucide="${iconName}"></i>
                    </div>
                    <div class="rec-details">
                        <span class="rec-title">${rec.course.title}</span>
                        <div class="rec-meta">
                            <span class="${tagClass}">${rec.course.tag}</span>
                            • <span>${rec.actionText}</span>
                        </div>
                    </div>
                </div>
                <button class="btn-primary" onclick="handleRecommendationClick('${rec.course.id}', '${rec.type}')">
                    <span>${rec.btnText}</span>
                    <i data-lucide="chevron-right"></i>
                </button>
            </div>
        `;
    });

    if (recommendations.length === 0) {
        recHTML = `<p style="color: var(--text-muted); font-size:14px;">¡Has completado todos los cursos y talleres disponibles! Regresa pronto para nuevas actualizaciones.</p>`;
    }

    // Badges Showcase list
    const allBadges = [
        { id: "welcome-badge", name: "Bienvenido", desc: "Se registró en la plataforma AVA.", icon: "star", informal: false },
        { id: "react-badge", name: "Maestro de React", desc: "Aprobó el examen de React 19 Essentials.", icon: "code-2", informal: false },
        { id: "css-badge", name: "Mago de CSS", desc: "Entregó el proyecto de CSS Animaciones.", icon: "wand-2", informal: true },
        { id: "tailwind-badge", name: "Ninja de Tailwind", desc: "Completó la actualización de Tailwind v4.", icon: "wind", informal: true },
        { id: "prompt-badge", name: "Experto en Prompts", desc: "Aprobó el examen de Prompt Engineering.", icon: "brain-circuit", informal: false },
        { id: "langchain-badge", name: "Creador de Agentes", desc: "Construyó agentes autónomos en LangChain.", icon: "cpu", informal: true }
    ];

    let badgesHTML = "";
    allBadges.forEach(badge => {
        const isUnlocked = appState.user.unlockedBadges.includes(badge.id);
        const unlockedClass = isUnlocked ? "unlocked" : "";
        const informalClass = badge.informal ? "informal" : "";
        const displayIcon = isUnlocked ? badge.icon : "lock";
        const tooltip = isUnlocked ? `${badge.name}: ${badge.desc}` : "Bloqueado: Completa el curso correspondiente.";

        badgesHTML += `
            <div class="badge-item ${unlockedClass} ${informalClass}" data-tooltip="${tooltip}">
                <div class="badge-icon-wrap">
                    <i data-lucide="${displayIcon}"></i>
                </div>
                <span class="badge-name">${badge.name}</span>
            </div>
        `;
    });

    container.innerHTML = `
        <div class="dashboard-grid">
            <div class="dashboard-main">
                <!-- Welcome Banner -->
                <div class="glass-card welcome-banner">
                    <div class="welcome-text">
                        <h1>¡Hola de nuevo, ${appState.user.username}!</h1>
                        <span>Continúa expandiendo tus habilidades y consolidando tu ruta de aprendizaje continuo.</span>
                    </div>
                    <button class="btn-primary" onclick="navigate('paths')">
                        <i data-lucide="map"></i>
                        <span>Ver Mis Rutas</span>
                    </button>
                </div>

                <!-- Stats Cards Row -->
                <div class="dashboard-stats-row">
                    <div class="glass-card stat-card">
                        <div class="stat-icon xp">
                            <i data-lucide="sparkles"></i>
                        </div>
                        <div class="stat-info">
                            <span class="stat-value">${appState.user.xp.toLocaleString()}</span>
                            <span class="stat-label">Puntos de Experiencia</span>
                        </div>
                    </div>
                    <div class="glass-card stat-card">
                        <div class="stat-icon streak">
                            <i data-lucide="flame"></i>
                        </div>
                        <div class="stat-info">
                            <span class="stat-value">${appState.user.streak} días</span>
                            <span class="stat-label">Racha de Estudio</span>
                        </div>
                    </div>
                    <div class="glass-card stat-card">
                        <div class="stat-icon courses">
                            <i data-lucide="check-square"></i>
                        </div>
                        <div class="stat-info">
                            <span class="stat-value">${completedCoursesCount} / ${COURSES_DATA.length}</span>
                            <span class="stat-label">Cursos Aprobados</span>
                        </div>
                    </div>
                </div>

                <!-- Smart Recommendations -->
                <div class="glass-card recommendations-section">
                    <h2>Recomendaciones del Motor de Formación</h2>
                    <div class="recommendations-list">
                        ${recHTML}
                    </div>
                </div>
            </div>

            <!-- Badges Panel -->
            <div class="badges-sidebar">
                <div class="glass-card badges-card">
                    <h3>Insignias Desbloqueadas</h3>
                    <div class="badges-grid">
                        ${badgesHTML}
                    </div>
                </div>
                
                <!-- Quick Motivation card -->
                <div class="glass-card" style="background: linear-gradient(135deg, rgba(99,102,241,0.05) 0%, rgba(6,182,212,0.05) 100%);">
                    <h4 style="font-weight:700; margin-bottom:8px;">Aprendizaje Basado en Proyectos</h4>
                    <p style="font-size:12px; line-height:1.5; color: var(--text-secondary); margin-bottom:12px;">
                        Recuerda que los talleres prácticos (informales) requieren que crees y envíes un proyecto real para obtener tu certificación y badge.
                    </p>
                    <span style="font-size:11px; font-weight:700; color: var(--color-secondary); display:flex; align-items:center; gap:4px;">
                        <i data-lucide="terminal" style="width:14px; height:14px;"></i> Proyectos reales = Mercado Real.
                    </span>
                </div>
            </div>
        </div>
    `;
}

function handleRecommendationClick(courseId, type) {
    if (type === "study") {
        const course = COURSES_DATA.find(c => c.id === courseId);
        // Find first incomplete class
        let classIndex = 0;
        for (let i = 0; i < course.classes.length; i++) {
            if (!appState.user.completedClasses.includes(course.classes[i].id)) {
                classIndex = i;
                break;
            }
        }
        navigateToClass(courseId, classIndex);
    } else if (type === "eval") {
        const course = COURSES_DATA.find(c => c.id === courseId);
        if (course.evaluationType === "exam") {
            startExam(courseId);
        } else {
            startProjectSubmit(courseId);
        }
    }
}

function getSmartRecommendations() {
    let recs = [];
    
    // Loop through courses to see what states we have
    for (const course of COURSES_DATA) {
        // Has the user completed the course?
        if (appState.user.completedCourses.includes(course.id)) {
            continue; // Skip already completed
        }

        // Count how many classes are completed
        const completedClassesCount = course.classes.filter(cls => appState.user.completedClasses.includes(cls.id)).length;
        const totalClasses = course.classes.length;

        if (completedClassesCount === totalClasses) {
            // Ready for evaluation!
            recs.push({
                course: course,
                type: "eval",
                actionText: "Listo para validación",
                btnText: course.evaluationType === "exam" ? "Iniciar Examen" : "Entregar Proyecto",
                score: 10 // high priority
            });
        } else {
            // In progress or not started
            const progress = completedClassesCount / totalClasses;
            const actionText = completedClassesCount > 0 ? `En progreso (${completedClassesCount}/${totalClasses})` : "No iniciado (Formal/Informal)";
            const btnText = completedClassesCount > 0 ? "Continuar" : "Comenzar";
            
            recs.push({
                course: course,
                type: "study",
                actionText: actionText,
                btnText: btnText,
                score: completedClassesCount > 0 ? 5 + progress : 1 + (course.type === "formal" ? 1 : 0) // prioritize in progress and formal cores
            });
        }
    }

    // Sort by priority score descending
    recs.sort((a, b) => b.score - a.score);
    return recs.slice(0, 3); // top 3 recommendations
}

/* ==========================================================================
   VIEW RENDERING: LEARNING PATHS (ESCUELAS)
   ========================================================================== */
function renderPaths(container) {
    const schools = [
        { id: "s1", name: "Escuela de Frontend Moderno", desc: "Trayectos de desarrollo interactivo avanzado y layouts responsivos.", icon: "code", informal: false },
        { id: "s2", name: "Escuela de Inteligencia Artificial & Datos", desc: "Integración de LLMs, prompting sistémico y arquitectura de agentes cognitivos.", icon: "brain-circuit", informal: true }
    ];

    let schoolsHTML = "";

    schools.forEach(school => {
        const schoolCourses = COURSES_DATA.filter(c => c.schoolId === school.id);
        
        // Calculate school overall progress (all classes across all courses in school)
        let totalClasses = 0;
        let completedClasses = 0;
        schoolCourses.forEach(c => {
            totalClasses += c.classes.length;
            completedClasses += c.classes.filter(cls => appState.user.completedClasses.includes(cls.id)).length;
        });

        const progressPercent = totalClasses > 0 ? Math.round((completedClasses / totalClasses) * 100) : 0;
        const isInformalTheme = school.informal ? "informal" : "";

        // Build course cards grid
        let coursesHTML = "";
        schoolCourses.forEach(course => {
            const courseCompleted = appState.user.completedCourses.includes(course.id);
            const classesCompletedCount = course.classes.filter(cls => appState.user.completedClasses.includes(cls.id)).length;
            const courseProgressPercent = Math.round((classesCompletedCount / course.classes.length) * 100);
            
            let statusIcon = "circle";
            let statusText = "Por iniciar";
            let actionBtnText = "Iniciar Curso";
            
            if (courseCompleted) {
                statusIcon = "check-circle";
                statusText = "Aprobado";
                actionBtnText = "Ver Certificado";
            } else if (classesCompletedCount === course.classes.length) {
                statusIcon = "award";
                statusText = "Clases completadas (Evaluar)";
                actionBtnText = course.evaluationType === "exam" ? "Rendir Examen" : "Entregar Proyecto";
            } else if (classesCompletedCount > 0) {
                statusIcon = "play";
                statusText = `En curso (${classesCompletedCount}/${course.classes.length})`;
                actionBtnText = "Continuar";
            }

            const isElective = course.type === "informal";
            const cardTheme = isElective ? "informal" : "";
            const tagClass = isElective ? "informal" : "formal";

            coursesHTML += `
                <div class="course-card ${cardTheme}">
                    <span class="course-tag ${tagClass}">${course.tag}</span>
                    <h3 class="course-title">${course.title}</h3>
                    <p class="course-desc">${course.desc}</p>
                    
                    <div class="progress-bar-container">
                        <div class="progress-bar-header">
                            <span>Progreso</span>
                            <span>${courseProgressPercent}%</span>
                        </div>
                        <div class="progress-bar-outer">
                            <div class="progress-bar-inner ${cardTheme}" style="width: ${courseProgressPercent}%;"></div>
                        </div>
                    </div>

                    <div class="course-meta-footer">
                        <div>
                            <i data-lucide="${statusIcon}" class="status-icon"></i>
                            <span>${statusText}</span>
                        </div>
                        <button class="course-btn" onclick="handleCourseAction('${course.id}', ${courseCompleted})">
                            <span>${actionBtnText}</span>
                            <i data-lucide="arrow-right"></i>
                        </button>
                    </div>
                </div>
            `;
        });

        schoolsHTML += `
            <div class="school-section">
                <div class="school-info-row">
                    <div class="school-title">
                        <div class="school-badge-icon ${isInformalTheme}">
                            <i data-lucide="${school.icon}"></i>
                        </div>
                        <div class="school-title-text">
                            <h2>${school.name}</h2>
                            <p>${school.desc}</p>
                        </div>
                    </div>
                    <div class="school-progress-wrapper">
                        <div class="progress-bar-container">
                            <div class="progress-bar-header">
                                <span>Progreso de Ruta</span>
                                <span>${progressPercent}%</span>
                            </div>
                            <div class="progress-bar-outer">
                                <div class="progress-bar-inner ${isInformalTheme}" style="width: ${progressPercent}%;"></div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="courses-grid">
                    ${coursesHTML}
                </div>
            </div>
        `;
    });

    container.innerHTML = `
        <div class="paths-header">
            <h1>Rutas de Aprendizaje Continuo (Escuelas)</h1>
            <p>Combina trayectos teóricos formales obligatorios con especializaciones tecnológicas rápidas e informales.</p>
        </div>
        <div class="schools-container">
            ${schoolsHTML}
        </div>
    `;
}

function handleCourseAction(courseId, isCompleted) {
    if (isCompleted) {
        navigate("credentials");
        return;
    }

    const course = COURSES_DATA.find(c => c.id === courseId);
    const classesCompleted = course.classes.filter(cls => appState.user.completedClasses.includes(cls.id)).length;

    if (classesCompleted === course.classes.length) {
        // Go directly to evaluation
        if (course.evaluationType === "exam") {
            startExam(courseId);
        } else {
            startProjectSubmit(courseId);
        }
    } else {
        // Go to class player (find first incomplete class)
        let index = 0;
        for (let i = 0; i < course.classes.length; i++) {
            if (!appState.user.completedClasses.includes(course.classes[i].id)) {
                index = i;
                break;
            }
        }
        navigateToClass(courseId, index);
    }
}

/* ==========================================================================
   VIEW RENDERING: CLASS VISOR & SIMULATED PLAYER
   ========================================================================== */
function navigateToClass(courseId, classIndex) {
    appState.activeCourseId = courseId;
    appState.activeClassIndex = classIndex;
    saveState();
    navigate("class-player");
}

function renderClassPlayer(container) {
    const course = COURSES_DATA.find(c => c.id === appState.activeCourseId) || COURSES_DATA[0];
    const currentClass = course.classes[appState.activeClassIndex] || course.classes[0];
    
    // Generate class accordion list
    let classesListHTML = "";
    course.classes.forEach((cls, idx) => {
        const isActive = idx === appState.activeClassIndex ? "active" : "";
        const isWatched = appState.user.completedClasses.includes(cls.id);
        const icon = isWatched ? "check-circle" : (isActive ? "play-circle" : "circle");
        const indicatorClass = isWatched ? "style='color: var(--color-success);'" : "";

        classesListHTML += `
            <div class="recommendation-item class-nav-row ${isActive}" style="padding: 10px 14px; margin-bottom: 8px; cursor:pointer;" onclick="navigateToClass('${course.id}', ${idx})">
                <div style="display:flex; align-items:center; gap:10px;">
                    <i data-lucide="${icon}" ${indicatorClass} style="width:16px; height:16px;"></i>
                    <span style="font-size:12px; font-weight: ${isActive ? '700' : '400'}; color: ${isActive ? 'var(--text-primary)' : 'var(--text-secondary)'};">${idx + 1}. ${cls.title}</span>
                </div>
                <span style="font-size:10px; font-family:'JetBrains Mono'; color:var(--text-muted);">${cls.duration}</span>
            </div>
        `;
    });

    // Readings and downloads placeholder
    const isElective = course.type === "informal";
    const tagClass = isElective ? "tag-informal" : "tag-formal";

    // Setup Forum comments
    const comments = INITIAL_COMMENTS[currentClass.id] || [];
    let commentsHTML = "";
    comments.forEach(comment => {
        let repliesHTML = "";
        if (comment.replies && comment.replies.length > 0) {
            comment.replies.forEach(reply => {
                const replyRoleText = reply.role === "mentor" ? "Mentor" : "Estudiante";
                const replyRoleClass = reply.role === "mentor" ? "mentor" : "student";
                repliesHTML += `
                    <div class="reply-card">
                        <div class="comment-header">
                            <div class="comment-user">
                                <div class="comment-avatar" style="width:20px; height:20px; font-size:8px;">${reply.avatar}</div>
                                <span class="comment-name" style="font-size:11px;">${reply.name}</span>
                                <span class="comment-role-tag ${replyRoleClass}">${replyRoleText}</span>
                            </div>
                            <span class="comment-time">${reply.time}</span>
                        </div>
                        <p class="comment-body" style="font-size:11px;">${reply.body}</p>
                    </div>
                `;
            });
        }

        const roleText = comment.role === "mentor" ? "Mentor" : "Estudiante";
        const roleClass = comment.role === "mentor" ? "mentor" : "student";

        commentsHTML += `
            <div class="comment-card" id="comment-${comment.id}">
                <div class="comment-header">
                    <div class="comment-user">
                        <div class="comment-avatar">${comment.avatar}</div>
                        <div style="display:flex; flex-direction:column;">
                            <span class="comment-name">${comment.name}</span>
                            <span class="comment-role-tag ${roleClass}">${roleText}</span>
                        </div>
                    </div>
                    <span class="comment-time">${comment.time}</span>
                </div>
                <p class="comment-body">${comment.body}</p>
                
                <div class="comment-replies">
                    ${repliesHTML}
                </div>
            </div>
        `;
    });

    if (comments.length === 0) {
        commentsHTML = `<div class="empty-comments-message" style="text-align:center; padding: 20px; color:var(--text-muted); font-size:12px;">Sé el primero en hacer una pregunta en esta clase.</div>`;
    }

    container.innerHTML = `
        <div class="class-player-container">
            <!-- Left video & info Column -->
            <div class="player-main-col">
                <!-- Video Simulator Panel -->
                <div class="sim-player" id="sim-player-element">
                    <div class="video-screen">
                        <canvas class="video-graphic-canvas" id="video-canvas"></canvas>
                        
                        <div class="video-hud-overlay">
                            ESTADO: <span id="hud-status">LISTO</span><br>
                            XP POTENCIAL: +50 XP
                        </div>

                        <div class="video-overlay-play" id="video-play-overlay">
                            <i data-lucide="play" id="play-overlay-icon"></i>
                        </div>
                    </div>
                    
                    <!-- Player Controls -->
                    <div class="video-controls">
                        <div class="video-progress-container" id="video-progress-container">
                            <div class="video-progress-fill" id="video-progress-fill">
                                <div class="video-progress-handle"></div>
                            </div>
                        </div>
                        <div class="controls-row">
                            <div class="controls-left">
                                <button class="control-btn" id="ctrl-play-btn" title="Reproducir/Pausar">
                                    <i data-lucide="play" id="ctrl-play-icon"></i>
                                </button>
                                <div class="video-timer">
                                    <span id="vid-current-time">00:00</span> / <span id="vid-total-time">${currentClass.duration}</span>
                                </div>
                            </div>
                            <div class="controls-right">
                                <span style="font-size:11px; font-weight:600; color:var(--text-muted);">Velocidad:</span>
                                <select id="vid-speed" style="background:rgba(255,255,255,0.1); border:1px solid rgba(255,255,255,0.15); color:white; font-size:11px; outline:none; border-radius:4px; padding:2px 4px; cursor:pointer;">
                                    <option value="1" selected>1.0x</option>
                                    <option value="1.5">1.5x</option>
                                    <option value="2">2.0x</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Class Title and Badges Info -->
                <div class="class-meta-container">
                    <div class="class-title-row">
                        <div>
                            <span class="course-tag ${tagClass}" style="margin-bottom:8px; display:inline-block;">${course.tag}</span>
                            <h1>${currentClass.title}</h1>
                        </div>
                        
                        <!-- Actions like next / previous -->
                        <div style="display:flex; gap:10px;">
                            <button class="btn-secondary" id="btn-prev-class" style="padding: 8px 14px; font-size:12px;" ${appState.activeClassIndex === 0 ? 'disabled style="opacity:0.4; cursor:default;"' : ''}>
                                <i data-lucide="arrow-left" style="width:14px; height:14px;"></i> Anterior
                            </button>
                            <button class="btn-secondary" id="btn-next-class" style="padding: 8px 14px; font-size:12px;" ${appState.activeClassIndex === course.classes.length - 1 ? 'disabled style="opacity:0.4; cursor:default;"' : ''}>
                                Siguiente <i data-lucide="arrow-right" style="width:14px; height:14px;"></i>
                            </button>
                        </div>
                    </div>
                    
                    <p style="color: var(--text-secondary); font-size:14px; margin-bottom: 20px;">Curso: <strong>${course.title}</strong> (${course.schoolName})</p>

                    <!-- Tabs nav -->
                    <div class="class-tab-nav">
                        <button class="class-tab-btn active" data-tab="reading">Lectura Rápida (Microlearning)</button>
                        <button class="class-tab-btn" data-tab="downloads">Código y Recursos</button>
                        <button class="class-tab-btn" data-tab="index">Índice del Curso</button>
                    </div>

                    <!-- Tab Contents -->
                    <div class="class-tab-content">
                        <!-- Reading Tab -->
                        <div class="class-tab-pane active" id="tab-reading">
                            <div class="reading-content">
                                ${getClassReadingMarkdown(course.id, appState.activeClassIndex)}
                            </div>
                        </div>
                        
                        <!-- Downloads Tab -->
                        <div class="class-tab-pane" id="tab-downloads">
                            <div class="resources-grid">
                                <div class="resource-download-card">
                                    <div class="res-info">
                                        <i data-lucide="file-archive" class="res-icon"></i>
                                        <div>
                                            <div class="res-name">ejercicios_codigo_clase_${appState.activeClassIndex + 1}.zip</div>
                                            <div class="res-size">Plantillas de código inicial y soluciones • 4.2 MB</div>
                                        </div>
                                    </div>
                                    <button class="download-icon-btn" onclick="triggerDownloadMock('ejercicios_codigo_clase_${appState.activeClassIndex + 1}.zip')">
                                        <i data-lucide="download"></i>
                                    </button>
                                </div>
                                <div class="resource-download-card">
                                    <div class="res-info">
                                        <i data-lucide="file-text" class="res-icon"></i>
                                        <div>
                                            <div class="res-name">guias_referencia_rapida.pdf</div>
                                            <div class="res-size">Cheat-sheet resumido de conceptos clave • 850 KB</div>
                                        </div>
                                    </div>
                                    <button class="download-icon-btn" onclick="triggerDownloadMock('guias_referencia_rapida.pdf')">
                                        <i data-lucide="download"></i>
                                    </button>
                                </div>
                            </div>
                        </div>

                        <!-- Class List Index Tab -->
                        <div class="class-tab-pane" id="tab-index">
                            <div style="background-color: rgba(255,255,255,0.01); border:1px solid var(--card-border); border-radius: var(--border-radius-md); padding: 16px;">
                                <h4 style="font-weight:700; margin-bottom:12px; color:var(--text-primary);">Clases de este Módulo:</h4>
                                ${classesListHTML}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Right Interactive Forum Column -->
            <div class="forum-sidebar">
                <div class="forum-header">
                    <h3>
                        <i data-lucide="messages-square"></i>
                        <span>Discusión en Clase</span>
                    </h3>
                    <span style="font-size:11px; color:var(--text-muted);">Haz preguntas del contexto específico de este video.</span>
                </div>

                <!-- Comments Scrolling list -->
                <div class="comments-scroller" id="forum-scroller">
                    ${commentsHTML}
                </div>

                <!-- Input area -->
                <div class="comment-input-area">
                    <textarea id="forum-textarea" placeholder="Escribe tu duda, código o recurso informal... (Usa '?' para activar al Mentor IA)"></textarea>
                    <div class="comment-actions-row">
                        <button class="btn-send-comment" id="btn-send-comment">
                            <i data-lucide="send"></i>
                            <span>Publicar (+10 XP)</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Initialize Video Canvas Visuals
    initVideoCanvas(currentClass.durationSec);

    // Bind event listeners inside player view
    setupClassPlayerEvents(course, currentClass);
}

function triggerDownloadMock(filename) {
    showToast(`💾 Descargando: ${filename}`, "success");
    addXP(15); // award small XP for downloading exercises (learning support)
}

function getClassReadingMarkdown(courseId, classIndex) {
    if (courseId === "c1") {
        if (classIndex === 0) {
            return `
                <h3>Microlearning: React Server Components (RSC)</h3>
                <p>Los React Server Components permiten renderizar componentes directamente en el servidor. Esto significa que las dependencias pesadas utilizadas para procesar la vista no se descargan en el navegador del cliente.</p>
                <div class="code-block">
                    <div class="code-block-header">
                        <span>rsc_example.js (Server Component)</span>
                        <span>javascript</span>
                    </div>
                    <pre>// Este componente corre 100% en el servidor.
import db from '@/lib/db';

export default async function ProductList() {
    const products = await db.query('SELECT * FROM products');
    return (
        &lt;div class="products-grid"&gt;
            {products.map(p =&gt; &lt;p key={p.id}&gt;{p.name}&lt;/p&gt;)}
        &lt;/div&gt;
    );
}</pre>
                </div>
                <h3>Puntos Clave:</h3>
                <ul>
                    <li>No envían código JavaScript extra al cliente, acelerando el FCP (First Contentful Paint).</li>
                    <li>No admiten hooks interactivos como <code>useState</code> o <code>useEffect</code>.</li>
                    <li>Tienen acceso nativo y seguro a recursos del servidor (bases de datos, llaves API).</li>
                </ul>
            `;
        } else if (classIndex === 1) {
            return `
                <h3>Microlearning: El nuevo Hook 'use'</h3>
                <p>El hook <code>use</code> es una API de conveniencia para resolver promesas o leer contextos de manera condicional, es decir, dentro de flujos de control como <code>if</code> y <code>for</code>.</p>
                <div class="code-block">
                    <div class="code-block-header">
                        <span>use_hook.js</span>
                        <span>javascript</span>
                    </div>
                    <pre>import { use } from 'react';

function UserProfile({ userDataPromise }) {
    // A diferencia de useEffect, use resuelve la promesa directamente en el render
    const user = use(userDataPromise); 
    
    return &lt;h1&gt;{user.name}&lt;/h1&gt;;
}</pre>
                </div>
            `;
        }
    }
    
    // Default fallback reading
    return `
        <h3>Microlearning: Conceptos Fundamentales</h3>
        <p>En este fragmento de microlearning de 5 minutos, nos enfocamos en absorber una cápsula compacta de conocimiento aplicable de inmediato.</p>
        <p>Utiliza las lecturas resumidas y el código de soporte a la derecha/abajo para implementar tu código local. No olvides que puedes preguntar dudas en el foro interactivo y recibir feedback.</p>
    `;
}

/* ==========================================================================
   FORUM INTERACTION & AUTO BOT MENTOR
   ========================================================================== */
function handleSendComment(currentClass) {
    const textarea = document.getElementById("forum-textarea");
    const text = textarea.value.trim();
    if (!text) return;

    // Clear textarea
    textarea.value = "";

    // Append user comment
    const scroller = document.getElementById("forum-scroller");
    
    // Check if it's the empty message
    const emptyMsg = scroller.querySelector(".empty-comments-message");
    if (emptyMsg) emptyMsg.remove();

    const commentId = "user-com-" + Date.now();
    const commentHTML = `
        <div class="comment-card" id="comment-${commentId}" style="animation: fadeIn 0.3s ease-out;">
            <div class="comment-header">
                <div class="comment-user">
                    <div class="comment-avatar" style="background:var(--gradient-primary); color:white;">U</div>
                    <div style="display:flex; flex-direction:column;">
                        <span class="comment-name">Tú (Estudiante)</span>
                        <span class="comment-role-tag student">Estudiante</span>
                    </div>
                </div>
                <span class="comment-time">Ahora</span>
            </div>
            <p class="comment-body">${escapeHTML(text)}</p>
            <div class="comment-replies" id="replies-${commentId}"></div>
        </div>
    `;

    scroller.insertAdjacentHTML("beforeend", commentHTML);
    scroller.scrollTop = scroller.scrollHeight;

    // Save in memory for session
    if (!INITIAL_COMMENTS[currentClass.id]) {
        INITIAL_COMMENTS[currentClass.id] = [];
    }
    const newCommentObj = {
        id: commentId,
        name: "Tú",
        avatar: "U",
        role: "student",
        time: "Ahora",
        body: text,
        replies: []
    };
    INITIAL_COMMENTS[currentClass.id].push(newCommentObj);

    // Award XP
    addXP(10);

    // AI Mentor Reply simulator after 2.5 seconds (if it's a question or is asked)
    if (text.includes("?") || text.toLowerCase().includes("cómo") || text.toLowerCase().includes("ayuda")) {
        setTimeout(() => {
            simulateMentorReply(commentId, text, currentClass.id);
        }, 2500);
    }
}

function simulateMentorReply(parentCommentId, userCommentText, classId) {
    const repliesContainer = document.getElementById(`replies-${parentCommentId}`);
    if (!repliesContainer) return;

    let responseText = "¡Hola! Gracias por tu consulta. Mantener la discusión activa nos ayuda a todos a fijar el conocimiento. Si tienes una consulta sobre la descarga de código, por favor revisa que tengas Node.js v18+ configurado localmente.";
    
    // Customize answer based on class/keywords
    const lower = userCommentText.toLowerCase();
    if (classId.startsWith("c1")) { // React
        if (lower.includes("db") || lower.includes("base de datos") || lower.includes("server")) {
            responseText = "¡Excelente pregunta! Sí, los React Server Components pueden hacer consultas directas utilizando ORMs como Prisma u operaciones SQL nativas, ya que corren directo en Node.js de servidor. ¡Nunca expongas contraseñas al cliente usando variables de entorno privadas!";
        } else if (lower.includes("state") || lower.includes("interactive") || lower.includes("click")) {
            responseText = "Hola. Recuerda que si añades interactividad (como clicks de botones, formularios interactivos o hooks de estado useState), el componente debe dividirse y llevar la directiva 'use client' al inicio.";
        }
    } else if (classId.startsWith("c2")) { // CSS
        if (lower.includes("api") || lower.includes("view transition") || lower.includes("transicion")) {
            responseText = "¡Buen punto! La View Transitions API es increíble, pero ten en cuenta que no todos los navegadores la soportan de manera nativa (aunque ya es estándar). Siempre proporciona un fallback o degradado suave en CSS estándar si no está soportada.";
        }
    }

    const replyId = "bot-reply-" + Date.now();
    const replyHTML = `
        <div class="reply-card" id="reply-${replyId}" style="animation: fadeIn 0.3s ease-out; border-left: 2px solid var(--color-success);">
            <div class="comment-header">
                <div class="comment-user">
                    <div class="comment-avatar" style="background-color:rgba(16, 185, 129, 0.2); color:var(--color-success);">M</div>
                    <span class="comment-name">Mentor IA (Tutor)</span>
                    <span class="comment-role-tag mentor">Mentor</span>
                </div>
                <span class="comment-time">Ahora mismo</span>
            </div>
            <p class="comment-body" style="font-size:11px;">${responseText}</p>
        </div>
    `;

    repliesContainer.insertAdjacentHTML("beforeend", replyHTML);
    lucide.createIcons();
    
    const scroller = document.getElementById("forum-scroller");
    scroller.scrollTop = scroller.scrollHeight;

    // Save in memory
    const classComments = INITIAL_COMMENTS[classId] || [];
    const parentCom = classComments.find(c => c.id === parentCommentId);
    if (parentCom) {
        parentCom.replies.push({
            id: replyId,
            name: "Mentor IA",
            avatar: "M",
            role: "mentor",
            time: "Ahora mismo",
            body: responseText
        });
    }

    showToast("💬 El Mentor IA ha respondido a tu pregunta en el foro.", "info");
}

function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
        tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
    );
}

/* ==========================================================================
   SIMULATED CUSTOM CANVAS VIDEO PLAYER
   ========================================================================== */
let videoCanvasContext = null;
let canvasAnimId = null;

function initVideoCanvas(durationSec) {
    const canvas = document.getElementById("video-canvas");
    if (!canvas) return;

    // Set high DPI sizing
    canvas.width = canvas.clientWidth * window.devicePixelRatio;
    canvas.height = canvas.clientHeight * window.devicePixelRatio;
    
    videoCanvasContext = canvas.getContext("2d");
}

function drawVideoScreen(isPlaying, percentage, courseId) {
    const canvas = document.getElementById("video-canvas");
    if (!canvas || !videoCanvasContext) return;

    const ctx = videoCanvasContext;
    const w = canvas.width;
    const h = canvas.height;

    // Background clearing
    ctx.fillStyle = "#050508";
    ctx.fillRect(0, 0, w, h);

    // Draw grid background
    ctx.strokeStyle = "rgba(255, 255, 255, 0.015)";
    ctx.lineWidth = 1;
    const gridSize = 30;
    for (let x = 0; x < w; x += gridSize) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = 0; y < h; y += gridSize) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    // Dynamic color accents based on Course
    const themeColor = courseId.startsWith("c1") ? "#6366f1" : "#06b6d4";
    const themeColor2 = courseId.startsWith("c1") ? "#a855f7" : "#10b981";

    // Animated sine waves representing video/audio
    const time = Date.now() * 0.002;
    ctx.strokeStyle = themeColor;
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let x = 0; x < w; x++) {
        const y = h / 2 + Math.sin(x * 0.008 + time) * 35 * (isPlaying ? 1.2 : 0.1);
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    ctx.strokeStyle = themeColor2;
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 0; x < w; x++) {
        const y = h / 2 + Math.sin(x * 0.012 - time * 0.8) * 20 * (isPlaying ? 1.0 : 0.08);
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Draw central spinning HUD dial
    ctx.strokeStyle = "rgba(255, 255, 255, 0.05)";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, 70, 0, Math.PI * 2);
    ctx.stroke();

    // Active arc progress indicator
    ctx.strokeStyle = themeColor;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, 70, -Math.PI / 2, -Math.PI / 2 + (percentage / 100) * Math.PI * 2);
    ctx.stroke();

    // Text details inside player
    ctx.font = "bold 20px 'JetBrains Mono', monospace";
    ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
    ctx.textAlign = "center";
    ctx.fillText(`${Math.round(percentage)}% COMPLETO`, w / 2, h / 2 + 6);

    ctx.font = "12px 'JetBrains Mono', monospace";
    ctx.fillStyle = "rgba(255,255,255,0.4)";
    ctx.fillText("TRANSMISIÓN DE MICROLEARNING • 1080P", w / 2, h / 2 - 100);

    // Code lines crawling simulation
    if (isPlaying) {
        ctx.font = "10px 'JetBrains Mono', monospace";
        ctx.fillStyle = "rgba(16, 185, 129, 0.35)";
        ctx.textAlign = "left";
        const codeLines = [
            "import { useOptimistic } from 'react';",
            "const [optimisticState, addOptimistic] = useOptimistic();",
            "const result = await db.products.update(id, data);",
            "document.startViewTransition(() => updateDOM());",
            "const agent = new ReActAgent({ model, tools });"
        ];
        const offset = Math.floor(time * 2) % codeLines.length;
        ctx.fillText(`REGISTRO_LOG: ${codeLines[offset]}`, 40, h - 30);
    }
}

function startVideoInterval(durationSec, currentClass) {
    if (appState.video.intervalId) clearInterval(appState.video.intervalId);

    const hudStatus = document.getElementById("hud-status");
    if (hudStatus) hudStatus.innerText = "REPRODUCIENDO";

    appState.video.isPlaying = true;
    
    // Playback loop
    appState.video.intervalId = setInterval(() => {
        // Increment time based on speed setting
        const speed = parseFloat(document.getElementById("vid-speed").value);
        appState.video.currentTime += 1 * speed;
        
        if (appState.video.currentTime >= durationSec) {
            appState.video.currentTime = durationSec;
            completeVideoClass(currentClass);
        }

        updatePlayerUI(durationSec);
        drawVideoScreen(true, (appState.video.currentTime / durationSec) * 100, appState.activeCourseId);
    }, 1000);
}

function pauseVideo() {
    if (appState.video.intervalId) {
        clearInterval(appState.video.intervalId);
        appState.video.intervalId = null;
    }
    appState.video.isPlaying = false;
    
    const hudStatus = document.getElementById("hud-status");
    if (hudStatus) hudStatus.innerText = "PAUSADO";

    const playOverlay = document.getElementById("video-play-overlay");
    if (playOverlay) playOverlay.style.display = "flex";

    const ctrlPlayIcon = document.getElementById("ctrl-play-icon");
    if (ctrlPlayIcon) {
        ctrlPlayIcon.setAttribute("data-lucide", "play");
        lucide.createIcons();
    }

    const course = COURSES_DATA.find(c => c.id === appState.activeCourseId);
    const currentClass = course.classes[appState.activeClassIndex];
    drawVideoScreen(false, (appState.video.currentTime / currentClass.durationSec) * 100, appState.activeCourseId);
}

function updatePlayerUI(durationSec) {
    const fill = document.getElementById("video-progress-fill");
    const curTimeTxt = document.getElementById("vid-current-time");

    if (fill) {
        const percent = (appState.video.currentTime / durationSec) * 100;
        fill.style.width = `${percent}%`;
    }

    if (curTimeTxt) {
        const min = Math.floor(appState.video.currentTime / 60);
        const sec = Math.floor(appState.video.currentTime % 60);
        curTimeTxt.innerText = `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
    }
}

function completeVideoClass(currentClass) {
    pauseVideo();
    appState.video.currentTime = 0;

    const hudStatus = document.getElementById("hud-status");
    if (hudStatus) hudStatus.innerText = "COMPLETADO";

    // Check if not already completed
    if (!appState.user.completedClasses.includes(currentClass.id)) {
        appState.user.completedClasses.push(currentClass.id);
        saveState();
        
        // Award XP
        addXP(50);
        showToast("🎓 ¡Clase completada! +50 XP", "success");
        
        // Re-render class player to update list index checks
        renderView("class-player");
    }
}

function setupClassPlayerEvents(course, currentClass) {
    const playOverlay = document.getElementById("video-play-overlay");
    const ctrlPlayBtn = document.getElementById("ctrl-play-btn");
    const progressContainer = document.getElementById("video-progress-container");
    const forumSendBtn = document.getElementById("btn-send-comment");
    const forumTextarea = document.getElementById("forum-textarea");

    // Drawing baseline frame
    drawVideoScreen(false, (appState.video.currentTime / currentClass.durationSec) * 100, appState.activeCourseId);

    const togglePlay = () => {
        if (appState.video.isPlaying) {
            pauseVideo();
        } else {
            playOverlay.style.display = "none";
            const ctrlPlayIcon = document.getElementById("ctrl-play-icon");
            if (ctrlPlayIcon) {
                ctrlPlayIcon.setAttribute("data-lucide", "pause");
                lucide.createIcons();
            }
            startVideoInterval(currentClass.durationSec, currentClass);
        }
    };

    if (playOverlay) playOverlay.addEventListener("click", togglePlay);
    if (ctrlPlayBtn) ctrlPlayBtn.addEventListener("click", togglePlay);

    // Scrubbing timeline
    if (progressContainer) {
        progressContainer.addEventListener("click", (e) => {
            const rect = progressContainer.getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const percent = clickX / rect.width;
            appState.video.currentTime = percent * currentClass.durationSec;
            updatePlayerUI(currentClass.durationSec);
            drawVideoScreen(appState.video.isPlaying, percent * 100, appState.activeCourseId);
            saveState();
        });
    }

    // Prev / Next button events
    document.getElementById("btn-prev-class").addEventListener("click", () => {
        if (appState.activeClassIndex > 0) {
            navigateToClass(course.id, appState.activeClassIndex - 1);
        }
    });

    document.getElementById("btn-next-class").addEventListener("click", () => {
        if (appState.activeClassIndex < course.classes.length - 1) {
            navigateToClass(course.id, appState.activeClassIndex + 1);
        }
    });

    // Forum events
    if (forumSendBtn) {
        forumSendBtn.addEventListener("click", () => handleSendComment(currentClass));
    }
    if (forumTextarea) {
        forumTextarea.addEventListener("keydown", (e) => {
            if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSendComment(currentClass);
            }
        });
    }

    // Tabs logic switching
    const tabButtons = document.querySelectorAll(".class-tab-btn");
    const tabPanes = document.querySelectorAll(".class-tab-pane");
    
    tabButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            tabButtons.forEach(b => b.classList.remove("active"));
            tabPanes.forEach(p => p.classList.remove("active"));

            btn.classList.add("active");
            const tabName = btn.getAttribute("data-tab");
            document.getElementById(`tab-${tabName}`).classList.add("active");
        });
    });
}

/* ==========================================================================
   VIEW RENDERING: EXAM EVALUATION (FORMAL SYSTEM)
   ========================================================================== */
function startExam(courseId) {
    appState.exam.activeCourseId = courseId;
    appState.exam.currentQuestionIndex = 0;
    appState.exam.selectedAnswers = [];
    saveState();
    navigate("exam");
}

function renderExam(container) {
    const course = COURSES_DATA.find(c => c.id === appState.exam.activeCourseId);
    if (!course) {
        container.innerHTML = `<p>Error: Curso no encontrado.</p>`;
        return;
    }

    const currentIdx = appState.exam.currentQuestionIndex;
    const isIntro = currentIdx === -1;
    const isCompleted = currentIdx >= course.examQuestions.length;

    let cardHTML = "";

    if (isIntro) {
        // Render introductory slide
        cardHTML = `
            <div class="exam-intro">
                <h2>Examen de Certificación: ${course.title}</h2>
                <p>Este examen formal validará tus conocimientos teóricos. Necesitas aprobar el 100% de las preguntas para obtener tu credencial digital y badge verificable.</p>
                
                <div class="exam-meta-box">
                    <div class="meta-metric">
                        <span class="metric-val">${course.examQuestions.length}</span>
                        <span class="metric-lbl">Preguntas</span>
                    </div>
                    <div class="meta-metric">
                        <span class="metric-val">100%</span>
                        <span class="metric-lbl">Puntuación Mínima</span>
                    </div>
                    <div class="meta-metric">
                        <span class="metric-val">+300 XP</span>
                        <span class="metric-lbl">Premio Recompensa</span>
                    </div>
                </div>

                <div style="margin-top:20px; display:flex; gap:16px;">
                    <button class="btn-primary" onclick="advanceExamQuestion(0)">Comenzar Examen</button>
                    <button class="btn-secondary" onclick="navigate('paths')">Regresar</button>
                </div>
            </div>
        `;
    } else if (isCompleted) {
        // Evaluate score
        let correctAnswersCount = 0;
        course.examQuestions.forEach((q, idx) => {
            if (appState.exam.selectedAnswers[idx] === q.correct) {
                correctAnswersCount++;
            }
        });

        const passed = correctAnswersCount === course.examQuestions.length;
        
        if (passed) {
            // Unlocking course and badge
            if (!appState.user.completedCourses.includes(course.id)) {
                appState.user.completedCourses.push(course.id);
            }
            if (!appState.user.unlockedBadges.includes(course.badgeId)) {
                appState.user.unlockedBadges.push(course.badgeId);
            }
            saveState();
            
            // Add XP
            setTimeout(() => {
                addXP(300);
                triggerConfetti();
            }, 300);

            cardHTML = `
                <div class="exam-result-pane">
                    <div class="result-icon-glow">
                        <i data-lucide="award"></i>
                    </div>
                    <h3 class="result-title">¡Examen Aprobado con Éxito!</h3>
                    <div class="result-score">${correctAnswersCount}/${course.examQuestions.length} Correctas</div>
                    <p style="color:var(--text-secondary); max-width:460px;">
                        ¡Excelente trabajo! Has validado tus conocimientos teóricos. Has desbloqueado la insignia <strong>${course.badgeName}</strong> y tu credencial digital ya está lista.
                    </p>
                    <div style="display:flex; gap:12px; margin-top:16px;">
                        <button class="btn-primary" onclick="navigate('credentials')">Ver Mi Certificado</button>
                        <button class="btn-secondary" onclick="navigate('paths')">Ver Rutas</button>
                    </div>
                </div>
            `;
        } else {
            cardHTML = `
                <div class="exam-result-pane">
                    <div class="result-icon-glow failed">
                        <i data-lucide="x-circle"></i>
                    </div>
                    <h3 class="result-title">Examen No Superado</h3>
                    <div class="result-score failed">${correctAnswersCount}/${course.examQuestions.length} Correctas</div>
                    <p style="color:var(--text-secondary); max-width:460px;">
                        Para garantizar el rigor de tu aprendizaje continuo, requieres responder correctamente todas las preguntas. Repasa los videos y lecturas cortas de microlearning e inténtalo de nuevo.
                    </p>
                    <div style="display:flex; gap:12px; margin-top:16px;">
                        <button class="btn-primary" onclick="startExam('${course.id}')">Reintentar Examen</button>
                        <button class="btn-secondary" onclick="navigate('paths')">Repasar Temas</button>
                    </div>
                </div>
            `;
        }
    } else {
        // Render Active Question
        const q = course.examQuestions[currentIdx];
        
        let optionsHTML = "";
        q.options.forEach((opt, oIdx) => {
            const isSelected = appState.exam.selectedAnswers[currentIdx] === oIdx ? "selected" : "";
            optionsHTML += `
                <div class="option-item ${isSelected}" onclick="selectExamOption(${oIdx})">
                    <div class="option-indicator">${oIdx + 1}</div>
                    <span>${opt}</span>
                </div>
            `;
        });

        cardHTML = `
            <div class="exam-question-box">
                <div class="question-progress">Pregunta ${currentIdx + 1} de ${course.examQuestions.length}</div>
                <div class="question-text">${q.q}</div>
                
                <div class="options-list">
                    ${optionsHTML}
                </div>

                <div style="display:flex; gap:16px;">
                    <button class="btn-primary" id="btn-next-q" onclick="advanceExamQuestion(${currentIdx + 1})" disabled style="opacity:0.5; cursor:default;">
                        <span>Siguiente Pregunta</span>
                        <i data-lucide="chevron-right"></i>
                    </button>
                    <button class="btn-secondary" onclick="navigate('paths')">Salir</button>
                </div>
            </div>
        `;
    }

    container.innerHTML = `
        <div class="evaluations-container">
            <div class="glass-card evaluation-card">
                ${cardHTML}
            </div>
        </div>
    `;

    // Re-check next button state if options were preselected (shouldn't happen, but good practice)
    updateNextButtonState();
}

function selectExamOption(optionIndex) {
    const currentIdx = appState.exam.currentQuestionIndex;
    appState.exam.selectedAnswers[currentIdx] = optionIndex;
    saveState();

    // Re-render only list selection state for UI visual
    const options = document.querySelectorAll(".option-item");
    options.forEach((opt, idx) => {
        if (idx === optionIndex) {
            opt.classList.add("selected");
        } else {
            opt.classList.remove("selected");
        }
    });

    updateNextButtonState();
}

function updateNextButtonState() {
    const nextBtn = document.getElementById("btn-next-q");
    if (!nextBtn) return;

    const currentIdx = appState.exam.currentQuestionIndex;
    const answered = appState.exam.selectedAnswers[currentIdx] !== undefined;
    
    if (answered) {
        nextBtn.removeAttribute("disabled");
        nextBtn.style.opacity = "1";
        nextBtn.style.cursor = "pointer";
    }
}

function advanceExamQuestion(nextIndex) {
    appState.exam.currentQuestionIndex = nextIndex;
    saveState();
    renderView("exam");
}

// Shortcut to set intro slide
function startExamIntro(courseId) {
    appState.exam.activeCourseId = courseId;
    appState.exam.currentQuestionIndex = -1; // special intro index
    appState.exam.selectedAnswers = [];
    saveState();
    navigate("exam");
}

/* ==========================================================================
   VIEW RENDERING: PROJECT EVALUATION (PBL METHOD)
   ========================================================================== */
function startProjectSubmit(courseId) {
    appState.projectSubmit.activeCourseId = courseId;
    appState.projectSubmit.status = "idle";
    appState.projectSubmit.currentStep = 0;
    saveState();
    navigate("project-submit");
}

function renderProjectSubmit(container) {
    const course = COURSES_DATA.find(c => c.id === appState.projectSubmit.activeCourseId);
    if (!course) {
        container.innerHTML = `<p>Error: Curso no encontrado.</p>`;
        return;
    }

    const submitState = appState.projectSubmit.status;
    let cardHTML = "";

    if (submitState === "idle") {
        cardHTML = `
            <h2>Validación de Proyecto (PBL): ${course.projectBrief.title}</h2>
            <p class="eval-subtitle">Los talleres aplicados (informales) se validan mediante la entrega de proyectos prácticos.</p>
            
            <div class="pbl-intro-box">
                <h3><i data-lucide="book-open"></i> El Desafío</h3>
                <p style="font-size:13.5px; line-height:1.6; color:var(--text-secondary);">${course.projectBrief.desc}</p>
                <h4 style="font-size:12px; margin-top:14px; font-weight:700; color:var(--text-primary);">Requerimientos Técnicos:</h4>
                <ul style="font-size:12px; margin-left:16px; margin-top:4px; color:var(--text-secondary);">
                    ${course.projectBrief.requirements.map(req => `<li>${req}</li>`).join("")}
                </ul>
            </div>

            <form class="pbl-form" onsubmit="handleProjectFormSubmit(event)">
                <div class="form-group">
                    <label for="proj-repo">URL del Repositorio de GitHub</label>
                    <input type="url" id="proj-repo" required placeholder="https://github.com/usuario/nombre-repositorio">
                </div>
                <div class="form-group">
                    <label for="proj-desc">Resumen Técnico de la Solución</label>
                    <textarea id="proj-desc" rows="4" required placeholder="Explica brevemente la arquitectura, herramientas usadas y cómo solucionaste el desafío..."></textarea>
                </div>
                
                <div style="display:flex; gap:16px; margin-top:10px;">
                    <button type="submit" class="btn-primary">
                        <i data-lucide="cloud-lightning"></i>
                        <span>Enviar para Evaluación Automatizada (+500 XP)</span>
                    </button>
                    <button type="button" class="btn-secondary" onclick="navigate('paths')">Regresar</button>
                </div>
            </form>
        `;
    } else if (submitState === "submitting") {
        cardHTML = `
            <div class="project-loader-container">
                <div class="spinner-ring"></div>
                <h3 style="font-size:18px; font-weight:700;">Evaluador de Proyectos de Aprendizaje Continuo</h3>
                <p style="color:var(--text-muted); font-size:13px;">Nuestro linter y tutor virtual automatizado están comprobando tu repositorio...</p>
                
                <div class="loading-steps-list">
                    <div class="loading-step-item" id="step-0"><i data-lucide="loader"></i> Clonando repositorio y leyendo package.json...</div>
                    <div class="loading-step-item" id="step-1"><i data-lucide="circle"></i> Ejecutando Linter y Análisis de Calidad...</div>
                    <div class="loading-step-item" id="step-2"><i data-lucide="circle"></i> Evaluando Casos de Prueba Automatizados...</div>
                    <div class="loading-step-item" id="step-3"><i data-lucide="circle"></i> Asignando Calificación Final...</div>
                </div>
            </div>
        `;
    } else if (submitState === "success") {
        cardHTML = `
            <div class="exam-result-pane">
                <div class="result-icon-glow" style="border-color: var(--color-secondary); color:var(--color-secondary); box-shadow: 0 0 30px rgba(6,182,212,0.2);">
                    <i data-lucide="check-circle-2"></i>
                </div>
                <h3 class="result-title">¡Proyecto Aprobado con Distinción!</h3>
                <div class="result-score" style="color: var(--color-secondary);">Aprobado (100/100)</div>
                <p style="color:var(--text-secondary); max-width:480px;">
                    ¡Enhorabuena! Las pruebas automatizadas pasaron correctamente y el linter no detectó errores de sintaxis críticos. Has desbloqueado tu diploma modular y el badge <strong>${course.badgeName}</strong>.
                </p>
                <div style="display:flex; gap:12px; margin-top:16px;">
                    <button class="btn-primary" onclick="navigate('credentials')">Ver Mi Diploma</button>
                    <button class="btn-secondary" onclick="navigate('paths')">Ver Rutas</button>
                </div>
            </div>
        `;
    }

    container.innerHTML = `
        <div class="evaluations-container">
            <div class="glass-card evaluation-card">
                ${cardHTML}
            </div>
        </div>
    `;

    // Trigger step updates if it's submitting
    if (submitState === "submitting") {
        runProjectEvaluationPipeline(course);
    }
}

function handleProjectFormSubmit(e) {
    e.preventDefault();
    const repo = document.getElementById("proj-repo").value.trim();
    
    // Mini check
    if (!repo.toLowerCase().includes("github.com")) {
        showToast("⚠️ La URL de entrega debe ser de un repositorio válido (GitHub)", "error");
        return;
    }

    appState.projectSubmit.status = "submitting";
    saveState();
    renderView("project-submit");
}

function runProjectEvaluationPipeline(course) {
    const stepsCount = 4;
    let step = 0;

    const executeStep = () => {
        if (step >= stepsCount) {
            // Pipeline Success!
            appState.projectSubmit.status = "success";
            
            // Register Completion
            if (!appState.user.completedCourses.includes(course.id)) {
                appState.user.completedCourses.push(course.id);
            }
            if (!appState.user.unlockedBadges.includes(course.badgeId)) {
                appState.user.unlockedBadges.push(course.badgeId);
            }
            saveState();

            // Award XP
            setTimeout(() => {
                addXP(500); // 500 XP for projects (higher weight)
                triggerConfetti();
            }, 300);

            renderView("project-submit");
            return;
        }

        // Update active step visual
        const prevStepEl = document.getElementById(`step-${step - 1}`);
        if (prevStepEl) {
            prevStepEl.className = "loading-step-item done";
            prevStepEl.querySelector("i").outerHTML = "<i data-lucide='check' style='color:var(--color-success);'></i>";
        }

        const activeStepEl = document.getElementById(`step-${step}`);
        if (activeStepEl) {
            activeStepEl.className = "loading-step-item active";
            activeStepEl.querySelector("i").className = "animate-spin spinner-icon";
        }

        lucide.createIcons();
        step++;
        
        // Wait 1.5 seconds between pipeline checks
        setTimeout(executeStep, 1500);
    };

    setTimeout(executeStep, 1000);
}

/* ==========================================================================
   VIEW RENDERING: DIGITAL CREDENTIALS & DIPLOMAS
   ========================================================================== */
function renderCredentials(container) {
    let credentialsHTML = "";
    
    COURSES_DATA.forEach(course => {
        const isEarned = appState.user.completedCourses.includes(course.id);
        const isElective = course.type === "informal";
        const certTypeLabel = isElective ? "Acreditación Tecnológica" : "Certificación de Competencias";
        const themeClass = isElective ? "informal" : "";
        const certId = `CERT-${course.id.toUpperCase()}-${Math.floor(100000 + Math.random() * 900000)}`;

        if (isEarned) {
            credentialsHTML += `
                <div class="glass-card certificate-card ${themeClass}">
                    <div class="cert-header">
                        <div class="cert-logo">AVA ACADEMY</div>
                        <div class="cert-badge ${themeClass}">
                            <i data-lucide="${course.badgeIcon}"></i>
                        </div>
                    </div>
                    
                    <div class="cert-body">
                        <span class="cert-type">${certTypeLabel}</span>
                        <h3 class="cert-title">${course.title}</h3>
                        <p style="font-size:12px; color:var(--text-secondary);">Otorgado a: <strong>${appState.user.username}</strong> por completar con éxito el trayecto y las evaluaciones de la plataforma.</p>
                    </div>

                    <div class="cert-meta-row">
                        <div>
                            <span>Emisión: 01/07/2026</span>
                        </div>
                        <div class="cert-id" title="Hash de verificación en blockchain simulado">
                            <span>ID: ${certId}</span>
                        </div>
                    </div>

                    <button class="btn-primary btn-cert-download ${themeClass}" onclick="triggerDownloadMock('${course.title}_Certificado.pdf')">
                        <i data-lucide="share-2"></i>
                        <span>Compartir en LinkedIn</span>
                    </button>
                </div>
            `;
        } else {
            credentialsHTML += `
                <div class="glass-card certificate-card locked">
                    <div class="cert-lock-overlay">
                        <i data-lucide="lock"></i>
                        <span>Completa este trayecto para certificar</span>
                    </div>
                    <div class="cert-header">
                        <div class="cert-logo">AVA ACADEMY</div>
                        <div class="cert-badge">
                            <i data-lucide="lock"></i>
                        </div>
                    </div>
                    
                    <div class="cert-body">
                        <span class="cert-type">${certTypeLabel}</span>
                        <h3 class="cert-title">${course.title}</h3>
                        <p style="font-size:12px;">Completa las cápsulas de video y califica en el examen o proyecto respectivo.</p>
                    </div>

                    <div class="cert-meta-row">
                        <div><span>ID: PENDIENTE</span></div>
                    </div>
                </div>
            `;
        }
    });

    container.innerHTML = `
        <div class="paths-header">
            <h1>Tus Credenciales Digitales</h1>
            <p>Certificados modulares listos para exportar que otorgan legitimidad a tu aprendizaje formal e informal en el mercado laboral.</p>
        </div>
        <div class="certificates-grid">
            ${credentialsHTML}
        </div>
    `;
}

/* ==========================================================================
   AI TUTOR CHATBOT SUGGESTION TIPS
   ========================================================================== */
function updateAITutorTip() {
    const bubbleText = document.getElementById("helper-text");
    const bubbleBtn = document.getElementById("helper-btn");
    if (!bubbleText) return;

    // Check user state to provide contextual advice
    const uncompleted = COURSES_DATA.filter(c => !appState.user.completedCourses.includes(c.id));
    
    if (uncompleted.length === 0) {
        bubbleText.innerText = "¡Increíble! Has terminado todos los cursos. Recomiendo que sigas practicando o compartas tus insignias en redes sociales.";
        bubbleBtn.innerText = "Ver Mis Credenciales";
        return;
    }

    // Check if there is any course watched but not evaluated
    let readyForEval = null;
    for (const c of COURSES_DATA) {
        const classesCompleted = c.classes.filter(cls => appState.user.completedClasses.includes(cls.id)).length;
        if (classesCompleted === c.classes.length && !appState.user.completedCourses.includes(c.id)) {
            readyForEval = c;
            break;
        }
    }

    if (readyForEval) {
        bubbleText.innerText = `Veo que has terminado todas las clases de "${readyForEval.title}". ¡Estás listo para validarlo y obtener tu diploma!`;
        bubbleBtn.innerText = readyForEval.evaluationType === "exam" ? "Rendir Examen" : "Entregar Proyecto";
        return;
    }

    // Otherwise, find first course that is in progress or not started
    let currentStudy = uncompleted[0];
    bubbleText.innerText = `Te sugiero continuar con tu formación hoy. ¿Qué tal si vemos la clase pendiente en "${currentStudy.title}"? ¡Te dará +50 XP!`;
    bubbleBtn.innerText = "Ir a Clase";
}

function handleAITutorRecommendation() {
    const uncompleted = COURSES_DATA.filter(c => !appState.user.completedCourses.includes(c.id));
    if (uncompleted.length === 0) {
        navigate("credentials");
        return;
    }

    let readyForEval = null;
    for (const c of COURSES_DATA) {
        const classesCompleted = c.classes.filter(cls => appState.user.completedClasses.includes(cls.id)).length;
        if (classesCompleted === c.classes.length && !appState.user.completedCourses.includes(c.id)) {
            readyForEval = c;
            break;
        }
    }

    if (readyForEval) {
        if (readyForEval.evaluationType === "exam") {
            startExam(readyForEval.id);
        } else {
            startProjectSubmit(readyForEval.id);
        }
        return;
    }

    // Navigate to first incomplete class of currentStudy
    const currentStudy = uncompleted[0];
    let classIdx = 0;
    for (let i = 0; i < currentStudy.classes.length; i++) {
        if (!appState.user.completedClasses.includes(currentStudy.classes[i].id)) {
            classIdx = i;
            break;
        }
    }
    navigateToClass(currentStudy.id, classIdx);
}

/* ==========================================================================
   CONFETTI CANVAS REWARDS (AESTHETIC UPGRADE)
   ========================================================================== */
function triggerConfetti() {
    const canvas = document.getElementById("confetti-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particles = [];
    const colors = ["#6366f1", "#a855f7", "#06b6d4", "#10b981", "#fbbf24", "#ef4444"];

    // Populate particles
    for (let i = 0; i < 150; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            size: Math.random() * 8 + 4,
            color: colors[Math.floor(Math.random() * colors.length)],
            speedX: Math.random() * 4 - 2,
            speedY: Math.random() * 6 + 4,
            rotation: Math.random() * 360,
            rotationSpeed: Math.random() * 4 - 2
        });
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        let alive = false;
        particles.forEach(p => {
            p.y += p.speedY;
            p.x += p.speedX;
            p.rotation += p.rotationSpeed;

            if (p.y < canvas.height) {
                alive = true;
            }

            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate((p.rotation * Math.PI) / 180);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
            ctx.restore();
        });

        if (alive) {
            requestAnimationFrame(animateParticles);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    }

    animateParticles();
}
