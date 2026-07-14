/* ==========================================================================
   AULA VIRTUAL ACCESIBLE - LÓGICA PRINCIPAL (app.js)
   ========================================================================== */

// --- ESTADO GLOBAL DE LA APLICACIÓN ---
const state = {
  currentView: 'actividades',
  theme: 'light',
  dyslexiaFont: false,
  fontScale: 1.0,      // Multiplicador de fuente (1.0 = 16px, 1.2 = 19.2px, 1.5 = 24px)
  lineSpacing: 1.5,    // Interlineado base
  textReadingActive: false, // Control de lectura de consigna por voz
  
  // Datos del Reproductor de Video
  video: {
    playing: false,
    currentTime: 0,
    duration: 16, // segundos
    timerId: null,
    ccEnabled: true,
    captions: [
      { start: 0, end: 3, text: "[Narradora] Bienvenidos al curso de Proyectos de Co-diseño Comunitario." },
      { start: 3, end: 7, text: "En esta lección analizaremos las necesidades energéticas de poblaciones rurales." },
      { start: 7, end: 12, text: "Debemos diseñar soluciones que respeten sus dinámicas locales y su economía." },
      { start: 12, end: 15, text: "Recuerden colaborar activamente en el foro bajo sus roles asignados. ¡Adelante!" },
      { start: 15, end: 99, text: "Fin del video de introducción." }
    ]
  },

  // Datos del Reproductor de Audio
  audio: {
    playing: false,
    currentTime: 0,
    duration: 15,
    timerId: null,
    ccEnabled: true,
    captions: [
      { start: 0, end: 4, text: "[Docente] Hola a todos. Para este estudio de caso, sugiero iniciar con un diagnóstico social." },
      { start: 4, end: 8, text: "No lleven tecnologías prediseñadas. Primero escuchen a los líderes de la comunidad." },
      { start: 8, end: 12, text: "Es fundamental que el Investigador aporte datos técnicos viables y el Cuestionador evalúe riesgos." },
      { start: 12, end: 99, text: "¡El trabajo colaborativo es la clave del éxito!" }
    ]
  },

  // Comentarios de la Actividad Práctica (Módulo A)
  comments: [
    {
      id: 1,
      author: "Carlos Mendoza",
      role: "Redactor",
      text: "¿Deberíamos enfocar el análisis en baterías de litio o evaluar también alternativas de sodio?",
      likes: 4,
      liked: false
    },
    {
      id: 2,
      author: "Lucía Fernández",
      role: "Cuestionadora",
      text: "Sugiero que el análisis de costos incluya el mantenimiento preventivo local, que suele fallar en proyectos rurales.",
      likes: 7,
      liked: false
    }
  ],

  // Grabadora de Audio Simulada (Módulo C)
  recorder: {
    recording: false,
    recorded: false,
    timer: 0,
    timerId: null,
    audioPlaying: false,
    audioPlayTimerId: null
  },

  // Datos de los Foros de Debate (Módulo D)
  activeThread: 1,
  threads: {
    1: {
      title: "Daltonismo y contraste en interfaces virtuales",
      posts: [
        {
          author: "Esteban Cruz",
          role: "Investigador",
          roleClass: "badge-investigador",
          roleIcon: "🔍",
          time: "Hace 2 horas",
          text: "Según las pautas WCAG 2.1, el contraste para texto normal debe ser de al menos 4.5:1. He analizado varias paletas y la combinación de azul marino profundo sobre fondo claro supera ampliamente este estándar, ofreciendo un ratio de 7.2:1. Esto ayuda a personas con baja visión y diversas formas de daltonismo simultáneamente."
        },
        {
          author: "Lucía Fernández",
          role: "Cuestionadora",
          roleClass: "badge-cuestionadora",
          roleIcon: "❓",
          time: "Hace 1 hora",
          text: "Muy buen análisis, Esteban. Pero ¿qué ocurre si el usuario activa el modo oscuro? Debemos asegurar que los contrastes de los botones de acción principal no bajen de 4.5:1 con respecto al fondo oscuro HSL(210, 16%, 8%)."
        }
      ]
    },
    2: {
      title: "Mapeo de recursos locales para energías limpias",
      posts: [
        {
          author: "Sofía Ramos",
          role: "Investigadora",
          roleClass: "badge-investigadora",
          roleIcon: "🔍",
          time: "Ayer",
          text: "He investigado que la radiación solar media anual en la zona norte del departamento es de 5.4 kWh/m² al día. Esto hace que las instalaciones fotovoltaicas individuales sean altamente viables. Es prioritario mapear también la disponibilidad de techos en las viviendas comunitarias."
        }
      ]
    }
  }
};

