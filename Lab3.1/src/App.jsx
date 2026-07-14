import React, { useState, useEffect } from "react";
import { MOCK_NODES, MOCK_EDGES, MOCK_STUDENTS, NODE_TYPES, MOCK_LESSONS, MOCK_LESSON_CONTRIBUTIONS } from "./data/mockData";
import GraphCanvas from "./components/GraphCanvas";
import NodeModal from "./components/NodeModal";
import TeacherDashboard from "./components/TeacherDashboard";
import StudentPanel from "./components/StudentPanel";
import RoadView from "./components/RoadView";
import CollaborativeCanvas from "./components/CollaborativeCanvas";
import ContributionModal from "./components/ContributionModal";
import { Search, GraduationCap, Users, Sliders, Calendar, Play, Pause, Award, Map as MapIcon } from "lucide-react";

const DATES = [
  "2026-06-01",
  "2026-06-02",
  "2026-06-03",
  "2026-06-04",
  "2026-06-05",
  "2026-06-06",
  "2026-06-07",
  "2026-06-08",
  "2026-06-09",
  "2026-06-10"
];

export default function App() {
  // Estados Principales
  const [nodes, setNodes] = useState(MOCK_NODES);
  const [edges, setEdges] = useState(MOCK_EDGES);
  const [students, setStudents] = useState(MOCK_STUDENTS);
  
  // Estados de "El Camino" y "El Lienzo Colaborativo"
  const [viewMode, setViewMode] = useState("road"); // 'road', 'canvas', 'graph' (Mapa General original)
  const [completedClasses, setCompletedClasses] = useState({
    lesson1: true,
    lesson2: true,
    lesson3: true
  });
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [lessonContributions, setLessonContributions] = useState(MOCK_LESSON_CONTRIBUTIONS);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Usuario Activo (Estudiante Inicial)
  const [currentUser, setCurrentUser] = useState(MOCK_STUDENTS[0]); // Carlos Mendoza (std1)
  const [userRole, setUserRole] = useState("student"); // 'student' o 'teacher'
  
  // Modos de Visualización y Búsqueda
  const [activeNodeId, setActiveNodeId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [heatmapMode, setHeatmapMode] = useState(false);
  const [filterType, setFilterType] = useState("all"); // 'all', 'my', 'code', 'exam'

  // Slider Temporal (Visual Versioning Time-Slider)
  const [timeIndex, setTimeIndex] = useState(9); // Inicial en la fecha máxima (2026-06-10)
  const [isPlaying, setIsPlaying] = useState(false);

  // Selección de Nodos para Exportar
  const [exportSelectionMode, setExportSelectionMode] = useState(false);
  const [selectedNodesForExport, setSelectedNodesForExport] = useState([]);

  // Conexiones Transversales Interactivas
  const [transversalSourceNodeId, setTransversalSourceNodeId] = useState(null);

  // Notificaciones y XP flotante
  const [xpPopup, setXpPopup] = useState(null);

  // Efecto para simular reproducción automática del Time-Slider
  useEffect(() => {
    let interval = null;
    if (isPlaying) {
      interval = setInterval(() => {
        setTimeIndex(prev => {
          if (prev >= DATES.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 1500);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const currentTime = DATES[timeIndex];

  // Disparar Notificación de XP flotante
  const triggerXpNotification = (studentName, amount, message) => {
    setXpPopup({ studentName, amount, message });
    setTimeout(() => {
      setXpPopup(null);
    }, 4000);
  };

  // 1. Selección y Visualización de Nodos
  const handleSelectNode = (nodeId) => {
    // Incrementar visitas al abrir nodo
    setNodes(prev =>
      prev.map(n => (n.id === nodeId ? { ...n, views: (n.views || 0) + 1 } : n))
    );
    setActiveNodeId(nodeId);
  };

  // 2. Dar "Me Gusta"
  const handleLikeNode = (nodeId) => {
    setNodes(prev =>
      prev.map(n => {
        if (n.id === nodeId) {
          const isLiked = !n.likedByUser;
          const newLikes = isLiked ? (n.likes || 0) + 1 : Math.max((n.likes || 0) - 1, 0);
          
          // Dar recompensa de XP al autor si recibe like
          if (isLiked && n.authorId !== "prof" && n.authorId !== currentUser.id) {
            awardXP(n.authorId, 25, `¡Recibió un Like en su aporte "${n.label}"!`);
          }

          return { ...n, likes: newLikes, likedByUser: isLiked };
        }
        return n;
      })
    );
  };

  // 3. Sistema de XP y Niveles
  const awardXP = (studentId, amount, reason) => {
    setStudents(prev =>
      prev.map(s => {
        if (s.id === studentId) {
          const newXp = s.xp + amount;
          const newLevel = Math.floor(newXp / 1000) + 1;
          const leveledUp = newLevel > s.level;

          if (studentId === currentUser.id) {
            // Actualizar usuario activo si es el actual
            setCurrentUser(prevUser => ({
              ...prevUser,
              xp: newXp,
              level: newLevel
            }));
          }

          triggerXpNotification(s.name, amount, leveledUp ? `¡Subió al Nivel ${newLevel}! ${reason}` : reason);
          return { ...s, xp: newXp, level: newLevel };
        }
        return s;
      })
    );
  };

  // 4. Agregar Nodo Hijo (Estudiante propone, entra como pendiente)
  const handleAddChildNode = (parentNodeId, childData) => {
    const newNodeId = `node_${Date.now()}`;
    const parentNode = nodes.find(n => n.id === parentNodeId);
    
    // Determinar etiqueta según el tipo
    let edgeLabel = "contiene";
    if (childData.type === "bug") edgeLabel = "vulnerable a";
    else if (childData.type === "solution") edgeLabel = "resuelve";
    else if (childData.type === "code") edgeLabel = "código de ejemplo";

    const newNode = {
      id: newNodeId,
      label: childData.label,
      type: childData.type,
      content: childData.content,
      author: currentUser.name,
      authorId: currentUser.id,
      date: currentTime,
      approved: userRole === "teacher", // Docente aprueba automáticamente sus propios nodos
      likes: 0,
      views: 0,
      x: parentNode ? parentNode.x + (Math.random() - 0.5) * 120 : (Math.random() - 0.5) * 100,
      y: parentNode ? parentNode.y + 100 : (Math.random() - 0.5) * 100
    };

    const newEdge = {
      id: `edge_${Date.now()}`,
      source: parentNodeId,
      target: newNodeId,
      label: edgeLabel
    };

    setNodes(prev => [...prev, newNode]);
    setEdges(prev => [...prev, newEdge]);

    if (userRole === "teacher") {
      alert("Nodo raíz/materia agregado con éxito al grafo principal.");
    } else {
      // Estudiante gana algo de XP por proponer
      awardXP(currentUser.id, 50, "Aporte propuesto. Pendiente de aprobación.");
    }
  };

  // 5. Iniciar Conexión Transversal
  const handleStartTransversalConnection = (nodeId) => {
    setTransversalSourceNodeId(nodeId);
    triggerXpNotification(currentUser.name, 0, "Haz clic en otro nodo del grafo para trazar el enlace transversal.");
  };

  // 6. Completar Conexión Transversal (Estudiante conecta)
  const handleCompleteTransversalConnection = (targetNodeId) => {
    if (targetNodeId === transversalSourceNodeId) return;

    const sourceNode = nodes.find(n => n.id === transversalSourceNodeId);
    const targetNode = nodes.find(n => n.id === targetNodeId);

    if (!sourceNode || !targetNode) return;

    const justification = prompt(
      `Justifica la relación técnica entre "${sourceNode.label}" y "${targetNode.label}":`,
      "se relaciona con"
    );

    if (justification === null) {
      setTransversalSourceNodeId(null);
      return;
    }

    const newEdge = {
      id: `edge_trans_${Date.now()}`,
      source: transversalSourceNodeId,
      target: targetNodeId,
      label: justification || "conecta"
    };

    setEdges(prev => [...prev, newEdge]);
    setTransversalSourceNodeId(null);

    // Otorgar XP al estudiante por conectar
    awardXP(currentUser.id, 80, `Conector Experto: Enlazó "${sourceNode.label}" con "${targetNode.label}"`);
  };

  // 7. Eliminar Nodo
  const handleDeleteNode = (nodeId) => {
    setNodes(prev => prev.filter(n => n.id !== nodeId));
    setEdges(prev => prev.filter(e => e.source !== nodeId && e.target !== nodeId));
    if (activeNodeId === nodeId) setActiveNodeId(null);
  };

  // 8. Docente Aprueba Aporte (Pull Request)
  const handleApproveNode = (nodeId) => {
    const nodeToApprove = nodes.find(n => n.id === nodeId);
    if (!nodeToApprove) return;

    setNodes(prev =>
      prev.map(n => (n.id === nodeId ? { ...n, approved: true } : n))
    );

    // Otorgar 150 XP al estudiante por aprobación de pull request
    awardXP(nodeToApprove.authorId, 150, `Aporte "${nodeToApprove.label}" aprobado.`);

    // Si es del tipo "Solución/Parche", resolver automáticamente el bug padre si existe
    if (nodeToApprove.type === "solution") {
      const incomingEdge = edges.find(e => e.target === nodeId);
      if (incomingEdge) {
        // Encontrar el bug conectado
        const bugNode = nodes.find(n => n.id === incomingEdge.source && n.type === "bug");
        if (bugNode) {
          awardXP(nodeToApprove.authorId, 100, `¡Cazador de Bugs! Solucionó el problema de "${bugNode.label}"`);
        }
      }
    }
  };

  // 9. Docente Rechaza Aporte
  const handleRejectNode = (nodeId) => {
    const node = nodes.find(n => n.id === nodeId);
    if (!node) return;
    
    const feedback = prompt("Escribe tu feedback de por qué rechazas este aporte (se enviará al estudiante):", "Falta detallar más la fundamentación teórica.");
    if (feedback === null) return; // Cancelar acción

    // Eliminar nodo propuesto
    handleDeleteNode(nodeId);
    alert(`Aporte de ${node.author} rechazado. Feedback enviado.`);
  };

  // 10. Docente Inyecta Bug (Conflicto)
  const handleInjectBug = (bugData) => {
    const newBugId = `node_bug_${Date.now()}`;
    const targetNode = nodes.find(n => n.id === bugData.targetNodeId);

    const newBugNode = {
      id: newBugId,
      label: bugData.label,
      type: "bug",
      content: bugData.content,
      author: "Profesor García",
      authorId: "prof",
      date: currentTime,
      approved: true, // Aprobado automáticamente por el docente
      likes: 0,
      views: 0,
      x: targetNode ? targetNode.x + 80 : 0,
      y: targetNode ? targetNode.y - 120 : 0
    };

    const newEdge = {
      id: `edge_bug_${Date.now()}`,
      source: bugData.targetNodeId,
      target: newBugId,
      label: "vulnerable a"
    };

    setNodes(prev => [...prev, newBugNode]);
    setEdges(prev => [...prev, newEdge]);
  };

  // 11. Crear un Nodo Semilla (Crear concepto de nivel raíz por docente)
  const handleCreateSeedNode = () => {
    const title = prompt("Escribe el nombre del Nodo Semilla (Concepto Principal):", "Desarrollo de Software");
    if (!title) return;

    const newSeedNode = {
      id: `node_seed_${Date.now()}`,
      label: title,
      type: "root",
      content: `# ${title}\n\nUnidad temática semilla inyectada por el arquitecto del grafo para dar inicio al estudio. A partir de aquí los estudiantes pueden ramificar el aprendizaje.`,
      author: "Profesor García",
      authorId: "prof",
      date: currentTime,
      approved: true,
      likes: 0,
      views: 0,
      x: (Math.random() - 0.5) * 100,
      y: (Math.random() - 0.5) * 100
    };

    setNodes(prev => [...prev, newSeedNode]);
  };

  // 12. Likear un aporte en El Lienzo Colaborativo
  const handleLikeContribution = (contributionId) => {
    setLessonContributions(prev =>
      prev.map(c => {
        if (c.id === contributionId) {
          const isLiked = !c.likedByUser;
          const newLikes = isLiked ? (c.likes || 0) + 1 : Math.max((c.likes || 0) - 1, 0);
          
          // Dar recompensa de XP al autor si recibe like
          if (isLiked && c.authorId !== currentUser.id) {
            awardXP(c.authorId, 25, `¡Recibió un Like en su aporte "${c.title}"!`);
          }

          return { ...c, likes: newLikes, likedByUser: isLiked };
        }
        return c;
      })
    );
  };

  // 13. Publicar un nuevo aporte en El Lienzo Colaborativo y desbloquear el progreso
  const handlePublishContribution = (formData) => {
    if (!selectedLesson) return;

    const newId = `lc_${Date.now()}`;
    
    // Determinar la posición (x, y) garantizando que esté lejos del nodo central (0,0)
    let posX = 0;
    let posY = 0;
    
    if (formData.parentId) {
      const parentContrib = lessonContributions.find(c => c.id === formData.parentId);
      if (parentContrib) {
        const angle = Math.random() * Math.PI * 2;
        posX = parentContrib.x + Math.cos(angle) * 220;
        posY = parentContrib.y + Math.sin(angle) * 220;
      } else {
        const angle = Math.random() * Math.PI * 2;
        posX = Math.cos(angle) * 320;
        posY = Math.sin(angle) * 320;
      }
    } else {
      const angle = Math.random() * Math.PI * 2;
      posX = Math.cos(angle) * 320;
      posY = Math.sin(angle) * 320;
    }

    const newContribution = {
      id: newId,
      lessonId: selectedLesson.id,
      authorId: currentUser.id,
      authorName: currentUser.name,
      authorAvatar: currentUser.avatar,
      title: formData.title,
      description: formData.description,
      mediaType: formData.mediaType,
      mediaUrl: formData.mediaUrl,
      likes: 0,
      likedByUser: false,
      date: currentTime,
      approved: true, // Se aprueba automáticamente para el progreso visual del lienzo
      parentId: formData.parentId,
      x: posX,
      y: posY
    };

    setLessonContributions(prev => [...prev, newContribution]);

    // Registrar en el estado del alumno que completó la clase
    setCompletedClasses(prev => ({
      ...prev,
      [selectedLesson.id]: true
    }));

    // Otorgar XP al alumno por completar y publicar
    awardXP(currentUser.id, 100, `¡Completaste la clase "${selectedLesson.title}" con éxito!`);

    // Sincronizar en el Grafo Semántico General para cuando usen "Ver Mapa General"
    const lessonToNodeMap = {
      lesson1: "node1",
      lesson2: "node2",
      lesson3: "node3",
      lesson4: "node6",
      lesson5: "node7",
      lesson6: "node12",
      lesson7: "node17",
      lesson8: "node17",
      lesson9: "node18",
      lesson10: "node21"
    };

    const targetRootNode = lessonToNodeMap[selectedLesson.id] || "node1";
    const typeMap = {
      text: "theory",
      image: "hardware",
      video: "theory",
      audio: "theory",
      link: "theory"
    };

    const graphNode = {
      id: newId,
      label: formData.title,
      type: typeMap[formData.mediaType] || "theory",
      content: `## ${formData.title}\n\n${formData.description}\n\n${formData.mediaUrl ? `[Ver Recurso](${formData.mediaUrl})` : ""}`,
      author: currentUser.name,
      authorId: currentUser.id,
      date: currentTime,
      approved: true,
      likes: 0,
      views: 0,
      x: (Math.random() - 0.5) * 200,
      y: (Math.random() - 0.5) * 200
    };

    const graphEdge = {
      id: `edge_sync_${Date.now()}`,
      source: formData.parentId || targetRootNode,
      target: newId,
      label: "aporta"
    };

    setNodes(prev => [...prev, graphNode]);
    setEdges(prev => [...prev, graphEdge]);
  };

  // Filtrado de Nodos según Enfoque
  const getFilteredNodesAndEdges = () => {
    const dateFilteredNodes = nodes.filter(n => n.date <= currentTime);
    const dateFilteredNodeIds = new Set(dateFilteredNodes.map(n => n.id));
    const dateFilteredEdges = edges.filter(e => dateFilteredNodeIds.has(e.source) && dateFilteredNodeIds.has(e.target));

    if (filterType === "all") {
      return { filteredNodes: dateFilteredNodes, filteredEdges: dateFilteredEdges };
    }

    if (filterType === "my") {
      // Filtrar aportes del estudiante Carlos (std1) y el nodo raíz (para ver contexto)
      const myNodes = dateFilteredNodes.filter(n => n.authorId === currentUser.id || n.type === "root" || n.approved === false);
      const myNodeIds = new Set(myNodes.map(n => n.id));
      const myEdges = dateFilteredEdges.filter(e => myNodeIds.has(e.source) && myNodeIds.has(e.target));
      return { filteredNodes: myNodes, filteredEdges: myEdges };
    }

    if (filterType === "code") {
      // Filtrar nodos de código y nodos raíz
      const codeNodes = dateFilteredNodes.filter(n => n.type === "code" || n.type === "root");
      const codeNodeIds = new Set(codeNodes.map(n => n.id));
      const codeEdges = dateFilteredEdges.filter(e => codeNodeIds.has(e.source) && codeNodeIds.has(e.target));
      return { filteredNodes: codeNodes, filteredEdges: codeEdges };
    }

    if (filterType === "exam") {
      // Ruta de examen sugerida: Nodos del camino POO -> Herencia -> Clases Abstractas -> Comparable
      const examPathIds = ["node1", "node2", "node6", "node7", "node10", "node3", "node4"];
      const examNodes = dateFilteredNodes.filter(n => examPathIds.includes(n.id) || n.type === "root");
      const examNodeIds = new Set(examNodes.map(n => n.id));
      const examEdges = dateFilteredEdges.filter(e => examNodeIds.has(e.source) && examNodeIds.has(e.target));
      return { filteredNodes: examNodes, filteredEdges: examEdges };
    }

    return { filteredNodes: dateFilteredNodes, filteredEdges: dateFilteredEdges };
  };

  const { filteredNodes, filteredEdges } = getFilteredNodesAndEdges();

  // Exportar Sub-grafo
  const handleToggleExportNode = (nodeId) => {
    setSelectedNodesForExport(prev =>
      prev.includes(nodeId) ? prev.filter(id => id !== nodeId) : [...prev, nodeId]
    );
  };

  const handleClearExportSelection = () => {
    setSelectedNodesForExport([]);
  };

  const activeNode = nodes.find(n => n.id === activeNodeId);

  return (
    <div className="app-container">
      
      {/* Barra de Notificación XP Flotante */}
      <div className={`xp-popup ${xpPopup ? "show" : ""}`}>
        <Award size={18} />
        <div>
          <span className="font-bold">{xpPopup?.studentName} </span>
          <span>+{xpPopup?.amount} XP</span>
          <span className="block text-xs font-normal opacity-85">{xpPopup?.message}</span>
        </div>
      </div>

      {/* Cabecera / Top-Bar */}
      <header className="top-bar">
        <div className="logo-container">
          <span className="text-2xl">🧬</span>
          <h1 className="logo-text">Grafo Infinito</h1>
          <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-white/5 uppercase font-medium">
            AVA 2.0
          </span>
        </div>

        {/* Selector de Vistas Principal */}
        <div className="nav-tabs">
          <button
            className={`nav-tab-btn ${viewMode === "road" || viewMode === "canvas" ? "active" : ""}`}
            onClick={() => {
              setViewMode("road");
              setSelectedLesson(null);
            }}
          >
            🗺️ El Camino
          </button>
          <button
            className={`nav-tab-btn ${viewMode === "graph" ? "active" : ""}`}
            onClick={() => {
              setViewMode("graph");
              setSelectedLesson(null);
            }}
          >
            <MapIcon size={14} /> Mapa General
          </button>
        </div>

        {/* Buscador Semántico (Solo visible en Vista de Grafo Completo) */}
        {viewMode === "graph" ? (
          <div className="search-container">
            <Search size={16} className="text-slate-500" />
            <input
              type="text"
              className="search-input"
              placeholder="Búsqueda semántica de conceptos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery("")} className="text-xs text-slate-500 hover:text-white px-1">
                ✕
              </button>
            )}
          </div>
        ) : (
          <div className="w-[200px]" /> /* Espaciador para centrar */
        )}

        {/* Selector de Roles y Perfil */}
        <div className="flex items-center gap-4">
          <div className="nav-tabs">
            <button
              className={`nav-tab-btn ${userRole === "student" ? "active" : ""}`}
              onClick={() => {
                setUserRole("student");
                setFilterType("all");
              }}
            >
              <Users size={14} />
              Estudiante
            </button>
            <button
              className={`nav-tab-btn ${userRole === "teacher" ? "active" : ""}`}
              onClick={() => {
                setUserRole("teacher");
                setFilterType("all");
              }}
            >
              <GraduationCap size={14} />
              Docente
            </button>
          </div>

          {/* Badge del Estudiante Logueado */}
          {userRole === "student" && (
            <div className="user-badge">
              <img src={currentUser.avatar} alt={currentUser.name} className="user-avatar" />
              <div className="text-left">
                <div className="text-xs font-bold text-white leading-tight">{currentUser.name}</div>
                <div className="text-[10px] text-slate-400 leading-tight">Nivel {currentUser.level}</div>
              </div>
            </div>
          )}

          {/* Botón de Docente para crear nodo semilla (Solo visible en Vista de Grafo Completo) */}
          {userRole === "teacher" && viewMode === "graph" && (
            <button
              onClick={handleCreateSeedNode}
              className="btn-primary py-1.5 px-3.5 text-xs bg-gradient-to-r from-purple-500 to-indigo-500"
            >
              + Nuevo Nodo Raíz
            </button>
          )}
        </div>
      </header>

      {/* Cuerpo Principal del AVA según la Vista Seleccionada */}
      {viewMode === "canvas" && selectedLesson ? (
        // 1. LIENZO COLABORATIVO (Pantalla completa para el mapa mental de la clase)
        <div className="flex-1 w-full h-full relative">
          <CollaborativeCanvas
            lesson={selectedLesson}
            contributions={lessonContributions.filter(c => c.lessonId === selectedLesson.id)}
            onBack={() => {
              setSelectedLesson(null);
              setViewMode("road");
            }}
            onLikeContribution={handleLikeContribution}
            onOpenAddModal={() => setIsAddModalOpen(true)}
            currentUser={currentUser}
            userRole={userRole}
          />
        </div>
      ) : (
        // 2. VISTAS CON PANEL LATERAL (El Camino o Mapa General)
        <main className="main-layout">
          
          <div className="flex-1 w-full h-full relative overflow-hidden">
            {viewMode === "road" ? (
              /* A. Vista de El Camino de Aprendizaje */
              <RoadView
                lessons={MOCK_LESSONS}
                completedClasses={completedClasses}
                onSelectLesson={(lesson) => {
                  setSelectedLesson(lesson);
                  setViewMode("canvas");
                }}
                student={currentUser}
                userRole={userRole}
              />
            ) : (
              /* B. Vista del Grafo Semántico General (Original) */
              <>
                <GraphCanvas
                  nodes={filteredNodes}
                  edges={filteredEdges}
                  activeNodeId={activeNodeId}
                  onSelectNode={handleSelectNode}
                  searchQuery={searchQuery}
                  heatmapMode={heatmapMode}
                  currentTime={currentTime}
                  userRole={userRole}
                  selectedNodesForExport={selectedNodesForExport}
                  onToggleExportNode={handleToggleExportNode}
                  exportSelectionMode={exportSelectionMode}
                  transversalSourceNodeId={transversalSourceNodeId}
                  onCompleteTransversalConnection={handleCompleteTransversalConnection}
                  onCancelTransversalConnection={() => setTransversalSourceNodeId(null)}
                />

                {/* Leyenda en Mapa de Calor */}
                {heatmapMode && (
                  <div className="legend-panel glass-panel">
                    <h4 className="font-bold mb-1.5 text-slate-200">Actividad del Grafo</h4>
                    <div className="legend-item">
                      <div className="legend-dot" style={{ background: "rgba(168, 85, 247, 0.6)" }} />
                      <span>Alta interacción (Caliente)</span>
                    </div>
                    <div className="legend-item">
                      <div className="legend-dot" style={{ background: "rgba(168, 85, 247, 0.2)" }} />
                      <span>Baja interacción (Frío)</span>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Panel Lateral Flotante Común a El Camino y Mapa General */}
          <aside className="sidebar-panel glass-panel">
            {userRole === "teacher" ? (
              <TeacherDashboard
                nodes={nodes}
                edges={edges}
                students={students}
                onApproveNode={handleApproveNode}
                onRejectNode={handleRejectNode}
                onInjectBug={handleInjectBug}
                heatmapMode={heatmapMode}
                setHeatmapMode={setHeatmapMode}
              />
            ) : (
              <StudentPanel
                student={currentUser}
                nodes={nodes}
                selectedNodesForExport={selectedNodesForExport}
                exportSelectionMode={exportSelectionMode}
                setExportSelectionMode={setExportSelectionMode}
                onClearExportSelection={handleClearExportSelection}
                filterType={filterType}
                setFilterType={setFilterType}
              />
            )}
          </aside>

          {/* Barra de Tiempo Inferior (Solo para la vista de Grafo General para versionar en el tiempo) */}
          {viewMode === "graph" && (
            <div className="timeline-panel glass-panel">
              <div className="timeline-header">
                <span className="text-xs font-bold text-slate-400 flex items-center gap-1">
                  <Calendar size={12} />
                  Línea de Tiempo del Semestre
                </span>
                <span className="text-xs font-bold text-purple-400">
                  {currentTime === "2026-06-10" ? "Hoy (Clase Final)" : `Día de Cursada: ${currentTime}`}
                </span>
              </div>
              
              <div className="timeline-slider-container">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="btn-icon"
                  style={{ borderRadius: "50%", width: "28px", height: "28px", flexShrink: 0 }}
                >
                  {isPlaying ? <Pause size={12} /> : <Play size={12} className="ml-[2px]" />}
                </button>
                
                <input
                  type="range"
                  min={0}
                  max={DATES.length - 1}
                  value={timeIndex}
                  onChange={(e) => {
                    setTimeIndex(parseInt(e.target.value));
                    setIsPlaying(false);
                  }}
                  className="timeline-slider"
                />
              </div>
              
              <div className="flex justify-between text-[9px] text-slate-500 px-1">
                <span>Día 1 (Lanzamiento)</span>
                <span>Día 5 (Media cursada)</span>
                <span>Día 10 (Cierre)</span>
              </div>
            </div>
          )}

        </main>
      )}

      {/* Modal de Detalle de Nodo del Grafo General (si está abierto) */}
      {activeNodeId && activeNode && viewMode === "graph" && (
        <NodeModal
          node={activeNode}
          nodes={nodes}
          currentUser={currentUser}
          userRole={userRole}
          onClose={() => setActiveNodeId(null)}
          onLikeNode={handleLikeNode}
          onAddChildNode={handleAddChildNode}
          onStartTransversalConnection={handleStartTransversalConnection}
          onDeleteNode={handleDeleteNode}
        />
      )}

      {/* Modal de Creación de Aporte para el Lienzo Colaborativo */}
      {isAddModalOpen && selectedLesson && (
        <ContributionModal
          lesson={selectedLesson}
          contributions={lessonContributions.filter(c => c.lessonId === selectedLesson.id)}
          onClose={() => setIsAddModalOpen(false)}
          onPublish={handlePublishContribution}
        />
      )}

    </div>
  );
}
