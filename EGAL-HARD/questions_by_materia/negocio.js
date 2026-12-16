// EGAL-HARD · Área 1. Necesidades Informáticas de una Organización
window.QUESTIONS_NEGOCIO = [
  {
    id: "hneg-001",
    materia: "negocio",
    tema: "canvas",
    dificultad: 3,
    pregunta: "Una plataforma tiene costos fijos altos de desarrollo y un costo marginal casi nulo por usuario adicional. El director pregunta qué bloque del Canvas explica que el margen mejore al crecer la base de usuarios.",
    opciones: [
      "Segmentos de clientes",
      "Estructura de costos",
      "Canales"
    ],
    correcta: 1,
    explicacion: "La estructura de costos muestra la proporción de costos fijos y variables. Si el costo marginal es casi nulo, cada usuario adicional reparte mejor el costo fijo y mejora el margen. Los segmentos y canales explican a quién y cómo, no la economía unitaria.",
    tip: "Margen que mejora con escala = estructura de costos, no ingresos."
  },
  {
    id: "hneg-002",
    materia: "negocio",
    tema: "foda",
    dificultad: 3,
    pregunta: "Una empresa tiene un equipo de seguridad reconocido (fortaleza) y enfrenta una nueva regulación de privacidad (amenaza). ¿Cuál es la estrategia FODA más coherente?",
    opciones: [
      "Usar la capacidad de seguridad para cumplir primero y diferenciarse después",
      "Contratar más personal sin cambiar procesos",
      "Ignorar la regulación hasta que haya una sanción"
    ],
    correcta: 0,
    explicacion: "La combinación fortaleza-amenaza (FA) busca defenderse de la amenaza con una capacidad existente. Usar el equipo de seguridad para cumplir la norma y convertir el cumplimiento en argumento comercial es la respuesta FA.",
    tip: "FA = fortaleza contra amenaza. No es FO, porque el foco no es crecer."
  },
  {
    id: "hneg-003",
    materia: "negocio",
    tema: "calculo",
    dificultad: 3,
    pregunta: "Un proyecto cuesta 480 mil pesos y ahorrará 30 mil pesos mensuales. La implementación tarda 3 meses antes de generar el primer ahorro. ¿En cuántos meses se recupera la inversión contando desde el inicio?",
    opciones: [
      "13 meses",
      "16 meses",
      "19 meses"
    ],
    correcta: 2,
    explicacion: "El payback del ahorro es 480/30 = 16 meses. Si los ahorros empiezan hasta el mes 3, la recuperación desde el inicio es 3 + 16 = 19 meses. Contar solo 16 ignora el periodo sin beneficios.",
    tip: "Payback desde el inicio = retraso + inversión/flujo mensual."
  },
  {
    id: "hneg-004",
    materia: "negocio",
    tema: "requerimientos",
    dificultad: 3,
    pregunta: "Ventas pide acceso sin restricciones para agilizar; Seguridad exige doble factor para todos. El analista no puede satisfacer ambos. ¿Cuál es el siguiente paso correcto?",
    opciones: [
      "Elegir la opción de Seguridad porque es la más restrictiva",
      "Documentar el conflicto, estimar impacto y escalarlo al patrocinador con opciones",
      "Implementar las dos y dejar que el usuario decida"
    ],
    correcta: 1,
    explicacion: "Un conflicto de requerimientos no se resuelve por preferencia técnica. Se documenta, se estima el impacto en riesgo, costo y experiencia, y se escala a quien tiene autoridad para priorizar.",
    tip: "Conflicto de negocio = decisión del patrocinador con evidencia."
  },
  {
    id: "hneg-005",
    materia: "negocio",
    tema: "requerimientos",
    dificultad: 3,
    pregunta: "Se exige disponibilidad de 99.99% y recuperación en menos de 5 minutos. ¿Qué tipo de requerimiento es y qué implica?",
    opciones: [
      "Funcional, porque describe una acción del sistema",
      "No funcional, porque impone disponibilidad y recuperación",
      "De alcance, porque define qué módulos se construyen"
    ],
    correcta: 1,
    explicacion: "Disponibilidad y tiempo de recuperación son atributos de calidad, por lo tanto, no funcionales. Un 99.99% implica arquitectura redundante y costo operativo, no una función adicional.",
    tip: "99.99% no es una función: es una restricción de calidad."
  },
  {
    id: "hneg-006",
    materia: "negocio",
    tema: "infraestructura",
    dificultad: 3,
    pregunta: "Una institución financiera necesita control del sistema operativo, cifrado propio y configuración de red a medida. ¿Qué modelo de nube es el más adecuado?",
    opciones: [
      "SaaS",
      "PaaS",
      "IaaS"
    ],
    correcta: 2,
    explicacion: "IaaS entrega infraestructura virtual y deja al cliente el control del sistema operativo, el cifrado y la red. SaaS y PaaS limitan ese control.",
    tip: "Control del SO y de la red = IaaS. Solo la app = SaaS."
  },
  {
    id: "hneg-007",
    materia: "negocio",
    tema: "calculo",
    dificultad: 3,
    pregunta: "Una oficina tendrá 25 videollamadas simultáneas a 3 Mbps cada una. Se requiere 30% de holgura para picos y overhead. ¿Qué enlace dedicado es el mínimo suficiente?",
    opciones: [
      "75 Mbps",
      "100 Mbps",
      "150 Mbps"
    ],
    correcta: 1,
    explicacion: "25 × 3 = 75 Mbps. Con 30% de holgura: 75 × 1.3 = 97.5 Mbps. El mínimo comercial que cubre eso es 100 Mbps; 75 no deja margen y 150 sobreaprovisiona.",
    tip: "Capacidad = demanda × (1 + holgura)."
  },
  {
    id: "hneg-008",
    materia: "negocio",
    tema: "causas",
    dificultad: 3,
    pregunta: "Después de un cambio, los errores aumentaron solo en una sucursal, aunque el cambio se aplicó a todas. ¿Cuál es la primera acción para aislar la causa?",
    opciones: [
      "Revertir el cambio en todas las sucursales de inmediato",
      "Estratificar los errores por sucursal, turno y volumen antes de concluir",
      "Preguntar cinco veces por qué falló el sistema"
    ],
    correcta: 1,
    explicacion: "Si el cambio fue global pero el efecto es local, hay una variable contextual. Estratificar por sucursal, turno y volumen aísla la condición que explica la diferencia antes de revertir o concluir.",
    tip: "Efecto local con cambio global = estratifica antes de culpar al cambio."
  },
  {
    id: "hneg-009",
    materia: "negocio",
    tema: "propuesta",
    dificultad: 3,
    pregunta: "El proveedor A es 15% más barato pero no ofrece SLA ni soporte fuera de horario. El proveedor B cuesta más y garantiza disponibilidad y soporte 24/7. ¿Qué criterio debe decidir?",
    opciones: [
      "El precio de lista, porque el presupuesto es fijo",
      "El costo total de propiedad y el riesgo operativo",
      "La antigüedad del proveedor"
    ],
    correcta: 1,
    explicacion: "El precio de lista ignora el costo de caídas, horas extra y riesgo reputacional. La decisión correcta compara TCO y exposición operativa, no solo la factura inicial.",
    tip: "Más barato hoy puede ser más caro con una caída."
  },
  {
    id: "hneg-010",
    materia: "negocio",
    tema: "propuesta",
    dificultad: 3,
    pregunta: "A mitad del proyecto, el cliente pide un reporte nuevo que no estaba en el alcance. ¿Cuál es el siguiente paso?",
    opciones: [
      "Agregarlo porque el cliente siempre tiene la razón",
      "Registrar la solicitud, evaluar impacto en alcance, tiempo y costo, y decidir",
      "Rechazarlo de inmediato porque no está en el contrato"
    ],
    correcta: 1,
    explicacion: "El control integrado de cambios exige registrar, evaluar y decidir con evidencia. Aceptar sin análisis produce scope creep; rechazar sin evaluar daña la relación.",
    tip: "Cambio fuera de alcance = solicitud formal + impacto."
  },
  {
    id: "hneg-011",
    materia: "negocio",
    tema: "evaluacion",
    dificultad: 3,
    pregunta: "El equipo reporta 50 mil descargas y 8 mil usuarios activos a 30 días. ¿Cuál es el mejor KPI para evaluar si el producto entrega valor?",
    opciones: [
      "Descargas acumuladas",
      "Usuarios activos a 30 días",
      "Número de seguidores en redes"
    ],
    correcta: 1,
    explicacion: "Las descargas miden adquisición, no uso. Los usuarios activos a 30 días miden retención y valor recurrente, que es lo que un KPI debe capturar.",
    tip: "Descarga = curiosidad. Activo a 30 días = valor."
  },
  {
    id: "hneg-012",
    materia: "negocio",
    tema: "factibilidad",
    dificultad: 3,
    pregunta: "Un proyecto tiene VPN positivo, pero su periodo de recuperación excede la política de la empresa. ¿Cuál es la decisión más defendible?",
    opciones: [
      "Rechazarlo automáticamente por la política",
      "Presentar VPN, payback y riesgo, y decidir con el patrocinador según la estrategia",
      "Aprobarlo porque el VPN es positivo"
    ],
    correcta: 1,
    explicacion: "La política es un criterio, no una sentencia automática. Un proyecto estratégico puede justificar un payback mayor; la decisión debe documentar ambos indicadores y el riesgo.",
    tip: "VPN y payback pueden contradecirse: decide con contexto, no con una sola cifra."
  }
];
