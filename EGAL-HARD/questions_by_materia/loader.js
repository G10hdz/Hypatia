// EGAL-HARD loader — concatena las cinco áreas
window.QUESTIONS = [];
if (typeof window.QUESTIONS_NEGOCIO !== "undefined") {
  window.QUESTIONS = window.QUESTIONS.concat(window.QUESTIONS_NEGOCIO);
}
if (typeof window.QUESTIONS_PROYECTOS !== "undefined") {
  window.QUESTIONS = window.QUESTIONS.concat(window.QUESTIONS_PROYECTOS);
}
if (typeof window.QUESTIONS_SISTEMAS !== "undefined") {
  window.QUESTIONS = window.QUESTIONS.concat(window.QUESTIONS_SISTEMAS);
}
if (typeof window.QUESTIONS_FUNCION !== "undefined") {
  window.QUESTIONS = window.QUESTIONS.concat(window.QUESTIONS_FUNCION);
}
if (typeof window.QUESTIONS_LENGUAJE !== "undefined") {
  window.QUESTIONS = window.QUESTIONS.concat(window.QUESTIONS_LENGUAJE);
}
