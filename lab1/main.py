import tkinter as tk
from tkinter import ttk, messagebox, filedialog, simpledialog
import json
import os
import shutil
from PIL import Image, ImageTk

# Directorio de relatos
RELATOS_DIR = "relatos_creados"
LEYENDAS_FILE = "leyendas.json"

# Regionalismos a resaltar y sus definiciones
REGIONALISMOS = {
    "gurí": "Niño o chiquillo.",
    "mate": "Infusión tradicional de Sudamérica preparada con hojas de yerba mate.",
    "capuera": "Terreno limpiado de maleza para el cultivo, o monte ralo.",
    "pombero": "Duende o espíritu mitológico de la cultura guaraní que protege la naturaleza.",
    "yuyos": "Hierbas silvestres, frecuentemente usadas con fines medicinales.",
    "tarefero": "Trabajador rural que cosecha manualmente la yerba mate."
}

class RelatosApp:
    def __init__(self, root):
        self.root = root
        self.root.title("Relatos de la Tierra Colorada")
        self.root.geometry("700x600")
        
        # Datos de la aplicación
        self.data = {}
        self.leyendas_data = {}
        self.current_relato_file = None
        self.current_node_id = "inicio"
        self.history = []
        os.makedirs("imagenes", exist_ok=True)
        os.makedirs(RELATOS_DIR, exist_ok=True)
        self.init_relatos_dir()
        self.load_leyendas()
        
        # Configuración de la interfaz
        self.setup_ui()
        
    def init_relatos_dir(self):
        """Verifica si la carpeta está vacía y crea un relato por defecto o migra."""
        if not os.listdir(RELATOS_DIR):
            if os.path.exists("relatos.json"):
                try:
                    shutil.move("relatos.json", os.path.join(RELATOS_DIR, "La_Sombra_del_Acopio.json"))
                except Exception as e:
                    print(f"Error migrando relatos: {e}")
            else:
                default_data = {
                    "inicio": {
                        "texto": "Te encuentras en un secadero de yerba mate al caer la tarde. El aroma a humo y hojas secas impregna el aire. Un gurí corre asustado hacia la capuera gritando algo sobre una sombra entre los yuyos. El Pombero parece estar cerca...",
                        "opciones": [
                            {"texto": "Seguir al gurí", "destino": "seguir_guri"},
                            {"texto": "Quedarse en el secadero", "destino": "quedarse"}
                        ],
                        "imagen": "imagenes/inicio.jpeg"
                    },
                    "seguir_guri": {
                        "texto": "El monte se cierra a tu alrededor. Los yuyos te acarician las piernas mientras buscas al niño. De pronto, escuchas un silbido que hiela la sangre.",
                        "opciones": [
                            {"texto": "Enfrentar la oscuridad", "destino": "Enfrentar"}
                        ]
                    },
                    "quedarse": {
                        "texto": "El silencio del secadero es absoluto. Preparas un mate para calmar los nervios, pero sientes que alguien te observa desde la oscuridad.",
                        "opciones": [
                            {"texto": "Prender la linterna hacia los fardos", "destino": "iluminar_fardos"},
                            {"texto": "Servir un mate y esperar", "destino": "ofrecer_mate"}
                        ]
                    },
                    "Enfrentar": {
                        "texto": "Empuñas tu machete con fuerza, tragando el nudo en tu garganta. Apartas las gruesas hojas y avanzas directamente hacia el origen del silbido.",
                        "opciones": [
                            {"texto": "Atacar a ciegas", "destino": "atacar_sombra"},
                            {"texto": "Bajar el machete y hablar", "destino": "hablar_sombra"}
                        ]
                    },
                    "atacar_sombra": {
                        "texto": "Das un golpe ciego. El machete choca contra un viejo tronco. No hay nadie, solo el eco en la capuera. El monte te jugó una mala pasada.",
                        "opciones": []
                    },
                    "iluminar_fardos": {
                        "texto": "La luz amarilla parpadea y revela una sombra alta y distorsionada proyectándose sobre las bolsas de yerba. No hay nadie físico allí, pero la temperatura cae de golpe y el aire se vuelve denso, obligándote a dudar de tus propios sentidos.",
                        "opciones": [
                            {"texto": "Apagar la linterna y no moverse", "destino": "apagar_linterna"}
                        ]
                    },
                    "apagar_linterna": {
                        "texto": "La oscuridad te envuelve de nuevo. Escuchas pasos pesados alejándose entre los yuyos. Sobreviviste a la noche en el secadero.",
                        "opciones": []
                    },
                    "ofrecer_mate": {
                        "texto": "Decides actuar con naturalidad. Le agregas un poco de burrito y marcela al termo para calmar la ansiedad, te sirves un mate y lo extiendes hacia la oscuridad. \"El que quiera, que pase\", dices en voz alta. El silencio absoluto se rompe con el sonido de un sorbo profundo que parece resonar dentro de tu propia cabeza.",
                        "opciones": [
                            {"texto": "Preguntar qué busca", "destino": "preguntar_quien"}
                        ]
                    },
                    "preguntar_quien": {
                        "texto": "Compañía, susurra una voz ronca que no parece humana. El ambiente pierde su hostilidad y compartes el silencio con la entidad hasta el amanecer.",
                        "opciones": []
                    }
                }
                with open(os.path.join(RELATOS_DIR, "La_Sombra_del_Acopio.json"), "w", encoding="utf-8") as f:
                    json.dump(default_data, f, indent=4, ensure_ascii=False)

    def open_relato(self, filepath):
        self.current_relato_file = filepath
        try:
            with open(filepath, "r", encoding="utf-8") as f:
                self.data = json.load(f)
            self.show_creacion_relatos()
        except Exception as e:
            messagebox.showerror("Error", f"No se pudo leer el archivo: {e}")

    def save_data(self):
        """Guarda los datos actuales en el archivo JSON."""
        if not self.current_relato_file: return
        try:
            with open(self.current_relato_file, "w", encoding="utf-8") as f:
                json.dump(self.data, f, indent=4, ensure_ascii=False)
        except Exception as e:
            messagebox.showerror("Error", f"No se pudo guardar el archivo: {e}")

    def load_leyendas(self):
        """Carga leyendas estáticas o crea archivo por defecto."""
        if not os.path.exists(LEYENDAS_FILE):
            default_leyendas = {
                "kaa_yari": {
                    "titulo": "Kaá Yarí",
                    "texto": "La Caá-Yarí es la dueña de la yerba mate, la abuela de los yerbales. Ella tiene figura de mujer, cabellos de color cobrizo y se desposa con los tareferos. Tupá hizo brotar esta nueva planta en la selva y nombró diosa protectora de ella a Yarí."
                },
                "flor_irupe": {
                    "titulo": "Flor de Irupé",
                    "texto": "Irupé era una princesa guaraní, destinada a ser la esposa de un poderoso cacique que perdió la vida en batalla. Quedando desconsolada, vagaba por la selva. Un día se internó en lo más hondo del arroyo, el agua la cubrió y se transformó en la planta acuática que hoy conocemos."
                },
                "origen_yaguarete": {
                    "titulo": "El origen del Yaguareté",
                    "texto": "Había una vez un guerrero muy conocido por su gran habilidad de pelea. Un día se enfrentó en un violento duelo. Al amanecer, las espadas se cruzaron y el sol los desintegró. De la unión de sus cuerpos y cenizas surgió un hermoso animal: el Yaguareté."
                }
            }
            with open(LEYENDAS_FILE, "w", encoding="utf-8") as f:
                json.dump(default_leyendas, f, indent=4, ensure_ascii=False)
            self.leyendas_data = default_leyendas
        else:
            try:
                with open(LEYENDAS_FILE, "r", encoding="utf-8") as f:
                    self.leyendas_data = json.load(f)
            except Exception as e:
                messagebox.showerror("Error", f"No se pudo leer leyendas: {e}")
                self.leyendas_data = {}

    def setup_ui(self):
        """Configura la estructura principal de la interfaz."""
        # Barra superior global para volver al menú
        self.global_nav_frame = tk.Frame(self.root, bg="#1b5e20", pady=5)
        self.btn_volver_menu = tk.Button(self.global_nav_frame, text="Volver al Menú Principal", command=self.show_main_menu, bg="#4caf50", fg="white", relief="flat", padx=10, font=("Arial", 10, "bold"))
        self.btn_volver_menu.pack(side="left", padx=10)
        
        # Contenedores principales (pantallas)
        self.menu_frame = tk.Frame(self.root)
        self.mis_relatos_frame = tk.Frame(self.root)
        self.biblioteca_frame = tk.Frame(self.root)
        self.leyenda_view_frame = tk.Frame(self.root)
        self.creacion_relatos_frame = tk.Frame(self.root)
        
        self.init_main_menu()
        self.init_mis_relatos()
        self.init_biblioteca()
        self.init_leyenda_view()
        self.init_creacion_relatos()
        
        self.show_main_menu()

    def init_main_menu(self):
        lbl_titulo = tk.Label(self.menu_frame, text="Relatos de la Tierra Colorada", font=("Georgia", 24, "bold"), fg="#1b5e20")
        lbl_titulo.pack(pady=(70, 40))
        
        btn_biblioteca = tk.Button(self.menu_frame, text="Biblioteca de Mitos y Leyendas", command=self.show_biblioteca, bg="#81c784", font=("Arial", 16), pady=20, width=35, relief="raised")
        btn_biblioteca.pack(pady=15)
        
        btn_creacion = tk.Button(self.menu_frame, text="Creación de Relatos (Modo Editor/Lector)", command=self.show_mis_relatos, bg="#81c784", font=("Arial", 16), pady=20, width=35, relief="raised")
        btn_creacion.pack(pady=15)

    def init_mis_relatos(self):
        lbl_titulo = tk.Label(self.mis_relatos_frame, text="Mis Relatos", font=("Georgia", 20, "bold"), fg="#2e7d32")
        lbl_titulo.pack(pady=(20, 20))
        
        btn_nuevo = tk.Button(self.mis_relatos_frame, text="+ Crear Nuevo Relato", command=self.crear_nuevo_relato, bg="#fff176", font=("Arial", 16, "bold"), pady=15, width=30)
        btn_nuevo.pack(pady=10)
        
        self.relatos_list_frame = tk.Frame(self.mis_relatos_frame)
        self.relatos_list_frame.pack(fill="both", expand=True, padx=50, pady=20)

    def refresh_mis_relatos(self):
        for widget in self.relatos_list_frame.winfo_children():
            widget.destroy()
            
        if os.path.exists(RELATOS_DIR):
            for file in os.listdir(RELATOS_DIR):
                if file.endswith(".json"):
                    filepath = os.path.join(RELATOS_DIR, file)
                    titulo = file[:-5].replace("_", " ")
                    
                    frame = tk.Frame(self.relatos_list_frame, bg="#e8f5e9", pady=5, padx=10, relief="groove", borderwidth=2)
                    frame.pack(fill="x", pady=5)
                    
                    lbl = tk.Label(frame, text=titulo, font=("Arial", 14, "bold"), bg="#e8f5e9", fg="#2e7d32")
                    lbl.pack(side="left", padx=10)
                    
                    btn = tk.Button(frame, text="Abrir / Editar", command=lambda fp=filepath: self.open_relato(fp), bg="#4caf50", fg="white", font=("Arial", 10, "bold"))
                    btn.pack(side="right", padx=10)

    def crear_nuevo_relato(self):
        titulo = simpledialog.askstring("Nuevo Relato", "Ingresa el título del relato:", parent=self.root)
        if titulo:
            filename = titulo.replace(" ", "_").replace("/", "-") + ".json"
            filepath = os.path.join(RELATOS_DIR, filename)
            if os.path.exists(filepath):
                messagebox.showerror("Error", "Ya existe un relato con ese nombre.")
                return
            initial_data = {
                "inicio": {
                    "texto": "Había una vez...",
                    "opciones": []
                }
            }
            try:
                with open(filepath, "w", encoding="utf-8") as f:
                    json.dump(initial_data, f, indent=4, ensure_ascii=False)
                self.open_relato(filepath)
            except Exception as e:
                messagebox.showerror("Error", f"No se pudo crear el archivo: {e}")

    def init_biblioteca(self):
        lbl_titulo = tk.Label(self.biblioteca_frame, text="Biblioteca de Mitos y Leyendas", font=("Georgia", 20, "bold"), fg="#2e7d32")
        lbl_titulo.pack(pady=(20, 20))
        
        self.lib_buttons_frame = tk.Frame(self.biblioteca_frame)
        self.lib_buttons_frame.pack(fill="both", expand=True, padx=50)

    def refresh_biblioteca(self):
        for widget in self.lib_buttons_frame.winfo_children():
            widget.destroy()
            
        for key, data in self.leyendas_data.items():
            btn = tk.Button(self.lib_buttons_frame, text=data.get("titulo", "Desconocido"), command=lambda k=key: self.show_leyenda(k), font=("Arial", 14), bg="#c8e6c9", pady=15, relief="groove")
            btn.pack(fill="x", pady=10)

    def init_leyenda_view(self):
        self.lbl_leyenda_titulo = tk.Label(self.leyenda_view_frame, text="Título", font=("Georgia", 20, "bold"), fg="#1b5e20")
        self.lbl_leyenda_titulo.pack(pady=15)
        
        # Placeholder de imagen gris
        self.lbl_leyenda_img = tk.Label(self.leyenda_view_frame, bg="gray", width=45, height=12, text="[Imagen de la Leyenda]", fg="white", font=("Arial", 12))
        self.lbl_leyenda_img.pack(pady=10)
        
        # Texto
        self.txt_leyenda = tk.Text(self.leyenda_view_frame, wrap="word", font=("Georgia", 14), padx=20, pady=20, bg="#f1f8e9", state="disabled")
        self.txt_leyenda.pack(side="top", fill="both", expand=True, padx=20, pady=(0,20))

    def init_creacion_relatos(self):
        # Esta es la estructura antigua que ahora reside en creacion_relatos_frame
        self.nav_frame = tk.Frame(self.creacion_relatos_frame, bg="#2e7d32", pady=5)
        self.nav_frame.pack(fill="x")
        
        self.btn_lector = tk.Button(self.nav_frame, text="Modo Lector", command=self.show_lector, bg="#4caf50", fg="white", relief="flat", padx=10)
        self.btn_lector.pack(side="left", padx=5)
        
        self.btn_editor = tk.Button(self.nav_frame, text="Modo Editor", command=self.show_editor, bg="#4caf50", fg="white", relief="flat", padx=10)
        self.btn_editor.pack(side="left", padx=5)
        
        self.main_container = tk.Frame(self.creacion_relatos_frame)
        self.main_container.pack(fill="both", expand=True)
        
        self.lector_frame = tk.Frame(self.main_container)
        self.editor_frame = tk.Frame(self.main_container)
        
        self.init_lector()
        self.init_editor()

    def hide_all_frames(self):
        self.menu_frame.pack_forget()
        self.mis_relatos_frame.pack_forget()
        self.biblioteca_frame.pack_forget()
        self.leyenda_view_frame.pack_forget()
        self.creacion_relatos_frame.pack_forget()
        self.global_nav_frame.pack_forget()

    def show_main_menu(self):
        self.hide_all_frames()
        self.menu_frame.pack(fill="both", expand=True)

    def show_mis_relatos(self):
        self.hide_all_frames()
        self.btn_volver_menu.config(text="Volver al Menú Principal", command=self.show_main_menu)
        self.global_nav_frame.pack(fill="x")
        self.refresh_mis_relatos()
        self.mis_relatos_frame.pack(fill="both", expand=True)

    def show_biblioteca(self):
        self.hide_all_frames()
        self.btn_volver_menu.config(text="Volver al Menú Principal", command=self.show_main_menu)
        self.global_nav_frame.pack(fill="x")
        self.refresh_biblioteca()
        self.biblioteca_frame.pack(fill="both", expand=True)

    def show_leyenda(self, leyenda_id):
        self.hide_all_frames()
        self.btn_volver_menu.config(text="Volver a la Biblioteca", command=self.show_biblioteca)
        self.global_nav_frame.pack(fill="x")
        data = self.leyendas_data.get(leyenda_id, {})
        self.lbl_leyenda_titulo.config(text=data.get("titulo", "Sin título"))
        
        self.txt_leyenda.config(state="normal")
        self.txt_leyenda.delete("1.0", tk.END)
        self.txt_leyenda.insert("1.0", data.get("texto", ""))
        self.txt_leyenda.config(state="disabled")
        
        self.leyenda_view_frame.pack(fill="both", expand=True)

    def show_creacion_relatos(self):
        self.hide_all_frames()
        self.btn_volver_menu.config(text="Volver a Mis Relatos", command=self.show_mis_relatos)
        self.global_nav_frame.pack(fill="x")
        self.creacion_relatos_frame.pack(fill="both", expand=True)
        self.show_lector()

    def show_lector(self):
        self.editor_frame.pack_forget()
        self.lector_frame.pack(fill="both", expand=True)
        self.history = []
        self.current_node_id = None
        self.load_node("inicio")

    def show_editor(self):
        self.lector_frame.pack_forget()
        self.editor_frame.pack(fill="both", expand=True)
        self.refresh_editor_list()

    # --- MODO LECTOR ---
    def init_lector(self):
        # Contenedor de botones de decisión (abajo del todo)
        self.buttons_container = tk.Frame(self.lector_frame, pady=20, bg="#f1f8e9")
        self.buttons_container.pack(side="bottom", fill="x")
        
        # Área de imagen central (arriba de los botones)
        self.img_label = tk.Label(self.lector_frame, bg="#f1f8e9")
        self.img_label.pack(side="bottom", pady=5)
        
        # Área de texto con scrollbar (ocupa el resto del espacio)
        text_frame = tk.Frame(self.lector_frame, bg="#f1f8e9")
        text_frame.pack(side="top", fill="both", expand=True)
        
        self.txt_scroll = tk.Scrollbar(text_frame)
        self.txt_scroll.pack(side="right", fill="y")
        
        self.txt_display = tk.Text(text_frame, wrap="word", font=("Georgia", 13), padx=20, pady=20, bg="#f1f8e9", yscrollcommand=self.txt_scroll.set)
        self.txt_display.pack(side="left", fill="both", expand=True)
        self.txt_scroll.config(command=self.txt_display.yview)

        self.txt_display.tag_config("regionalismo", foreground="#1b5e20", font=("Georgia", 13, "bold"))
        
        self.tooltip_window = None
        self.current_tooltip_word = None
        self.txt_display.tag_bind("regionalismo", "<Motion>", self.show_tooltip)
        self.txt_display.tag_bind("regionalismo", "<Leave>", self.on_regionalismo_leave)

    def load_node(self, node_id, is_back=False):
        """Carga un nodo de la historia en el lector."""
        if node_id not in self.data:
            node_id = "inicio"
            
        if not is_back and self.current_node_id is not None:
            self.history.append(self.current_node_id)
        
        self.current_node_id = node_id
        node = self.data[node_id]
        
        # Actualizar texto
        self.txt_display.config(state="normal")
        self.txt_display.delete("1.0", tk.END)
        self.txt_display.insert("1.0", node.get("texto", ""))
        self.highlight_regionalisms()
        self.txt_display.config(state="disabled")
        
        # Cargar y ajustar la imagen si existe
        self.img_label.config(image='')
        if "imagen" in node and node["imagen"] and os.path.exists(node["imagen"]):
            try:
                img = Image.open(node["imagen"])
                # Escalar proporcionalmente evitando expulsar opciones
                img.thumbnail((450, 250), Image.Resampling.LANCZOS)
                photo = ImageTk.PhotoImage(img)
                self.img_label.config(image=photo)
                self.img_label.image = photo
            except Exception as e:
                print(f"Error cargando imagen: {e}")
                
        # Actualizar botones
        for widget in self.buttons_container.winfo_children():
            widget.destroy()
            
        for opcion in node.get("opciones", []):
            btn = tk.Button(
                self.buttons_container, 
                text=opcion["texto"], 
                command=lambda dest=opcion["destino"]: self.load_node(dest),
                bg="#81c784", padx=10, pady=5, relief="raised"
            )
            btn.pack(pady=5)
            
        if len(self.history) > 0:
            btn_back = tk.Button(
                self.buttons_container,
                text="Volver atrás",
                command=self.go_back,
                bg="#81c784", padx=10, pady=5, relief="raised"
            )
            btn_back.pack(pady=5)

    def go_back(self):
        if self.history:
            prev_node = self.history.pop()
            self.load_node(prev_node, is_back=True)

    def show_tooltip(self, event):
        index = self.txt_display.index(f"@{event.x},{event.y}")
        word_start = self.txt_display.index(f"{index} wordstart")
        word_end = self.txt_display.index(f"{index} wordend")
        word = self.txt_display.get(word_start, word_end)
        
        definition = None
        for k, v in REGIONALISMOS.items():
            if k.lower() == word.lower():
                definition = v
                break
                
        if not definition:
            return
            
        if hasattr(self, "tooltip_window") and self.tooltip_window:
            if getattr(self, "current_tooltip_word", None) == word.lower():
                return
            self.on_regionalismo_leave(None)
            
        self.current_tooltip_word = word.lower()
        self.tooltip_window = tk.Toplevel(self.root)
        self.tooltip_window.wm_overrideredirect(True)
        
        x_root = self.root.winfo_pointerx() + 15
        y_root = self.root.winfo_pointery() + 15
        self.tooltip_window.wm_geometry(f"+{x_root}+{y_root}")
        
        texto_tooltip = f"{word.capitalize()}: {definition}"
        label = tk.Label(self.tooltip_window, text=texto_tooltip, 
                         background="#ffffe0", fg="#333333", relief="solid", borderwidth=1, 
                         font=("Arial", 11), padx=8, pady=4, wraplength=250, justify="left")
        label.pack()

    def on_regionalismo_leave(self, event):
        if hasattr(self, "tooltip_window") and self.tooltip_window:
            self.tooltip_window.destroy()
            self.tooltip_window = None
            self.current_tooltip_word = None

    def highlight_regionalisms(self):
        """Busca y resalta regionalismos en el texto."""
        content = self.txt_display.get("1.0", tk.END)
        for word in REGIONALISMOS:
            start_pos = "1.0"
            while True:
                start_pos = self.txt_display.search(word, start_pos, stopindex=tk.END, nocase=True)
                if not start_pos:
                    break
                end_pos = f"{start_pos}+{len(word)}c"
                self.txt_display.tag_add("regionalismo", start_pos, end_pos)
                start_pos = end_pos

    # --- MODO EDITOR ---
    def init_editor(self):
        # Layout del editor: Izquierda lista de nodos, Derecha formulario
        self.split_frame = tk.PanedWindow(self.editor_frame, orient="horizontal")
        self.split_frame.pack(fill="both", expand=True)
        
        # Lista de nodos
        self.list_frame = tk.Frame(self.split_frame)
        self.split_frame.add(self.list_frame, width=220)
        
        tk.Label(self.list_frame, text="Índice de la Historia", bg="#eeeeee").pack(fill="x")
        
        self.tree_scroll = tk.Scrollbar(self.list_frame)
        self.tree_scroll.pack(side="right", fill="y")
        
        self.nodes_tree = ttk.Treeview(self.list_frame, show="tree", yscrollcommand=self.tree_scroll.set)
        self.nodes_tree.pack(side="left", fill="both", expand=True)
        self.tree_scroll.config(command=self.nodes_tree.yview)
        self.nodes_tree.bind("<<TreeviewSelect>>", self.on_node_select)
        
        # Formulario
        self.form_frame = tk.Frame(self.split_frame, padx=10, pady=10)
        self.split_frame.add(self.form_frame)
        
        tk.Label(self.form_frame, text="Título de la Escena (sin espacios):").grid(row=0, column=0, sticky="w")
        self.entry_id = tk.Entry(self.form_frame)
        self.entry_id.grid(row=0, column=1, sticky="ew", pady=5)
        
        tk.Label(self.form_frame, text="Texto del Relato:").grid(row=1, column=0, sticky="nw")
        self.txt_editor = tk.Text(self.form_frame, height=8, width=40)
        self.txt_editor.grid(row=1, column=1, sticky="ew", pady=5)
        
        # Sección de opciones dinámica
        tk.Label(self.form_frame, text="Imagen (Opcional):").grid(row=2, column=0, sticky="nw")
        img_frame = tk.Frame(self.form_frame)
        img_frame.grid(row=2, column=1, sticky="ew", pady=5)
        
        self.str_imagen_path = tk.StringVar()
        entry_img = tk.Entry(img_frame, textvariable=self.str_imagen_path, state="readonly", width=25)
        entry_img.pack(side="left", padx=(0, 2))
        btn_sel_img = tk.Button(img_frame, text="Seleccionar", command=self.select_image)
        btn_sel_img.pack(side="left", padx=2)
        btn_del_img = tk.Button(img_frame, text="X", command=lambda: self.str_imagen_path.set(""))
        btn_del_img.pack(side="left")
        
        tk.Label(self.form_frame, text="Opciones (Texto | Destino):").grid(row=3, column=0, sticky="nw")
        self.options_frame = tk.Frame(self.form_frame)
        self.options_frame.grid(row=3, column=1, sticky="ew")
        
        self.option_entries = [] # Lista de tuplas (entry_texto, entry_destino)
        self.add_option_field() # Empezar con uno
        
        btn_frame = tk.Frame(self.form_frame)
        btn_frame.grid(row=4, column=1, sticky="w", pady=5)
        
        btn_add = tk.Button(btn_frame, text="+ Añadir Opción", command=self.add_option_field)
        btn_add.pack(side="left", padx=2)
        
        btn_new = tk.Button(btn_frame, text="NUEVA ESCENA", command=self.clear_editor, bg="#fff176")
        btn_new.pack(side="left", padx=2)

        btn_delete = tk.Button(btn_frame, text="Borrar Escena", command=self.delete_node, bg="#e57373")
        btn_delete.pack(side="left", padx=2)
        
        btn_save = tk.Button(self.form_frame, text="GUARDAR ESCENA", bg="#2e7d32", fg="white", font=("Arial", 10, "bold"), command=self.save_node)
        btn_save.grid(row=5, column=0, columnspan=2, sticky="ew", pady=20)
        
        self.form_frame.grid_columnconfigure(1, weight=1)

    def select_image(self):
        filepath = filedialog.askopenfilename(title="Selecciona una imagen", filetypes=[("Imágenes", "*.jpg *.jpeg *.png")])
        if filepath:
            self.str_imagen_path.set(filepath)

    def add_option_field(self, text="", dest=""):
        row = len(self.option_entries)
        f = tk.Frame(self.options_frame)
        f.pack(fill="x", pady=2)
        
        e_text = tk.Entry(f, width=20)
        e_text.insert(0, text)
        e_text.pack(side="left", padx=2)
        
        e_dest = ttk.Combobox(f, width=15)
        e_dest['values'] = list(self.data.keys())
        # Combobox maneja insert y delete igual que Entry si está en modo normal, pero mejor usar set para inicializar si falla
        # Sin embargo, insert sí funciona en ttk.Combobox en estado normal
        e_dest.insert(0, dest)
        e_dest.pack(side="left", padx=2)
        
        def set_nueva_escena():
            c = 1
            while f"nueva_escena_{c}" in self.data:
                c += 1
            new_id = f"nueva_escena_{c}"
            e_dest.delete(0, tk.END)
            e_dest.insert(0, new_id)

        btn_nueva = tk.Button(f, text="+ Nueva", command=set_nueva_escena, bg="#c5cae9", padx=2)
        btn_nueva.pack(side="left", padx=2)
        
        btn_del = tk.Button(f, text="x", command=lambda frame=f: self.remove_option_field(frame))
        btn_del.pack(side="left")
        
        self.option_entries.append((f, e_text, e_dest))

    def remove_option_field(self, frame):
        for i, (f, et, ed) in enumerate(self.option_entries):
            if f == frame:
                f.destroy()
                self.option_entries.pop(i)
                break

    def refresh_editor_list(self):
        for item in self.nodes_tree.get_children():
            self.nodes_tree.delete(item)
            
        def build_tree(node_id, parent_item="", current_path=None):
            if current_path is None:
                current_path = set()
                
            if node_id not in self.data:
                self.nodes_tree.insert(parent_item, "end", text=f"{node_id} (Nuevo)", values=(node_id,))
                return
            
            item_id = self.nodes_tree.insert(parent_item, "end", text=node_id, values=(node_id,), open=True)
            
            if node_id in current_path:
                self.nodes_tree.insert(item_id, "end", text="... (Ciclo)", values=("",))
                return
                
            current_path.add(node_id)
            
            for opcion in self.data[node_id].get("opciones", []):
                destino = opcion.get("destino")
                if destino:
                    build_tree(destino, item_id, current_path.copy())
            
        if "inicio" in self.data:
            build_tree("inicio")
            
        reachable = set()
        def get_reachable(n, visited):
            if n in visited or n not in self.data: return
            visited.add(n)
            for o in self.data[n].get("opciones", []):
                d = o.get("destino")
                if d: get_reachable(d, visited)
                
        get_reachable("inicio", reachable)
        orphans = set(self.data.keys()) - reachable
        
        if orphans:
            orphans_root = self.nodes_tree.insert("", "end", text="Huérfanos / Otros", values=("",), open=True)
            for orphan in sorted(orphans):
                build_tree(orphan, orphans_root)

    def on_node_select(self, event):
        selection = self.nodes_tree.selection()
        if not selection: return
        item_values = self.nodes_tree.item(selection[0], "values")
        if item_values and item_values[0]:
            node_id = item_values[0]
            if node_id in self.data:
                self.fill_editor(node_id)
            else:
                self.clear_editor()
                self.entry_id.delete(0, tk.END)
                self.entry_id.insert(0, node_id)

    def fill_editor(self, node_id):
        node = self.data[node_id]
        
        self.entry_id.delete(0, tk.END)
        self.entry_id.insert(0, node_id)
        
        self.txt_editor.delete("1.0", tk.END)
        self.txt_editor.insert("1.0", node.get("texto", ""))
        self.str_imagen_path.set(node.get("imagen", ""))
        
        # Limpiar y recargar opciones
        for f, et, ed in self.option_entries:
            f.destroy()
        self.option_entries = []
        
        for opt in node.get("opciones", []):
            self.add_option_field(opt["texto"], opt["destino"])
            
        if not self.option_entries:
            self.add_option_field()

    def clear_editor(self):
        """Limpia el formulario para crear un nodo nuevo."""
        self.entry_id.delete(0, tk.END)
        self.txt_editor.delete("1.0", tk.END)
        self.str_imagen_path.set("")
        for f, et, ed in self.option_entries:
            f.destroy()
        self.option_entries = []
        self.add_option_field()
        self.entry_id.focus_set()

    def delete_node(self):
        """Elimina el nodo actualmente cargado en el editor."""
        node_id = self.entry_id.get().strip()
        if node_id == "inicio":
            messagebox.showwarning("Atención", "No se puede eliminar la escena 'inicio'.")
            return
        if node_id in self.data:
            if messagebox.askyesno("Confirmar", f"¿Estás seguro de eliminar la escena '{node_id}'?"):
                del self.data[node_id]
                self.save_data()
                self.refresh_editor_list()
                self.clear_editor()
                messagebox.showinfo("Éxito", "Escena eliminada.")

    def save_node(self):
        node_id = self.entry_id.get().strip()
        if not node_id:
            messagebox.showwarning("Atención", "El Título de la Escena es obligatorio.")
            return
            
        texto = self.txt_editor.get("1.0", tk.END).strip()
        opciones = []
        for f, et, ed in self.option_entries:
            t = et.get().strip()
            d = ed.get().strip()
            if t and d:
                opciones.append({"texto": t, "destino": d})
                
        # Procesar imagen
        imagen_origen = self.str_imagen_path.get()
        imagen_destino = ""
        
        if imagen_origen:
            if not imagen_origen.startswith("imagenes") and os.path.exists(imagen_origen):
                # Copiar nueva imagen
                ext = os.path.splitext(imagen_origen)[1]
                imagen_destino = os.path.join("imagenes", f"{node_id}{ext}").replace("\\", "/")
                try:
                    shutil.copy2(imagen_origen, imagen_destino)
                except Exception as e:
                    messagebox.showwarning("Aviso", f"No se pudo copiar la imagen: {e}")
                    imagen_destino = imagen_origen # fallback al original si falla
            else:
                imagen_destino = imagen_origen
        
        self.data[node_id] = {
            "texto": texto,
            "opciones": opciones
        }
        if imagen_destino:
            self.data[node_id]["imagen"] = imagen_destino
        
        self.save_data()
        self.refresh_editor_list()
        messagebox.showinfo("Éxito", f"Escena '{node_id}' guardada correctamente.")

if __name__ == "__main__":
    root = tk.Tk()
    app = RelatosApp(root)
    root.mainloop()
