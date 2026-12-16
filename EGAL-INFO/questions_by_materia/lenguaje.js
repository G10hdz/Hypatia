// EGAL-INFO · Lenguaje y comunicación (comprensión lectora y redacción indirecta)

const TEXTO_ESTUDIO = `Reseña: Trabajo remoto y productividad. El estudio de Moreno y Salas (2024) analizó a 300 empleados de tres empresas de tecnología durante ocho meses. Comparó días presenciales y remotos con dos medidas: tareas completadas y tiempo de respuesta a clientes. En tareas que requerían concentración, el trabajo remoto aumentó la productividad 12%; en cambio, la colaboración informal cayó y los equipos nuevos tardaron más en integrarse. Los autores concluyen que el modelo híbrido, con dos o tres días presenciales para coordinación, ofrece el mejor equilibrio. La muestra es pequeña y las empresas son del mismo sector, por lo que los resultados no deberían generalizarse a toda la economía.`;

const TEXTO_LITERARIO = `El último commit. Mateo llevaba seis horas frente a la pantalla. El error estaba en una línea que él mismo había escrito meses atrás: una condición que ignoraba los datos vacíos. Lo corrigió, ejecutó las pruebas y vio la luz verde. Antes de cerrar la laptop, leyó el mensaje que la usuaria había enviado tres días antes: 'No sé si esto sea un error, pero cuando el campo está vacío el sistema se queda pensando'. Mateo se quedó quieto. Había arreglado el código, pero no había escuchado. Guardó el cambio con un mensaje distinto: 'Corrige validación y agrega caso de prueba con campo vacío'. Apagó la luz. En la oscuridad, el monitor parpadeó una última vez, como si supiera que el verdadero bug no estaba en el repositorio.`;

const TEXTO_SOCIAL = `Convocatoria: Taller de seguridad digital para PyMEs. La Secretaría de Desarrollo Económico invita a micro, pequeñas y medianas empresas de la ciudad al taller gratuito 'Protege tu negocio digital'. Se realizará el 12 y 13 de marzo, de 16:00 a 19:00, en el Centro de Innovación. Los participantes aprenderán a identificar fraudes, proteger cuentas y respaldar información. Requisitos: ser PyME con al menos un año de operación, registrar a una persona por empresa y llevar computadora portátil. Cupo limitado a 40 empresas. Registro en linea.empresa.gob.mx/taller hasta el 5 de marzo. Se entregará constancia a quienes asistan a ambas sesiones. Informes: taller@empresa.gob.mx.`;

