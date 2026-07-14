import React, { useRef, useEffect, useState } from "react";
import { NODE_TYPES } from "../data/mockData";

export default function GraphCanvas({
  nodes,
  edges,
  activeNodeId,
  onSelectNode,
  searchQuery,
  heatmapMode,
  currentTime, // Filtro por fecha (YYYY-MM-DD)
  userRole,
  selectedNodesForExport,
  onToggleExportNode,
  exportSelectionMode,
  transversalSourceNodeId,
  onCompleteTransversalConnection,
  onCancelTransversalConnection
}) {
  const canvasRef = useRef(null);
  const requestRef = useRef(null);
  
  // Transformación de la vista (pan & zoom)
  const [transform, setTransform] = useState({ x: 300, y: 300, scale: 1 });
  const transformRef = useRef({ x: 300, y: 300, scale: 1 });
  
  // Arrastre e interacción
  const [draggedNodeId, setDraggedNodeId] = useState(null);
  const dragStartMouse = useRef({ x: 0, y: 0 });
  const dragStartTransform = useRef({ x: 0, y: 0 });
  const lastMousePos = useRef({ x: 0, y: 0 });
  const isPanningRef = useRef(false);
  const panStart = useRef({ x: 0, y: 0 });

  // Posiciones de los nodos en la física local (inicializadas a partir de mockData)
  const nodePositions = useRef({});
  // Inicializar posiciones si no existen
  useEffect(() => {
    nodes.forEach(node => {
      if (!nodePositions.current[node.id]) {
        nodePositions.current[node.id] = {
          id: node.id,
          x: node.x || (Math.random() - 0.5) * 300,
          y: node.y || (Math.random() - 0.5) * 300,
          vx: 0,
          vy: 0,
          radius: node.type === "root" ? 28 : 22,
          pulse: Math.random() * Math.PI
        };
      }
    });
  }, [nodes]);

  // Actualizar posiciones de referencia para la transformación
  useEffect(() => {
    transformRef.current = transform;
  }, [transform]);

  // Filtrado de nodos por el time-slider y aprobación
  // Los estudiantes solo ven nodos aprobados, a menos que sean los suyos propios (pero para simplificar, el time-slider oculta todo lo posterior a la fecha actual)
  const visibleNodes = nodes.filter(node => {
    // Si la fecha del nodo es posterior al time-slider, se oculta
    if (node.date > currentTime) return false;
    return true;
  });

  const visibleNodeIds = new Set(visibleNodes.map(n => n.id));

  // Filtrado de aristas
  const visibleEdges = edges.filter(edge => {
    return visibleNodeIds.has(edge.source) && visibleNodeIds.has(edge.target);
  });

  // Física de simulación
  const updatePhysics = () => {
    const kRepulsion = 1200; // Fuerza de repulsión entre nodos
    const kAttraction = 0.05;  // Fuerza de resorte de las aristas
    const gravity = 0.008;    // Gravedad hacia el centro (0,0)
    const damping = 0.85;     // Fricción

    const activeNodeIds = new Set(visibleNodes.map(n => n.id));
    const p = nodePositions.current;

    // Solo aplicar física a los nodos visibles e inicializados
    visibleNodes.forEach(node => {
      const posA = p[node.id];
      if (!posA) return;

      // 1. Repulsión entre todos los pares de nodos activos
      visibleNodes.forEach(otherNode => {
        if (node.id === otherNode.id) return;
        const posB = p[otherNode.id];
        if (!posB) return;

        const dx = posA.x - posB.x;
        const dy = posA.y - posB.y;
        const distSq = dx * dx + dy * dy + 0.1;
        const dist = Math.sqrt(distSq);

        if (dist < 220) {
          const force = kRepulsion / distSq;
          posA.vx += (dx / dist) * force;
          posA.vy += (dy / dist) * force;
        }
      });

      // 2. Gravedad hacia el origen
      posA.vx -= posA.x * gravity;
      posA.vy -= posA.y * gravity;
    });

    // 3. Atracción de las aristas visibles
    visibleEdges.forEach(edge => {
      const posA = p[edge.source];
      const posB = p[edge.target];
      if (!posA || !posB) return;

      const dx = posB.x - posA.x;
      const dy = posB.y - posA.y;
      const dist = Math.sqrt(dx * dx + dy * dy) || 0.1;
      
      // Longitud natural del resorte
      const restLength = 120;
      const force = (dist - restLength) * kAttraction;

      posA.vx += (dx / dist) * force;
      posA.vy += (dy / dist) * force;
      posB.vx -= (dx / dist) * force;
      posB.vy -= (dy / dist) * force;
    });

    // 4. Actualizar posiciones e integrar
    visibleNodes.forEach(node => {
      const pos = p[node.id];
      if (!pos) return;

      // Si se está arrastrando, mantener en la posición del mouse
      if (node.id === draggedNodeId) {
        pos.vx = 0;
        pos.vy = 0;
      } else {
        pos.x += pos.vx;
        pos.y += pos.vy;
        pos.vx *= damping;
        pos.vy *= damping;
      }
      pos.pulse += 0.03; // Para animaciones de pulso
    });
  };

  // Convertir coordenadas de pantalla a coordenadas del lienzo (grafo)
  const screenToWorld = (sx, sy) => {
    const t = transformRef.current;
    return {
      x: (sx - t.x) / t.scale,
      y: (sy - t.y) / t.scale
    };
  };

  // Dibujar el Grafo
  const draw = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    
    // Ajustar tamaño del canvas por DPI
    const rect = canvas.getBoundingClientRect();
    if (canvas.width !== rect.width || canvas.height !== rect.height) {
      canvas.width = rect.width;
      canvas.height = rect.height;
    }

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const t = transformRef.current;

    // Guardar contexto para aplicar Zoom/Pan
    ctx.save();
    ctx.translate(t.x, t.y);
    ctx.scale(t.scale, t.scale);

    // 1. Dibujar Grilla Espacial
    ctx.strokeStyle = "rgba(255, 255, 255, 0.02)";
    ctx.lineWidth = 1 / t.scale;
    const gridSize = 40;
    const startX = Math.floor((-t.x) / t.scale / gridSize) * gridSize;
    const endX = Math.ceil((w - t.x) / t.scale / gridSize) * gridSize;
    const startY = Math.floor((-t.y) / t.scale / gridSize) * gridSize;
    const endY = Math.ceil((h - t.y) / t.scale / gridSize) * gridSize;

    for (let x = startX; x <= endX; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, startY);
      ctx.lineTo(x, endY);
      ctx.stroke();
    }
    for (let y = startY; y <= endY; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(startX, y);
      ctx.lineTo(endX, y);
      ctx.stroke();
    }

    const p = nodePositions.current;

    // Determinar si hay una búsqueda activa
    const isSearching = searchQuery && searchQuery.trim() !== "";
    const matchedNodeIds = new Set();
    const highlightEdgeIds = new Set();

    if (isSearching) {
      const query = searchQuery.toLowerCase();
      // Encontrar nodos que coinciden con el texto
      nodes.forEach(node => {
        if (node.label.toLowerCase().includes(query) || node.content.toLowerCase().includes(query)) {
          matchedNodeIds.add(node.id);
        }
      });

      // Expandir coincidencia semántica: resaltar también nodos conectados directamente
      edges.forEach(edge => {
        if (matchedNodeIds.has(edge.source) || matchedNodeIds.has(edge.target)) {
          matchedNodeIds.add(edge.source);
          matchedNodeIds.add(edge.target);
          highlightEdgeIds.add(edge.id);
        }
      });
    }

    // 2. Dibujar Heatmap (Mapa de calor) si está activado
    if (heatmapMode) {
      visibleNodes.forEach(node => {
        const pos = p[node.id];
        if (!pos) return;
        // Calcular intensidad en base a visitas y me gusta
        const intensity = Math.min((node.views || 0) + (node.likes || 0) * 3, 150);
        if (intensity > 0) {
          const grad = ctx.createRadialGradient(pos.x, pos.y, 10, pos.x, pos.y, intensity * 1.5);
          grad.addColorStop(0, `rgba(168, 85, 247, ${Math.min(intensity / 200, 0.45)})`);
          grad.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, intensity * 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      });
    }

    // 3. Dibujar Aristas (Conexiones)
    visibleEdges.forEach(edge => {
      const posA = p[edge.source];
      const posB = p[edge.target];
      if (!posA || !posB) return;

      const nodeData = nodes.find(n => n.id === edge.target);
      const isApproved = nodeData?.approved !== false;

      // Opacidad reducida si estamos buscando y esta arista no es parte del resaltado
      let opacity = 0.25;
      if (isSearching) {
        opacity = highlightEdgeIds.has(edge.id) ? 0.75 : 0.05;
      } else {
        opacity = isApproved ? 0.35 : 0.15;
      }

      ctx.beginPath();
      
      // Dibujar transversal curve o línea recta convencional
      const isTransversal = edge.label === "optimiza" || edge.label === "justifica" || 
                           !(edge.label === "contiene" || edge.label === "se implementa con" || edge.label === "se extiende en" || edge.label === "modelado en");
      
      ctx.lineWidth = isTransversal ? 2 : 1.5;
      
      if (isTransversal) {
        // Dibujar curva de Bezier para conexiones transversales
        ctx.strokeStyle = `rgba(236, 72, 153, ${opacity})`; // Color Rosa Neón para transversales
        
        // Punto de control de curva
        const midX = (posA.x + posB.x) / 2;
        const midY = (posA.y + posB.y) / 2;
        const offset = 40; // Desplazamiento perpendicular
        const dx = posB.x - posA.x;
        const dy = posB.y - posA.y;
        const len = Math.sqrt(dx * dx + dy * dy);
        const nx = -dy / len;
        const ny = dx / len;
        const ctrlX = midX + nx * offset;
        const ctrlY = midY + ny * offset;

        ctx.moveTo(posA.x, posA.y);
        ctx.quadraticCurveTo(ctrlX, ctrlY, posB.x, posB.y);
      } else {
        // Conexión regular
        ctx.strokeStyle = isApproved ? `rgba(148, 163, 184, ${opacity})` : `rgba(226, 232, 240, ${opacity})`;
        
        if (!isApproved) {
          ctx.setLineDash([4, 4]); // Línea punteada para no aprobados
        } else {
          ctx.setLineDash([]);
        }
        
        ctx.moveTo(posA.x, posA.y);
        ctx.lineTo(posB.x, posB.y);
      }
      ctx.stroke();
      ctx.setLineDash([]); // Resetear patrón

      // Dibujar etiqueta de la conexión a mitad de camino
      if (!isSearching || highlightEdgeIds.has(edge.id)) {
        ctx.fillStyle = `rgba(148, 163, 184, ${opacity + 0.15})`;
        ctx.font = "italic 8px Inter";
        ctx.textAlign = "center";
        const textX = (posA.x + posB.x) / 2;
        const textY = (posA.y + posB.y) / 2 - 5;
        ctx.fillText(edge.label || "", textX, textY);
      }
    });

    // 4. Dibujar Flecha temporal al crear conexión transversal
    if (transversalSourceNodeId && p[transversalSourceNodeId]) {
      const posA = p[transversalSourceNodeId];
      const posMouse = screenToWorld(lastMousePos.current.x, lastMousePos.current.y);

      ctx.beginPath();
      ctx.strokeStyle = "rgba(236, 72, 153, 0.8)";
      ctx.lineWidth = 2;
      ctx.setLineDash([3, 3]);
      ctx.moveTo(posA.x, posA.y);
      ctx.lineTo(posMouse.x, posMouse.y);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = "rgba(236, 72, 153, 0.9)";
      ctx.font = "10px Inter";
      ctx.fillText("Selecciona nodo destino para conectar", posMouse.x, posMouse.y - 12);
    }

    // 5. Dibujar Nodos (Vértices)
    visibleNodes.forEach(node => {
      const pos = p[node.id];
      if (!pos) return;

      const typeConfig = NODE_TYPES[node.type] || NODE_TYPES.theory;
      const isApproved = node.approved !== false;
      const isActive = node.id === activeNodeId;
      const isMatched = isSearching && matchedNodeIds.has(node.id);
      
      // Determinar la opacidad del nodo
      let opacity = 1.0;
      if (isSearching) {
        opacity = isMatched ? 1.0 : 0.08;
      } else {
        opacity = isApproved ? 1.0 : 0.5;
      }

      ctx.save();
      ctx.globalAlpha = opacity;

      // Animar pulso si el nodo es un BUG (rojo intermitente) o si está activo
      let bonusRadius = 0;
      if (node.type === "bug") {
        bonusRadius = Math.sin(pos.pulse) * 3;
        
        // Dibujar anillo de advertencia externo
        ctx.strokeStyle = "rgba(239, 68, 68, 0.6)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, pos.radius + bonusRadius + 6, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Dibujar brillo neón externo
      ctx.shadowColor = typeConfig.shadowColor;
      ctx.shadowBlur = isActive ? 24 : 12;

      // Fondo del nodo (Círculo relleno)
      ctx.fillStyle = typeConfig.color;
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, pos.radius + (isActive ? 4 : 0), 0, Math.PI * 2);
      ctx.fill();

      // Quitar sombra para el interior
      ctx.shadowBlur = 0;

      // Bordes diferenciados
      if (!isApproved) {
        ctx.strokeStyle = "rgba(255, 255, 255, 0.9)";
        ctx.lineWidth = 1.5;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, pos.radius + (isActive ? 4 : 0), 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      } else if (isActive) {
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, pos.radius + 4, 0, Math.PI * 2);
        ctx.stroke();
      } else {
        ctx.strokeStyle = "rgba(0, 0, 0, 0.25)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, pos.radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Dibujar Icono en el centro del nodo
      ctx.fillStyle = "#ffffff";
      ctx.font = `${node.type === "root" ? 16 : 14}px Space Grotesk`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(typeConfig.icon, pos.x, pos.y);

      // Dibujar etiqueta de texto (Nombre del Nodo) debajo
      ctx.fillStyle = isActive ? "#ffffff" : "rgba(248, 250, 252, 0.85)";
      ctx.font = `${isActive ? "bold 11" : "500 10"}px Space Grotesk`;
      ctx.textAlign = "center";
      ctx.fillText(node.label, pos.x, pos.y + pos.radius + (isActive ? 18 : 14));

      // Si es modo exportación, dibujar checkbox en el nodo
      if (exportSelectionMode) {
        const isSelected = selectedNodesForExport.includes(node.id);
        ctx.fillStyle = isSelected ? "#10b981" : "rgba(255,255,255,0.2)";
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(pos.x + pos.radius - 2, pos.y - pos.radius + 2, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        
        if (isSelected) {
          ctx.fillStyle = "#ffffff";
          ctx.font = "bold 8px Inter";
          ctx.fillText("✓", pos.x + pos.radius - 2, pos.y - pos.radius + 2);
        }
      }

      ctx.restore();
    });

    ctx.restore(); // Restaurar para el canvas base
  };

  // Loop de Animación
  const loop = () => {
    updatePhysics();
    draw();
    requestRef.current = requestAnimationFrame(loop);
  };

  useEffect(() => {
    requestRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(requestRef.current);
  }, [nodes, edges, activeNodeId, searchQuery, heatmapMode, currentTime, selectedNodesForExport, exportSelectionMode, transversalSourceNodeId, draggedNodeId]);

  // Manejo de Eventos del Mouse
  const handleMouseDown = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    lastMousePos.current = { x: mouseX, y: mouseY };

    // Traducir mouse a coordenadas del mundo del grafo
    const worldPos = screenToWorld(mouseX, mouseY);
    
    // Ver si se hizo click en algún nodo visible
    let clickedNode = null;
    const p = nodePositions.current;
    
    // Buscar en orden inverso para priorizar los de arriba
    for (let i = visibleNodes.length - 1; i >= 0; i--) {
      const node = visibleNodes[i];
      const pos = p[node.id];
      if (!pos) continue;

      const dx = worldPos.x - pos.x;
      const dy = worldPos.y - pos.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      
      if (dist <= pos.radius + 5) {
        clickedNode = node;
        break;
      }
    }

    if (clickedNode) {
      if (exportSelectionMode) {
        onToggleExportNode(clickedNode.id);
      } else if (transversalSourceNodeId) {
        // Finalizar conexión transversal
        if (clickedNode.id !== transversalSourceNodeId) {
          onCompleteTransversalConnection(clickedNode.id);
        } else {
          onCancelTransversalConnection();
        }
      } else {
        // Iniciar arrastre del nodo
        setDraggedNodeId(clickedNode.id);
        dragStartMouse.current = { x: mouseX, y: mouseY };
        dragStartTransform.current = { x: p[clickedNode.id].x, y: p[clickedNode.id].y };
      }
    } else {
      // Iniciar arrastre de lienzo (pan) si no se está creando conexión
      if (transversalSourceNodeId) {
        onCancelTransversalConnection();
      }
      isPanningRef.current = true;
      panStart.current = { x: mouseX - transform.x, y: mouseY - transform.y };
    }
  };

  const handleMouseMove = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    lastMousePos.current = { x: mouseX, y: mouseY };

    if (draggedNodeId) {
      // Mover nodo arrastrado
      const dx = (mouseX - dragStartMouse.current.x) / transform.scale;
      const dy = (mouseY - dragStartMouse.current.y) / transform.scale;
      
      const p = nodePositions.current[draggedNodeId];
      if (p) {
        p.x = dragStartTransform.current.x + dx;
        p.y = dragStartTransform.current.y + dy;
      }
    } else if (isPanningRef.current) {
      // Paneo del lienzo
      setTransform(prev => ({
        ...prev,
        x: mouseX - panStart.current.x,
        y: mouseY - panStart.current.y
      }));
    }
  };

  const handleMouseUp = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    if (draggedNodeId) {
      // Si el movimiento fue mínimo, se considera click para seleccionar
      const dx = Math.abs(mouseX - dragStartMouse.current.x);
      const dy = Math.abs(mouseY - dragStartMouse.current.y);
      if (dx < 4 && dy < 4) {
        onSelectNode(draggedNodeId);
      }
      setDraggedNodeId(null);
    }
    isPanningRef.current = false;
  };

  // Zoom con la rueda del mouse
  const handleWheel = (e) => {
    e.preventDefault();
    const rect = canvasRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const zoomIntensity = 0.08;
    const currentScale = transform.scale;
    const mouseWorld = screenToWorld(mouseX, mouseY);

    let newScale = currentScale - e.deltaY * zoomIntensity * 0.005 * currentScale;
    // Límites de zoom
    newScale = Math.min(Math.max(newScale, 0.25), 3.0);

    // Ajustar pan para que el zoom ocurra sobre el puntero del mouse
    const newPanX = mouseX - mouseWorld.x * newScale;
    const newPanY = mouseY - mouseWorld.y * newScale;

    setTransform({
      x: newPanX,
      y: newPanY,
      scale: newScale
    });
  };

  const handleDoubleClick = () => {
    // Resetear zoom y centrar
    const canvas = canvasRef.current;
    if (canvas) {
      setTransform({
        x: canvas.width / 2,
        y: canvas.height / 2,
        scale: 1.0
      });
    }
  };

  return (
    <div className="relative w-full h-full" style={{ overflow: "hidden" }}>
      <canvas
        ref={canvasRef}
        className="w-full h-full block cursor-grab active:cursor-grabbing"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onWheel={handleWheel}
        onDoubleClick={handleDoubleClick}
      />
      <div className="absolute top-4 left-4 pointer-events-none text-xs text-slate-500 bg-slate-900/60 backdrop-blur-md px-3 py-1.5 rounded-md border border-white/5">
        Doble click para centrar • Scroll para zoom • Arrastrar para mover
      </div>
    </div>
  );
}
