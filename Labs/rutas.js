/* rutas.js: rutas de cursos y certificaciones, en orden sugerido.
 * price es el precio de lista en USD, sin impuestos ni descuentos; 0 es gratis.
 * checked es la fecha en que se leyo cada pagina oficial. */
"use strict";
const CERT_ROUTES = [
  {
    id: "fde-arquitectura-ia",
    title: "De FDE a arquitectura de soluciones de IA",
    note: "Primero los cursos gratis de lo que se usa a diario. Después un examen a la vez.",
    checked: "2026-12-27",
    steps: [
      { title: "Building with the Claude API", by: "Claude Academy", kind: "curso", hours: 9, price: 0,
        why: "La base para construir con un modelo: mensajes, herramientas y contexto.", url: "https://academy.claude.com/courses" },
      { title: "Introduction to evals", by: "Claude Academy", kind: "curso", hours: 1, price: 0,
        why: "Cómo saber si un agente funciona antes de entregarlo.", url: "https://academy.claude.com/courses/introduction-to-evals" },
      { title: "Build an MCP server", by: "Claude Academy", kind: "curso", hours: 2.5, price: 0,
        why: "Conectar un modelo con los sistemas de un cliente.", url: "https://academy.claude.com/courses/build-an-mcp-server" },
      { title: "Claude with Amazon Bedrock", by: "Claude Academy", kind: "curso", hours: 8, price: 0,
        why: "Une lo anterior con AWS y prepara el siguiente examen.", url: "https://academy.claude.com/courses" },
      { title: "AWS Generative AI Developer, Professional", by: "AWS", kind: "examen", price: 300,
        why: "Aplicaciones de IA generativa en producción. Sigue bien después de Solutions Architect Associate.",
        url: "https://aws.amazon.com/certification/certified-generative-ai-developer-professional/" },
      { title: "AWS Solutions Architect, Professional", by: "AWS", kind: "examen", price: 300,
        why: "Diseño de sistemas grandes, costos y migraciones. Se ofrece en español.",
        url: "https://aws.amazon.com/certification/certified-solutions-architect-professional/" },
      { title: "Professional Agentic Architect", by: "Google Cloud", kind: "examen", price: 200,
        why: "Arquitectura de agentes. Vale un año, así que conviene dejarlo para cuando se vaya a usar.",
        url: "https://cloud.google.com/learn/certification/agentic-architect" },
    ],
  },
];

if (typeof module !== "undefined" && module.exports) module.exports = { CERT_ROUTES };
