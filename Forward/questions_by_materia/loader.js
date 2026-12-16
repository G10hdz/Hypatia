// Questions loader - loads all materias
window.QUESTIONS = [];
if (typeof window.QUESTIONS_ADAPTABILIDAD !== "undefined") {
  window.QUESTIONS = window.QUESTIONS.concat(window.QUESTIONS_ADAPTABILIDAD);
}
if (typeof window.QUESTIONS_RESOLUCION !== "undefined") {
  window.QUESTIONS = window.QUESTIONS.concat(window.QUESTIONS_RESOLUCION);
}
if (typeof window.QUESTIONS_COMUNICACION !== "undefined") {
  window.QUESTIONS = window.QUESTIONS.concat(window.QUESTIONS_COMUNICACION);
}
if (typeof window.QUESTIONS_RELACIONES !== "undefined") {
  window.QUESTIONS = window.QUESTIONS.concat(window.QUESTIONS_RELACIONES);
}
if (typeof window.QUESTIONS_DIGITAL_IA !== "undefined") {
  window.QUESTIONS = window.QUESTIONS.concat(window.QUESTIONS_DIGITAL_IA);
}
