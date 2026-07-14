import React, { useState } from "react";
import { Check, X, AlertTriangle, Bug, Award, Users, TrendingUp } from "lucide-react";
import { NODE_TYPES } from "../data/mockData";

export default function TeacherDashboard({
  nodes,
  edges,
  students,
  onApproveNode,
  onRejectNode,
  onInjectBug,
  heatmapMode,
  setHeatmapMode
}) {
  const [bugTitle, setBugTitle] = useState("");
  const [bugContent, setBugContent] = useState("");
  const [bugTargetNodeId, setBugTargetNodeId] = useState("");

  // Nodos pendientes de aprobación (estilo Pull Request)
  const pendingNodes = nodes.filter(n => !n.approved);

  // Detección de "Nodos Aislados" (conceptos con 0 conexiones)
  const getIsolatedNodes = () => {
    return nodes.filter(node => {
      if (!node.approved) return false; // Ignorar propuestos
      if (node.type === "root") return false; // Nodos raíz siempre están conectados conceptualmente
      
      const hasConnection = edges.some(edge => edge.source === node.id || edge.target === node.id);
      return !hasConnection;
    });
  };

  const isolatedNodes = getIsolatedNodes();

  const handleInjectBug = (e) => {
    e.preventDefault();
    if (!bugTitle.trim() || !bugContent.trim() || !bugTargetNodeId) return;

    onInjectBug({
      label: `🐞 Bug: ${bugTitle}`,
      content: bugContent,
      targetNodeId: bugTargetNodeId
    });

    setBugTitle("");
    setBugContent("");
    setBugTargetNodeId("");
    alert("¡Nodo de conflicto (Bug) inyectado con éxito en el grafo!");
  };

  // Nodos aprobados que pueden ser objetivo de un bug
  const targetableNodes = nodes.filter(n => n.approved && n.type !== "bug" && n.type !== "solution");

  return (
    <div className="flex flex-col gap-6 w-full h-full pb-10">
      
      {/* 1. Panel de Pull Requests */}
      <div className="glass-panel p-5">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <Award className="text-purple-400" size={18} />
          Panel de Aprobación (Estilo Pull Request)
          {pendingNodes.length > 0 && (
            <span className="ml-2 px-2 py-0.5 rounded-full bg-purple-500 text-white text-xs font-semibold animate-pulse">
              {pendingNodes.length} pendientes
            </span>
          )}
        </h3>

        {pendingNodes.length === 0 ? (
          <p className="text-slate-400 text-sm italic">No hay propuestas pendientes de revisión por el momento.</p>
        ) : (
          <div className="space-y-4 max-h-[250px] overflow-y-auto pr-1">
            {pendingNodes.map(node => {
              const student = students.find(s => s.id === node.authorId) || { name: node.author };
              const typeCfg = NODE_TYPES[node.type] || NODE_TYPES.theory;

              return (
                <div key={node.id} className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-xl border border-white/5 bg-slate-900/50 hover:bg-slate-900/70 transition-colors">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold px-2 py-0.5 rounded bg-white/5 text-slate-300 flex items-center gap-1">
                        {typeCfg.icon} {typeCfg.name}
                      </span>
                      <span className="text-xs text-slate-500">Por: <strong>{student.name}</strong> • {node.date}</span>
                    </div>
                    <h4 className="text-white font-semibold text-sm">{node.label}</h4>
                    <p className="text-slate-400 text-xs mt-1 line-clamp-2">{node.content}</p>
                  </div>

                  <div className="flex items-center gap-2 self-end md:self-center">
                    <button
                      onClick={() => onApproveNode(node.id)}
                      className="btn-primary py-1.5 px-3 text-xs bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 shadow-emerald-500/25"
                    >
                      <Check size={14} />
                      Aprobar Aporte
                    </button>
                    <button
                      onClick={() => onRejectNode(node.id)}
                      className="btn-secondary py-1.5 px-3 text-xs text-red-400 hover:text-red-300 border-red-500/10 hover:bg-red-500/10"
                    >
                      <X size={14} />
                      Rechazar
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 2. Heatmap y Analíticas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Mapa de Calor y Alertas */}
        <div className="glass-panel p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-white mb-4 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <TrendingUp className="text-blue-400" size={18} />
                Visualización de Actividad
              </span>
              <label className="relative inline-flex items-center cursor-pointer select-none">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  checked={heatmapMode}
                  onChange={(e) => setHeatmapMode(e.target.checked)}
                />
                <div className="w-9 h-5 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-400 after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-purple-600 peer-checked:after:bg-white"></div>
                <span className="ml-2 text-xs font-medium text-slate-300">Mapa de Calor</span>
              </label>
            </h3>

            {/* Detección de Nodos Aislados */}
            <div className="space-y-3">
              <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs">
                <div className="flex items-center gap-2 font-bold mb-1">
                  <AlertTriangle size={14} />
                  Conceptos Aislados Detectados: {isolatedNodes.length}
                </div>
                {isolatedNodes.length > 0 ? (
                  <p>Los estudiantes no están integrando los siguientes conceptos: {isolatedNodes.map(n => `"${n.label}"`).join(", ")}. Sugerimos crear conexiones o inyectar un conflicto.</p>
                ) : (
                  <p>¡Excelente! Todos los conceptos aprobados del grafo están conectados de forma transversal o semántica.</p>
                )}
              </div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-white/5 flex justify-between text-xs text-slate-400">
            <div>Nodos Totales: <strong className="text-white">{nodes.length}</strong></div>
            <div>Aprobados: <strong className="text-emerald-400">{nodes.filter(n => n.approved).length}</strong></div>
            <div>Pendientes: <strong className="text-purple-400">{pendingNodes.length}</strong></div>
          </div>
        </div>

        {/* Inyección de Eventos (Conflictos) */}
        <div className="glass-panel p-5">
          <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
            <Bug className="text-red-400" size={18} />
            Inyectar Nodo de Conflicto (Bug)
          </h3>
          <p className="text-slate-400 text-xs mb-4">
            Simula un error de hardware, fallo de red o bug de código en un punto de la red para que los estudiantes colaboren para solucionarlo.
          </p>

          <form onSubmit={handleInjectBug} className="space-y-3">
            <div className="form-group mb-2">
              <select
                required
                className="form-control text-xs py-1.5"
                value={bugTargetNodeId}
                onChange={(e) => setBugTargetNodeId(e.target.value)}
              >
                <option value="">-- Seleccionar Nodo Objetivo Afectado --</option>
                {targetableNodes.map(node => (
                  <option key={node.id} value={node.id}>
                    [{NODE_TYPES[node.type]?.icon}] {node.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group mb-2">
              <input
                type="text"
                required
                className="form-control text-xs py-1.5"
                placeholder="Título del error (ej. Falla de Sincronismo)"
                value={bugTitle}
                onChange={(e) => setBugTitle(e.target.value)}
              />
            </div>

            <div className="form-group mb-2">
              <textarea
                required
                rows="2"
                className="form-control text-xs py-1.5"
                placeholder="Detalle técnico del bug. El estudiante deberá proponer un aporte tipo Solución conectado a este nodo para resolverlo."
                value={bugContent}
                onChange={(e) => setBugContent(e.target.value)}
              />
            </div>

            <button
              type="submit"
              disabled={!bugTargetNodeId}
              className="btn-primary w-full py-1.5 text-xs bg-gradient-to-r from-red-500 to-rose-500 hover:from-red-600 hover:to-rose-600 shadow-red-500/25 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Inyectar Conflicto Obligatorio
            </button>
          </form>
        </div>
      </div>

      {/* 3. Tabla de Analíticas de Estudiantes */}
      <div className="glass-panel p-5">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <Users className="text-blue-400" size={18} />
          Métricas de Contribución Individual
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm text-slate-300">
            <thead>
              <tr className="border-b border-white/5 text-slate-500 font-medium text-xs uppercase">
                <th className="py-2 px-4">Estudiante</th>
                <th className="py-2 px-4 text-center">Nivel / XP</th>
                <th className="py-2 px-4 text-center">Nodos Creados</th>
                <th className="py-2 px-4 text-center">Conexiones</th>
                <th className="py-2 px-4 text-center">Bugs Resueltos</th>
                <th className="py-2 px-4 text-right">XP Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {students
                .sort((a, b) => b.xp - a.xp)
                .map((student, idx) => (
                  <tr key={student.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-3 px-4 flex items-center gap-3">
                      <span className="font-mono text-xs text-slate-500 w-4">{idx + 1}</span>
                      <img src={student.avatar} alt={student.name} className="w-7 h-7 rounded-full object-cover border border-white/15" />
                      <span className="font-semibold text-white">{student.name}</span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className="px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-semibold">
                        Lvl {student.level}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center font-mono">{student.contributions.nodes}</td>
                    <td className="py-3 px-4 text-center font-mono">{student.contributions.connections}</td>
                    <td className="py-3 px-4 text-center font-mono text-emerald-400">{student.contributions.bugsSolved}</td>
                    <td className="py-3 px-4 text-right font-mono font-bold text-white">{student.xp} XP</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