// --- INICIALIZACIÓN AL CARGAR LA PÁGINA ---
document.addEventListener('DOMContentLoaded', () => {
  // Cargar configuraciones guardadas de accesibilidad
  const savedTheme = localStorage.getItem('av-theme') || 'light';
  const savedDyslexia = localStorage.getItem('av-dyslexia') === 'true';
  const savedFontScale = parseFloat(localStorage.getItem('av-font-scale')) || 1.0;
  const savedSpacing = parseFloat(localStorage.getItem('av-line-spacing')) || 1.5;

  setTheme(savedTheme);
  toggleDyslexicFont(savedDyslexia);
  
  state.fontScale = savedFontScale;
  applyFontScale();
  
  state.lineSpacing = savedSpacing;
  applyLineSpacing();

  // Asegurar que las secciones H2 tengan tabindex="-1" para foco por lector
  document.querySelectorAll('main section h2').forEach(heading => {
    heading.setAttribute('tabindex', '-1');
  });

  // Renderizar contenido inicial
  renderComments();
  updateWikiPreview();
  renderForumPosts();
});

// ==========================================================================
// 1. SISTEMA DE NAVEGACIÓN Y ENRUTAMIENTO ACCESIBLE
// ==========================================================================
function switchView(viewId) {
  // Detener reproductores multimedia activos al cambiar de vista
  stopVideoSim();
  stopAudioSim();
  stopReading();

  // Ocultar sección actual
  const currentSection = document.getElementById(`view-${state.currentView}`);
  if (currentSection) {
    currentSection.classList.remove('active-view');
  }

  // Quitar estado activo del botón anterior
  const oldBtn = document.getElementById(`nav-btn-${state.currentView}`);
  if (oldBtn) {
    oldBtn.classList.remove('active');
    oldBtn.removeAttribute('aria-current');
  }

  // Activar nueva sección en el estado
  state.currentView = viewId;

  // Mostrar nueva sección
  const newSection = document.getElementById(`view-${viewId}`);
  if (newSection) {
    newSection.classList.add('active-view');
  }

  // Activar botón de navegación nuevo
  const newBtn = document.getElementById(`nav-btn-${viewId}`);
  if (newBtn) {
    newBtn.classList.add('active');
    newBtn.setAttribute('aria-current', 'page');
  }

  // --- GESTIÓN DE ENFOQUE Y ANUNCIOS ARIA (Muy importante para WCAG) ---
  const heading = newSection.querySelector('h2');
  if (heading) {
    heading.focus(); // Mueve el foco del teclado al encabezado de la sección
  }

  // Anunciar el cambio de vista al lector de pantalla de forma asertiva
  const sectionName = newBtn.querySelector('.nav-text').textContent;
  announceToScreenReader(`Vista cambiada a: ${sectionName}. Contenido principal cargado.`);
}

// Función auxiliar para anunciar eventos a lectores de pantalla
function announceToScreenReader(message) {
  const announcer = document.getElementById('aria-announcer');
  if (announcer) {
    announcer.textContent = '';
    // Pequeño retardo para asegurar que el lector detecte el cambio de texto
    setTimeout(() => {
      announcer.textContent = message;
    }, 100);
  }
}

// ==========================================================================
// 2. PANEL DE ACCESIBILIDAD (WIDGET FLOTANTE)
// ==========================================================================
function toggleAccWidget() {
  const menu = document.getElementById('acc-widget-menu');
  const toggleBtn = document.getElementById('acc-widget-toggle');
  const isHidden = menu.classList.contains('hidden');

  if (isHidden) {
    menu.classList.remove('hidden');
    toggleBtn.setAttribute('aria-expanded', 'true');
    // Mover el foco al primer botón interactivo dentro del panel
    setTimeout(() => {
      const firstBtn = menu.querySelector('button');
      if (firstBtn) firstBtn.focus();
    }, 50);
  } else {
    menu.classList.add('hidden');
    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.focus();
  }
}

// Cambiar Tema de Contraste
function setTheme(themeName) {
  state.theme = themeName;
  document.documentElement.setAttribute('data-theme', themeName);
  localStorage.setItem('av-theme', themeName);

  // Actualizar botones de opción visualmente
  document.querySelectorAll('[id^="theme-"]').forEach(btn => {
    btn.classList.remove('active');
  });

  const activeBtnId = `theme-${themeName.split('-')[0]}-btn`;
  const activeBtn = document.getElementById(activeBtnId);
  if (activeBtn) activeBtn.classList.add('active');

  // Anuncio accesible
  let themeDescription = "Modo Claro activado";
  if (themeName === 'dark') themeDescription = "Modo Oscuro activado";
  if (themeName === 'high-contrast') themeDescription = "Modo de Alto Contraste activado. Fondo completamente negro y texto amarillo.";
  
  announceToScreenReader(`Esquema de visualización actualizado a: ${themeDescription}`);
}

