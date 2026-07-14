// Datos iniciales de simulación expandidos para el AVA Grafo Infinito
// Representa un ecosistema maduro con múltiples estudiantes y unidades académicas cruzadas.

export const MOCK_STUDENTS = [
  {
    id: "std1",
    name: "Carlos Mendoza",
    xp: 2650,
    level: 5,
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80",
    contributions: { nodes: 10, connections: 14, bugsSolved: 4 },
    badges: ["conector_experto", "cazador_bugs", "escritor_tecnico"]
  },
  {
    id: "std2",
    name: "Ana Paula",
    xp: 1950,
    level: 4,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    contributions: { nodes: 7, connections: 9, bugsSolved: 1 },
    badges: ["escritor_tecnico"]
  },
  {
    id: "std3",
    name: "Luis Torres",
    xp: 1450,
    level: 3,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    contributions: { nodes: 6, connections: 7, bugsSolved: 0 },
    badges: []
  },
  {
    id: "std4",
    name: "Marta Gómez",
    xp: 3200,
    level: 6,
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80",
    contributions: { nodes: 13, connections: 18, bugsSolved: 6 },
    badges: ["cazador_bugs", "master_grafo", "conector_experto"]
  },
  {
    id: "std5",
    name: "Roberto Ruiz",
    xp: 1150,
    level: 3,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    contributions: { nodes: 4, connections: 6, bugsSolved: 1 },
    badges: []
  },
  {
    id: "std6",
    name: "Sofía Vega",
    xp: 1750,
    level: 4,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
    contributions: { nodes: 7, connections: 8, bugsSolved: 2 },
    badges: ["conector_experto"]
  },
  {
    id: "std7",
    name: "Javier López",
    xp: 850,
    level: 2,
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80",
    contributions: { nodes: 3, connections: 4, bugsSolved: 1 },
    badges: []
  }
];

export const BADGES = {
  conector_experto: {
    id: "conector_experto",
    name: "Conector Experto",
    description: "Conectó 5 nodos de diferentes unidades temáticas.",
    icon: "🔗",
    color: "from-blue-500 to-indigo-500"
  },
  cazador_bugs: {
    id: "cazador_bugs",
    name: "Cazador de Bugs",
    description: "Identificó o solucionó 3 bugs críticos en la red.",
    icon: "🐞",
    color: "from-red-500 to-pink-500"
  },
  escritor_tecnico: {
    id: "escritor_tecnico",
    name: "Escritor Técnico",
    description: "Creó 5 nodos del tipo Teoría/Documentación con alta calificación.",
    icon: "📄",
    color: "from-green-500 to-teal-500"
  },
  master_grafo: {
    id: "master_grafo",
    name: "Máster del Grafo",
    description: "Alcanzó el Nivel 6 contribuyendo activamente en todas las áreas.",
    icon: "👑",
    color: "from-purple-500 to-amber-500"
  }
};

