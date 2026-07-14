import React from "react";
import { Lock, Check, Award } from "lucide-react";

// Helper to resolve unit-specific color themes
const getLessonTheme = (lesson) => {
  const color = lesson.color || "#10b981";
  if (color === "#10b981") { // Unidad 1: Verde
    return {
      primary: "#10b981",
      dark: "#064e3b",
      light: "#34d399",
      shadow: "rgba(16, 185, 129, 0.4)"
    };
  }
  if (color === "#f59e0b") { // Unidad 2: Amarillo
    return {
      primary: "#f59e0b",
      dark: "#78350f",
      light: "#fbbf24",
      shadow: "rgba(245, 158, 11, 0.4)"
    };
  }
  if (color === "#3b82f6") { // Unidad 3: Azul
    return {
      primary: "#3b82f6",
      dark: "#1e3a8a",
      light: "#60a5fa",
      shadow: "rgba(59, 130, 246, 0.4)"
    };
  }
  return {
    primary: color,
    dark: "#1e1b4b",
    light: color,
    shadow: lesson.shadowColor || "rgba(168, 85, 247, 0.4)"
  };
};

export default function RoadView({
  lessons,
  completedClasses,
  onSelectLesson,
  student,
  userRole
}) {
  // Calcular el estado de cada lección
  // Una lección está desbloqueada si es la primera, si ya está completada, o si la anterior está completada.
  const getLessonStatus = (index) => {
    const lesson = lessons[index];
    if (completedClasses[lesson.id]) {
      return "completed";
    }
    if (index === 0) {
      return "active";
    }
    const previousLesson = lessons[index - 1];
    if (completedClasses[previousLesson.id]) {
      return "active";
    }
    return "locked";
  };

  // Posicionar los nodos en un camino sinuoso vertical
  // Ajustaremos X para crear un zigzag suave
  const getCoordinates = (index) => {
    const y = index * 160 + 100;
    // Zigzag alternante: centro, izquierda, derecha, izquierda, derecha...
    let xOffset = 0;
    if (index > 0) {
      xOffset = index % 2 === 1 ? -120 : 120;
    }
    return { x: 250 + xOffset, y };
  };

  // Construir el string del path SVG usando curvas Bezier cúbicas para un camino suave
  const generatePath = () => {
    if (lessons.length === 0) return "";
    
    let path = `M ${getCoordinates(0).x} ${getCoordinates(0).y}`;
    
    for (let i = 0; i < lessons.length - 1; i++) {
      const start = getCoordinates(i);
      const end = getCoordinates(i + 1);
      const cp1y = start.y + 80;
      const cp2y = end.y - 80;
      path += ` C ${start.x} ${cp1y}, ${end.x} ${cp2y}, ${end.x} ${end.y}`;
    }
    
    return path;
  };

  return (
    <div className="road-view-container w-full h-full flex flex-col items-center overflow-y-auto px-4 pt-12 pb-8 bg-[#070913] relative scroll-smooth select-none">
      {/* Cabecera de progreso en El Camino */}
      <div 
        className="road-header-panel w-full text-center mb-8 glass-panel p-6 border border-white/5 relative overflow-hidden"
        style={{ flexShrink: 0 }}
      >
        <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500" />
        <h2 className="text-2xl md:text-3xl font-bold text-white tracking-normal flex items-center justify-center gap-2 py-1.5 leading-normal">
          <span>🗺️</span> El Camino de Aprendizaje
        </h2>
        <div className="text-purple-400 font-bold text-sm tracking-wide mt-1 uppercase">
          Materia: Programación Orientada a Objetos
        </div>
        <p className="text-slate-400 text-sm mt-2 leading-relaxed">
          Recorre las clases secuencialmente. Completa cada lección aportando tu conocimiento en el lienzo colaborativo para desbloquear la siguiente unidad.
        </p>
        
        {/* Barra de progreso general */}
        <div className="mt-4 flex flex-col gap-1 w-full">
          <div className="flex justify-between text-xs text-slate-400 font-medium">
            <span>Progreso del curso</span>
            <span>
              {lessons.filter(l => completedClasses[l.id]).length} / {lessons.length} Clases
            </span>
          </div>
          <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden border border-white/5">
            <div 
              className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-500 rounded-full"
              style={{ width: `${(lessons.filter(l => completedClasses[l.id]).length / lessons.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Contenedor del mapa/camino */}
      <div className="road-path-container">
        
        {/* SVG de fondo para la línea curva */}
        <svg width="100%" height="100%" className="absolute inset-0 pointer-events-none" style={{ zIndex: 1 }}>
          {/* Sombra de la línea */}
          <path
            d={generatePath()}
            fill="none"
            stroke="rgba(168, 85, 247, 0.15)"
            strokeWidth="12"
            strokeLinecap="round"
          />
          {/* Línea principal base (Gris/Bloqueada) */}
          <path
            d={generatePath()}
            fill="none"
            stroke="rgba(255, 255, 255, 0.08)"
            strokeWidth="6"
            strokeLinecap="round"
          />
          {/* Línea de progreso activa/completada */}
          <path
            d={generatePath()}
            fill="none"
            stroke="url(#roadGradient)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="2000"
            // Animación de flujo de progreso
            style={{
              strokeDashoffset: 0,
              transition: "stroke-dashoffset 1s ease-in-out"
            }}
          />
          
          <defs>
            <linearGradient id="roadGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#a855f7" />
              <stop offset="50%" stopColor="#ec4899" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
          </defs>
        </svg>

        {/* Renderizado de Nodos */}
        {lessons.map((lesson, idx) => {
          const status = getLessonStatus(idx);
          const coords = getCoordinates(idx);
          
          // Estilos y Clases según estado
          let nodeClass = "";
          let iconContent = null;
          let nodeStyle = {};

          if (status === "locked") {
            nodeClass = `bg-slate-900 border-2 border-slate-800 text-slate-600 ${userRole === "teacher" ? "cursor-pointer hover:border-slate-500" : "cursor-not-allowed"}`;
            iconContent = <Lock size={16} />;
          } else if (status === "active") {
            const theme = getLessonTheme(lesson);
            nodeClass = "cursor-pointer animate-pulse-glow text-white";
            nodeStyle = {
              background: `linear-gradient(135deg, ${theme.primary} 0%, #1e1b4b 100%)`,
              border: `3.5px solid #ffffff`,
              boxShadow: `0 0 25px ${theme.shadow}`
            };
            iconContent = <span className="text-xl font-bold">{lesson.icon}</span>;
          } else {
            // Completado
            const theme = getLessonTheme(lesson);
            nodeClass = "cursor-pointer text-white";
            nodeStyle = {
              background: `linear-gradient(135deg, ${theme.primary} 0%, ${theme.dark} 100%)`,
              border: `3px solid ${theme.light}`,
              boxShadow: `0 0 15px ${theme.shadow}`
            };
            iconContent = <Check size={18} className="stroke-[3]" />;
          }

          const diameterClass = "w-14 h-14";

          return (
            <div
              key={lesson.id}
              className="absolute"
              style={{
                left: `${coords.x}px`,
                top: `${coords.y}px`,
                transform: "translate(-50%, -50%)",
                zIndex: 10
              }}
            >
              {/* Círculo del Nodo sin etiqueta de unidad en el camino */}

              {/* Botón/Círculo del Nodo */}
              <button
                disabled={userRole !== "teacher" && status === "locked"}
                onClick={() => onSelectLesson(lesson)}
                className={`rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110 active:scale-95 ${diameterClass} ${nodeClass}`}
                style={nodeStyle}
              >
                {iconContent}
              </button>

              {/* Título de la clase */}
              <div 
                className={`absolute left-1/2 -translate-x-1/2 mt-2 whitespace-nowrap text-center text-xs font-semibold tracking-wide`}
                style={{ pointerEvents: "none" }}
              >
                <span className={status === "locked" ? "text-slate-500" : status === "active" ? "text-white font-bold" : "text-slate-300"}>
                  {lesson.title}
                </span>
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Estilos locales para RoadView (animaciones de pulso neón) */}
      <style>{`
        @keyframes activePulse {
          0%, 100% {
            transform: translate(-50%, -50%) scale(1);
          }
          50% {
            transform: translate(-50%, -50%) scale(1.08);
          }
        }
        .animate-pulse-glow {
          animation: activePulse 2s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
}