// Alternar Fuente Dislexia
function toggleDyslexicFont(enable) {
  state.dyslexiaFont = enable;
  localStorage.setItem('av-dyslexia', enable);

  const standardBtn = document.getElementById('font-standard-btn');
  const dyslexiaBtn = document.getElementById('font-dyslexia-btn');

  if (enable) {
    document.body.classList.add('dyslexia-font');
    if (dyslexiaBtn) dyslexiaBtn.classList.add('active');
    if (standardBtn) standardBtn.classList.remove('active');
    announceToScreenReader("Tipografía para dislexia activada. Las letras tienen formas más claras y espaciado ampliado.");
  } else {
    document.body.classList.remove('dyslexia-font');
    if (standardBtn) standardBtn.classList.add('active');
    if (dyslexiaBtn) dyslexiaBtn.classList.remove('active');
    announceToScreenReader("Tipografía estándar activada.");
  }
}

// Escalar tamaño de fuente
function adjustTextSize(action) {
  if (action === 1) {
    if (state.fontScale < 1.5) state.fontScale += 0.15;
  } else if (action === -1) {
    if (state.fontScale > 0.85) state.fontScale -= 0.15;
  } else {
    state.fontScale = 1.0;
  }

  applyFontScale();
  announceToScreenReader(`Tamaño del texto establecido al ${Math.round(state.fontScale * 100)}% del tamaño original.`);
}

function applyFontScale() {
  document.documentElement.style.setProperty('--font-scale', `${state.fontScale}rem`);
  localStorage.setItem('av-font-scale', state.fontScale);
}

// Escalar interlineado (espaciado)
function adjustLineSpacing(action) {
  if (action === 1) {
    if (state.lineSpacing < 2.2) state.lineSpacing += 0.2;
  } else if (action === -1) {
    if (state.lineSpacing > 1.3) state.lineSpacing -= 0.2;
  } else {
    state.lineSpacing = 1.5;
  }

  applyLineSpacing();
  announceToScreenReader(`Espaciado entre líneas establecido en ${state.lineSpacing.toFixed(1)} veces.`);
}

function applyLineSpacing() {
  document.documentElement.style.setProperty('--line-spacing', state.lineSpacing);
  localStorage.setItem('av-line-spacing', state.lineSpacing);
}

// Lectura de Consigna mediante Voz Sintetizada NATIVA (TTS)
function readConsignaOutLoud() {
  if (state.textReadingActive) {
    stopReading();
    return;
  }

  const consignaContainer = document.querySelector('.activity-consigna-body');
  if (!consignaContainer) return;

  // Extraer texto a leer
  const textToRead = consignaContainer.innerText;

  if ('speechSynthesis' in window) {
    // Detener cualquier reproducción previa
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(textToRead);
    utterance.lang = 'es-ES';
    
    utterance.onstart = () => {
      state.textReadingActive = true;
      const btn = document.getElementById('consigna-tts-btn');
      if (btn) {
        btn.textContent = '⏹ Detener lectura de consigna';
        btn.classList.add('btn-danger');
      }
      announceToScreenReader("Iniciando la lectura en voz alta de la consigna.");
    };

    utterance.onend = () => {
      state.textReadingActive = false;
      resetTTSButton();
    };

    utterance.onerror = () => {
      state.textReadingActive = false;
      resetTTSButton();
    };

    window.speechSynthesis.speak(utterance);
  } else {
    alert("¡Lo sentimos! Tu navegador actual no soporta la síntesis de voz nativa.");
  }
}

function stopReading() {
  if ('speechSynthesis' in window && state.textReadingActive) {
    window.speechSynthesis.cancel();
    state.textReadingActive = false;
    resetTTSButton();
    announceToScreenReader("Lectura de consigna detenida.");
  }
}

function resetTTSButton() {
  const btn = document.getElementById('consigna-tts-btn');
  if (btn) {
    btn.textContent = '📢 Leer consigna en voz alta';
    btn.classList.remove('btn-danger');
  }
}


// ==========================================================================
// 3. REPRODUCTORES MULTIMEDIA ACCESIBLES Y SIMULADOS
// ==========================================================================

// --- REPRODUCTOR DE VIDEO ---
function togglePlayVideo() {
  const playBtn = document.getElementById('video-play-btn');
  const progress = document.getElementById('video-progress');
  
  if (state.video.playing) {
    stopVideoSim();
    playBtn.textContent = '▶ Reproducir';
    announceToScreenReader("Video pausado.");
  } else {
    // Detener el audio si está sonando
    stopAudioSim();
    
    state.video.playing = true;
    playBtn.textContent = '⏸ Pausar';
    announceToScreenReader("Reproduciendo video de introducción.");
    
    // Iniciar temporizador
    state.video.timerId = setInterval(() => {
      state.video.currentTime += 1;
      
      // Actualizar barra de progreso
      const percent = (state.video.currentTime / state.video.duration) * 100;
      progress.style.width = `${percent}%`;
      
      // Actualizar subtítulos
      updateVideoCaptions();

      // Al terminar
      if (state.video.currentTime >= state.video.duration) {
        stopVideoSim();
        playBtn.textContent = '▶ Reproducir';
        announceToScreenReader("El video ha terminado.");
      }
    }, 1000);
  }
}

