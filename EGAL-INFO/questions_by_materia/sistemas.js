// EGAL-INFO · Área 3. Implementación de Sistemas de Información
window.QUESTIONS_SISTEMAS = [
  {
    id: "egal-sis-001",
    materia: "sistemas",
    tema: "sdlc",
    dificultad: 1,
    pregunta: "¿Cuál es el orden correcto de las fases del ciclo de vida clásico de desarrollo?",
    opciones: [
      "Análisis, diseño, implementación, pruebas, mantenimiento",
      "Diseño, análisis, pruebas, implementación, mantenimiento",
      "Implementación, análisis, diseño, mantenimiento, pruebas"
    ],
    correcta: 0,
    explicacion: "El ciclo clásico parte del análisis de requerimientos, sigue con el diseño, la implementación, las pruebas y el mantenimiento.",
    tip: "Primero entender, luego diseñar, después construir y probar."
  },
  {
    id: "egal-sis-002",
    materia: "sistemas",
    tema: "sdlc",
    dificultad: 2,
    pregunta: "Un proyecto tiene requisitos estables, contrato de precio fijo y cambios muy costosos. ¿Qué modelo de desarrollo es más adecuado?",
    opciones: [
      "Cascada",
      "Scrum",
      "Prototipado evolutivo"
    ],
    correcta: 0,
    explicacion: "Cascada funciona cuando los requisitos están bien definidos y los cambios son limitados. Scrum y el prototipado manejan mejor la incertidumbre.",
    tip: "Requisitos estables + cambios caros = cascada."
  },
  {
    id: "egal-sis-003",
    materia: "sistemas",
    tema: "sdlc",
    dificultad: 2,
    pregunta: "El analista entrevista a los usuarios, revisa documentos y modela el proceso actual. ¿En qué fase está?",
    opciones: [
      "Análisis de requerimientos",
      "Mantenimiento correctivo",
      "Pruebas de regresión"
    ],
    correcta: 0,
    explicacion: "El análisis de requerimientos levanta, depura y documenta las necesidades del negocio antes de diseñar la solución.",
    tip: "Si todavía estás entendiendo el problema, es análisis."
  },
  {
    id: "egal-sis-004",
    materia: "sistemas",
    tema: "sdlc",
    dificultad: 2,
    pregunta: "El equipo define que el sistema tendrá un módulo web, una API y una base de datos, y cómo se comunican. ¿Qué está haciendo?",
    opciones: [
      "Diseño arquitectónico",
      "Pruebas unitarias",
      "Capacitación de usuarios"
    ],
    correcta: 0,
    explicacion: "El diseño arquitectónico define componentes, responsabilidades y sus interacciones. Las pruebas y la capacitación vienen después.",
    tip: "Arquitectura = componentes y conexiones."
  },
  {
    id: "egal-sis-005",
    materia: "sistemas",
    tema: "pruebas",
    dificultad: 1,
    pregunta: "Se prueba una función de cálculo de impuestos de forma aislada, con datos controlados. ¿Qué tipo de prueba es?",
    opciones: [
      "Unitaria",
      "De integración",
      "De aceptación"
    ],
    correcta: 0,
    explicacion: "La prueba unitaria verifica una unidad pequeña de código de forma aislada. La de integración prueba la interacción entre módulos.",
    tip: "Unitaria = una pieza. Integración = varias piezas."
  },
  {
    id: "egal-sis-006",
    materia: "sistemas",
    tema: "pruebas",
    dificultad: 2,
    pregunta: "Después de corregir un defecto, el equipo vuelve a ejecutar las pruebas anteriores para confirmar que nada se rompió. ¿Qué prueba aplica?",
    opciones: [
      "Prueba de regresión",
      "Prueba de carga",
      "Prueba de usabilidad"
    ],
    correcta: 0,
    explicacion: "La prueba de regresión verifica que un cambio no haya introducido fallos en funcionalidad que ya funcionaba.",
    tip: "Regresión = lo viejo sigue funcionando."
  },
  {
    id: "egal-sis-007",
    materia: "sistemas",
    tema: "agile",
    dificultad: 1,
    pregunta: "En Scrum, ¿quién es responsable de maximizar el valor del producto y ordenar el product backlog?",
    opciones: [
      "El Scrum Master",
      "El Product Owner",
      "El equipo de desarrollo"
    ],
    correcta: 1,
    explicacion: "El Product Owner representa al negocio, prioriza el backlog y define el valor. El Scrum Master facilita el proceso; el equipo construye.",
    tip: "Product Owner = qué y por qué. Scrum Master = cómo fluye. Equipo = cómo se construye."
  },
  {
    id: "egal-sis-008",
    materia: "sistemas",
    tema: "agile",
    dificultad: 2,
    pregunta: "Al final del sprint, el equipo muestra el incremento terminado a los interesados y recibe retroalimentación. ¿Qué evento es?",
    opciones: [
      "Sprint review",
      "Sprint retrospective",
      "Daily standup"
    ],
    correcta: 0,
    explicacion: "La sprint review inspecciona el incremento con los interesados. La retrospectiva revisa el proceso interno del equipo.",
    tip: "Review = producto. Retro = proceso."
  },
  {
    id: "egal-sis-009",
    materia: "sistemas",
    tema: "agile",
    dificultad: 2,
    pregunta: "¿Qué es el product backlog?",
    opciones: [
      "La lista priorizada de todo lo que podría necesitar el producto",
      "El calendario de reuniones del equipo",
      "El registro de defectos cerrados"
    ],
    correcta: 0,
    explicacion: "El product backlog es una lista ordenada y dinámica de funcionalidades, mejoras y correcciones que aportan valor al producto.",
    tip: "Backlog = lista viva y priorizada."
  },
  {
    id: "egal-sis-010",
    materia: "sistemas",
    tema: "programacion",
    dificultad: 2,
    pregunta: "¿Qué hace un compilador?",
    opciones: [
      "Traduce el código fuente a código objeto o ejecutable",
      "Ejecuta el código línea por línea sin traducirlo",
      "Administra las conexiones a la base de datos"
    ],
    correcta: 0,
    explicacion: "El compilador traduce el código fuente a otro lenguaje, normalmente código objeto, que luego se enlaza. Un intérprete ejecuta sin generar un ejecutable.",
    tip: "Compilar = traducir. Enlazar = unir. Ejecutar = correr."
  },
  {
    id: "egal-sis-011",
    materia: "sistemas",
    tema: "programacion",
    dificultad: 2,
    pregunta: "Después de compilar varios módulos, el equipo los une con las librerías necesarias para producir el ejecutable. ¿Qué etapa es?",
    opciones: [
      "Enlace (linking)",
      "Compilación",
      "Depuración"
    ],
    correcta: 0,
    explicacion: "El enlace resuelve referencias entre módulos y librerías y genera el ejecutable. La compilación traduce cada módulo por separado.",
    tip: "Compilar por partes, enlazar al final."
  },
  {
    id: "egal-sis-012",
    materia: "sistemas",
    tema: "programacion",
    dificultad: 2,
    pregunta: "Una función se llama a sí misma con un caso base para terminar. ¿Qué técnica usa?",
    opciones: [
      "Recursión",
      "Iteración con while",
      "Polimorfismo"
    ],
    correcta: 0,
    explicacion: "La recursión resuelve un problema llamándose a sí misma con una entrada más pequeña y un caso base que detiene la cadena.",
    tip: "Recursión = caso base + llamada a sí misma."
  },
  {
    id: "egal-sis-013",
    materia: "sistemas",
    tema: "estructuras",
    dificultad: 2,
    pregunta: "Se necesita acceso por índice en tiempo constante y el tamaño es conocido. ¿Qué estructura es la más adecuada?",
    opciones: [
      "Arreglo",
      "Lista enlazada simple",
      "Árbol binario de búsqueda"
    ],
    correcta: 0,
    explicacion: "El arreglo permite acceso directo por índice en O(1). La lista enlazada requiere recorrer nodos; el árbol, seguir una ruta.",
    tip: "Índice O(1) = arreglo."
  },
  {
    id: "egal-sis-014",
    materia: "sistemas",
    tema: "estructuras",
    dificultad: 1,
    pregunta: "Una estructura permite insertar y retirar solo por el mismo extremo, con comportamiento LIFO. ¿Qué estructura es?",
    opciones: [
      "Pila",
      "Cola",
      "Lista circular"
    ],
    correcta: 0,
    explicacion: "La pila es LIFO: el último en entrar es el primero en salir. La cola es FIFO.",
    tip: "Pila = LIFO. Cola = FIFO."
  },
  {
    id: "egal-sis-015",
    materia: "sistemas",
    tema: "estructuras",
    dificultad: 1,
    pregunta: "Un sistema de impresión debe atender primero el trabajo que llegó primero. ¿Qué estructura modela ese comportamiento?",
    opciones: [
      "Cola",
      "Pila",
      "Árbol AVL"
    ],
    correcta: 0,
    explicacion: "La cola es FIFO: el primero en llegar es el primero en salir. Es la estructura natural para una fila de trabajos.",
    tip: "Fila de impresión = cola."
  },
  {
    id: "egal-sis-016",
    materia: "sistemas",
    tema: "estructuras",
    dificultad: 2,
    pregunta: "En un árbol binario de búsqueda, ¿dónde se colocan los valores menores que la raíz?",
    opciones: [
      "En el subárbol izquierdo",
      "En el subárbol derecho",
      "En cualquier hoja"
    ],
    correcta: 0,
    explicacion: "La propiedad del BST es: menores a la izquierda, mayores a la derecha. Eso permite búsquedas en O(log n) si el árbol está balanceado.",
    tip: "BST: izquierda menor, derecha mayor."
  },
  {
    id: "egal-sis-017",
    materia: "sistemas",
    tema: "estructuras",
    dificultad: 3,
    pregunta: "¿Cuál es la complejidad temporal de la búsqueda binaria en un arreglo ordenado?",
    opciones: [
      "O(n)",
      "O(log n)",
      "O(n log n)"
    ],
    correcta: 1,
    explicacion: "La búsqueda binaria divide el espacio a la mitad en cada paso, por lo que su complejidad es logarítmica.",
    tip: "Dividir a la mitad = O(log n)."
  },
  {
    id: "egal-sis-018",
    materia: "sistemas",
    tema: "basedatos",
    dificultad: 1,
    pregunta: "¿Qué hace una clave primaria en una tabla relacional?",
    opciones: [
      "Identifica de forma única cada fila",
      "Permite valores nulos en cualquier columna",
      "Guarda la contraseña del usuario"
    ],
    correcta: 0,
    explicacion: "La clave primaria identifica unívocamente cada fila y no admite valores nulos. La clave foránea referencia la clave primaria de otra tabla.",
    tip: "PK = identidad. FK = referencia."
  },
  {
    id: "egal-sis-019",
    materia: "sistemas",
    tema: "basedatos",
    dificultad: 3,
    pregunta: "Una tabla tiene una clave primaria compuesta y un atributo que depende solo de parte de esa clave. ¿Qué forma normal se viola?",
    opciones: [
      "Primera forma normal",
      "Segunda forma normal",
      "Tercera forma normal"
    ],
    correcta: 1,
    explicacion: "La segunda forma normal exige que todos los atributos no clave dependan de la clave primaria completa, no de una parte.",
    tip: "2NF = dependencia total de la clave. 3NF = sin dependencias transitivas."
  },
  {
    id: "egal-sis-020",
    materia: "sistemas",
    tema: "basedatos",
    dificultad: 2,
    pregunta: "Se necesita listar clientes junto con sus pedidos, relacionando ambas tablas por el identificador del cliente. ¿Qué operación SQL se usa?",
    opciones: [
      "JOIN",
      "GROUP BY",
      "ORDER BY"
    ],
    correcta: 0,
    explicacion: "JOIN combina filas de dos tablas según una condición de relación, normalmente la clave foránea. GROUP BY agrupa; ORDER BY ordena.",
    tip: "Combinar tablas = JOIN."
  },
  {
    id: "egal-sis-021",
    materia: "sistemas",
    tema: "basedatos",
    dificultad: 3,
    pregunta: "Una transferencia bancaria descuenta de una cuenta y abona en otra. Si falla el abono, no debe quedar el descuento. ¿Qué propiedad ACID lo garantiza?",
    opciones: [
      "Atomicidad",
      "Consistencia",
      "Durabilidad"
    ],
    correcta: 0,
    explicacion: "La atomicidad asegura que la transacción se ejecute completa o no se ejecute. La consistencia preserva reglas; la durabilidad conserva lo confirmado.",
    tip: "Atomicidad = todo o nada."
  },
  {
    id: "egal-sis-022",
    materia: "sistemas",
    tema: "pruebas",
    dificultad: 2,
    pregunta: "El equipo necesita revertir un cambio, comparar versiones y trabajar en paralelo sin pisarse. ¿Qué práctica debe usar?",
    opciones: [
      "Control de versiones",
      "Respaldo manual en carpetas",
      "Enviar el código por correo"
    ],
    correcta: 0,
    explicacion: "El control de versiones registra cambios, permite revertir y facilita el trabajo paralelo mediante ramas y fusiones.",
    tip: "Revertir + comparar + ramas = control de versiones."
  }
];