export const MOCK_NODES = [
  // ================= CLUSTER 1: PROGRAMACIÓN ORIENTADA A OBJETOS (POO) =================
  {
    id: "node1",
    label: "Programación Orientada a Objetos",
    type: "root",
    content: "# Programación Orientada a Objetos (POO)\n\nLa POO es un paradigma de programación basado en el concepto de \"objetos\", los cuales pueden contener datos (atributos) y código (métodos). Este enfoque permite estructurar aplicaciones complejas de forma modular y reutilizable.\n\n### Conceptos Clave:\n- **Clase**: Plantilla para crear objetos.\n- **Objeto**: Instancia de una clase.\n- **Mensajes**: Interacciones entre objetos.",
    author: "Profesor García",
    authorId: "prof",
    date: "2026-06-01",
    approved: true,
    likes: 28,
    views: 135,
    x: 0,
    y: 0
  },
  {
    id: "node2",
    label: "Clases y Objetos",
    type: "theory",
    content: "## Clases y Objetos\n\nUna **clase** es la definición abstracta (el plano de construcción), mientras que el **objeto** es la manifestación concreta de esa definición física en memoria.\n\n### Ejemplo conceptual:\nUna clase `Automóvil` define propiedades como `marca`, `modelo` y métodos como `acelerar()`. Tu auto estacionado afuera es una instancia particular (`miAuto`) de esa clase.",
    author: "Profesor García",
    authorId: "prof",
    date: "2026-06-01",
    approved: true,
    likes: 14,
    views: 92,
    x: -150,
    y: 100
  },
  {
    id: "node3",
    label: "Encapsulamiento",
    type: "theory",
    content: "## Encapsulamiento\n\nEl encapsulamiento consiste en ocultar los detalles de implementación de un objeto y exponer solo una interfaz limpia a través de modificadores de acceso (`private`, `protected`, `public`).\n\nEsto protege el estado interno del objeto de modificaciones arbitrarias externas y reduce el acoplamiento.",
    author: "Profesor García",
    authorId: "prof",
    date: "2026-06-02",
    approved: true,
    likes: 16,
    views: 79,
    x: -300,
    y: 180
  },
  {
    id: "node4",
    label: "Ejemplo Práctico en Java",
    type: "code",
    content: "## Código de Encapsulamiento en Java\n\nAquí se implementa una clase `CuentaBancaria` utilizando encapsulamiento estricto con atributos privados y getters/setters validados.\n\n```java\npublic class CuentaBancaria {\n    private double saldo;\n\n    public double getSaldo() {\n        return this.saldo;\n    }\n\n    public void depositar(double monto) {\n        if (monto > 0) {\n            this.saldo += monto;\n        }\n    }\n}\n```",
    author: "Carlos Mendoza",
    authorId: "std1",
    date: "2026-06-03",
    approved: true,
    likes: 21,
    views: 104,
    x: -450,
    y: 260
  },
  {
    id: "node5",
    label: "Diagrama de Clases UML",
    type: "hardware",
    content: "## Diagrama UML de Clases\n\nEl Lenguaje Unificado de Modelado (UML) permite diagramar gráficamente la estructura de las clases y sus relaciones.\n\n### Notación estándar:\n- `+` indica miembro público.\n- `-` indica miembro privado.\n- `#` indica miembro protegido.\n\n```\n+-----------------------+\n|    CuentaBancaria     |\n+-----------------------+\n| - saldo: double       |\n+-----------------------+\n| + getSaldo(): double  |\n| + depositar(m: double)|\n+-----------------------+\n```",
    author: "Ana Paula",
    authorId: "std2",
    date: "2026-06-04",
    approved: true,
    likes: 9,
    views: 45,
    x: -120,
    y: 220
  },
  {
    id: "node6",
    label: "Herencia y Polimorfismo",
    type: "theory",
    content: "## Herencia y Polimorfismo\n\n- **Herencia**: Mecanismo donde una clase hija adquiere las propiedades y métodos de una clase padre (`extends`).\n- **Polimorfismo**: Capacidad de enviar un mismo mensaje a diferentes objetos y que cada uno responda según su tipo específico.",
    author: "Profesor García",
    authorId: "prof",
    date: "2026-06-05",
    approved: true,
    likes: 25,
    views: 122,
    x: 180,
    y: 80
  },
  {
    id: "node7",
    label: "Clases Abstractas vs Interfaces",
    type: "theory",
    content: "## Clases Abstractas vs Interfaces\n\nComparativa esencial:\n- **Clase Abstracta**: Puede contener implementación parcial, variables de estado de instancia y métodos con cuerpo. Se hereda una sola vez.\n- **Interfaz**: Define un contrato puro (hasta Java 8). Un objeto puede implementar múltiples interfaces.",
    author: "Luis Torres",
    authorId: "std3",
    date: "2026-06-06",
    approved: true,
    likes: 17,
    views: 71,
    x: 320,
    y: 160
  },
  {
    id: "node8",
    label: "Bug: Fuga de Memoria en Polimorfismo",
    type: "bug",
    content: "## Bug Detectado: Fuga de Memoria por referencias polimórficas\n\nAl almacenar múltiples subclases dinámicas en una lista genérica estática de la superclase (`List<SuperClass>`), los objetos quedan fuertemente referenciados por el recolector de basura (GC) incluso después de terminar su ciclo de vida secundario, generando un Memory Leak crítico en ejecuciones largas.",
    author: "Marta Gómez",
    authorId: "std4",
    date: "2026-06-07",
    approved: true,
    likes: 22,
    views: 99,
    x: 220,
    y: -90
  },
  {
    id: "node9",
    label: "Solución: Uso de WeakReferences",
    type: "solution",
    content: "## Solución: WeakReference Wrapper\n\nPara resolver el memory leak, se implementa una colección que envuelve las subclases en `WeakReference`. Esto permite que el Garbage Collector libere los objetos si ya no hay referencias fuertes activas en el programa principal.\n\n```java\nimport java.lang.ref.WeakReference;\n\npublic class WeakHolder<T> {\n    private WeakReference<T> ref;\n    public WeakHolder(T referent) {\n        this.ref = new WeakReference<>(referent);\n    }\n    public T get() {\n        return ref.get();\n    }\n}\n```",
    author: "Roberto Ruiz",
    authorId: "std5",
    date: "2026-06-08",
    approved: true,
    likes: 23,
    views: 97,
    x: 370,
    y: -140
  },
  {
    id: "node10",
    label: "Ejemplo de Interfaz Comparable",
    type: "code",
    content: "## Aporte Propuesto: Uso de la Interfaz Comparable\n\nEjemplo de código que muestra cómo implementar `Comparable<Producto>` en Java para poder ordenar automáticamente una lista de productos en base a su precio utilizando `Collections.sort()`.\n\n```java\npublic class Producto implements Comparable<Producto> {\n    private String nombre;\n    private double precio;\n\n    @Override\n    public int compareTo(Producto otro) {\n        return Double.compare(this.precio, otro.precio);\n    }\n}\n```",
    author: "Sofía Vega",
    authorId: "std6",
    date: "2026-06-09",
    approved: true, // Ahora aprobado para que sirva de conexión
    likes: 12,
    views: 45,
    x: 480,
    y: 240
  },

  // ================= CLUSTER 2: ESTRUCTURAS DE DATOS LINEALES =================
  {
    id: "node12",
    label: "Estructuras de Datos Lineales",
    type: "root",
    content: "# Estructuras de Datos Lineales\n\nLas estructuras lineales agrupan elementos de información de forma secuencial, donde cada elemento (excepto el primero y el último) tiene un único predecesor y sucesor inmediato.\n\n### Tipos principales:\n- **Listas Enlazadas**: Nodos interconectados por punteros.\n- **Pilas (LIFO)**: Inserción y borrado por el mismo extremo.\n- **Colas (FIFO)**: Inserción por un extremo y borrado por el otro.",
    author: "Profesor García",
    authorId: "prof",
    date: "2026-06-02",
    approved: true,
    likes: 20,
    views: 89,
    x: -80,
    y: -300
  },
  {
    id: "node13",
    label: "Listas Enlazadas Simples",
    type: "theory",
    content: "## Listas Enlazadas Simples\n\nUna lista enlazada simple es una colección de nodos donde cada nodo contiene un valor de datos y una referencia (enlace) al siguiente nodo de la secuencia.\n\n### Ventajas:\n- Tamaño dinámico.\n- Inserción y borrado eficiente de nodos (`O(1)` si ya se tiene el puntero).",
    author: "Marta Gómez",
    authorId: "std4",
    date: "2026-06-03",
    approved: true,
    likes: 16,
    views: 64,
    x: -240,
    y: -380
  },
  {
    id: "node14",
    label: "Implementación de Nodo en Java",
    type: "code",
    content: "## Implementación del Nodo Auto-referenciado\n\nClase base para construir listas enlazadas en Java. Muestra el uso de autoreferencia.\n\n```java\npublic class Nodo<T> {\n    public T dato;\n    public Nodo<T> siguiente;\n\n    public Nodo(T dato) {\n        this.dato = dato;\n        this.siguiente = null;\n    }\n}\n```",
    author: "Marta Gómez",
    authorId: "std4",
    date: "2026-06-04",
    approved: true,
    likes: 19,
    views: 75,
    x: -380,
    y: -440
  },
  {
    id: "node15",
    label: "Bug: NullPointerException en Recorrido",
    type: "bug",
    content: "## Bug Detectado: Recorrido sin control de lista vacía\n\nAl recorrer la lista usando `nodoActual.siguiente` en un bucle `while` sin verificar si la cabeza (`head`) es nula, el sistema lanza inmediatamente una excepción de puntero nulo `NullPointerException` al inicializar la iteración.",
    author: "Luis Torres",
    authorId: "std3",
    date: "2026-06-05",
    approved: true,
    likes: 11,
    views: 48,
    x: -280,
    y: -240
  },
  {
    id: "node16",
    label: "Solución: Validación de Cabecera",
    type: "solution",
    content: "## Solución: Control Preventivo\n\nImplementación segura de recorrido que evalúa la cabeza e incluye centinelas.\n\n```java\npublic void recorrer() {\n    if (head == null) {\n        System.out.println(\"Lista vacía\");\n        return;\n    }\n    Nodo<T> aux = head;\n    while (aux != null) {\n        System.out.println(aux.dato);\n        aux = aux.siguiente;\n    }\n}\n```",
    author: "Carlos Mendoza",
    authorId: "std1",
    date: "2026-06-06",
    approved: true,
    likes: 15,
    views: 52,
    x: -420,
    y: -180
  },
  {
    id: "node17",
    label: "Pilas y Colas LIFO/FIFO",
    type: "theory",
    content: "## Pilas y Colas\n\nAdaptaciones lógicas de la lista enlazada:\n- **Pila (Stack)**: Se comporta como una pila de platos. El último en entrar es el primero en salir (`pop`/`push`).\n- **Cola (Queue)**: Se comporta como una fila de supermercado. El primero en entrar es el primero en salir (`enqueue`/`dequeue`).",
    author: "Ana Paula",
    authorId: "std2",
    date: "2026-06-07",
    approved: true,
    likes: 12,
    views: 39,
    x: 80,
    y: -420
  },

  // ================= CLUSTER 3: PERSISTENCIA Y SQL =================
  {
    id: "node18",
    label: "Persistencia de Datos y SQL",
    type: "root",
    content: "# Persistencia de Datos y SQL\n\nMódulo enfocado en cómo almacenar permanentemente la información en memoria secundaria, conectando los objetos dinámicos de la aplicación con bases de datos relacionales estructuradas mediante SQL y controladores de conexión.",
    author: "Profesor García",
    authorId: "prof",
    date: "2026-06-03",
    approved: true,
    likes: 18,
    views: 82,
    x: 350,
    y: -300
  },
  {
    id: "node19",
    label: "Bases de Datos Relacionales",
    type: "theory",
    content: "## Bases de Datos Relacionales\n\nOrganizan la información en tablas estructuradas en base a filas (registros) y columnas (campos). Las tablas se relacionan entre sí por medio de claves primarias (`Primary Key`) y ajenas (`Foreign Key`).",
    author: "Roberto Ruiz",
    authorId: "std5",
    date: "2026-06-04",
    approved: true,
    likes: 8,
    views: 42,
    x: 520,
    y: -360
  },
  {
    id: "node20",
    label: "Conexión JDBC en Java",
    type: "code",
    content: "## Código de Conexión Base JDBC\n\n```java\nimport java.sql.Connection;\nimport java.sql.DriverManager;\n\npublic class DBConnection {\n    public static Connection conectar() throws Exception {\n        String url = \"jdbc:mysql://localhost:3306/aula_db\";\n        return DriverManager.getConnection(url, \"usuario\", \"pass\");\n    }\n}\n```",
    author: "Sofía Vega",
    authorId: "std6",
    date: "2026-06-05",
    approved: true,
    likes: 14,
    views: 61,
    x: 480,
    y: -180
  },
  {
    id: "node21",
    label: "Patrón DAO (Data Access Object)",
    type: "theory",
    content: "## Patrón DAO\n\nEl patrón DAO abstrae y encapsula todos los accesos a la fuente de datos. Mapea las operaciones CRUD de negocio a sentencias SQL, aislando la lógica de la aplicación de las particularidades de la base de datos.",
    author: "Carlos Mendoza",
    authorId: "std1",
    date: "2026-06-06",
    approved: true,
    likes: 17,
    views: 74,
    x: 220,
    y: -220
  },
  {
    id: "node22",
    label: "CRUD de Clientes JDBC",
    type: "code",
    content: "## Implementación de CRUD con JDBC\n\n```java\npublic void crearCliente(Cliente c) throws SQLException {\n    String sql = \"INSERT INTO clientes (nombre, email) VALUES (?, ?)\";\n    try (Connection conn = DBConnection.conectar();\n         PreparedStatement ps = conn.prepareStatement(sql)) {\n        ps.setString(1, c.getNombre());\n        ps.setString(2, c.getEmail());\n        ps.executeUpdate();\n    }\n}\n```",
    author: "Luis Torres",
    authorId: "std3",
    date: "2026-06-07",
    approved: true,
    likes: 13,
    views: 58,
    x: 320,
    y: -120
  },
  {
    id: "node23",
    label: "Bug: Vulnerabilidad Inyección SQL",
    type: "bug",
    content: "## Bug Crítico: Inyección SQL por Query Dinámica\n\nAl concatenar variables directamente en el string SQL (`\"SELECT * FROM usuarios WHERE user = '\" + input + \"'\"`), un atacante puede ingresar `' OR '1'='1` para vulnerar la autenticación de la base de datos.",
    author: "Marta Gómez",
    authorId: "std4",
    date: "2026-06-08",
    approved: true,
    likes: 24,
    views: 110,
    x: 620,
    y: -220
  },
  {
    id: "node24",
    label: "Solución: Uso de PreparedStatement",
    type: "solution",
    content: "## Solución: Sentencias Parametrizadas\n\nEl uso de `PreparedStatement` pre-compila el query SQL en el motor de base de datos de manera que los parámetros se tratan estrictamente como datos, no como comandos ejecutables, mitigando la inyección SQL.\n\n```java\n// Evita inyección SQL automáticamente\nString sql = \"SELECT * FROM usuarios WHERE user = ?\";\nPreparedStatement ps = conn.prepareStatement(sql);\nps.setString(1, input);\nResultSet rs = ps.executeQuery();\n```",
    author: "Javier López",
    authorId: "std7",
    date: "2026-06-09",
    approved: true,
    likes: 18,
    views: 66,
    x: 680,
    y: -100
  },

  // ================= PROPUESTAS PENDIENTES (NUEVOS APORTES DE ALUMNOS) =================
  {
    id: "node25",
    label: "Árboles Binarios de Búsqueda",
    type: "theory",
    content: "# Propuesta: Árboles Binarios de Búsqueda (BST)\n\nUn árbol binario de búsqueda es una estructura de datos jerárquica no lineal donde cada nodo tiene un valor, un puntero al hijo izquierdo y un puntero al hijo derecho.\n\n### Propiedad principal:\nEl subárbol izquierdo de un nodo contiene solo elementos menores y el subárbol derecho solo mayores. Esto permite búsquedas rápidas promedio de `O(log n)`.",
    author: "Sofía Vega",
    authorId: "std6",
    date: "2026-06-10",
    approved: false, // PENDIENTE DE APROBACIÓN
    likes: 0,
    views: 2,
    x: 80,
    y: -480
  },
  {
    id: "node26",
    label: "Balanceo AVL en Java",
    type: "code",
    content: "# Propuesta: Rotaciones AVL para balanceo dinámico\n\nCódigo para realizar una rotación simple a la izquierda en un Árbol AVL si el factor de balanceo excede los límites admisibles (+2 o -2).\n\n```java\nprivate NodoAVL rotarIzquierda(NodoAVL n) {\n    NodoAVL temp = n.derecho;\n    n.derecho = temp.izquierdo;\n    temp.izquierdo = n;\n    recalcularAltura(n);\n    recalcularAltura(temp);\n    return temp;\n}\n```",
    author: "Carlos Mendoza",
    authorId: "std1",
    date: "2026-06-10",
    approved: false, // PENDIENTE DE APROBACIÓN
    likes: 0,
    views: 4,
    x: 220,
    y: -540
  },
  {
    id: "node27",
    label: "Normalización de DB (1FN, 2FN, 3FN)",
    type: "theory",
    content: "# Propuesta: Formas Normales en Bases de Datos\n\nLa normalización reduce la redundancia de datos y las anomalías de actualización dividiendo tablas grandes en tablas más pequeñas y definiendo relaciones entre ellas.\n\n- **1FN**: Valores atómicos, sin grupos repetitivos.\n- **2FN**: Cumple 1FN y dependencia funcional completa de la clave primaria.\n- **3FN**: Cumple 2FN y no tiene dependencias transitivas.",
    author: "Ana Paula",
    authorId: "std2",
    date: "2026-06-10",
    approved: false, // PENDIENTE DE APROBACIÓN
    likes: 0,
    views: 1,
    x: 640,
    y: -440
  },
  {
    id: "node11",
    label: "Conexión Inválida en Base de Datos",
    type: "bug",
    content: "## Propuesta: Falla de conexión concurrente en Pool\n\nAl instanciar el código práctico en un servidor multihilo sin usar un Connection Pool, el Driver de JDBC lanza excepciones concurrentes `SQLException: Too many connections`. Esto ocurre porque cada hilo abre un socket físico nuevo.",
    author: "Javier López",
    authorId: "std7",
    date: "2026-06-10",
    approved: false, // PENDIENTE DE APROBACIÓN
    likes: 0,
    views: 1,
    x: -520,
    y: 360
  }
];