window.QUESTIONS_LENGUAJE = [
  {
    id: "egal-len-001",
    materia: "lenguaje",
    tema: "lectura",
    dificultad: 1,
    contexto: TEXTO_ESTUDIO,
    pregunta: "¿Qué población y periodo analizó el estudio reseñado?",
    opciones: [
      "300 empleados de tres empresas de tecnología durante ocho meses",
      "40 empresas de la ciudad durante dos días de taller",
      "Tres empresas de tecnología durante tres años"
    ],
    correcta: 0,
    explicacion: "El texto indica 300 empleados, tres empresas del sector tecnológico y ocho meses de seguimiento.",
    tip: "Identificación: busca el número de participantes, el lugar y el periodo."
  },
  {
    id: "egal-len-002",
    materia: "lenguaje",
    tema: "lectura",
    dificultad: 1,
    contexto: TEXTO_ESTUDIO,
    pregunta: "Según la reseña, ¿qué efecto tuvo el trabajo remoto en las tareas que requerían concentración?",
    opciones: [
      "Redujo la productividad 12%",
      "Aumentó la productividad 12%",
      "No tuvo efecto medible"
    ],
    correcta: 1,
    explicacion: "El texto dice que en tareas de concentración el trabajo remoto aumentó la productividad 12%.",
    tip: "No confundas el efecto en tareas de concentración con el efecto en colaboración."
  },
  {
    id: "egal-len-003",
    materia: "lenguaje",
    tema: "lectura",
    dificultad: 2,
    contexto: TEXTO_ESTUDIO,
    pregunta: "¿Cuál es la idea central de la reseña?",
    opciones: [
      "El trabajo remoto es siempre superior al presencial",
      "El modelo híbrido equilibra productividad individual y colaboración",
      "Las empresas de tecnología deben eliminar las oficinas"
    ],
    correcta: 1,
    explicacion: "La reseña presenta beneficios en concentración y costos en colaboración, y concluye que el híbrido ofrece el mejor equilibrio.",
    tip: "La idea central integra los dos hallazgos, no solo uno."
  },
  {
    id: "egal-len-004",
    materia: "lenguaje",
    tema: "lectura",
    dificultad: 2,
    contexto: TEXTO_ESTUDIO,
    pregunta: "¿A qué se refiere 'colaboración informal' en el texto?",
    opciones: [
      "A las interacciones no planeadas que surgen en el trabajo cotidiano",
      "A los contratos informales con proveedores",
      "A las reuniones formales agendadas por la dirección"
    ],
    correcta: 0,
    explicacion: "La colaboración informal son las interacciones espontáneas, consultas rápidas y conversaciones no agendadas que facilitan la coordinación.",
    tip: "Interpretación: sustituye la frase por una definición y verifica que encaje."
  },
  {
    id: "egal-len-005",
    materia: "lenguaje",
    tema: "lectura",
    dificultad: 3,
    contexto: TEXTO_ESTUDIO,
    pregunta: "¿Qué situación ilustra el hallazgo sobre los equipos nuevos?",
    opciones: [
      "Un equipo recién formado tarda más en coordinarse porque trabaja totalmente a distancia",
      "Un equipo con diez años de experiencia mejora su productividad en casa",
      "Una empresa reduce costos de oficina al cerrar sus instalaciones"
    ],
    correcta: 0,
    explicacion: "El texto señala que los equipos nuevos tardaron más en integrarse; el caso del equipo recién formado que tarda en coordinarse a distancia ejemplifica esa dificultad.",
    tip: "Evaluación: el ejemplo debe corresponder al hallazgo, no a otro beneficio del texto."
  },
  {
    id: "egal-len-006",
    materia: "lenguaje",
    tema: "lectura",
    dificultad: 3,
    contexto: TEXTO_ESTUDIO,
    pregunta: "¿Cuál es el propósito comunicativo de la reseña?",
    opciones: [
      "Convencer al lector de trabajar desde casa",
      "Presentar los hallazgos de un estudio y advertir sus límites",
      "Vender un servicio de consultoría"
    ],
    correcta: 1,
    explicacion: "La reseña resume el estudio, expone resultados y cierra con limitaciones. No es un texto publicitario ni una defensa unilateral.",
    tip: "Identifica la intención global: informar, evaluar o persuadir."
  },
  {
    id: "egal-len-007",
    materia: "lenguaje",
    tema: "lectura",
    dificultad: 1,
    contexto: TEXTO_LITERARIO,
    pregunta: "¿Quién es el protagonista del relato?",
    opciones: [
      "La usuaria que envió el mensaje",
      "Mateo, el programador",
      "El monitor que parpadea"
    ],
    correcta: 1,
    explicacion: "El relato sigue a Mateo, el programador que corrige el error y reflexiona sobre el mensaje de la usuaria.",
    tip: "El protagonista es quien toma las decisiones y cambia en el relato."
  },
  {
    id: "egal-len-008",
    materia: "lenguaje",
    tema: "lectura",
    dificultad: 2,
    contexto: TEXTO_LITERARIO,
    pregunta: "¿Qué error corrige Mateo en el código?",
    opciones: [
      "Una condición que no validaba los datos vacíos",
      "Una conexión lenta a la base de datos",
      "Un mensaje mal escrito en la interfaz"
    ],
    correcta: 0,
    explicacion: "El texto dice que la condición ignoraba los datos vacíos, justo lo que la usuaria había reportado.",
    tip: "Vuelve al texto para localizar la causa exacta del error."
  },
  {
    id: "egal-len-009",
    materia: "lenguaje",
    tema: "lectura",
    dificultad: 3,
    contexto: TEXTO_LITERARIO,
    pregunta: "¿Qué sugiere la frase final 'el verdadero bug no estaba en el repositorio'?",
    opciones: [
      "Que el código tenía otro error oculto",
      "Que el problema real era la falta de comunicación con la usuaria",
      "Que el repositorio estaba mal configurado"
    ],
    correcta: 1,
    explicacion: "La frase es simbólica: el defecto técnico se corrigió, pero el fallo humano fue no escuchar el reporte de la usuaria.",
    tip: "En un relato, la última imagen suele condensar el tema."
  },
  {
    id: "egal-len-010",
    materia: "lenguaje",
    tema: "lectura",
    dificultad: 2,
    contexto: TEXTO_LITERARIO,
    pregunta: "¿Cuál es el tono predominante del relato?",
    opciones: [
      "Reflexivo, con un dejo de ironía",
      "Cómico y exagerado",
      "Técnico y neutral"
    ],
    correcta: 0,
    explicacion: "El relato muestra introspección y cierra con una ironía sobre el verdadero origen del problema.",
    tip: "El tono se deduce de las imágenes y del cierre, no solo de los hechos."
  },
  {
    id: "egal-len-011",
    materia: "lenguaje",
    tema: "lectura",
    dificultad: 3,
    contexto: TEXTO_LITERARIO,
    pregunta: "¿Para qué incluye el autor el mensaje de la usuaria?",
    opciones: [
      "Para demostrar que la usuaria no sabía expresarse",
      "Para revelar que Mateo tenía la información y no la atendió",
      "Para explicar cómo se escribe un reporte de error"
    ],
    correcta: 1,
    explicacion: "El mensaje lleva tres días ahí; Mateo lo lee después de corregir. Su inclusión evidencia que el reporte existía y no se escuchó.",
    tip: "Pregunta por la función del detalle dentro del relato, no por su contenido literal."
  },
  {
    id: "egal-len-012",
    materia: "lenguaje",
    tema: "lectura",
    dificultad: 3,
    contexto: TEXTO_LITERARIO,
    pregunta: "¿Qué frase resume mejor el tema del relato?",
    opciones: [
      "El código siempre falla por una línea mal escrita",
      "Había arreglado el código, pero no había escuchado",
      "Las pruebas automatizadas resuelven todos los problemas"
    ],
    correcta: 1,
    explicacion: "La frase del propio texto condensa el conflicto: la solución técnica no sustituye la escucha del usuario.",
    tip: "La frase que resume el tema suele conectar el conflicto con el aprendizaje."
  },
  {
    id: "egal-len-013",
    materia: "lenguaje",
    tema: "lectura",
    dificultad: 1,
    contexto: TEXTO_SOCIAL,
    pregunta: "¿Quiénes pueden participar en el taller?",
    opciones: [
      "Cualquier persona interesada, sin requisitos",
      "Micro, pequeñas y medianas empresas con al menos un año de operación",
      "Solo empresas grandes con área de TI"
    ],
    correcta: 1,
    explicacion: "La convocatoria delimita: PyME con al menos un año de operación, una persona por empresa y computadora portátil.",
    tip: "Identificación: los requisitos suelen estar en una lista explícita."
  },
  {
    id: "egal-len-014",
    materia: "lenguaje",
    tema: "lectura",
    dificultad: 1,
    contexto: TEXTO_SOCIAL,
    pregunta: "¿Cuál es la fecha límite de registro?",
    opciones: [
      "El 12 de marzo",
      "El 5 de marzo",
      "El 13 de marzo"
    ],
    correcta: 1,
    explicacion: "El texto indica registro hasta el 5 de marzo. El 12 y 13 son las fechas del taller.",
    tip: "No confundas la fecha del evento con la fecha límite de registro."
  },
  {
    id: "egal-len-015",
    materia: "lenguaje",
    tema: "lectura",
    dificultad: 2,
    contexto: TEXTO_SOCIAL,
    pregunta: "¿Cuál es el propósito principal de la convocatoria?",
    opciones: [
      "Informar sobre delitos cibernéticos en la ciudad",
      "Invitar a PyMEs a un taller gratuito de seguridad digital",
      "Vender software de seguridad a empresas"
    ],
    correcta: 1,
    explicacion: "La convocatoria invita a un taller gratuito, con fechas, requisitos y registro. No vende ni denuncia delitos.",
    tip: "El propósito se reconoce por el verbo principal: invitar, convocar, informar."
  },
  {
    id: "egal-len-016",
    materia: "lenguaje",
    tema: "lectura",
    dificultad: 2,
    contexto: TEXTO_SOCIAL,
    pregunta: "¿Qué requisito debe cumplir la empresa además de ser PyME?",
    opciones: [
      "Registrar a una persona y llevar computadora portátil",
      "Tener más de 50 empleados",
      "Pagar una cuota de inscripción"
    ],
    correcta: 0,
    explicacion: "La convocatoria pide una persona por empresa y computadora portátil; no menciona cuota ni tamaño mayor.",
    tip: "Los requisitos son condiciones de entrada, no recomendaciones."
  },
  {
    id: "egal-len-017",
    materia: "lenguaje",
    tema: "lectura",
    dificultad: 3,
    contexto: TEXTO_SOCIAL,
    pregunta: "¿Qué característica hace que este texto funcione como convocatoria?",
    opciones: [
      "Incluye destinatarios, requisitos, fechas, cupo y medio de registro",
      "Narra una historia con personajes y conflicto",
      "Presenta una opinión personal sin datos"
    ],
    correcta: 0,
    explicacion: "Una convocatoria debe permitir al lector saber si califica, cuándo, dónde y cómo registrarse. Este texto lo hace.",
    tip: "Convocatoria = quién, qué, cuándo, dónde, requisitos y contacto."
  },
  {
    id: "egal-len-018",
    materia: "lenguaje",
    tema: "lectura",
    dificultad: 2,
    contexto: TEXTO_SOCIAL,
    pregunta: "¿Qué registro lingüístico usa la convocatoria?",
    opciones: [
      "Coloquial, con expresiones informales",
      "Formal e informativo, adecuado para una comunicación oficial",
      "Literario, con metáforas y ambigüedad"
    ],
    correcta: 1,
    explicacion: "La convocatoria usa un registro formal, claro y directo, propio de una comunicación institucional.",
    tip: "El registro se reconoce por el vocabulario, el trato y la precisión."
  },
  {
    id: "egal-len-019",
    materia: "lenguaje",
    tema: "gramatica",
    dificultad: 2,
    pregunta: "Elija el enunciado con concordancia correcta.",
    opciones: [
      "La chamarra y el pantalón los compraron en una tienda deportiva",
      "La chamarra y el pantalón las compraron en una tienda deportiva",
      "La chamarra y el pantalón lo compraron en una tienda deportiva"
    ],
    correcta: 0,
    explicacion: "Cuando el sujeto coordina sustantivos de distinto género, el pronombre de objeto directo va en masculino plural: 'los'.",
    tip: "Masculino + femenino = plural masculino."
  },
  {
    id: "egal-len-020",
    materia: "lenguaje",
    tema: "gramatica",
    dificultad: 2,
    pregunta: "Elija el enunciado correctamente escrito.",
    opciones: [
      "El zapato y la blusa blanca se dañaron y las tuvieron que reparar",
      "El zapato y la blusa blanca se dañaron y los tuvieron que reparar",
      "El zapato y la blusa blanca se dañó y los tuvieron que reparar"
    ],
    correcta: 1,
    explicacion: "El pronombre debe concordar en masculino plural con la suma de un sustantivo masculino y uno femenino: 'los'.",
    tip: "Concordancia de pronombre con sujeto compuesto."
  },
  {
    id: "egal-len-021",
    materia: "lenguaje",
    tema: "gramatica",
    dificultad: 2,
    pregunta: "¿Qué conector expresa contraste en la siguiente idea: 'La prueba falló; ____, el equipo continuó con el despliegue'?",
    opciones: [
      "por lo tanto",
      "sin embargo",
      "además"
    ],
    correcta: 1,
    explicacion: "'Sin embargo' introduce una objeción o contraste. 'Por lo tanto' indica consecuencia; 'además', suma.",
    tip: "Contraste = sin embargo, no obstante. Consecuencia = por lo tanto."
  },
  {
    id: "egal-len-022",
    materia: "lenguaje",
    tema: "gramatica",
    dificultad: 3,
    pregunta: "¿Cuál enunciado evita la ambigüedad de 'Se venden zapatos para niños de cuero'?",
    opciones: [
      "Se venden zapatos de cuero para niños",
      "Se venden para niños zapatos de cuero",
      "Se venden zapatos para niños y de cuero"
    ],
    correcta: 0,
    explicacion: "El complemento 'de cuero' debe ir junto al sustantivo 'zapatos' para que no parezca que los niños son de cuero.",
    tip: "Coloca el modificador junto a lo que modifica."
  },
  {
    id: "egal-len-023",
    materia: "lenguaje",
    tema: "gramatica",
    dificultad: 2,
    pregunta: "En 'El sistema falló. Este hecho retrasó la entrega', ¿a qué se refiere 'este hecho'?",
    opciones: [
      "Al sistema",
      "A la falla del sistema",
      "A la entrega"
    ],
    correcta: 1,
    explicacion: "'Este hecho' retoma el contenido de la oración anterior: la falla del sistema. Es un mecanismo de cohesión referencial.",
    tip: "Sustituye 'este hecho' por la oración anterior y verifica el sentido."
  },
  {
    id: "egal-len-024",
    materia: "lenguaje",
    tema: "gramatica",
    dificultad: 1,
    pregunta: "Elija la oración con concordancia verbal correcta.",
    opciones: [
      "La lista de requerimientos fueron aprobada",
      "La lista de requerimientos fue aprobada",
      "La lista de requerimientos fueron aprobados"
    ],
    correcta: 1,
    explicacion: "El núcleo del sujeto es 'lista' (singular), por lo que el verbo va en singular: 'fue aprobada'.",
    tip: "El verbo concuerda con el núcleo, no con el complemento."
  },
  {
    id: "egal-len-025",
    materia: "lenguaje",
    tema: "ortografia",
    dificultad: 1,
    pregunta: "Elija la oración con acentuación correcta.",
    opciones: [
      "Traje mi computadora para trabajar en tú casa",
      "Traje mi computadora para trabajar en tu casa",
      "Traje mí computadora para trabajar en tu casa"
    ],
    correcta: 1,
    explicacion: "'Tu' es adjetivo posesivo y no lleva tilde. 'Tú' con tilde es pronombre personal; 'mí' con tilde es pronombre.",
    tip: "Posesivo sin tilde: tu, mi. Pronombre con tilde: tú, mí."
  },
  {
    id: "egal-len-026",
    materia: "lenguaje",
    tema: "ortografia",
    dificultad: 1,
    pregunta: "Elija la oración correctamente acentuada.",
    opciones: [
      "No se si estás listo para dirigir el equipo",
      "No sé si estás listo para dirigir el equipo",
      "No sé sí estás listo para dirigir el equipo"
    ],
    correcta: 1,
    explicacion: "'Sé' del verbo saber lleva tilde; 'si' condicional no la lleva.",
    tip: "Sé = verbo saber. Si = condición."
  },
  {
    id: "egal-len-027",
    materia: "lenguaje",
    tema: "ortografia",
    dificultad: 1,
    pregunta: "Elija la oración correcta.",
    opciones: [
      "Para mi, el informe está listo",
      "Para mí, el informe está listo",
      "Para mí el informe, está listo"
    ],
    correcta: 1,
    explicacion: "'Mí' es pronombre personal y lleva tilde. La coma después de 'informe' separa indebidamente el sujeto del predicado.",
    tip: "Pronombre personal mí = con tilde."
  },
  {
    id: "egal-len-028",
    materia: "lenguaje",
    tema: "ortografia",
    dificultad: 2,
    pregunta: "Elija la oración con uso correcto de 'más' y 'mas'.",
    opciones: [
      "Quiero mas tiempo, más no puedo quedarme",
      "Quiero más tiempo, mas no puedo quedarme",
      "Quiero más tiempo, más no puedo quedarme"
    ],
    correcta: 1,
    explicacion: "'Más' indica cantidad y lleva tilde; 'mas' equivale a 'pero' y no lleva tilde.",
    tip: "Más = cantidad. Mas = pero."
  },
  {
    id: "egal-len-029",
    materia: "lenguaje",
    tema: "ortografia",
    dificultad: 2,
    pregunta: "¿Qué oración usa correctamente la coma explicativa?",
    opciones: [
      "El informe, que era confidencial, se envió ayer",
      "El informe que era confidencial, se envió ayer",
      "El informe, que era confidencial se envió ayer"
    ],
    correcta: 0,
    explicacion: "La cláusula explicativa va entre comas: 'que era confidencial'. Sin la segunda coma, la oración queda mal segmentada.",
    tip: "Explicativa = información adicional entre comas."
  },
  {
    id: "egal-len-030",
    materia: "lenguaje",
    tema: "ortografia",
    dificultad: 1,
    pregunta: "Elija la oración con puntuación correcta.",
    opciones: [
      "Cuándo se entrega el proyecto?",
      "¿Cuándo se entrega el proyecto?",
      "¿Cuándo se entrega el proyecto."
    ],
    correcta: 1,
    explicacion: "Las preguntas en español abren con signo de interrogación y cierran con el mismo signo.",
    tip: "Signos de interrogación: apertura y cierre."
  },
  {
    id: "egal-len-031",
    materia: "lenguaje",
    tema: "redaccion",
    dificultad: 2,
    pregunta: "Un estudiante redacta la pregunta general de su protocolo de investigación. ¿Cuál opción usa el registro adecuado?",
    opciones: [
      "Y pues quería ver por qué los alumnos dejan la escuela",
      "La presente investigación plantea la siguiente pregunta: ¿cuáles son las causas de la deserción escolar en el plantel?",
      "Oye, ¿tú por qué crees que los morros se salen?"
    ],
    correcta: 1,
    explicacion: "El protocolo exige registro formal, impersonal y preciso. Las otras opciones usan marcas de oralidad y segunda persona.",
    tip: "Protocolo = formal, impersonal, sin coloquialismos."
  },
  {
    id: "egal-len-032",
    materia: "lenguaje",
    tema: "redaccion",
    dificultad: 2,
    pregunta: "¿Cuál fragmento cumple mejor con el propósito de un editorial de periódico?",
    opciones: [
      "La ciudad necesita invertir en transporte público; postergar la decisión solo aumentará el costo social.",
      "Ayer llovió y muchas personas llegaron tarde a sus trabajos.",
      "El transporte público es un tema que a todos nos importa mucho, la verdad."
    ],
    correcta: 0,
    explicacion: "El editorial expone una postura argumentada con registro formal. La nota sobre la lluvia es informativa; la frase con 'la verdad' es coloquial y vaga.",
    tip: "Editorial = opinión fundamentada, no noticia ni charla."
  },
  {
    id: "egal-len-033",
    materia: "lenguaje",
    tema: "redaccion",
    dificultad: 2,
    pregunta: "¿Cuál texto cumple mejor la función de una convocatoria?",
    opciones: [
      "Les contamos que habrá un taller muy padre, ¡no falten!",
      "Se convoca a las PyMEs al taller del 12 de marzo. Requisitos: un representante y laptop. Registro hasta el 5 de marzo en linea.empresa.gob.mx.",
      "El taller fue interesante y asistieron muchas empresas."
    ],
    correcta: 1,
    explicacion: "Una convocatoria debe informar destinatarios, fechas, requisitos y medio de registro. La A es informal; la C es una crónica.",
    tip: "Convocatoria = datos accionables, no narración."
  },
  {
    id: "egal-len-034",
    materia: "lenguaje",
    tema: "redaccion",
    dificultad: 1,
    pregunta: "¿Cuál es el saludo adecuado para una carta de exposición de motivos dirigida a un comité?",
    opciones: [
      "¿Qué onda, comité?",
      "Estimado comité:",
      "Hola a todos:"
    ],
    correcta: 1,
    explicacion: "La carta formal usa un saludo respetuoso y un registro cuidado. Las otras opciones son informales.",
    tip: "Carta formal = estimado/a + cargo o comité."
  },
  {
    id: "egal-len-035",
    materia: "lenguaje",
    tema: "redaccion",
    dificultad: 2,
    pregunta: "¿Cuál fragmento corresponde a una reseña académica?",
    opciones: [
      "El libro me gustó mucho y se lo recomiendo a todos.",
      "La obra presenta una revisión rigurosa del tema; sin embargo, deja fuera la evidencia latinoamericana.",
      "Compré el libro en la feria y llegué tarde a casa."
    ],
    correcta: 1,
    explicacion: "La reseña académica resume y evalúa con criterios. La A es opinión sin sustento; la C es una anécdota.",
    tip: "Reseña = síntesis + evaluación argumentada."
  },
  {
    id: "egal-len-036",
    materia: "lenguaje",
    tema: "redaccion",
    dificultad: 1,
    pregunta: "¿Cuál es la forma adecuada de iniciar un correo a un profesor?",
    opciones: [
      "Profe, necesito que me contestes ya",
      "Estimado profesor: Le escribo para solicitar una aclaración sobre el trabajo final.",
      "Hey, ¿qué pasó con mi calificación?"
    ],
    correcta: 1,
    explicacion: "El correo formal usa tratamiento respetuoso, saludo completo y un propósito claro. Las otras opciones son informales o exigentes.",
    tip: "Correo formal = saludo + propósito + cierre."
  }
];
