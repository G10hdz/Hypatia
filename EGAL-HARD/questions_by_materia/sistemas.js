// EGAL-HARD · Área 3. Implementación de Sistemas de Información
window.QUESTIONS_SISTEMAS = [
  {
    id: "hsis-001",
    materia: "sistemas",
    tema: "basedatos",
    dificultad: 3,
    pregunta: "Una tabla guarda varios teléfonos por cliente en una sola columna separada por comas. Al eliminar esa repetición y crear una tabla de teléfonos, ¿qué forma normal se alcanza primero?",
    opciones: [
      "Primera forma normal",
      "Segunda forma normal",
      "Tercera forma normal"
    ],
    correcta: 0,
    explicacion: "La primera forma normal exige valores atómicos y elimina grupos repetidos. La segunda y la tercera se aplican después, sobre dependencias parciales y transitivas.",
    tip: "1NF = atómico. 2NF = dependencia total. 3NF = sin transitivas."
  },
  {
    id: "hsis-002",
    materia: "sistemas",
    tema: "basedatos",
    dificultad: 3,
    pregunta: "Se quieren encontrar los pedidos que no tienen cliente asociado. ¿Qué consulta es correcta?",
    opciones: [
      "SELECT COUNT(*) FROM pedidos p LEFT JOIN clientes c ON p.cliente_id = c.id WHERE c.id IS NULL",
      "SELECT COUNT(*) FROM pedidos p INNER JOIN clientes c ON p.cliente_id = c.id",
      "SELECT COUNT(*) FROM clientes c LEFT JOIN pedidos p ON c.id = p.cliente_id"
    ],
    correcta: 0,
    explicacion: "LEFT JOIN conserva todos los pedidos; el filtro c.id IS NULL deja solo los que no encontraron cliente. INNER JOIN descarta los huérfanos y el tercer query cuenta clientes, no pedidos sin cliente.",
    tip: "Huérfanos = LEFT JOIN + IS NULL."
  },
  {
    id: "hsis-003",
    materia: "sistemas",
    tema: "basedatos",
    dificultad: 3,
    pregunta: "Una columna se usa en búsquedas frecuentes y tiene alta selectividad, pero la tabla recibe muchas escrituras. ¿Cuándo conviene crear un índice?",
    opciones: [
      "Siempre, porque los índices solo mejoran el rendimiento",
      "Cuando el beneficio en lecturas supera el costo en escrituras y espacio",
      "Nunca, porque las escrituras son más importantes"
    ],
    correcta: 1,
    explicacion: "Un índice acelera lecturas pero añade costo a cada escritura y ocupa espacio. La decisión se toma midiendo la mezcla de lectura/escritura y la ganancia real de la consulta.",
    tip: "Índice = acelera lectura, encarece escritura."
  },
  {
    id: "hsis-004",
    materia: "sistemas",
    tema: "estructuras",
    dificultad: 3,
    pregunta: "Se necesita una caché LRU con búsqueda, inserción y expulsión en O(1). ¿Qué combinación de estructuras lo logra?",
    opciones: [
      "Un arreglo ordenado y búsqueda binaria",
      "Una tabla hash y una lista doblemente enlazada",
      "Un árbol binario de búsqueda sin balancear"
    ],
    correcta: 1,
    explicacion: "La tabla hash da acceso O(1) al nodo; la lista doblemente enlazada mantiene el orden de uso y permite mover o expulsar en O(1). Un arreglo o un árbol no logran ambas operaciones en O(1).",
    tip: "LRU = hash + lista doble."
  },
  {
    id: "hsis-005",
    materia: "sistemas",
    tema: "programacion",
    dificultad: 3,
    pregunta: "Sea f(0)=0, f(1)=1 y f(n)=f(n-1)+f(n-2). ¿Cuánto vale f(5)?",
    opciones: [
      "3",
      "5",
      "8"
    ],
    correcta: 1,
    explicacion: "La sucesión es 0, 1, 1, 2, 3, 5. f(5)=5. El error común es empezar a contar en 1 y obtener 8.",
    tip: "Escribe la serie desde f(0), no desde f(1)."
  },
  {
    id: "hsis-006",
    materia: "sistemas",
    tema: "estructuras",
    dificultad: 3,
    pregunta: "Se ordena un arreglo de n elementos y luego se hacen m búsquedas binarias. ¿Cuál es la complejidad total dominante?",
    opciones: [
      "O(n + m)",
      "O(n log n + m log n)",
      "O(n² + m)"
    ],
    correcta: 1,
    explicacion: "Ordenar cuesta O(n log n); cada búsqueda binaria cuesta O(log n), y m búsquedas cuestan O(m log n). La suma es O(n log n + m log n).",
    tip: "Ordenar una vez + buscar m veces = n log n + m log n."
  },
  {
    id: "hsis-007",
    materia: "sistemas",
    tema: "sdlc",
    dificultad: 3,
    pregunta: "Un sistema regulado tiene requisitos estables, auditorías y poca tolerancia a cambios. ¿Qué modelo de ciclo de vida es más adecuado?",
    opciones: [
      "Scrum con sprints de dos semanas",
      "Cascada o V, con documentación y validación por fase",
      "Prototipado evolutivo sin documentación"
    ],
    correcta: 1,
    explicacion: "Con requisitos estables y evidencia documental obligatoria, un modelo secuencial con validación por fase reduce riesgo regulatorio. Scrum puede usarse, pero exige controles adicionales de documentación.",
    tip: "Regulación + requisitos estables = secuencial documentado."
  },
  {
    id: "hsis-008",
    materia: "sistemas",
    tema: "pruebas",
    dificultad: 3,
    pregunta: "Se quiere verificar que la API y la base de datos intercambian correctamente los datos y respetan el contrato. ¿Qué prueba es la más adecuada?",
    opciones: [
      "Unitaria de la función de cálculo",
      "De integración entre API y base de datos",
      "De usabilidad con usuarios finales"
    ],
    correcta: 1,
    explicacion: "La prueba de integración verifica la interacción y el contrato entre componentes. La unitaria aísla una función; la de usabilidad evalúa la experiencia, no el contrato.",
    tip: "Dos componentes que se hablan = integración."
  },
  {
    id: "hsis-009",
    materia: "sistemas",
    tema: "basedatos",
    dificultad: 3,
    pregunta: "Una transacción lee datos que otra transacción aún no confirma. ¿Qué fenómeno es y qué nivel de aislamiento lo evita como mínimo?",
    opciones: [
      "Lectura sucia; se evita con Read Committed",
      "Lectura fantasma; se evita con Read Uncommitted",
      "Lectura no repetible; se evita con Serializable"
    ],
    correcta: 0,
    explicacion: "Leer datos no confirmados es una lectura sucia (dirty read). Read Committed impide ver cambios no confirmados. Serializable evita además lecturas fantasma, pero es un nivel más estricto.",
    tip: "Dirty read = datos sin commit. Read Committed lo bloquea."
  },
  {
    id: "hsis-010",
    materia: "sistemas",
    tema: "sdlc",
    dificultad: 3,
    pregunta: "Un equipo pequeño construye un producto nuevo con dominio poco claro y muchas hipótesis por validar. ¿Qué arquitectura inicial es más razonable?",
    opciones: [
      "Microservicios desde el día uno",
      "Un monolito modular con límites claros",
      "Una arquitectura de eventos distribuida"
    ],
    correcta: 1,
    explicacion: "Con dominio incierto y equipo pequeño, un monolito modular reduce costo operativo y permite cambiar límites. Los microservicios añaden complejidad distribuida que no se justifica todavía.",
    tip: "Dominio incierto + equipo chico = monolito modular."
  },
  {
    id: "hsis-011",
    materia: "sistemas",
    tema: "pruebas",
    dificultad: 3,
    pregunta: "Producción tiene un bug crítico y la rama de desarrollo ya divergió. ¿Cuál es la práctica más segura?",
    opciones: [
      "Hacer el fix en develop y desplegar todo develop",
      "Crear una rama desde el tag de producción, corregir, desplegar y fusionar de vuelta",
      "Editar directo en el servidor de producción"
    ],
    correcta: 1,
    explicacion: "El hotfix debe partir del código que está en producción para no arrastrar cambios no probados. Después se fusiona a develop para que la corrección no se pierda.",
    tip: "Hotfix = desde el tag de producción, no desde develop."
  },
  {
    id: "hsis-012",
    materia: "sistemas",
    tema: "seguridad",
    dificultad: 3,
    pregunta: "Una aplicación construye consultas concatenando la entrada del usuario. ¿Cuál es la corrección más efectiva contra inyección SQL?",
    opciones: [
      "Escapar comillas y caracteres especiales",
      "Usar consultas parametrizadas o preparadas",
      "Ocultar los mensajes de error"
    ],
    correcta: 1,
    explicacion: "Las consultas parametrizadas separan código y datos, por lo que la entrada no se interpreta como SQL. Escapar ayuda pero es frágil; ocultar errores no elimina la vulnerabilidad.",
    tip: "Inyección SQL = separar datos de código con parámetros."
  }
];
