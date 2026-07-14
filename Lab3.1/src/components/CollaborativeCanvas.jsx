import React, { useState, useRef, useEffect } from "react";
import { ArrowLeft, Play, Paperclip, ExternalLink, Heart, Plus, ZoomIn, ZoomOut, Maximize } from "lucide-react";

export default function CollaborativeCanvas({
  lesson,
  contributions,
  onBack,
  onLikeContribution,
  onOpenAddModal,
  currentUser,
  userRole
}) {
  // Estado del Lienzo (Pan y Zoom)
  const [transform, setTransform] = useState({ x: 0, y: 0, scale: 1 });
  const [isPanning, setIsPanning] = useState(false);
  const panStart = useRef({ x: 0, y: 0 });
  const containerRef = useRef(null);
  
  // Posiciones base de los aportes (si no tienen x/y, les asignamos una posición radial automática)
  const [positionedContributions, setPositionedContributions] = useState([]);

  // Inicializar posiciones radiales estructuradas para evitar solapamientos
  useEffect(() => {
    // 1. Separar raíces (conectadas al central) de hijos
    const roots = contributions.filter(c => !c.parentId);
    const children = contributions.filter(c => c.parentId);

    // 2. Posicionar raíces en una circunferencia amplia de radio 390px
    const rootsCount = roots.length;
    const rootRadius = 390;
    const angleStep = (2 * Math.PI) / Math.max(rootsCount, 1);

    const rootPositions = {};

    const mappedRoots = roots.map((c, idx) => {
      // Ángulo de cada raíz spaced evenly
      const angle = idx * angleStep;
      const x = Math.cos(angle) * rootRadius;
      const y = Math.sin(angle) * rootRadius;
      
      rootPositions[c.id] = { x, y, angle };
      return { ...c, x, y };
    });

    // 3. Posicionar hijos alrededor de su respectivo padre extendiéndose hacia afuera
    const childrenByParent = {};
    children.forEach(c => {
      if (!childrenByParent[c.parentId]) {
        childrenByParent[c.parentId] = [];
      }
      childrenByParent[c.parentId].push(c);
    });

    const mappedChildren = [];
    Object.keys(childrenByParent).forEach(parentId => {
      const parentPos = rootPositions[parentId] || { x: 0, y: 0, angle: 0 };
      const siblings = childrenByParent[parentId];
      const siblingCount = siblings.length;
      
      const parentAngle = parentPos.angle;
      const childRadius = 260; // Distancia de separación
      const spread = 1.0; // Amplitud del abanico
      
      siblings.forEach((c, idx) => {
        let angle = parentAngle;
        if (siblingCount > 1) {
          const offset = ((idx / (siblingCount - 1)) - 0.5) * spread;
          angle = parentAngle + offset;
        } else {
          angle = parentAngle + 0.25; // Pequeña rotación para único hijo
        }

        const x = parentPos.x + Math.cos(angle) * childRadius;
        const y = parentPos.y + Math.sin(angle) * childRadius;
        mappedChildren.push({ ...c, x, y });
      });
    });

    setPositionedContributions([...mappedRoots, ...mappedChildren]);
  }, [contributions]);

  // Centrar el lienzo al cargar la lección
  useEffect(() => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      setTransform({
        x: rect.width / 2,
        y: rect.height / 2 - 80, // Subir un poco el centro para dar aire abajo
        scale: 0.95
      });
    }
  }, [lesson]);

  // Manejo del Paneo (Drag del fondo)
  const handleMouseDown = (e) => {
    // Solo arrastrar si se hace clic directamente en el fondo del lienzo
    if (e.target.classList.contains("canvas-bg") || e.target.classList.contains("canvas-grid")) {
      setIsPanning(true);
      panStart.current = { x: e.clientX - transform.x, y: e.clientY - transform.y };
    }
  };

  const handleMouseMove = (e) => {
    if (isPanning) {
      setTransform((prev) => ({
        ...prev,
        x: e.clientX - panStart.current.x,
        y: e.clientY - panStart.current.y
      }));
    }
  };

  const handleMouseUp = () => {
    setIsPanning(false);
  };

  // Manejo del Zoom (Mouse Wheel)
  const handleWheel = (e) => {
    e.preventDefault();
    const zoomIntensity = 0.05;
    let newScale = transform.scale - e.deltaY * zoomIntensity * 0.005 * transform.scale;
    newScale = Math.min(Math.max(newScale, 0.4), 2.0); // Limitar zoom entre 0.4x y 2.0x

    // Zoom hacia el centro del contenedor
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      
      // Ajustar pan para mantener el foco relativo
      setTransform((prev) => {
        const dx = cx - prev.x;
        const dy = cy - prev.y;
        return {
          x: cx - dx * (newScale / prev.scale),
          y: cy - dy * (newScale / prev.scale),
          scale: newScale
        };
      });
    }
  };

  const resetView = () => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      setTransform({
        x: rect.width / 2,
        y: rect.height / 2 - 80,
        scale: 1.0
      });
    }
  };

  // Renderizar la miniatura del archivo multimedia
  const renderMediaPreview = (contribution) => {
    const { mediaType, mediaUrl, title } = contribution;
    
    switch (mediaType) {
      case "image":
        return (
          <div className="relative w-full h-32 rounded-lg overflow-hidden border border-white/10 mb-2.5 bg-black/40">
            <img 
              src={mediaUrl || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&q=80"} 
              alt={title} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>
        );
      case "video":
        return (
          <div className="relative w-full h-32 rounded-lg overflow-hidden border border-white/10 mb-2.5 bg-slate-950 flex items-center justify-center group cursor-pointer">
            <div className="w-10 h-10 rounded-full bg-red-600/90 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <Play size={16} fill="currentColor" className="ml-0.5" />
            </div>
            <span className="absolute bottom-2 right-2 text-[10px] bg-black/75 px-1.5 py-0.5 rounded text-slate-300 font-mono">VIDEO</span>
          </div>
        );
      case "audio":
        return (
          <div className="w-full p-3 rounded-lg border border-white/10 mb-2.5 bg-slate-950/60 flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-blue-600/20 text-blue-400 flex items-center justify-center">
              <Paperclip size={14} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs text-white font-medium truncate">Nota de Audio.mp3</div>
              <div className="text-[10px] text-slate-500">Haz clic para escuchar</div>
            </div>
          </div>
        );
      case "link":
        return (
          <a 
            href={mediaUrl} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="w-full p-3 rounded-lg border border-white/10 mb-2.5 bg-slate-950/60 flex items-center justify-between hover:bg-slate-900 transition-colors text-blue-400 hover:text-blue-300 group"
          >
            <div className="flex items-center gap-2 truncate">
              <ExternalLink size={14} />
              <span className="text-xs truncate font-medium">{mediaUrl}</span>
            </div>
          </a>
        );
      default:
        return null; // Aporte de tipo texto básico no lleva previsualización multimedia
    }
  };

  return (
    <div 
      ref={containerRef}
      className="w-full h-full relative overflow-hidden bg-[#05060b] select-none"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onWheel={handleWheel}
    >
      {/* 1. Fondo infinito con grilla */}
      <div 
        className="canvas-bg absolute inset-0 cursor-grab active:cursor-grabbing"
        style={{
          backgroundImage: `
            radial-gradient(circle at 10% 20%, rgba(168, 85, 247, 0.03) 0%, transparent 40%),
            radial-gradient(circle at 90% 80%, rgba(14, 165, 233, 0.03) 0%, transparent 40%),
            radial-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px)
          `,
          backgroundSize: "100% 100%, 100% 100%, 30px 30px"
        }}
      />

      {/* Botones de control del canvas */}
      <div className="absolute top-4 left-4 z-20 flex gap-2">
        <button 
          onClick={onBack} 
          className="btn-secondary py-2 px-3.5 text-xs bg-slate-900/80 backdrop-blur-md flex items-center gap-1.5"
        >
          <ArrowLeft size={14} /> Volver al Camino
        </button>
        <button 
          onClick={resetView} 
          className="btn-icon bg-slate-900/80 backdrop-blur-md" 
          title="Centrar lienzo"
          style={{ width: "32px", height: "32px" }}
        >
          <Maximize size={12} />
        </button>
        <button 
          onClick={() => setTransform(prev => ({ ...prev, scale: Math.min(prev.scale + 0.1, 2.0) }))} 
          className="btn-icon bg-slate-900/80 backdrop-blur-md" 
          title="Zoom +"
          style={{ width: "32px", height: "32px" }}
        >
          <ZoomIn size={12} />
        </button>
        <button 
          onClick={() => setTransform(prev => ({ ...prev, scale: Math.max(prev.scale - 0.1, 0.4) }))} 
          className="btn-icon bg-slate-900/80 backdrop-blur-md" 
          title="Zoom -"
          style={{ width: "32px", height: "32px" }}
        >
          <ZoomOut size={12} />
        </button>
      </div>

      {/* Contenedor del Lienzo transformable */}
      <div
        className="absolute origin-top-left"
        style={{
          transform: `translate(${transform.x}px, ${transform.y}px) scale(${transform.scale})`,
          width: "1px",
          height: "1px"
        }}
      >
        {/* 2. SVG para dibujar las conexiones del mapa mental */}
        <svg 
          width="5000" 
          height="5000" 
          className="absolute pointer-events-none" 
          style={{ left: -2500, top: -2500, zIndex: 1 }}
        >
          {positionedContributions.map((c) => {
            // Conectar al parentId si lo tiene, de lo contrario al Nodo Central (0,0) en coordenadas relativas al centro (2500, 2500)
            let startX = 2500;
            let startY = 2500;
            if (c.parentId) {
              const parent = positionedContributions.find(p => p.id === c.parentId);
              if (parent) {
                startX = 2500 + parent.x;
                startY = 2500 + parent.y;
              }
            }

            const endX = 2500 + c.x;
            const endY = 2500 + c.y;

            const dx = endX - startX;
            const dy = endY - startY;

            // Dibujar una curva Bezier suave
            const pathData = `M ${startX} ${startY} C ${startX + dx/3} ${startY}, ${startX + dx/2} ${startY + dy/2}, ${endX} ${endY}`;

            return (
              <g key={`edge-${c.id}`}>
                {/* Sombra de la ramificación en color neón del tema */}
                <path
                  d={pathData}
                  fill="none"
                  stroke={lesson.color}
                  strokeWidth="8"
                  style={{ opacity: 0.15 }}
                />
                {/* Línea principal */}
                <path
                  d={pathData}
                  fill="none"
                  stroke={c.approved ? lesson.color : "rgba(255, 255, 255, 0.25)"}
                  strokeWidth="3.5"
                  strokeDasharray={c.approved ? "" : "6, 6"}
                  style={{ opacity: 0.8 }}
                />
              </g>
            );
          })}
        </svg>

        {/* 3. Nodo Central: Fijo en (0,0) */}
        <div 
          className="absolute glass-panel p-6 border border-white/10"
          style={{
            width: "350px",
            left: 0,
            top: 0,
            transform: "translate(-50%, -50%)",
            zIndex: 10,
            boxShadow: `0 0 45px ${lesson.shadowColor || "rgba(168, 85, 247, 0.3)"}`
          }}
        >
          <div className="absolute top-0 left-0 w-full h-[4px]" style={{ background: lesson.color }} />
          <div className="flex items-center gap-3 mb-3">
            <span className="text-2xl">{lesson.icon}</span>
            <div>
              <span className="text-[10px] text-purple-400 font-bold uppercase tracking-wider block">Nodo Central de la Clase</span>
              <h3 className="text-lg font-bold text-white tracking-tight">{lesson.title}</h3>
            </div>
          </div>
          
          <div className="mb-4">
            <h4 className="text-xs font-bold text-slate-400 mb-1">Consigna del Docente:</h4>
            <p className="text-slate-200 text-xs leading-relaxed bg-white/2 p-3 rounded-lg border border-white/5 italic">
              "{lesson.consigna}"
            </p>
          </div>
          
          <div>
            <h4 className="text-xs font-bold text-slate-400 mb-1">Materiales Base:</h4>
            <p className="text-slate-400 text-[11px] leading-relaxed">
              {lesson.materials}
            </p>
          </div>
        </div>

        {/* 4. Nodos Hijos (Aportes) */}
        {positionedContributions.map((c) => {
          const typeColor = c.approved ? "border-purple-500/30" : "border-amber-500/40";
          const glowShadow = c.approved ? "rgba(168, 85, 247, 0.08)" : "rgba(245, 158, 11, 0.08)";

          return (
            <div
              key={c.id}
              className="absolute glass-panel p-4 flex flex-col w-[260px] border"
              style={{
                left: `${c.x}px`,
                top: `${c.y}px`,
                transform: "translate(-50%, -50%)",
                zIndex: 5,
                borderColor: c.approved ? "rgba(255,255,255,0.08)" : "rgba(245, 158, 11, 0.25)",
                boxShadow: `0 8px 30px ${glowShadow}`
              }}
            >
              {/* Cabecera del Aporte: Estudiante y fecha */}
              <div className="flex items-center gap-2 mb-3">
                <img 
                  src={c.authorAvatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80"} 
                  alt={c.authorName} 
                  className="w-7 h-7 rounded-full object-cover border border-purple-500/30"
                />
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold text-white truncate leading-tight">{c.authorName}</div>
                  <div className="text-[9px] text-slate-500">{c.date}</div>
                </div>
                {!c.approved && (
                  <span className="text-[8px] bg-amber-500/10 text-amber-400 px-1.5 py-0.5 rounded border border-amber-500/20 font-semibold uppercase">
                    Pendiente
                  </span>
                )}
              </div>

              {/* Titulo y Descripción */}
              <h4 className="text-xs font-bold text-slate-200 mb-1 tracking-tight truncate" title={c.title}>
                {c.title}
              </h4>
              <p className="text-[11px] text-slate-400 leading-normal line-clamp-3 mb-3">
                {c.description}
              </p>

              {/* Miniatura Multimedia */}
              {renderMediaPreview(c)}

              {/* Pie de tarjeta: Likes */}
              <div className="flex justify-between items-center mt-1 pt-2.5 border-t border-white/5">
                <button
                  onClick={() => onLikeContribution(c.id)}
                  className={`flex items-center gap-1.5 text-xs transition-colors py-1 ${
                    c.likedByUser ? "text-pink-500 hover:text-pink-400" : "text-slate-500 hover:text-slate-400"
                  }`}
                >
                  <Heart size={12} fill={c.likedByUser ? "currentColor" : "none"} />
                  <span className="font-semibold">{c.likes || 0}</span>
                </button>
                
                <span className="text-[9px] text-slate-600 font-mono">#{c.id}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* 5. Botón Acción Flotante "+" (Agregar Aporte) */}
      <button
        onClick={onOpenAddModal}
        className="absolute bottom-6 right-6 z-20 w-14 h-14 rounded-full flex items-center justify-center text-white bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 shadow-lg shadow-purple-500/35 hover:scale-110 active:scale-95 transition-all"
        title="Agregar Aporte"
      >
        <Plus size={24} />
      </button>

      {/* Indicador de ayuda/controles */}
      <div className="absolute bottom-4 left-4 z-20 pointer-events-none text-[10px] text-slate-500 bg-slate-900/60 backdrop-blur-md px-3 py-1.5 rounded-md border border-white/5">
        Arrastra el fondo para moverte • Rueda del mouse para zoom
      </div>
    </div>
  );
}