export const MOCK_EDGES = [
  // Relaciones CLUSTER 1: POO
  { id: "e1", source: "node1", target: "node2", label: "contiene" },
  { id: "e2", source: "node2", target: "node3", label: "se implementa con" },
  { id: "e3", source: "node3", target: "node4", label: "código de ejemplo" },
  { id: "e4", source: "node2", target: "node5", label: "modelado en" },
  { id: "e5", source: "node1", target: "node6", label: "contiene" },
  { id: "e6", source: "node6", target: "node7", label: "se extiende en" },
  { id: "e7", source: "node6", target: "node8", label: "vulnerable a" },
  { id: "e8", source: "node8", target: "node9", label: "resuelto por" },
  { id: "e9", source: "node7", target: "node10", label: "código de ejemplo" },
  { id: "e10", source: "node4", target: "node11", label: "sufre de" },
  { id: "e11", source: "node9", target: "node4", label: "optimiza" },

  // Relaciones CLUSTER 2: Estructuras de Datos
  { id: "e12", source: "node12", target: "node13", label: "contiene" },
  { id: "e13", source: "node13", target: "node14", label: "código de ejemplo" },
  { id: "e14", source: "node13", target: "node15", label: "sufre de" },
  { id: "e15", source: "node15", target: "node16", label: "resuelto por" },
  { id: "e16", source: "node12", target: "node17", label: "contiene" },

  // Relaciones CLUSTER 3: Persistencia y SQL
  { id: "e17", source: "node18", target: "node19", label: "contiene" },
  { id: "e18", source: "node19", target: "node20", label: "código de conexión" },
  { id: "e19", source: "node18", target: "node21", label: "contiene" },
  { id: "e20", source: "node21", target: "node22", label: "implementa" },
  { id: "e21", source: "node20", target: "node23", label: "vulnerable a" },
  { id: "e22", source: "node23", target: "node24", label: "resuelto por" },

  // ================= CONEXIONES TRANSVERSALES CRÍTICAS =================
  // Conecta Estructuras de Datos con POO
  { id: "e_trans_1", source: "node14", target: "node2", label: "ejemplo de objeto referenciado" },
  { id: "e_trans_2", source: "node16", target: "node7", label: "implementa interfaz Comparable" },

  // Conecta Persistencia con POO
  { id: "e_trans_3", source: "node21", target: "node1", label: "aplica encapsulamiento avanzado" },
  { id: "e_trans_4", source: "node20", target: "node4", label: "encapsula credenciales" },
  { id: "e_trans_5", source: "node24", target: "node22", label: "optimiza y asegura query" },

  // Relaciones de propuestas pendientes
  { id: "e_pend_1", source: "node12", target: "node25", label: "extiende a" },
  { id: "e_pend_2", source: "node25", target: "node26", label: "código de balanceo" },
  { id: "e_pend_3", source: "node19", target: "node27", label: "metodología de diseño" }
];

