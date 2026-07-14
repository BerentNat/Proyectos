import React, { useState } from "react";
import { X, Film, Mic, Image, Link, Type, Compass, Send } from "lucide-react";

export default function ContributionModal({
  lesson,
  contributions,
  onClose,
  onPublish
}) {
  const [mediaType, setMediaType] = useState("text");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [mediaUrl, setMediaUrl] = useState("");
  const [fileName, setFileName] = useState("");
  const [parentId, setParentId] = useState(""); // "" significa Nodo Central

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
      // Asignar una URL temporal simulada según tipo
      if (mediaType === "image") {
        setMediaUrl(URL.createObjectURL(e.target.files[0]));
      } else if (mediaType === "audio") {
        setMediaUrl("https://actions.google.com/sounds/v1/ambient/morning_birds.ogg");
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      alert("Por favor rellena el título y la descripción.");
      return;
    }

    // Para links, usar la URL del input
    let finalUrl = mediaUrl;
    if (mediaType === "link") {
      finalUrl = mediaUrl.trim();
    } else if (mediaType === "video") {
      finalUrl = mediaUrl.trim() || "https://www.youtube.com/watch?v=xp_O-226LqE";
    }

    onPublish({
      mediaType,
      title: title.trim(),
      description: description.trim(),
      mediaUrl: finalUrl,
      fileName: fileName,
      parentId: parentId || null // null significa conectado al central
    });

    onClose();
  };

  return (
    <div className="modal-overlay select-none" style={{ zIndex: 100 }}>
      <div className="modal-content glass-panel max-w-[500px]" style={{ borderTop: "4px solid #a855f7" }}>
        
        {/* Cabecera */}
        <div className="flex justify-between items-start mb-5">
          <div>
            <span className="text-[10px] bg-purple-500/10 text-purple-400 px-2 py-0.5 rounded border border-purple-500/20 font-bold uppercase tracking-wider">
              {lesson.title}
            </span>
            <h2 className="text-xl font-bold text-white mt-1.5">Agregar Nuevo Aporte</h2>
          </div>
          <button onClick={onClose} className="btn-icon" style={{ borderRadius: "50%", width: "28px", height: "28px" }}>
            <X size={14} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* 1. Selector de Tipo de Multimedia */}
          <div className="form-group">
            <label className="text-slate-400 text-xs font-semibold mb-1.5 block">Tipo de Multimedia</label>
            <div className="grid grid-cols-5 gap-1.5">
              <button
                type="button"
                onClick={() => { setMediaType("text"); setMediaUrl(""); setFileName(""); }}
                className={`py-2 px-1 rounded-lg border text-center flex flex-col items-center justify-center gap-1 transition-all ${
                  mediaType === "text" 
                    ? "border-purple-500 bg-purple-500/10 text-white" 
                    : "border-white/5 bg-white/2 text-slate-400 hover:bg-white/5"
                }`}
              >
                <Type size={16} />
                <span className="text-[9px] font-medium">Texto</span>
              </button>
              <button
                type="button"
                onClick={() => { setMediaType("image"); setMediaUrl(""); setFileName(""); }}
                className={`py-2 px-1 rounded-lg border text-center flex flex-col items-center justify-center gap-1 transition-all ${
                  mediaType === "image" 
                    ? "border-purple-500 bg-purple-500/10 text-white" 
                    : "border-white/5 bg-white/2 text-slate-400 hover:bg-white/5"
                }`}
              >
                <Image size={16} />
                <span className="text-[9px] font-medium">Imagen</span>
              </button>
              <button
                type="button"
                onClick={() => { setMediaType("video"); setMediaUrl(""); setFileName(""); }}
                className={`py-2 px-1 rounded-lg border text-center flex flex-col items-center justify-center gap-1 transition-all ${
                  mediaType === "video" 
                    ? "border-purple-500 bg-purple-500/10 text-white" 
                    : "border-white/5 bg-white/2 text-slate-400 hover:bg-white/5"
                }`}
              >
                <Film size={16} />
                <span className="text-[9px] font-medium">Video</span>
              </button>
              <button
                type="button"
                onClick={() => { setMediaType("audio"); setMediaUrl(""); setFileName(""); }}
                className={`py-2 px-1 rounded-lg border text-center flex flex-col items-center justify-center gap-1 transition-all ${
                  mediaType === "audio" 
                    ? "border-purple-500 bg-purple-500/10 text-white" 
                    : "border-white/5 bg-white/2 text-slate-400 hover:bg-white/5"
                }`}
              >
                <Mic size={16} />
                <span className="text-[9px] font-medium">Audio</span>
              </button>
              <button
                type="button"
                onClick={() => { setMediaType("link"); setMediaUrl(""); setFileName(""); }}
                className={`py-2 px-1 rounded-lg border text-center flex flex-col items-center justify-center gap-1 transition-all ${
                  mediaType === "link" 
                    ? "border-purple-500 bg-purple-500/10 text-white" 
                    : "border-white/5 bg-white/2 text-slate-400 hover:bg-white/5"
                }`}
              >
                <Link size={16} />
                <span className="text-[9px] font-medium">Enlace</span>
              </button>
            </div>
          </div>

          {/* 2. Campo de Entrada según Multimedia */}
          {mediaType === "image" && (
            <div className="form-group">
              <label className="text-slate-400 text-xs font-semibold mb-1">Cargar Imagen</label>
              <div className="flex items-center gap-2">
                <input
                  type="file"
                  id="image-upload"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <label 
                  htmlFor="image-upload"
                  className="btn-secondary py-2 px-4 text-xs cursor-pointer bg-slate-900 border border-white/10 hover:bg-slate-850"
                >
                  Seleccionar archivo...
                </label>
                <span className="text-xs text-slate-400 truncate max-w-[200px]">
                  {fileName || "Ningún archivo seleccionado"}
                </span>
              </div>
            </div>
          )}

          {mediaType === "audio" && (
            <div className="form-group">
              <label className="text-slate-400 text-xs font-semibold mb-1">Cargar Nota de Audio</label>
              <div className="flex items-center gap-2">
                <input
                  type="file"
                  id="audio-upload"
                  accept="audio/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <label 
                  htmlFor="audio-upload"
                  className="btn-secondary py-2 px-4 text-xs cursor-pointer bg-slate-900 border border-white/10 hover:bg-slate-850"
                >
                  Seleccionar grabación...
                </label>
                <span className="text-xs text-slate-400 truncate max-w-[200px]">
                  {fileName || "Ningún archivo seleccionado"}
                </span>
              </div>
            </div>
          )}

          {mediaType === "video" && (
            <div className="form-group">
              <label className="text-slate-400 text-xs font-semibold mb-1">Enlace del Video (YouTube, Vimeo, etc.)</label>
              <input
                type="url"
                required
                placeholder="https://www.youtube.com/watch?v=..."
                className="form-control text-xs"
                value={mediaUrl}
                onChange={(e) => setMediaUrl(e.target.value)}
              />
            </div>
          )}

          {mediaType === "link" && (
            <div className="form-group">
              <label className="text-slate-400 text-xs font-semibold mb-1">Enlace web de referencia</label>
              <input
                type="url"
                required
                placeholder="https://ejemplo.com/recurso"
                className="form-control text-xs"
                value={mediaUrl}
                onChange={(e) => setMediaUrl(e.target.value)}
              />
            </div>
          )}

          {/* 3. Título del Aporte */}
          <div className="form-group">
            <label className="text-slate-400 text-xs font-semibold mb-1">Título de tu Aporte</label>
            <input
              type="text"
              required
              placeholder="Ej. Código de ejemplo en Java o Explicación del Diagrama"
              className="form-control text-xs"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          {/* 4. Breve Descripción */}
          <div className="form-group">
            <label className="text-slate-400 text-xs font-semibold mb-1">Descripción / Contenido explicativo</label>
            <textarea
              required
              rows="4"
              placeholder="Escribe aquí tu contribución teórica, o explica en qué consiste el código, imagen o video adjunto."
              className="form-control text-xs"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* 5. Conectar con compañero (Opcional) */}
          <div className="form-group">
            <label className="text-slate-400 text-xs font-semibold mb-1 flex items-center gap-1.5">
              <Compass size={13} className="text-purple-400" />
              Conectar Aporte en el Lienzo
            </label>
            <select
              className="form-control text-xs"
              value={parentId}
              onChange={(e) => setParentId(e.target.value)}
            >
              <option value="">-- Conectar al Nodo Central de la Clase --</option>
              {contributions
                .filter(c => c.approved) // Solo conectar a aportes ya aprobados/visibles
                .map(c => (
                  <option key={c.id} value={c.id}>
                    Conectar al aporte de {c.authorName}: "{c.title}"
                  </option>
                ))}
            </select>
            <p className="text-[10px] text-slate-500 leading-normal">
              Opcional. Si tu aporte complementa, expande o soluciona el aporte de otro compañero, puedes conectarlo directamente para tejer el mapa de conocimiento.
            </p>
          </div>

          {/* Botones */}
          <div className="flex justify-end gap-2 pt-3">
            <button
              type="button"
              className="btn-secondary py-2 px-4 text-xs"
              onClick={onClose}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="btn-primary py-2 px-4 text-xs"
            >
              <Send size={14} /> Publicar Aporte
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
