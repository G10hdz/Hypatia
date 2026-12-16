// EGAL-HARD · Área 2. Gestión de Proyectos Informáticos
window.QUESTIONS_PROYECTOS = [
  {
    id: "hpro-001",
    materia: "proyectos",
    tema: "cronograma",
    dificultad: 3,
    pregunta: "Un proyecto tiene dos rutas: A(2) + B(5) + D(3) y A(2) + C(4) + D(3). ¿Cuál es la duración del proyecto y la holgura de C?",
    opciones: [
      "9 días y holgura 0",
      "10 días y holgura 1",
      "10 días y holgura 0"
    ],
    correcta: 1,
    explicacion: "La ruta más larga es A+B+D = 10; la ruta con C suma 9. La duración es 10 y C tiene 1 día de holgura. C no está en la ruta crítica.",
    tip: "Duración = ruta más larga. Holgura = diferencia con la crítica."
  },
  {
    id: "hpro-002",
    materia: "proyectos",
    tema: "calculo",
    dificultad: 3,
    pregunta: "Una actividad tiene estimación optimista de 3 días, más probable de 5 y pesimista de 13. ¿Cuál es la duración esperada PERT?",
    opciones: [
      "5 días",
      "6 días",
      "7 días"
    ],
    correcta: 1,
    explicacion: "PERT = (O + 4M + P) / 6 = (3 + 20 + 13) / 6 = 36 / 6 = 6 días. El promedio simple daría 7, pero PERT pondera el escenario más probable.",
    tip: "PERT no es el promedio simple: pondera 4 veces el más probable."
  },
  {
    id: "hpro-003",
    materia: "proyectos",
    tema: "calidad",
    dificultad: 3,
    pregunta: "El proyecto tiene PV = 100, EV = 80 y AC = 90. ¿Qué indican CPI y SPI?",
    opciones: [
      "CPI = 0.89 y SPI = 0.80: sobrecosto y atraso",
      "CPI = 1.12 y SPI = 1.25: bajo costo y adelanto",
      "CPI = 0.80 y SPI = 0.89: sobrecosto y atraso"
    ],
    correcta: 0,
    explicacion: "CPI = EV/AC = 80/90 = 0.89 (gasta más de lo que avanza). SPI = EV/PV = 80/100 = 0.80 (avanza menos de lo planeado). Ambos menores a 1 son malos.",
    tip: "CPI = EV/AC. SPI = EV/PV. Menos de 1 = problema."
  },
  {
    id: "hpro-004",
    materia: "proyectos",
    tema: "riesgos",
    dificultad: 3,
    pregunta: "Un riesgo tiene probabilidad alta, impacto bajo y una mitigación barata. ¿Cuál es la mejor respuesta?",
    opciones: [
      "Evitarlo siempre, sin importar el costo",
      "Mitigarlo si el costo es menor que la pérdida esperada",
      "Aceptarlo siempre, porque el impacto es bajo"
    ],
    correcta: 1,
    explicacion: "La respuesta se decide comparando el costo de la mitigación con la exposición (probabilidad × impacto). Si mitigar cuesta menos que la pérdida esperada, conviene; si no, se acepta o se monitorea.",
    tip: "Riesgo = probabilidad × impacto. La mitigación también tiene costo."
  },
  {
    id: "hpro-005",
    materia: "proyectos",
    tema: "acta",
    dificultad: 3,
    pregunta: "Un directivo tiene alto poder para bloquear el proyecto, pero poco interés en el resultado. ¿Cómo debe gestionarse según poder-interés?",
    opciones: [
      "Gestionarlo de cerca con reuniones semanales",
      "Mantenerlo satisfecho con información periódica y escalamiento cuando haga falta",
      "Ignorarlo porque no participa"
    ],
    correcta: 1,
    explicacion: "Alto poder y bajo interés pide mantenerlo satisfecho: información suficiente para que no bloquee, sin saturarlo. Gestionar de cerca es para alto poder y alto interés.",
    tip: "Poder alto + interés bajo = mantener satisfecho."
  },
  {
    id: "hpro-006",
    materia: "proyectos",
    tema: "calidad",
    dificultad: 3,
    pregunta: "Un cambio aprobado aumenta el presupuesto y retrasa dos semanas la entrega. ¿Qué debe actualizarse primero?",
    opciones: [
      "Solo el cronograma, porque el costo ya estaba aprobado",
      "La línea base de alcance, cronograma y costo, y comunicar el cambio",
      "Nada, porque el cambio ya fue aprobado"
    ],
    correcta: 1,
    explicacion: "Aprobar un cambio sin actualizar la línea base deja el proyecto sin referencia para medir desempeño. Se actualizan las tres dimensiones afectadas y se comunica a los interesados.",
    tip: "Cambio aprobado = nueva línea base, no solo un correo."
  },
  {
    id: "hpro-007",
    materia: "proyectos",
    tema: "calidad",
    dificultad: 3,
    pregunta: "¿Cuál de estas actividades es un costo de prevención y no un costo de falla?",
    opciones: [
      "Reparar un defecto reportado por el cliente",
      "Capacitar al equipo y revisar el diseño antes de codificar",
      "Pagar una penalización por entrega tardía"
    ],
    correcta: 1,
    explicacion: "La prevención incluye capacitación, revisiones y estándares antes de producir. La reparación y las penalizaciones son costos de falla, que suelen ser mayores.",
    tip: "Prevenir es más barato que reparar."
  },
  {
    id: "hpro-008",
    materia: "proyectos",
    tema: "acta",
    dificultad: 3,
    pregunta: "El alcance está bien definido y el cliente quiere un precio cerrado. ¿Qué tipo de contrato conviene más al comprador?",
    opciones: [
      "Tiempo y materiales",
      "Precio fijo",
      "Por administración"
    ],
    correcta: 1,
    explicacion: "Con alcance estable, el precio fijo traslada el riesgo de sobrecosto al proveedor. Tiempo y materiales conviene cuando el alcance es incierto y cambia con frecuencia.",
    tip: "Alcance claro = precio fijo. Alcance incierto = T&M."
  },
  {
    id: "hpro-009",
    materia: "proyectos",
    tema: "acta",
    dificultad: 3,
    pregunta: "Dos ingenieros senior discrepan sobre la arquitectura y el equipo se detiene. ¿Cuál es la intervención más efectiva del director?",
    opciones: [
      "Elegir la opción del ingeniero con más antigüedad",
      "Facilitar una decisión con criterios explícitos y fecha límite",
      "Dejar que el equipo vote sin criterios"
    ],
    correcta: 1,
    explicacion: "El director debe destrabar con criterios: costo, riesgo, mantenibilidad, plazo. Una decisión por jerarquía o voto sin criterios no resuelve el desacuerdo técnico y puede repetirse.",
    tip: "Conflicto técnico = criterios + deadline, no autoridad ciega."
  },
  {
    id: "hpro-010",
    materia: "proyectos",
    tema: "cierre",
    dificultad: 3,
    pregunta: "La dirección cancela el proyecto a la mitad. ¿Qué debe hacer el director antes de cerrar?",
    opciones: [
      "Liberar al equipo de inmediato y no documentar nada",
      "Documentar el cierre, archivar entregables, liberar recursos y registrar lecciones",
      "Esperar a que el cliente pida formalmente el cierre"
    ],
    correcta: 1,
    explicacion: "Un proyecto cancelado también se cierra formalmente: se archiva lo producido, se liberan recursos, se notifica a interesados y se registran lecciones. No hacerlo deja obligaciones y conocimiento sin dueño.",
    tip: "Cancelado no es abandonado: cierre formal igual."
  }
];