export const NODE_TYPES = {
  root: {
    name: "Raíz/Materia",
    icon: "🎓",
    color: "#a855f7", // Púrpura
    shadowColor: "rgba(168, 85, 247, 0.6)",
    gradient: "from-purple-500 to-indigo-500"
  },
  theory: {
    name: "Teoría/Documentación",
    icon: "📄",
    color: "#0ea5e9", // Sky Blue
    shadowColor: "rgba(14, 165, 233, 0.6)",
    gradient: "from-sky-500 to-blue-500"
  },
  code: {
    name: "Código/Script",
    icon: "💻",
    color: "#10b981", // Emerald Green
    shadowColor: "rgba(16, 185, 129, 0.6)",
    gradient: "from-emerald-500 to-teal-500"
  },
  hardware: {
    name: "Hardware/Diagrama",
    icon: "⚙️",
    color: "#f59e0b", // Amber
    shadowColor: "rgba(245, 158, 11, 0.6)",
    gradient: "from-amber-500 to-orange-500"
  },
  bug: {
    name: "Identificación de Bug",
    icon: "🐞",
    color: "#ef4444", // Red
    shadowColor: "rgba(239, 68, 68, 0.6)",
    gradient: "from-red-500 to-rose-500"
  }
};

export const MOCK_LESSONS = [
  {
    id: "lesson1",
    unit: "Unidad 1: Programación Orientada a Objetos",
    isUnitStart: true,
    title: "Introducción a la POO",
    icon: "🎓",
    consigna: "Aporta una explicación clara de la programación orientada a objetos (POO) comparándola con el paradigma procedural estructurado, dando un ejemplo de la vida real.",
    materials: "📖 Apunte Capítulo 1: Paradigmas de Programación. 🎥 Video: ¿Qué son los objetos?",
    color: "#10b981", // Verde (Unidad 1)
    gradient: "from-emerald-500 to-teal-500",
    shadowColor: "rgba(16, 185, 129, 0.4)"
  },
  {
    id: "lesson2",
    unit: "Unidad 1: Programación Orientada a Objetos",
    isUnitStart: false,
    title: "Clases y Objetos",
    icon: "📄",
    consigna: "Describe la diferencia fundamental entre una Clase y un Objeto (Instancia). Puedes incluir un diagrama UML rápido o un bloque de código explicativo.",
    materials: "📖 Apunte Capítulo 2: Clases e Instanciación. 💻 Guía práctica de Modelado UML.",
    color: "#10b981", // Verde (Unidad 1)
    gradient: "from-emerald-500 to-teal-500",
    shadowColor: "rgba(16, 185, 129, 0.4)"
  },
  {
    id: "lesson3",
    unit: "Unidad 1: Programación Orientada a Objetos",
    isUnitStart: false,
    title: "Encapsulamiento",
    icon: "🔒",
    consigna: "Presenta un aporte que demuestre el uso de encapsulamiento: ocultamiento de atributos mediante modificadores de acceso privados y métodos accesores controlados (getters/setters).",
    materials: "📖 Apunte Capítulo 3: Modificadores de Acceso. 💻 Ejercicios resueltos en Java.",
    color: "#10b981", // Verde (Unidad 1)
    gradient: "from-emerald-500 to-teal-500",
    shadowColor: "rgba(16, 185, 129, 0.4)"
  },
  {
    id: "lesson4",
    unit: "Unidad 1: Programación Orientada a Objetos",
    isUnitStart: false,
    title: "Herencia y Polimorfismo",
    icon: "🧬",
    consigna: "Sube un ejemplo de código o diagrama que ilustre cómo la herencia permite reutilizar atributos y cómo el polimorfismo dinámico permite tratar de forma genérica subclases distintas.",
    materials: "📖 Apunte Capítulo 4: Herencia, Clases derivadas y Enlace Dinámico.",
    color: "#10b981", // Verde (Unidad 1)
    gradient: "from-emerald-500 to-teal-500",
    shadowColor: "rgba(16, 185, 129, 0.4)"
  },
  {
    id: "lesson5",
    unit: "Unidad 1: Programación Orientada a Objetos",
    isUnitStart: false,
    title: "Clases Abstractas vs Interfaces",
    icon: "⚖️",
    consigna: "Aporta una regla o tabla comparativa para saber cuándo usar una clase abstracta (herencia de comportamiento parcial) y cuándo usar una interfaz (contrato puro).",
    materials: "📖 Apunte Capítulo 5: Abstracción pura y diseño orientado a contratos.",
    color: "#10b981", // Verde (Unidad 1)
    gradient: "from-emerald-500 to-teal-500",
    shadowColor: "rgba(16, 185, 129, 0.4)"
  },
  {
    id: "lesson6",
    unit: "Unidad 2: Estructuras de Datos Lineales",
    isUnitStart: true,
    title: "Estructuras de Datos Lineales",
    icon: "🔗",
    consigna: "Realiza un aporte sobre el concepto de listas enlazadas simples. ¿Cómo se define un nodo autoreferenciado y cómo se recorre?",
    materials: "📖 Apunte Capítulo 6: Punteros, Referencias y Nodos. 🎥 Animación interactiva de listas.",
    color: "#f59e0b", // Amarillo (Unidad 2)
    gradient: "from-amber-500 to-orange-500",
    shadowColor: "rgba(245, 158, 11, 0.4)"
  },
  {
    id: "lesson7",
    unit: "Unidad 2: Estructuras de Datos Lineales",
    isUnitStart: false,
    title: "Pilas (LIFO)",
    icon: "📚",
    consigna: "Aporta un ejemplo real de aplicación del concepto LIFO (Last In First Out), como el historial del navegador o el botón 'deshacer' (Ctrl+Z), con pseudocódigo o código de sus funciones base.",
    materials: "📖 Apunte Capítulo 7: Pilas y desapilamiento. 💻 Implementaciones de Stacks.",
    color: "#f59e0b", // Amarillo (Unidad 2)
    gradient: "from-amber-500 to-orange-500",
    shadowColor: "rgba(245, 158, 11, 0.4)"
  },
  {
    id: "lesson8",
    unit: "Unidad 2: Estructuras de Datos Lineales",
    isUnitStart: false,
    title: "Colas (FIFO)",
    icon: "👥",
    consigna: "Describe un aporte con la lógica de colas FIFO (First In First Out), incluyendo el tratamiento del primer y último nodo, y su aplicación en colas de impresión o buffers de red.",
    materials: "📖 Apunte Capítulo 8: Colas de espera y encolamiento. 💻 Ejercicios de colas circulares.",
    color: "#f59e0b", // Amarillo (Unidad 2)
    gradient: "from-amber-500 to-orange-500",
    shadowColor: "rgba(245, 158, 11, 0.4)"
  },
  {
    id: "lesson9",
    unit: "Unidad 3: Persistencia y SQL",
    isUnitStart: true,
    title: "Bases de Datos Relacionales",
    icon: "🗄️",
    consigna: "Presenta un aporte sobre bases de datos relacionales: tablas, primary keys (PK), foreign keys (FK) y un script SQL básico con la creación de una relación Uno a Muchos.",
    materials: "📖 Apunte Capítulo 9: Modelado Relacional. 💻 Cheat-sheet de comandos DDL en SQL.",
    color: "#3b82f6", // Azul/Morado (Unidad 3)
    gradient: "from-blue-500 to-indigo-500",
    shadowColor: "rgba(59, 130, 246, 0.4)"
  },
  {
    id: "lesson10",
    unit: "Unidad 3: Persistencia y SQL",
    isUnitStart: false,
    title: "Patrón DAO",
    icon: "🏗️",
    consigna: "Comparte un aporte técnico sobre el patrón de diseño DAO (Data Access Object) y cómo desacopla la persistencia de datos de la lógica de negocio de la aplicación.",
    materials: "📖 Apunte Capítulo 10: Patrones de Arquitectura. 💻 Proyecto base con DAO en Java/JDBC.",
    color: "#3b82f6", // Azul/Morado (Unidad 3)
    gradient: "from-blue-500 to-indigo-500",
    shadowColor: "rgba(59, 130, 246, 0.4)"
  }
];

