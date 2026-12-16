// EGAL-HARD · Lenguaje y comunicación

const TEXTO_ESTUDIO = `Reseña: La paradoja de la automatización. Un estudio de 120 empresas manufactureras siguió durante dos años la adopción de robots colaborativos. La productividad por hora aumentó 18% en promedio, pero el empleo total no cayó: se crearon tareas de supervisión, mantenimiento y análisis de datos. La ganancia no fue homogénea. Las empresas que rediseñaron sus procesos antes de automatizar capturaron casi todo el aumento; las que solo sustituyeron tareas obtuvieron mejoras menores y más retrabajo. Los autores llaman a esto la paradoja de la automatización: la tecnología no determina el resultado, la organización sí. La muestra incluye solo empresas grandes, por lo que advierten que no debe generalizarse a talleres pequeños.`;

const TEXTO_LITERARIO = `El corrector. Cada mañana, Elena revisaba los textos que la máquina de la oficina había escrito durante la noche. La máquina nunca se equivocaba de ortografía, pero confundía la intención: convertía una queja en elogio, una duda en sentencia. Elena corregía una palabra, luego otra, y al final reescribía el párrafo completo. Un día encontró una nota que no había escrito nadie: 'Gracias por corregirme'. La máquina había aprendido a pedir ayuda. Elena se quedó mirando la pantalla. Por primera vez en meses, no supo si estaba corrigiendo a la máquina o la máquina la estaba corrigiendo a ella.`;

