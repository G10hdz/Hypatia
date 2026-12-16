// Forward module config — engine lo lee via window.HYPATIA_MODULE
window.HYPATIA_MODULE = {
  id: "forward",
  storagePrefix: "forward.",
  simulacroMinutes: 30,
  simulacroTimeLabel: "30min",
  examTotal: 25,
  targetScore: 20,
  subjects: ["adaptabilidad", "resolucion", "comunicacion", "relaciones", "digital-ia"],
  distribution: {
    adaptabilidad: 5,
    resolucion: 5,
    comunicacion: 5,
    relaciones: 5,
    "digital-ia": 5
  },
  labels: {
    adaptabilidad: "Adaptabilidad y Resiliencia",
    resolucion: "Resolución de Problemas",
    comunicacion: "Comunicación de Impacto",
    relaciones: "Relaciones y Bienestar",
    "digital-ia": "Digital y IA Esenciales"
  },
  temaTypes: {
    "mindsets": { type: "Marco", class: "type-concepto" },
    "habitos": { type: "Práctica", class: "type-aplicacion" },
    "intenciones": { type: "Marco", class: "type-concepto" },
    "definicion": { type: "Método", class: "type-analisis" },
    "estructura": { type: "Método", class: "type-analisis" },
    "sintesis": { type: "Método", class: "type-analisis" },
    "empatia": { type: "Habilidad", class: "type-aplicacion" },
    "estructura-mensaje": { type: "Método", class: "type-analisis" },
    "estilo": { type: "Habilidad", class: "type-aplicacion" },
    "avec": { type: "Marco", class: "type-concepto" },
    "seguridad-psicologica": { type: "Marco", class: "type-concepto" },
    "bienestar": { type: "Práctica", class: "type-aplicacion" },
    "genai": { type: "Concepto", class: "type-concepto" },
    "prompting": { type: "Técnica", class: "type-aplicacion" },
    "riesgos": { type: "Concepto", class: "type-concepto" }
  },
  objectives: {
    "mindsets": "Reconoce y cambia mindsets limitantes con APR.",
    "habitos": "Diseña hábitos de aprendizaje con el Habit Loop y el desaprendizaje.",
    "intenciones": "Distingue intenciones de aprendizaje de metas de desempeño.",
    "definicion": "Define problemas con SMART y el Problem Statement Worksheet.",
    "estructura": "Construye árboles de issues MECE y prioriza con 80/20.",
    "sintesis": "Convierte análisis en un 'so what' y una recomendación.",
    "empatia": "Practica empatía y escucha activa antes de comunicar.",
    "estructura-mensaje": "Ordena el mensaje con el Pyramid Principle.",
    "estilo": "Entrega con presencia física, énfasis vocal y conexión emocional.",
    "avec": "Construye relaciones con Atención, Vulnerabilidad, Empatía y Compasión.",
    "seguridad-psicologica": "Crea seguridad psicológica con el modelo REACH.",
    "bienestar": "Sostiene el bienestar con batería, recuperación y límites.",
    "genai": "Explica Gen AI, Agentic AI y el framework 4C.",
    "prompting": "Escribe prompts con Tarea, Contexto y Formato de salida.",
    "riesgos": "Detecta sesgo, inexactitud, privacidad y uso dañino."
  },
  idPrefixes: {
    adaptabilidad: "adp",
    resolucion: "res",
    comunicacion: "com",
    relaciones: "rel",
    "digital-ia": "dig"
  },
  phrases: [
    "¡Acierto! Eso es pensar como consultora.",
    "Correcto. Estructura impecable.",
    "¡Streak! MECE y sin huecos.",
    "Exacto. Ahora llévalo a la práctica.",
    "Bien. +{puntos} puntos.",
    "Correcto. Así se comunica con impacto."
  ],
  streakMessages: { 15: "¡Nivel engagement manager desbloqueado!" }
};