function stopVideoSim() {
  state.video.playing = false;
  clearInterval(state.video.timerId);
  state.video.timerId = null;
  
  const playBtn = document.getElementById('video-play-btn');
  if (playBtn) playBtn.textContent = '▶ Reproducir';

  if (state.video.currentTime >= state.video.duration) {
    state.video.currentTime = 0;
    const progress = document.getElementById('video-progress');
    if (progress) progress.style.width = '0%';
  }
  updateVideoCaptions();
}

function updateVideoCaptions() {
  const ccBox = document.getElementById('video-captions');
  if (!ccBox) return;

  if (!state.video.ccEnabled) {
    ccBox.classList.add('hidden');
    return;
  }

  ccBox.classList.remove('hidden');

  if (!state.video.playing && state.video.currentTime === 0) {
    ccBox.textContent = "CC: Presiona reproducir para iniciar la simulación.";
    return;
  }

  // Buscar subtítulo activo
  const activeCaption = state.video.captions.find(
    c => state.video.currentTime >= c.start && state.video.currentTime < c.end
  );

  if (activeCaption) {
    ccBox.textContent = `CC: ${activeCaption.text}`;
  }
}

function toggleVideoCC() {
  const ccBtn = document.getElementById('video-cc-btn');
  state.video.ccEnabled = !state.video.ccEnabled;
  
  ccBtn.setAttribute('aria-pressed', state.video.ccEnabled ? 'true' : 'false');
  updateVideoCaptions();
  
  const stateStr = state.video.ccEnabled ? "activados" : "desactivados";
  announceToScreenReader(`Subtítulos del video ${stateStr}`);
}

// --- REPRODUCTOR DE AUDIO ---
function togglePlayAudio() {
  const playBtn = document.getElementById('audio-play-btn');
  const progress = document.getElementById('audio-progress');
  
  if (state.audio.playing) {
    stopAudioSim();
    playBtn.textContent = '▶ Reproducir';
    announceToScreenReader("Podcast pausado.");
  } else {
    // Detener el video si está reproduciéndose
    stopVideoSim();

    state.audio.playing = true;
    playBtn.textContent = '⏸ Pausar';
    announceToScreenReader("Reproduciendo podcast de co-diseño.");
    
    state.audio.timerId = setInterval(() => {
      state.audio.currentTime += 1;
      
      const percent = (state.audio.currentTime / state.audio.duration) * 100;
      progress.style.width = `${percent}%`;
      
      updateAudioCaptions();

      if (state.audio.currentTime >= state.audio.duration) {
        stopAudioSim();
        playBtn.textContent = '▶ Reproducir';
        announceToScreenReader("El podcast ha finalizado.");
      }
    }, 1000);
  }
}

function stopAudioSim() {
  state.audio.playing = false;
  clearInterval(state.audio.timerId);
  state.audio.timerId = null;
  
  const playBtn = document.getElementById('audio-play-btn');
  if (playBtn) playBtn.textContent = '▶ Reproducir';

  if (state.audio.currentTime >= state.audio.duration) {
    state.audio.currentTime = 0;
    const progress = document.getElementById('audio-progress');
    if (progress) progress.style.width = '0%';
  }
  updateAudioCaptions();
}

function updateAudioCaptions() {
  const ccText = document.getElementById('audio-captions');
  const ccBox = document.getElementById('audio-captions-box');
  if (!ccText || !ccBox) return;

  if (!state.audio.ccEnabled) {
    ccBox.classList.add('hidden');
    return;
  }

  ccBox.classList.remove('hidden');

  if (!state.audio.playing && state.audio.currentTime === 0) {
    ccText.textContent = "CC: Grabación del docente explicando el marco conceptual.";
    return;
  }

  const activeCaption = state.audio.captions.find(
    c => state.audio.currentTime >= c.start && state.audio.currentTime < c.end
  );

  if (activeCaption) {
    ccText.textContent = `CC: ${activeCaption.text}`;
  }
}

function toggleAudioCC() {
  const ccBtn = document.getElementById('audio-cc-btn');
  state.audio.ccEnabled = !state.audio.ccEnabled;
  
  ccBtn.setAttribute('aria-pressed', state.audio.ccEnabled ? 'true' : 'false');
  updateAudioCaptions();
  
  const stateStr = state.audio.ccEnabled ? "activados" : "desactivados";
  announceToScreenReader(`Subtítulos del audio ${stateStr}`);
}

// Descargar Transcripción (Simulación de descarga de archivo)
function downloadTranscript(mediaType) {
  let title = "";
  let content = "";
  
  if (mediaType === 'video') {
    title = "Transcripcion_Video_Introduccion.txt";
    content = `TRANSCRIPCIÓN DE VIDEO: Introducción a Proyectos Comunitarios\n\n` + 
              state.video.captions.map(c => c.text).join('\n');
  } else {
    title = "Transcripcion_Audio_CoDiseno.txt";
    content = `TRANSCRIPCIÓN DE AUDIO: Podcast sobre Metodologías de Co-diseño\n\n` + 
              state.audio.captions.map(c => c.text).join('\n');
  }
  
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = title;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  
  announceToScreenReader(`Archivo de transcripción ${title} descargado con éxito.`);
}