window.QUESTIONS_LENGUAJE = [
  {
    id: "hlen-001",
    materia: "lenguaje",
    tema: "lectura",
    dificultad: 3,
    contexto: TEXTO_ESTUDIO,
    pregunta: "¿Qué población y periodo cubre el estudio reseñado?",
    opciones: [
      "120 empresas manufactureras durante dos años",
      "120 talleres pequeños durante un año",
      "Tres empresas grandes durante 18 meses"
    ],
    correcta: 0,
    explicacion: "El texto indica 120 empresas manufactureras y dos años de seguimiento. Los talleres pequeños se mencionan solo como límite de generalización.",
    tip: "Identificación: no confundas la muestra con la advertencia final."
  },
  {
    id: "hlen-002",
    materia: "lenguaje",
    tema: "lectura",
    dificultad: 2,
    contexto: TEXTO_ESTUDIO,
    pregunta: "¿Qué aumento promedio de productividad reporta el estudio?",
    opciones: [
      "8%",
      "18%",
      "25%"
    ],
    correcta: 1,
    explicacion: "El texto dice que la productividad por hora aumentó 18% en promedio. El 25% no aparece; el 8% es una cifra inventada.",
    tip: "Vuelve al texto para verificar la cifra exacta."
  },
  {
    id: "hlen-003",
    materia: "lenguaje",
    tema: "lectura",
    dificultad: 3,
    contexto: TEXTO_ESTUDIO,
    pregunta: "¿Qué significa 'paradoja de la automatización' en el texto?",
    opciones: [
      "Que automatizar siempre destruye empleo",
      "Que la tecnología no determina el resultado por sí sola; la organización sí",
      "Que los robots cometen menos errores que las personas"
    ],
    correcta: 1,
    explicacion: "La paradoja es que la misma tecnología produce resultados distintos según el rediseño de procesos. No es una ley de destrucción de empleo ni una comparación de errores.",
    tip: "Paradoja = mismo insumo, resultados distintos por contexto."
  },
  {
    id: "hlen-004",
    materia: "lenguaje",
    tema: "lectura",
    dificultad: 3,
    contexto: TEXTO_ESTUDIO,
    pregunta: "¿Por qué importa rediseñar procesos antes de automatizar?",
    opciones: [
      "Porque reduce el costo de los robots",
      "Porque permite capturar la ganancia y evitar retrabajo",
      "Porque elimina la necesidad de supervisión"
    ],
    correcta: 1,
    explicacion: "El texto dice que quienes rediseñaron antes capturaron casi todo el aumento; quienes solo sustituyeron tareas tuvieron mejoras menores y más retrabajo.",
    tip: "La causa del resultado es organizacional, no técnica."
  },
  {
    id: "hlen-005",
    materia: "lenguaje",
    tema: "lectura",
    dificultad: 3,
    contexto: TEXTO_ESTUDIO,
    pregunta: "¿Qué caso ilustra mejor el hallazgo del estudio?",
    opciones: [
      "Una empresa compra robots y despide a todo el personal",
      "Una empresa rediseña primero sus procesos y luego automatiza tareas repetitivas",
      "Una empresa automatiza sin medir y atribuye la mejora al robot"
    ],
    correcta: 1,
    explicacion: "El hallazgo es que el rediseño previo explica la ganancia. La opción B aplica esa secuencia; las otras no distinguen el efecto organizacional.",
    tip: "Evaluación: el ejemplo debe incluir la variable que explica el resultado."
  },
  {
    id: "hlen-006",
    materia: "lenguaje",
    tema: "lectura",
    dificultad: 3,
    contexto: TEXTO_ESTUDIO,
    pregunta: "¿Cuál es la principal limitación que advierten los autores?",
    opciones: [
      "La muestra solo incluye empresas grandes",
      "El estudio no midió productividad",
      "Los robots eran de una sola marca"
    ],
    correcta: 0,
    explicacion: "El texto cierra advirtiendo que la muestra es de empresas grandes y no debe generalizarse a talleres pequeños.",
    tip: "La limitación suele estar al final del resumen."
  },
  {
    id: "hlen-007",
    materia: "lenguaje",
    tema: "lectura",
    dificultad: 2,
    contexto: TEXTO_LITERARIO,
    pregunta: "¿Quién es la protagonista del relato?",
    opciones: [
      "La máquina de la oficina",
      "Elena, la correctora",
      "El autor de la nota"
    ],
    correcta: 1,
    explicacion: "El relato sigue a Elena, quien revisa y corrige los textos de la máquina. La máquina es el otro personaje, no la protagonista.",
    tip: "Protagonista = quien actúa y cambia."
  },
  {
    id: "hlen-008",
    materia: "lenguaje",
    tema: "lectura",
    dificultad: 3,
    contexto: TEXTO_LITERARIO,
    pregunta: "¿Qué tipo de error comete la máquina?",
    opciones: [
      "Errores de ortografía",
      "Errores de intención: confunde queja con elogio y duda con sentencia",
      "Errores de formato en los párrafos"
    ],
    correcta: 1,
    explicacion: "El texto dice que la máquina nunca se equivoca de ortografía, pero confunde la intención. Ese es el conflicto central.",
    tip: "El error no es técnico, es de sentido."
  },
  {
    id: "hlen-009",
    materia: "lenguaje",
    tema: "lectura",
    dificultad: 3,
    contexto: TEXTO_LITERARIO,
    pregunta: "¿Qué sugiere la frase final: 'no supo si estaba corrigiendo a la máquina o la máquina la estaba corrigiendo a ella'?",
    opciones: [
      "Que la máquina se descompuso",
      "Que la relación se invirtió y Elena depende de la máquina para definir su trabajo",
      "Que Elena renunció a su empleo"
    ],
    correcta: 1,
    explicacion: "La frase difumina los roles: la correctora ya no sabe quién corrige a quién. Es una imagen de dependencia y pérdida de agencia, no una falla técnica.",
    tip: "En el cierre, busca la metáfora, no el hecho literal."
  },
  {
    id: "hlen-010",
    materia: "lenguaje",
    tema: "lectura",
    dificultad: 3,
    contexto: TEXTO_LITERARIO,
    pregunta: "¿Cuál es el tono predominante del relato?",
    opciones: [
      "Irónico y reflexivo",
      "Cómico y exagerado",
      "Técnico y neutral"
    ],
    correcta: 0,
    explicacion: "El relato usa una situación cotidiana para ironizar sobre la dependencia y el sentido del trabajo. No busca risa ni explica un proceso técnico.",
    tip: "Tono = actitud del narrador, no tema."
  },
  {
    id: "hlen-011",
    materia: "lenguaje",
    tema: "lectura",
    dificultad: 3,
    contexto: TEXTO_LITERARIO,
    pregunta: "¿Por qué es significativa la nota 'Gracias por corregirme'?",
    opciones: [
      "Porque demuestra que la máquina tiene ortografía perfecta",
      "Porque la máquina reconoce la ayuda y cambia la relación con Elena",
      "Porque es una instrucción del fabricante"
    ],
    correcta: 1,
    explicacion: "La nota no la escribió una persona; la máquina pide ayuda. Ese gesto invierte la relación de corrección y prepara el cierre.",
    tip: "El detalle clave cambia la relación entre los personajes."
  },
  {
    id: "hlen-012",
    materia: "lenguaje",
    tema: "lectura",
    dificultad: 3,
    contexto: TEXTO_LITERARIO,
    pregunta: "¿Qué frase resume mejor el tema del relato?",
    opciones: [
      "La tecnología siempre mejora la escritura",
      "La dependencia puede borrar la frontera entre corregir y ser corregido",
      "Las máquinas no entienden la ortografía"
    ],
    correcta: 1,
    explicacion: "El tema es la pérdida de frontera entre la persona y la máquina. La opción A es optimista y falsa para el relato; la C contradice el texto.",
    tip: "El tema conecta el conflicto con el cambio de los personajes."
  },
  {
    id: "hlen-013",
    materia: "lenguaje",
    tema: "gramatica",
    dificultad: 3,
    pregunta: "Elija la oración con concordancia correcta.",
    opciones: [
      "El equipo de desarrollo, junto con el cliente, revisó el alcance",
      "El equipo de desarrollo, junto con el cliente, revisaron el alcance",
      "El equipo de desarrollo, junto con el cliente, revisan el alcance"
    ],
    correcta: 0,
    explicacion: "El sujeto es 'el equipo'; 'junto con el cliente' es un complemento parentético. El verbo concuerda con el núcleo singular: revisó.",
    tip: "Junto con no convierte el sujeto en plural."
  },
  {
    id: "hlen-014",
    materia: "lenguaje",
    tema: "ortografia",
    dificultad: 3,
    pregunta: "Elija la oración correctamente acentuada.",
    opciones: [
      "Aún así, el sistema falló",
      "Aun así, el sistema falló",
      "Aun asi, el sistema falló"
    ],
    correcta: 1,
    explicacion: "'Aun así' significa 'incluso así' y se escribe sin tilde. 'Aún' con tilde equivale a 'todavía' y no encaja en esta expresión.",
    tip: "Aun así = sin tilde. Aún = todavía."
  },
  {
    id: "hlen-015",
    materia: "lenguaje",
    tema: "redaccion",
    dificultad: 3,
    pregunta: "¿Cuál oración es la más adecuada para un informe de auditoría?",
    opciones: [
      "Encontramos un montón de cuentas que nadie revisó y eso está mal",
      "Se identificaron 12 cuentas sin revisión; el efecto es un riesgo de acceso no autorizado",
      "Las cuentas están súper descuidadas, urgente arreglarlo"
    ],
    correcta: 1,
    explicacion: "El informe de auditoría usa registro formal, cuantifica la condición y explicita el efecto. Las otras opciones son coloquiales y no permiten priorizar.",
    tip: "Auditoría = condición + efecto, sin adjetivos vagos."
  },
  {
    id: "hlen-016",
    materia: "lenguaje",
    tema: "gramatica",
    dificultad: 3,
    pregunta: "¿Qué conector completa mejor: 'El sistema falló; ____, el equipo continuó con el despliegue'?",
    opciones: [
      "por consiguiente",
      "no obstante",
      "además"
    ],
    correcta: 1,
    explicacion: "La relación es de contraste: falló, pero continuaron. 'No obstante' expresa esa objeción. 'Por consiguiente' indicaría consecuencia y 'además' sumaría información.",
    tip: "Contraste = no obstante. Consecuencia = por consiguiente."
  }
];
