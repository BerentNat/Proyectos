import React, { useState } from "react";
import { Award, Layers, Download, CheckSquare, ShieldAlert, BookOpen, User } from "lucide-react";
import { BADGES } from "../data/mockData";

export default function StudentPanel({
  student,
  nodes,
  selectedNodesForExport,
  exportSelectionMode,
  setExportSelectionMode,
  onClearExportSelection,
  filterType,
  setFilterType
}) {
  const [showExportModal, setShowExportModal] = useState(false);
  const [exportedMarkdown, setExportedMarkdown] = useState("");

  if (!student) return null;

  // Cálculo del nivel y progreso de XP (500 XP por nivel, por ejemplo)
  const xpNeededForNextLevel = 1000;
  const currentLevelProgress = student.xp % xpNeededForNextLevel;
  const percentProgress = (currentLevelProgress / xpNeededForNextLevel) * 100;

  // Generar Markdown a partir de nodos seleccionados
  const handleGenerateExport = () => {
    if (selectedNodesForExport.length === 0) {
      alert("Por favor selecciona al menos un nodo en el grafo haciendo clic sobre él.");
      return;
    }

    // Ordenar los nodos seleccionados por fecha o por jerarquía si es posible, o por id
    const selectedNodesData = nodes.filter(n => selectedNodesForExport.includes(n.id));
    
    let mdContent = `# Documento de Estudio de Sub-grafo - Grafo Infinito\n`;
    mdContent += `Generado el: ${new Date().toLocaleDateString()}\n`;
    mdContent += `Estudiante: ${student.name}\n\n`;
    mdContent += `*Este documento contiene una compilación estructurada de los nodos seleccionados para su lectura offline.*\n\n---\n\n`;

    selectedNodesData.forEach(node => {
      mdContent += `${node.content}\n\n`;
      mdContent += `*Autor: ${node.author} | Fecha: ${node.date} | Valoración: ${node.likes} ♥*\n\n`;
      mdContent += `---\n\n`;
    });

    setExportedMarkdown(mdContent);
    setShowExportModal(true);
  };

  const handleCopyMarkdown = () => {
    navigator.clipboard.writeText(exportedMarkdown);
    alert("¡Código Markdown copiado al portapapeles con éxito!");
  };

  return (
    <div className="flex flex-col gap-5 w-full h-full pb-10">
      
      {/* 1. Panel de Perfil y Gamificación */}
      <div className="glass-panel p-5">
        <div className="flex items-center gap-4 mb-4">
          <img
            src={student.avatar}
            alt={student.name}
            className="w-14 h-14 rounded-full object-cover border-2 border-purple-500 shadow-lg shadow-purple-500/20"
          />
          <div className="flex-1">
            <h3 className="text-lg font-bold text-white flex items-center gap-1.5">
              <User size={16} className="text-purple-400" />
              {student.name}
            </h3>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-xs font-bold px-2 py-0.5 rounded bg-purple-500/10 text-purple-400 border border-purple-500/20">
                Nivel {student.level}
              </span>
              <span className="text-xs text-slate-400">{student.xp} XP acumulados</span>
            </div>
          </div>
        </div>

        {/* Barra de Progreso XP */}
        <div className="xp-container mb-4">
          <div className="flex justify-between text-xs font-medium text-slate-400">
            <span>Progreso del nivel</span>
            <span>{currentLevelProgress} / {xpNeededForNextLevel} XP</span>
          </div>
          <div className="xp-bar-outer mt-1">
            <div className="xp-bar-inner" style={{ width: `${percentProgress}%` }}></div>
          </div>
        </div>

        {/* Resumen de Contribuciones */}
        <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-white/5 text-center">
          <div className="p-2 rounded-lg bg-white/2">
            <div className="text-lg font-bold text-white">{student.contributions.nodes}</div>
            <div className="text-[10px] text-slate-400 uppercase font-medium">Aportes</div>
          </div>
          <div className="p-2 rounded-lg bg-white/2">
            <div className="text-lg font-bold text-white">{student.contributions.connections}</div>
            <div className="text-[10px] text-slate-400 uppercase font-medium">Enlaces</div>
          </div>
          <div className="p-2 rounded-lg bg-white/2">
            <div className="text-lg font-bold text-emerald-400">{student.contributions.bugsSolved}</div>
            <div className="text-[10px] text-slate-400 uppercase font-medium">Bugs Resueltos</div>
          </div>
        </div>
      </div>

      {/* 2. Insignias / Medallas */}
      <div className="glass-panel p-5">
        <h3 className="text-md font-bold text-white mb-3 flex items-center gap-2">
          <Award className="text-purple-400" size={16} />
          Mis Medallas de Ecosistema
        </h3>

        {student.badges.length === 0 ? (
          <p className="text-xs text-slate-500 italic">Aún no has desbloqueado medallas. ¡Aporta al grafo para ganar!</p>
        ) : (
          <div className="grid grid-cols-1 gap-2.5 max-h-[200px] overflow-y-auto pr-1">
            {student.badges.map(badgeId => {
              const b = BADGES[badgeId];
              if (!b) return null;
              return (
                <div key={badgeId} className="badge-item">
                  <div className={`badge-icon bg-gradient-to-br ${b.color}`}>
                    {b.icon}
                  </div>
                  <div>
                    <h4 className="text-white text-xs font-bold">{b.name}</h4>
                    <p className="text-slate-400 text-[10px]">{b.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 3. Filtros de Enfoque */}
      <div className="glass-panel p-5">
        <h3 className="text-md font-bold text-white mb-3 flex items-center gap-2">
          <Layers className="text-blue-400" size={16} />
          Modo Enfoque (Filtros)
        </h3>
        
        <div className="flex flex-col gap-2">
          <button
            onClick={() => setFilterType("all")}
            className={`btn-secondary text-xs justify-start py-2.5 ${filterType === "all" ? "active border-blue-500 bg-blue-500/10 text-white" : ""}`}
          >
            <BookOpen size={14} />
            Ver Grafo Completo
          </button>
          <button
            onClick={() => setFilterType("my")}
            className={`btn-secondary text-xs justify-start py-2.5 ${filterType === "my" ? "active border-blue-500 bg-blue-500/10 text-white" : ""}`}
          >
            <User size={14} />
            Mis Aportes Creados
          </button>
          <button
            onClick={() => setFilterType("code")}
            className={`btn-secondary text-xs justify-start py-2.5 ${filterType === "code" ? "active border-blue-500 bg-blue-500/10 text-white" : ""}`}
          >
            <BookOpen size={14} className="text-emerald-400" />
            Filtrar: Nodos de Código
          </button>
          <button
            onClick={() => setFilterType("exam")}
            className={`btn-secondary text-xs justify-start py-2.5 ${filterType === "exam" ? "active border-amber-500 bg-amber-500/10 text-white" : ""}`}
          >
            <ShieldAlert size={14} className="text-amber-400" />
            Ruta de Examen Sugerida
          </button>
        </div>
      </div>

      {/* 4. Exportación de Sub-grafos */}
      <div className="glass-panel p-5">
        <h3 className="text-md font-bold text-white mb-2 flex items-center gap-2">
          <Download className="text-emerald-400" size={16} />
          Exportar Sub-grafo de Estudio
        </h3>
        <p className="text-slate-400 text-[11px] mb-3">
          Selecciona un conjunto de conceptos y exporta todo su contenido estructurado en formato Markdown para estudiar sin conexión.
        </p>

        {!exportSelectionMode ? (
          <button
            onClick={() => setExportSelectionMode(true)}
            className="btn-primary w-full py-2 text-xs bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 shadow-emerald-500/25"
          >
            <CheckSquare size={14} />
            Activar Selección en Lienzo
          </button>
        ) : (
          <div className="export-panel">
            <div className="text-xs text-slate-300 bg-slate-900/60 p-2.5 rounded-lg border border-white/5 flex flex-col gap-1.5">
              <span>Nodos seleccionados: <strong className="text-emerald-400">{selectedNodesForExport.length}</strong></span>
              <div className="export-node-list">
                {nodes
                  .filter(n => selectedNodesForExport.includes(n.id))
                  .map(node => (
                    <div key={node.id} className="export-node-item">
                      <span>✓</span>
                      <span className="truncate">{node.label}</span>
                    </div>
                  ))}
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleGenerateExport}
                disabled={selectedNodesForExport.length === 0}
                className="btn-primary flex-1 py-2 text-xs bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Generar Documento
              </button>
              <button
                onClick={() => {
                  setExportSelectionMode(false);
                  onClearExportSelection();
                }}
                className="btn-secondary py-2 px-3 text-xs"
              >
                Cancelar
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Modal de visualización de Markdown exportado */}
      {showExportModal && (
        <div className="modal-overlay">
          <div className="modal-content glass-panel">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Download size={18} className="text-emerald-400" />
                Documento de Estudio Generado
              </h3>
              <button
                onClick={() => setShowExportModal(false)}
                className="btn-icon"
                style={{ borderRadius: "50%", width: "28px", height: "28px" }}
              >
                ✕
              </button>
            </div>

            <p className="text-slate-400 text-xs mb-3">
              Copia el contenido Markdown generado a continuación para usarlo en tus apuntes offline (Obsidian, Notion o convertidor PDF).
            </p>

            <textarea
              readOnly
              rows="12"
              className="form-control w-full font-mono text-xs bg-slate-950 p-3 rounded-lg border border-white/5 text-emerald-400 mb-4"
              value={exportedMarkdown}
            />

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowExportModal(false)}
                className="btn-secondary py-2 px-4 text-sm"
              >
                Cerrar
              </button>
              <button
                onClick={handleCopyMarkdown}
                className="btn-primary py-2 px-4 text-sm bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 shadow-emerald-500/25"
              >
                Copiar al Portapapeles
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