// ==========================================================================
// 4. MÓDULO A: COMENTARIOS Y FEEDBACK COLABORATIVO
// ==========================================================================
function renderComments() {
  const list = document.getElementById('feedback-comments-list');
  if (!list) return;

  list.innerHTML = state.comments.map(c => `
    <div class="comment-card">
      <div class="comment-meta">
        <span class="comment-author">${escapeHTML(c.author)}</span>
        <span class="comment-role badge-${c.role.toLowerCase().replace('ó', 'o')}">
          <span aria-hidden="true">${c.role === 'Redactor' ? '📝' : c.role === 'Cuestionadora' || c.role === 'Cuestionador' ? '❓' : '🔍'}</span> 
          ${escapeHTML(c.role)}
        </span>
      </div>
      <p class="comment-body text-content">${escapeHTML(c.text)}</p>
      <div class="comment-actions">
        <button class="like-btn" onclick="upvoteComment(${c.id})" 
                aria-label="Apoyar comentario de ${escapeHTML(c.author)}. Apoyos actuales: ${c.likes}. ${c.liked ? 'Ya lo apoyaste' : 'Presiona para apoyar'}">
          ${c.liked ? '❤️ Apoyado' : '👍 Apoyar'} <span class="like-count" id="like-count-${c.id}">${c.likes}</span>
        </button>
      </div>
    </div>
  `).join('');
}

function upvoteComment(id) {
  const comment = state.comments.find(c => c.id === id);
  if (!comment) return;

  if (comment.liked) {
    comment.likes -= 1;
    comment.liked = false;
    announceToScreenReader(`Apoyo retirado al comentario de ${comment.author}. Apoyos totales: ${comment.likes}`);
  } else {
    comment.likes += 1;
    comment.liked = true;
    announceToScreenReader(`Apoyaste el comentario de ${comment.author}. Apoyos totales: ${comment.likes}`);
  }
  
  renderComments();
}

function handleCommentSubmit(event) {
  event.preventDefault();
  
  const roleSelect = document.getElementById('comment-role');
  const textVal = document.getElementById('comment-text').value.trim();

  if (!textVal) return;

  const newComment = {
    id: Date.now(),
    author: "Sofía Ramos (Tú)",
    role: roleSelect.value,
    text: textVal,
    likes: 0,
    liked: false
  };

  state.comments.push(newComment);
  renderComments();

  // Limpiar formulario
  document.getElementById('comment-text').value = '';
  
  // Enfoque accesible
  announceToScreenReader("Aporte añadido con éxito al debate de feedback colaborativo.");
}


