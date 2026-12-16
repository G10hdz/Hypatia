// EGAL-INFO · Área 2. Gestión de Proyectos Informáticos
window.QUESTIONS_PROYECTOS = [
  {
    id: "egal-pro-001",
    materia: "proyectos",
    tema: "acta",
    dificultad: 1,
    pregunta: "Antes de iniciar el proyecto, la dirección autoriza formalmente su existencia, nombra al director y fija el objetivo de alto nivel. ¿Qué documento se emite?",
    opciones: [
      "Acta de constitución del proyecto",
      "Plan de pruebas",
      "Matriz de trazabilidad"
    ],
    correcta: 0,
    explicacion: "El acta de constitución autoriza el proyecto, identifica al director y establece el propósito. Sin ella, el proyecto no tiene mandato formal.",
    tip: "Acta = mandato. Plan = cómo. EDT = qué."
  },
  {
    id: "egal-pro-002",
    materia: "proyectos",
    tema: "acta",
    dificultad: 2,
    pregunta: "Un directivo tiene alto poder para bloquear el proyecto y alto interés en su resultado. Según la matriz poder-interés, ¿cómo debe gestionarse?",
    opciones: [
      "Solo informarle al final",
      "Gestionarlo de cerca",
      "Ignorarlo si no participa en el equipo"
    ],
    correcta: 1,
    explicacion: "Alto poder y alto interés exige gestión cercana: involucramiento, comunicación frecuente y atención a sus expectativas.",
    tip: "Poder alto + interés alto = gestionar de cerca."
  },
  {
    id: "egal-pro-003",
    materia: "proyectos",
    tema: "alcance",
    dificultad: 1,
    pregunta: "El equipo descompone el proyecto en entregables y luego en paquetes de trabajo. ¿Qué herramienta está construyendo?",
    opciones: [
      "La estructura de desglose del trabajo (EDT/WBS)",
      "El diagrama de red",
      "La matriz de riesgos"
    ],
    correcta: 0,
    explicacion: "La EDT descompone el alcance en entregables y paquetes de trabajo. Es jerárquica y orientada a resultados, no a tareas sueltas.",
    tip: "EDT = entregables. Cronograma = tiempo. Red = dependencias."
  },
  {
    id: "egal-pro-004",
    materia: "proyectos",
    tema: "alcance",
    dificultad: 2,
    pregunta: "En la EDT, ¿qué es un paquete de trabajo?",
    opciones: [
      "El nivel más bajo de descomposición, que puede estimarse y asignarse",
      "La tarea más costosa del proyecto",
      "El documento que autoriza el proyecto"
    ],
    correcta: 0,
    explicacion: "El paquete de trabajo es el nivel más bajo de la EDT; se puede estimar en costo y duración, y asignar a una persona o equipo.",
    tip: "Paquete de trabajo = estimable y asignable."
  },
  {
    id: "egal-pro-005",
    materia: "proyectos",
    tema: "cronograma",
    dificultad: 2,
    pregunta: "La tarea de pruebas no puede comenzar hasta que termine la de desarrollo. ¿Qué tipo de dependencia es?",
    opciones: [
      "Fin a inicio",
      "Inicio a inicio",
      "Fin a fin"
    ],
    correcta: 0,
    explicacion: "La dependencia fin-inicio indica que el predecesor debe terminar antes de que el sucesor inicie. Es la más común en proyectos de software.",
    tip: "Fin-inicio = termina uno, empieza el otro."
  },
  {
    id: "egal-pro-006",
    materia: "proyectos",
    tema: "cronograma",
    dificultad: 2,
    pregunta: "Para estimar una actividad se usan tres escenarios: optimista 4 días, más probable 6 y pesimista 14. ¿Qué fórmula PERT da la duración esperada?",
    opciones: [
      "(4 + 6 + 14) / 3 = 8",
      "(4 + 4(6) + 14) / 6 = 7",
      "(4 + 14) / 2 = 9"
    ],
    correcta: 1,
    explicacion: "PERT pondera el escenario más probable: (O + 4M + P) / 6. Con 4, 6 y 14 da (4 + 24 + 14) / 6 = 7 días.",
    tip: "PERT = (optimista + 4 × probable + pesimista) / 6."
  },
  {
    id: "egal-pro-007",
    materia: "proyectos",
    tema: "cronograma",
    dificultad: 2,
    pregunta: "En un diagrama de red, la ruta crítica es la secuencia de actividades con:",
    opciones: [
      "Mayor costo acumulado",
      "Holgura cero",
      "Mayor número de recursos"
    ],
    correcta: 1,
    explicacion: "La ruta crítica tiene holgura total cero: cualquier retraso en sus actividades retrasa la fecha de fin del proyecto.",
    tip: "Ruta crítica = holgura cero = no se puede retrasar."
  },
  {
    id: "egal-pro-008",
    materia: "proyectos",
    tema: "cronograma",
    dificultad: 3,
    pregunta: "Un proyecto tiene dos rutas: A(3) + B(4) + C(2) y A(3) + D(5) + E(3). ¿Cuál es la duración mínima del proyecto?",
    opciones: [
      "9 días",
      "11 días",
      "12 días"
    ],
    correcta: 1,
    explicacion: "La ruta más larga determina la duración: A + D + E = 3 + 5 + 3 = 11 días. La otra ruta suma 9 y tiene holgura.",
    tip: "La duración del proyecto es la ruta más larga, no la suma de todas."
  },
  {
    id: "egal-pro-009",
    materia: "proyectos",
    tema: "cronograma",
    dificultad: 2,
    pregunta: "Para estimar un módulo nuevo, el equipo usa los datos de un proyecto similar del año pasado. ¿Qué técnica de estimación aplica?",
    opciones: [
      "Estimación análoga",
      "Estimación paramétrica",
      "Estimación por juicio de expertos sin datos"
    ],
    correcta: 0,
    explicacion: "La estimación análoga usa datos de proyectos similares previos. La paramétrica usa una relación estadística, por ejemplo costo por punto de función.",
    tip: "Análoga = proyecto parecido. Paramétrica = fórmula con datos."
  },
  {
    id: "egal-pro-010",
    materia: "proyectos",
    tema: "riesgos",
    dificultad: 3,
    pregunta: "El presupuesto incluye un monto para riesgos identificados, como la rotación de un proveedor. ¿Qué reserva es?",
    opciones: [
      "Reserva de contingencia",
      "Reserva de gestión",
      "Costo directo del proyecto"
    ],
    correcta: 0,
    explicacion: "La reserva de contingencia cubre riesgos conocidos e identificados. La reserva de gestión cubre riesgos desconocidos y la administra la dirección.",
    tip: "Conocido = contingencia. Desconocido = gestión."
  },
  {
    id: "egal-pro-011",
    materia: "proyectos",
    tema: "riesgos",
    dificultad: 2,
    pregunta: "Un riesgo tiene probabilidad alta e impacto alto. ¿Cuál es la prioridad de atención?",
    opciones: [
      "Baja, porque ya se identificó",
      "Alta, porque su exposición es crítica",
      "Media, porque depende del proveedor"
    ],
    correcta: 1,
    explicacion: "La exposición al riesgo combina probabilidad e impacto. Alta probabilidad y alto impacto exigen respuesta prioritaria: evitar, mitigar o transferir.",
    tip: "Matriz de riesgos: probabilidad × impacto."
  },
  {
    id: "egal-pro-012",
    materia: "proyectos",
    tema: "riesgos",
    dificultad: 2,
    pregunta: "Para protegerse de una caída del servidor, la empresa contrata un seguro. ¿Qué estrategia de respuesta al riesgo aplica?",
    opciones: [
      "Mitigar",
      "Transferir",
      "Aceptar"
    ],
    correcta: 1,
    explicacion: "Transferir traslada el impacto financiero a un tercero, por ejemplo una aseguradora. Mitigar reduce la probabilidad o el impacto; aceptar no toma acción hasta que ocurra.",
    tip: "Seguro = transferir. Plan de respaldo = mitigar. Aceptar = asumir."
  },
  {
    id: "egal-pro-013",
    materia: "proyectos",
    tema: "riesgos",
    dificultad: 2,
    pregunta: "El equipo decide no tomar acciones sobre un riesgo menor y monitorearlo. ¿Qué estrategia aplica?",
    opciones: [
      "Evitar",
      "Aceptar",
      "Escalar"
    ],
    correcta: 1,
    explicacion: "Aceptar es reconocer el riesgo y no actuar, o crear una reserva. Es válido para riesgos de baja exposición.",
    tip: "Aceptar = convivir con el riesgo y monitorearlo."
  },
  {
    id: "egal-pro-014",
    materia: "proyectos",
    tema: "calidad",
    dificultad: 2,
    pregunta: "El equipo define estándares, revisiones de código y criterios de aceptación antes de construir. ¿Qué actividad realiza?",
    opciones: [
      "Control de calidad",
      "Aseguramiento de la calidad",
      "Cierre del proyecto"
    ],
    correcta: 1,
    explicacion: "El aseguramiento de la calidad previene defectos mediante procesos y estándares. El control de calidad inspecciona el producto terminado.",
    tip: "Aseguramiento = prevenir. Control = detectar."
  },
  {
    id: "egal-pro-015",
    materia: "proyectos",
    tema: "calidad",
    dificultad: 2,
    pregunta: "Se mide el porcentaje de defectos por release y el tiempo medio de corrección. ¿Qué se está usando?",
    opciones: [
      "Métricas de calidad",
      "Reservas de contingencia",
      "Diagramas de red"
    ],
    correcta: 0,
    explicacion: "Las métricas de calidad cuantifican el desempeño del producto o proceso: defectos, tiempo de corrección, cobertura de pruebas.",
    tip: "Si se mide para mejorar, es métrica de calidad."
  },
  {
    id: "egal-pro-016",
    materia: "proyectos",
    tema: "calidad",
    dificultad: 3,
    pregunta: "El cliente pide un cambio a mitad del proyecto. ¿Qué proceso debe activarse primero?",
    opciones: [
      "Control integrado de cambios",
      "Cierre administrativo",
      "Gestión de adquisiciones"
    ],
    correcta: 0,
    explicacion: "El control integrado de cambios evalúa el impacto del cambio en alcance, tiempo, costo y calidad, y decide si se aprueba, rechaza o difiere.",
    tip: "Cambio = evaluar impacto antes de aceptar."
  },
  {
    id: "egal-pro-017",
    materia: "proyectos",
    tema: "calidad",
    dificultad: 3,
    pregunta: "El CPI del proyecto es 0.85. ¿Qué indica?",
    opciones: [
      "El proyecto está adelantado en cronograma",
      "El proyecto está gastando más de lo presupuestado",
      "El proyecto tiene más alcance del planeado"
    ],
    correcta: 1,
    explicacion: "El CPI (costo del desempeño) menor a 1 indica sobrecosto: por cada peso presupuestado se está gastando más. El SPI mide el cronograma.",
    tip: "CPI < 1 = sobrecosto. SPI < 1 = atraso."
  },
  {
    id: "egal-pro-018",
    materia: "proyectos",
    tema: "acta",
    dificultad: 2,
    pregunta: "El director del proyecto asigna tareas, resuelve conflictos y mantiene al equipo enfocado. ¿En qué grupo de procesos está?",
    opciones: [
      "Inicio",
      "Ejecución",
      "Cierre"
    ],
    correcta: 1,
    explicacion: "La ejecución incluye dirigir y gestionar el trabajo del proyecto, desarrollar al equipo y gestionar la comunicación e interesados.",
    tip: "Inicio autoriza, planeación define, ejecución hace, control mide, cierre acepta."
  },
  {
    id: "egal-pro-019",
    materia: "proyectos",
    tema: "cierre",
    dificultad: 2,
    pregunta: "El cliente firma la aceptación formal de los entregables y se archivan los documentos. ¿Qué fase se está cerrando?",
    opciones: [
      "El cierre del proyecto o fase",
      "La planeación de riesgos",
      "La ejecución del cronograma"
    ],
    correcta: 0,
    explicacion: "El cierre incluye aceptación formal, archivo de documentos, liberación de recursos y lecciones aprendidas.",
    tip: "Cierre = aceptación + archivo + lecciones."
  },
  {
    id: "egal-pro-020",
    materia: "proyectos",
    tema: "cierre",
    dificultad: 1,
    pregunta: "Al terminar, el equipo documenta qué funcionó, qué falló y qué haría distinto. ¿Qué entregable produce?",
    opciones: [
      "Lecciones aprendidas",
      "Acta de constitución",
      "Matriz de trazabilidad"
    ],
    correcta: 0,
    explicacion: "Las lecciones aprendidas registran conocimiento para futuros proyectos y forman parte del cierre.",
    tip: "Lecciones aprendidas = memoria del proyecto."
  }
];