export const MOCK_LESSON_CONTRIBUTIONS = [
  // Aportes de la Lección 1 (Introducción a la POO)
  {
    id: "lc1_1",
    lessonId: "lesson1",
    authorId: "std2", // Ana Paula
    authorName: "Ana Paula",
    authorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    title: "Analogía de la fábrica de autos",
    description: "Imagina que la clase es el plano de diseño de un automóvil. El objeto es el auto físico fabricado. El plano no rueda, pero describe detalladamente cómo funcionará el auto (métodos) y de qué color es (atributos).",
    mediaType: "text",
    mediaUrl: "",
    likes: 12,
    likedByUser: false,
    date: "2026-06-01",
    approved: true,
    parentId: null,
    x: -200,
    y: 120
  },
  {
    id: "lc1_2",
    lessonId: "lesson1",
    authorId: "std3", // Luis Torres
    authorName: "Luis Torres",
    authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    title: "Vídeo explicativo: Pensar en Objetos",
    description: "Excelente explicación visual sobre cómo pasar del pensamiento estructurado/procedural al pensamiento orientado a objetos.",
    mediaType: "video",
    mediaUrl: "https://www.youtube.com/watch?v=xp_O-226LqE",
    likes: 18,
    likedByUser: false,
    date: "2026-06-02",
    approved: true,
    parentId: null,
    x: 220,
    y: 150
  },
  {
    id: "lc1_3",
    lessonId: "lesson1",
    authorId: "std4", // Marta Gómez
    authorName: "Marta Gómez",
    authorAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80",
    title: "Diagrama: Pilares de la POO",
    description: "Esquema conceptual que muestra la relación entre Abstracción, Encapsulamiento, Herencia y Polimorfismo. Muy útil para el resumen.",
    mediaType: "image",
    mediaUrl: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&auto=format&fit=crop&q=80",
    likes: 24,
    likedByUser: true,
    date: "2026-06-02",
    approved: true,
    parentId: "lc1_1", // Conectado al aporte de Ana Paula
    x: -220,
    y: 300
  },
  {
    id: "lc1_4",
    lessonId: "lesson1",
    authorId: "std5", // Roberto Ruiz
    authorName: "Roberto Ruiz",
    authorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    title: "Audio: Explicación de paso de mensajes",
    description: "Audio corto de 3 minutos explicando por qué en POO pura los objetos no se llaman directamente, sino que se envían mensajes entre sí.",
    mediaType: "audio",
    mediaUrl: "https://actions.google.com/sounds/v1/ambient/morning_birds.ogg",
    likes: 7,
    likedByUser: false,
    date: "2026-06-03",
    approved: true,
    parentId: null,
    x: 0,
    y: -180
  },

  // Aportes de la Lección 2 (Clases y Objetos)
  {
    id: "lc2_1",
    lessonId: "lesson2",
    authorId: "std1", // Carlos Mendoza (Usuario actual)
    authorName: "Carlos Mendoza",
    authorAvatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80",
    title: "Código: Definición e Instancia básica en Java",
    description: "Definición de la clase Persona e instanciación de dos objetos distintos en memoria. Se muestra la diferencia en los estados internos.",
    mediaType: "text",
    mediaUrl: "",
    likes: 15,
    likedByUser: false,
    date: "2026-06-03",
    approved: true,
    parentId: null,
    x: -250,
    y: 100
  },
  {
    id: "lc2_2",
    lessonId: "lesson2",
    authorId: "std6", // Sofía Vega
    authorName: "Sofía Vega",
    authorAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
    title: "Gráfico de Objetos en Stack vs Heap",
    description: "Representación visual de cómo las variables de referencia viven en el Stack, pero los objetos en sí se reservan en el Heap.",
    mediaType: "image",
    mediaUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80",
    likes: 21,
    likedByUser: false,
    date: "2026-06-04",
    approved: true,
    parentId: "lc2_1",
    x: -150,
    y: 280
  },

  // Aportes de la Lección 3 (Encapsulamiento)
  {
    id: "lc3_1",
    lessonId: "lesson3",
    authorId: "std4", // Marta Gómez
    authorName: "Marta Gómez",
    authorAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80",
    title: "Ejemplo clásico de Cuenta Bancaria con validación",
    description: "Código Java de una clase CuentaBancaria con el atributo saldo privado. El método depositar() valida que el monto sea positivo, protegiendo las reglas de negocio.",
    mediaType: "text",
    mediaUrl: "",
    likes: 19,
    likedByUser: false,
    date: "2026-06-05",
    approved: true,
    parentId: null,
    x: 0,
    y: 200
  },
  {
    id: "lc3_2",
    lessonId: "lesson3",
    authorId: "std5", // Roberto Ruiz
    authorName: "Roberto Ruiz",
    authorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    title: "Enlace: Modificadores de acceso en Java",
    description: "Tabla detallada que compara public, protected, private y default (package-private). Muy útil de tener a mano.",
    mediaType: "link",
    mediaUrl: "https://docs.oracle.com/javase/tutorial/java/javaOO/accesscontrol.html",
    likes: 11,
    likedByUser: false,
    date: "2026-06-06",
    approved: true,
    parentId: "lc3_1",
    x: 220,
    y: 220
  }
];