// ==========================================================================
// 5. MÓDULO B: ZONA DE CO-CREACIÓN (WIKI COLABORATIVA SIMULADA)
// ==========================================================================
function updateWikiPreview() {
  const textarea = document.getElementById('wiki-textarea');
  const preview = document.getElementById('wiki-preview');
  if (!textarea || !preview) return;

  const text = textarea.value;
  
  // Parser de Markdown súper básico para la simulación
  let html = text
    .replace(/^#\s+(.+)$/gm, '<h1>$1</h1>')
    .replace(/^##\s+(.+)$/gm, '<h2>$1</h2>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/^\-\s+(.+)$/gm, '<li>$1</li>');
  
  // Unir listas
  html = html.replace(/(<li>.+?<\/li>)+/gs, '<ul>$&</ul>');
  
  // Agregar párrafos
  html = html.split('\n\n').map(p => {
    if (!p.trim().startsWith('<h') && !p.trim().startsWith('<ul') && !p.trim().startsWith('<li')) {
      return `<p>${p.replace(/\n/g, '<br>')}</p>`;
    }
    return p;
  }).join('');

  preview.innerHTML = html;
}

// Inserción accesible de etiquetas de Markdown
function insertWikiMarkup(markup) {
  const textarea = document.getElementById('wiki-textarea');
  if (!textarea) return;

  const startPos = textarea.selectionStart;
  const endPos = textarea.selectionEnd;
  const text = textarea.value;

  textarea.value = text.substring(0, startPos) + markup + text.substring(endPos, text.length);
  textarea.focus();
  
  // Posicionar cursor apropiadamente
  const newCursorPos = startPos + markup.length;
  textarea.setSelectionRange(newCursorPos, newCursorPos);
  
  updateWikiPreview();
  announceToScreenReader("Elemento de edición insertado en la posición del cursor.");
}

// Simulación de edición colaborativa en tiempo real
function simulateCollabEdit() {
  const textarea = document.getElementById('wiki-textarea');
  const alertBox = document.getElementById('live-edit-announcement');
  const alertText = document.getElementById('live-announcement-text');
  
  if (!textarea || !alertBox || !alertText) return;

  // Aporte simulado
  const simulateChunk = `\n\n## 3. Riesgos Evaluados (Lucía/Cuestionadora)
- Posible resistencia comunitaria si no se les incluye desde la planeación del presupuesto.
- Dificultad para adquirir repuestos locales.`;

  textarea.value += simulateChunk;
  updateWikiPreview();

  // Actualizar alerta visible y audible
  alertBox.style.backgroundColor = "var(--role-bg-cuestionadora)";
  alertBox.style.border = "2px solid var(--role-text-cuestionadora)";
  alertText.innerHTML = `<strong>Lucía (Cuestionadora)</strong> ha aportado una sección de riesgos evaluados en tiempo real.`;
  
  announceToScreenReader("Aporte externo recibido. Lucía ha editado el documento wiki de co-creación.");
  
  // Desvanecer alerta tras 8 segundos
  setTimeout(() => {
    alertBox.style.backgroundColor = "var(--bg-card)";
    alertBox.style.border = "2px solid var(--border-color)";
    alertText.textContent = "Listo para seguir editando colaborativamente.";
  }, 8000);
}


// ==========================================================================
// 6. MÓDULO C: CENTRO DE ENTREGABLES (FORMULARIO Y GRABACIÓN)
// ==========================================================================
function switchDeliveryFormat(formatId) {
  // Ocultar todos los paneles
  document.querySelectorAll('.delivery-subpanel').forEach(panel => {
    panel.classList.remove('active-subpanel');
  });

  // Mostrar panel seleccionado
  const activePanel = document.getElementById(`panel-format-${formatId}`);
  if (activePanel) {
    activePanel.classList.add('active-subpanel');
    
    // Enfocar primer campo interactivo
    const input = activePanel.querySelector('textarea, input, button');
    if (input) input.focus();
  }

  // Anunciar selección
  let formatStr = "Texto directo redactado";
  if (formatId === 'file') formatStr = "Carga de archivos (PDF/Word)";
  if (formatId === 'link') formatStr = "Enlace a repositorio externo";
  if (formatId === 'audio') formatStr = "Grabadora de voz integrada";
  
  announceToScreenReader(`Formato de entrega seleccionado: ${formatStr}. Formulario actualizado.`);
}

// Selección de Archivo
function handleFileSelect(event) {
  const file = event.target.files[0];
  const fileDisplay = document.getElementById('selected-file-display');
  const fileNameSpan = document.getElementById('file-name-span');

  if (!file) return;

  // Validar extensión
  const allowedExtensions = ['pdf', 'docx', 'odt'];
  const ext = file.name.split('.').pop().toLowerCase();
  
  if (!allowedExtensions.includes(ext)) {
    showValidationAlert("El tipo de archivo seleccionado no está permitido. Por favor sube archivos PDF, Word (.docx) o LibreOffice (.odt).");
    clearSelectedFile();
    return;
  }

  // Validar peso (10MB)
  if (file.size > 10 * 1024 * 1024) {
    showValidationAlert("El archivo excede el tamaño máximo permitido de 10 megabytes.");
    clearSelectedFile();
    return;
  }

  // Ocultar alerta de validación previa
  hideValidationAlert();

  fileNameSpan.textContent = `${file.name} (${(file.size / (1024 * 1024)).toFixed(2)} MB)`;
  fileDisplay.classList.remove('hidden');
  
  announceToScreenReader(`Archivo cargado con éxito: ${file.name}.`);
}

function clearSelectedFile() {
  const fileInput = document.getElementById('delivery-file-input');
  const fileDisplay = document.getElementById('selected-file-display');
  if (fileInput) fileInput.value = '';
  if (fileDisplay) fileDisplay.classList.add('hidden');
  announceToScreenReader("Archivo removido.");
}

// --- GRABACIÓN DE AUDIO (SIMULADA CON DETALLES DE ACCESIBILIDAD) ---
function startAudioRecording() {
  // Detener audios de apoyo activos
  stopAudioSim();
  stopVideoSim();

  const statusText = document.getElementById('recorder-status-text');
  const startBtn = document.getElementById('rec-start-btn');
  const stopBtn = document.getElementById('rec-stop-btn');
  const micIcon = document.getElementById('recorder-mic-icon');
  const wave = document.getElementById('audio-wave');
  const timerDisp = document.getElementById('recorder-timer');

  if (!statusText || !startBtn || !stopBtn || !micIcon || !wave || !timerDisp) return;

  state.recorder.recording = true;
  state.recorder.timer = 0;
  
  // Efectos visuales de grabación
  micIcon.classList.add('recording');
  wave.classList.add('active');
  startBtn.classList.add('hidden');
  stopBtn.classList.remove('hidden');

  statusText.textContent = "Grabando su respuesta por micrófono...";
  announceToScreenReader("Micrófono abierto. Grabando. Presione el botón detener para finalizar la grabación.");

  // Temporizador de grabación
  state.recorder.timerId = setInterval(() => {
    state.recorder.timer += 1;
    const mins = String(Math.floor(state.recorder.timer / 60)).padStart(2, '0');
    const secs = String(state.recorder.timer % 60).padStart(2, '0');
    timerDisp.textContent = `${mins}:${secs}`;

    // Parar automáticamente a los 2 minutos (límite simulado)
    if (state.recorder.timer >= 120) {
      stopAudioRecording();
    }
  }, 1000);
}

function stopAudioRecording() {
  if (!state.recorder.recording) return;

  clearInterval(state.recorder.timerId);
  state.recorder.timerId = null;
  state.recorder.recording = false;
  state.recorder.recorded = true;

  const statusText = document.getElementById('recorder-status-text');
  const stopBtn = document.getElementById('rec-stop-btn');
  const playBtn = document.getElementById('rec-play-btn');
  const resetBtn = document.getElementById('rec-reset-btn');
  const micIcon = document.getElementById('recorder-mic-icon');
  const wave = document.getElementById('audio-wave');

  micIcon.classList.remove('recording');
  wave.classList.remove('active');
  stopBtn.classList.add('hidden');
  
  playBtn.classList.remove('hidden');
  resetBtn.classList.remove('hidden');

  statusText.textContent = "Nota de voz grabada con éxito.";
  announceToScreenReader("Grabación de audio guardada. Ahora puede reproducirla o borrarla para volver a grabarla.");
}

function playRecordedAudio() {
  const statusText = document.getElementById('recorder-status-text');
  const playBtn = document.getElementById('rec-play-btn');
  const timerDisp = document.getElementById('recorder-timer');
  const wave = document.getElementById('audio-wave');

  if (state.recorder.audioPlaying) return;

  state.recorder.audioPlaying = true;
  playBtn.textContent = "⏸ Reproduciendo";
  statusText.textContent = "Reproduciendo su nota de voz grabada...";
  wave.classList.add('active');
  announceToScreenReader("Reproduciendo grabación del estudiante.");

  let playbackTime = 0;
  state.recorder.audioPlayTimerId = setInterval(() => {
    playbackTime += 1;
    const mins = String(Math.floor(playbackTime / 60)).padStart(2, '0');
    const secs = String(playbackTime % 60).padStart(2, '0');
    timerDisp.textContent = `${mins}:${secs}`;

    if (playbackTime >= state.recorder.timer) {
      clearInterval(state.recorder.audioPlayTimerId);
      state.recorder.audioPlaying = false;
      playBtn.textContent = "▶ Escuchar Grabación";
      statusText.textContent = "Nota de voz grabada con éxito.";
      wave.classList.remove('active');
      
      const recMins = String(Math.floor(state.recorder.timer / 60)).padStart(2, '0');
      const recSecs = String(state.recorder.timer % 60).padStart(2, '0');
      timerDisp.textContent = `${recMins}:${recSecs}`;
      
      announceToScreenReader("Finalizó la reproducción del audio.");
    }
  }, 1000);
}

function resetAudioRecording() {
  // Parar cualquier reproducción/grabación activa
  clearInterval(state.recorder.timerId);
  clearInterval(state.recorder.audioPlayTimerId);
  
  state.recorder.recording = false;
  state.recorder.recorded = false;
  state.recorder.audioPlaying = false;
  state.recorder.timer = 0;

  document.getElementById('recorder-timer').textContent = "00:00";
  document.getElementById('recorder-status-text').textContent = "Graba una nota de voz explicando tu solución.";
  document.getElementById('rec-start-btn').classList.remove('hidden');
  document.getElementById('rec-stop-btn').classList.add('hidden');
  document.getElementById('rec-play-btn').classList.add('hidden');
  document.getElementById('rec-reset-btn').classList.add('hidden');
  document.getElementById('audio-wave').classList.remove('active');
  document.getElementById('recorder-mic-icon').classList.remove('recording');

  announceToScreenReader("Grabación de audio borrada.");
}

// Alertas de validación y envío del formulario
function showValidationAlert(message) {
  const alertBox = document.getElementById('delivery-validation-alert');
  if (alertBox) {
    alertBox.innerHTML = `<span class="alert-icon" aria-hidden="true">[!]</span> <span>${escapeHTML(message)}</span>`;
    alertBox.classList.remove('hidden');
    alertBox.focus(); // Enfocar la alerta para que el lector de pantalla la lea
    announceToScreenReader(`[Advertencia de validación] ${message}`);
  }
}

function hideValidationAlert() {
  const alertBox = document.getElementById('delivery-validation-alert');
  if (alertBox) {
    alertBox.classList.add('hidden');
  }
}

// Gestión del Envío de Trabajo Académico
function handleDeliverySubmit(event) {
  event.preventDefault();
  hideValidationAlert();

  const selectedFormat = document.querySelector('input[name="delivery-format"]:checked').value;
  let isValid = false;

  // Validaciones según el formato
  if (selectedFormat === 'text') {
    const textVal = document.getElementById('delivery-text-content').value.trim();
    if (!textVal) {
      showValidationAlert("Por favor escribe tu entrega de texto en el editor.");
      return;
    }
    isValid = true;
  } else if (selectedFormat === 'file') {
    const fileInput = document.getElementById('delivery-file-input');
    if (!fileInput.files || fileInput.files.length === 0) {
      showValidationAlert("Por favor selecciona un archivo PDF, DOCX o ODT válido para subir.");
      return;
    }
    isValid = true;
  } else if (selectedFormat === 'link') {
    const linkVal = document.getElementById('delivery-link-input').value.trim();
    if (!linkVal || !linkVal.startsWith('http')) {
      showValidationAlert("Por favor introduce un enlace web válido que empiece por http:// o https://");
      return;
    }
    isValid = true;
  } else if (selectedFormat === 'audio') {
    if (!state.recorder.recorded) {
      showValidationAlert("Por favor realiza una grabación de audio utilizando el botón 'Iniciar Grabación'.");
      return;
    }
    isValid = true;
  }

  if (isValid) {
    // Simular el envío exitoso
    announceToScreenReader("Procesando y subiendo su entrega al aula virtual...");
    
    // Deshabilitar botón temporalmente para simulación
    const submitBtn = document.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = "Subiendo archivo...";

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.textContent = "🚀 Enviar Entrega Académica";
      
      // Limpiar formulario y notificar
      resetDeliveryForm();
      alert("¡Entrega enviada de forma exitosa! Se ha registrado su participación en el servidor académico.");
      announceToScreenReader("¡Entrega académica realizada con éxito! Su trabajo ha sido subido e indexado.");
      
      // Regresar a Actividades Prácticas
      switchView('actividades');
    }, 2000);
  }
}

