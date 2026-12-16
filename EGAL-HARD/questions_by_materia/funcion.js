// EGAL-HARD · Área 4. Función Informática
window.QUESTIONS_FUNCION = [
  {
    id: "hfun-001",
    materia: "funcion",
    tema: "calculo",
    dificultad: 3,
    pregunta: "Un activo vale 200 mil pesos y un incidente expondría 25% de su valor. La probabilidad anual de incidente es 0.2. ¿Cuál es la pérdida anual esperada (ALE)?",
    opciones: [
      "10 mil pesos",
      "50 mil pesos",
      "40 mil pesos"
    ],
    correcta: 0,
    explicacion: "SLE = 200,000 × 0.25 = 50,000. ALE = SLE × ARO = 50,000 × 0.2 = 10,000. El error común es reportar el SLE como ALE.",
    tip: "ALE = valor × exposición × frecuencia anual."
  },
  {
    id: "hfun-002",
    materia: "funcion",
    tema: "auditoria",
    dificultad: 3,
    pregunta: "Un hallazgo dice: 'No se probaron los respaldos'. Le falta el impacto potencial en el negocio. ¿Qué elemento del hallazgo está incompleto?",
    opciones: [
      "El criterio",
      "El efecto",
      "La condición"
    ],
    correcta: 1,
    explicacion: "La condición es lo encontrado; el criterio es la norma; la causa es por qué ocurrió; el efecto es el impacto. Si no se describe el impacto, falta el efecto.",
    tip: "Condición, criterio, causa y efecto: si falta el daño, falta el efecto."
  },
  {
    id: "hfun-003",
    materia: "funcion",
    tema: "gobierno",
    dificultad: 3,
    pregunta: "Un incidente mayor tumba el servicio de pagos. ¿Cuál es la primera prioridad según ITIL?",
    opciones: [
      "Investigar la causa raíz antes de restaurar",
      "Restaurar el servicio y después abrir el problema",
      "Documentar el incidente y esperar al comité"
    ],
    correcta: 1,
    explicacion: "La gestión de incidentes prioriza restaurar el servicio. La causa raíz se investiga después, en gestión de problemas, para evitar recurrencia.",
    tip: "Incidente = restaurar. Problema = causa raíz."
  },
  {
    id: "hfun-004",
    materia: "funcion",
    tema: "gobierno",
    dificultad: 3,
    pregunta: "El consejo quiere alinear la inversión de TI con los objetivos del negocio y evaluar riesgo y valor. ¿Qué marco responde mejor a esa pregunta?",
    opciones: [
      "ITIL",
      "COBIT",
      "Scrum"
    ],
    correcta: 1,
    explicacion: "COBIT es un marco de gobierno y gestión de TI orientado a valor, riesgo y alineación con el negocio. ITIL se enfoca en la gestión de servicios; Scrum, en la entrega de producto.",
    tip: "Consejo y alineación estratégica = COBIT. Operación de servicios = ITIL."
  },
  {
    id: "hfun-005",
    materia: "funcion",
    tema: "evaluacion",
    dificultad: 3,
    pregunta: "Se quiere medir la confiabilidad de un componente, no la velocidad con que se recupera. ¿Qué métrica es la más adecuada?",
    opciones: [
      "MTTR",
      "MTBF",
      "Tiempo de respuesta promedio"
    ],
    correcta: 1,
    explicacion: "MTBF (tiempo medio entre fallas) mide confiabilidad. MTTR mide la capacidad de recuperación. El tiempo de respuesta mide desempeño, no confiabilidad.",
    tip: "Confiabilidad = MTBF. Recuperación = MTTR."
  },
  {
    id: "hfun-006",
    materia: "funcion",
    tema: "seguridad",
    dificultad: 3,
    pregunta: "El negocio tolera perder como máximo 15 minutos de datos, pero puede estar caído hasta 4 horas. ¿Qué define el RPO y qué implica?",
    opciones: [
      "RPO = 4 horas; respaldos cada 4 horas",
      "RPO = 15 minutos; respaldos o replicación cada 15 minutos",
      "RPO = 15 minutos; recuperación en 15 minutos"
    ],
    correcta: 1,
    explicacion: "RPO es la pérdida máxima de datos aceptable; RTO es el tiempo máximo de caída. Si el RPO es 15 minutos, la frecuencia de respaldo o replicación debe ser al menos cada 15 minutos.",
    tip: "RPO = datos que puedo perder. RTO = tiempo que puedo estar caído."
  },
  {
    id: "hfun-007",
    materia: "funcion",
    tema: "seguridad",
    dificultad: 3,
    pregunta: "Para reducir fraude, una empresa separa a quien aprueba un pago de quien lo ejecuta. ¿Qué control aplica?",
    opciones: [
      "Mínimo privilegio",
      "Segregación de funciones",
      "Cifrado en reposo"
    ],
    correcta: 1,
    explicacion: "La segregación de funciones impide que una sola persona controle todo el proceso. El mínimo privilegio limita permisos, pero no separa responsabilidades incompatibles.",
    tip: "Aprobar y ejecutar no deben ser la misma persona."
  },
  {
    id: "hfun-008",
    materia: "funcion",
    tema: "riesgos",
    dificultad: 3,
    pregunta: "Una empresa decide dejar de ofrecer un servicio porque el riesgo residual es inaceptable. ¿Qué estrategia aplicó?",
    opciones: [
      "Transferir",
      "Evitar",
      "Aceptar"
    ],
    correcta: 1,
    explicacion: "Evitar elimina la actividad que genera el riesgo. Transferir lo pasa a un tercero, por ejemplo con un seguro; aceptar convive con él.",
    tip: "Dejar de hacer la actividad = evitar."
  },
  {
    id: "hfun-009",
    materia: "funcion",
    tema: "normas",
    dificultad: 3,
    pregunta: "¿Qué significa que una organización esté certificada en ISO/IEC 27001?",
    opciones: [
      "Que compró un producto de seguridad certificado",
      "Que implementó y mantiene un sistema de gestión de seguridad de la información auditado",
      "Que es inmune a incidentes de seguridad"
    ],
    correcta: 1,
    explicacion: "ISO 27001 certifica el sistema de gestión de seguridad de la información: políticas, riesgos, controles y mejora continua. No certifica un producto ni garantiza ausencia de incidentes.",
    tip: "27001 = sistema de gestión, no un firewall."
  },
  {
    id: "hfun-010",
    materia: "funcion",
    tema: "evaluacion",
    dificultad: 3,
    pregunta: "Al comparar nube contra centro de datos propio, ¿qué costo suele omitirse y cambia la decisión?",
    opciones: [
      "El costo mensual de cómputo",
      "Migración, capacitación y salida de datos (egress)",
      "El precio del hardware de respaldo"
    ],
    correcta: 1,
    explicacion: "El TCO debe incluir migración, capacitación, integración, seguridad y costos de salida. Comparar solo el cómputo mensual contra el hardware subestima el costo real de la nube.",
    tip: "TCO = todo el ciclo, incluido salir."
  }
];
