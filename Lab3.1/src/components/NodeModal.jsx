import React, { useState } from "react";
import { NODE_TYPES } from "../data/mockData";
import { Heart, Eye, Plus, GitCommit, Trash2, X, Send } from "lucide-react";

export default function NodeModal({
  node,
  nodes,
  currentUser,
  userRole,
  onClose,
  onLikeNode,
  onAddChildNode,
  onStartTransversalConnection,
  onDeleteNode
}) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [formTitle, setFormTitle] = useState("");
  const [formType, setFormType] = useState("theory");
  const [formContent, setFormContent] = useState("");

  if (!node) return null;

  const typeConfig = NODE_TYPES[node.type] || NODE_TYPES.theory;

  const handleSubmitChild = (e) => {
    e.preventDefault();
    if (!formTitle.trim() || !formContent.trim()) return;

    onAddChildNode(node.id, {
      label: formTitle,
      type: formType,
      content: formContent
    });

    // Resetear formulario
    setFormTitle("");
    setFormType("theory");
    setFormContent("");
    setShowAddForm(false);
  };

  // Función simple para formatear el markdown básico a HTML
  const formatMarkdown = (text) => {
    if (!text) return "";
    
    // Dividir por bloques de código primero
    const parts = text.split(/(```[\s\S]*?```)/g);
    
    return parts.map((part, index) => {
      if (part.startsWith("```")) {
        const lines = part.split("\n");
        const lang = lines[0].replace("```", "").trim();
        const code = lines.slice(1, -1).join("\n");
        return (
          <pre key={index} className="my-4 overflow-x-auto bg-slate-950 p-4 rounded-lg border border-white/5 font-mono text-sm text-emerald-400">
            <div className="flex justify-between items-center text-xs text-slate-500 border-b border-white/5 pb-2 mb-2">
              <span>{lang.toUpperCase() || "CODE"}</span>
            </div>
            <code>{code}</code>
          </pre>
        );
      }

      // Procesar línea por línea para encabezados, viñetas, etc.
      const lines = part.split("\n");
      return (
        <div key={index} className="space-y-2">
          {lines.map((line, lIdx) => {
            if (line.startsWith("# ")) {
              return <h1 key={lIdx} className="text-2xl font-bold mt-4 mb-2 text-white border-b border-white/10 pb-1">{line.substring(2)}</h1>;
            }
            if (line.startsWith("## ")) {
              return <h2 key={lIdx} className="text-xl font-semibold mt-3 mb-2 text-slate-100">{line.substring(3)}</h2>;
            }
            if (line.startsWith("### ")) {
              return <h3 key={lIdx} className="text-lg font-medium mt-2 mb-1 text-slate-200">{line.substring(4)}</h3>;
            }
            if (line.startsWith("- ")) {
              return <li key={lIdx} className="ml-4 list-disc text-slate-300">{line.substring(2)}</li>;
            }
            if (line.trim() === "") {
              return <div key={lIdx} className="h-2" />;
            }
            // Reemplazo simple para **negrita**
            const formattedLine = line.split(/(\*\*.*?\*\*)/g).map((subPart, sIdx) => {
              if (subPart.startsWith("**") && subPart.endsWith("**")) {
                return <strong key={sIdx} className="text-white">{subPart.slice(2, -2)}</strong>;
              }
              return subPart;
            });
            return <p key={lIdx} className="text-slate-300 leading-relaxed">{formattedLine}</p>;
          })}
        </div>
      );
    });
  };

  const isAuthor = node.authorId === currentUser.id;
  const canDelete = isAuthor || userRole === "teacher";

  return (
    <div className="modal-overlay">
      <div className="modal-content glass-panel" style={{ borderTop: `4px solid ${typeConfig.color}` }}>
        {/* Cabecera del modal */}
        <div className="flex justify-between items-start mb-4">
          <div>
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${typeConfig.gradient} text-white mb-2`}>
              <span>{typeConfig.icon}</span>
              <span>{typeConfig.name}</span>
            </span>
            <h2 className="text-2xl font-bold text-white tracking-tight">{node.label}</h2>
          </div>
          <button onClick={onClose} className="btn-icon" style={{ borderRadius: "50%", width: "32px", height: "32px" }}>
            <X size={16} />
          </button>
        </div>

        {/* Metadatos */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-3 border-y border-white/5 mb-6 text-sm text-slate-400">
          <div className="flex items-center gap-2">
            <span className="text-xs">Por:</span>
            <span className="font-semibold text-slate-200">{node.author}</span>
            <span className="text-slate-600">•</span>
            <span>{node.date}</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Eye size={14} className="text-slate-500" />
              <span>{node.views || 0}</span>
            </span>
            <button
              onClick={() => onLikeNode(node.id)}
              className="flex items-center gap-1 text-pink-500 hover:text-pink-400 transition-colors"
            >
              <Heart size={14} fill={node.likedByUser ? "currentColor" : "none"} />
              <span>{node.likes || 0}</span>
            </button>
            {!node.approved && (
              <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs font-medium">
                Pendiente Aprobación
              </span>
            )}
          </div>
        </div>

        {/* Contenido formateado */}
        <div className="markdown-content text-slate-300 space-y-4 min-h-[150px] max-h-[40vh] overflow-y-auto pr-2">
          {formatMarkdown(node.content)}
        </div>

        {/* Panel de acciones */}
        {!showAddForm && (
          <div className="flex flex-wrap items-center justify-between gap-3 mt-8 pt-4 border-t border-white/5">
            <div className="flex gap-2">
              {node.approved && (
                <>
                  <button
                    onClick={() => setShowAddForm(true)}
                    className="btn-primary py-2 px-4 text-sm"
                  >
                    <Plus size={16} />
                    Añadir Nodo Hijo
                  </button>
                  <button
                    onClick={() => {
                      onStartTransversalConnection(node.id);
                      onClose();
                    }}
                    className="btn-secondary py-2 px-4 text-sm text-pink-400 hover:text-pink-300 border-pink-500/20"
                  >
                    <GitCommit size={16} />
                    Conexión Transversal
                  </button>
                </>
              )}
            </div>

            {canDelete && node.type !== "root" && (
              <button
                onClick={() => {
                  if (confirm("¿Estás seguro de que quieres eliminar este nodo y todas sus conexiones asociadas?")) {
                    onDeleteNode(node.id);
                    onClose();
                  }
                }}
                className="btn-secondary py-2 px-4 text-sm text-red-400 hover:text-red-300 border-red-500/20 hover:bg-red-500/10"
              >
                <Trash2 size={16} />
                Eliminar Nodo
              </button>
            )}
          </div>
        )}

        {/* Formulario para agregar nodo hijo */}
        {showAddForm && (
          <form onSubmit={handleSubmitChild} className="mt-6 p-4 rounded-xl border border-white/5 bg-slate-900/40 space-y-4">
            <h3 className="text-md font-bold text-white flex items-center gap-2">
              <Plus size={16} className="text-purple-400" />
              Proponer Aporte como Hijo de "{node.label}"
            </h3>

            <div className="form-group">
              <label>Título del Aporte</label>
              <input
                type="text"
                required
                className="form-control"
                placeholder="Ej. Sobrecarga de Constructores"
                value={formTitle}
                onChange={(e) => setFormTitle(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Tipo de Contenido</label>
              <select
                className="form-control"
                value={formType}
                onChange={(e) => setFormType(e.target.value)}
              >
                <option value="theory">📄 Teoría/Documentación</option>
                <option value="code">💻 Código/Script</option>
                <option value="hardware">⚙️ Hardware/Diagrama</option>
                <option value="bug">🐞 Identificación de Bug</option>
                <option value="solution">💡 Solución/Parche</option>
              </select>
            </div>

            <div className="form-group">
              <label>Contenido (Soporta formato Markdown básico)</label>
              <textarea
                required
                rows="6"
                className="form-control font-mono text-sm"
                placeholder="Describe tu concepto aquí. Usa # para títulos y ```java para bloques de código."
                value={formContent}
                onChange={(e) => setFormContent(e.target.value)}
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                className="btn-secondary py-2 px-4 text-sm"
                onClick={() => setShowAddForm(false)}
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="btn-primary py-2 px-4 text-sm"
              >
                <Send size={16} />
                Enviar Propuesta
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