function resetDeliveryForm() {
  document.getElementById('delivery-form').reset();
  clearSelectedFile();
  resetAudioRecording();
  hideValidationAlert();
}


// ==========================================================================
// 7. MÓDULO D: FOROS BASADOS EN ROLES METODOLÓGICOS
// ==========================================================================
function renderForumPosts() {
  const container = document.getElementById('forum-messages-container');
  const threadTitle = document.getElementById('active-thread-title');
  if (!container || !threadTitle) return;

  const currentThread = state.threads[state.activeThread];
  threadTitle.textContent = currentThread.title;

  container.innerHTML = currentThread.posts.map(post => `
    <article class="forum-post-card" aria-label="Mensaje de foro de ${escapeHTML(post.author)}">
      <div class="post-header">
        <div class="post-author-info">
          <span class="post-author">${escapeHTML(post.author)}</span>
          <span class="post-role-tag ${post.roleClass}">
            <span aria-hidden="true">${post.roleIcon}</span> 
            ${escapeHTML(post.role)}
          </span>
        </div>
        <span class="post-time">${post.time}</span>
      </div>
      <p class="post-text text-content">${escapeHTML(post.text)}</p>
    </article>
  `).join('');
}

function switchThread(threadId) {
  state.activeThread = threadId;
  
  // Actualizar botones del selector de hilos
  const buttons = document.querySelectorAll('.thread-item-btn');
  buttons.forEach((btn, idx) => {
    if (idx + 1 === threadId) {
      btn.classList.add('active-thread');
      btn.setAttribute('aria-current', 'true');
    } else {
      btn.classList.remove('active-thread');
      btn.removeAttribute('aria-current');
    }
  });

  renderForumPosts();

  // Gestión del foco
  const activeTitle = document.getElementById('active-thread-title');
  if (activeTitle) {
    activeTitle.setAttribute('tabindex', '-1');
    activeTitle.focus();
  }

  announceToScreenReader(`Hilo del foro cargado: ${state.threads[threadId].title}`);
}

function handleForumSubmit(event) {
  event.preventDefault();
  
  const textInput = document.getElementById('forum-reply-text');
  const replyText = textInput.value.trim();

  if (!replyText) return;

  // Crear nuevo post utilizando el rol predeterminado de la sesión (Investigadora)
  const newPost = {
    author: "Sofía Ramos",
    role: "Investigadora",
    roleClass: "badge-investigadora",
    roleIcon: "🔍",
    time: "Ahora mismo",
    text: replyText
  };

  state.threads[state.activeThread].posts.push(newPost);
  renderForumPosts();
  
  textInput.value = '';
  
  announceToScreenReader("Tu respuesta ha sido publicada en el hilo de debate del foro.");
}


// ==========================================================================
// ACCESORIOS Y AUXILIARES DE SEGURIDAD
// ==========================================================================
function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, 
    tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag)
  );
}
