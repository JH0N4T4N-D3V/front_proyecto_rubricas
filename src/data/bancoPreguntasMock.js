export const categorias = [
  { id: "resumen", nombre: "Resumen", icon: "📋" },
  { id: "introduccion", nombre: "Introducción", icon: "🚀" },
  { id: "objetivos", nombre: "Objetivos", icon: "🎯" },
  { id: "marco-teorico", nombre: "Marco Teórico", icon: "📚" },
  { id: "metodologia", nombre: "Metodología", icon: "🔬" },
  { id: "bibliografia", nombre: "Bibliografía", icon: "📖" },
  { id: "presentacion", nombre: "Presentación", icon: "🎨" },
];

export const preguntas = [
  // RESUMEN
  {
    id: "p1",
    categoria: "resumen",
    pregunta: "¿El resumen responde: Qué propone hacer? ¿Cómo? ¿Para qué?",
    puntajeSugerido: 4,
  },
  {
    id: "p2",
    categoria: "resumen",
    pregunta: "¿El resumen es conciso y no excede las 250 palabras?",
    puntajeSugerido: 3,
  },
  {
    id: "p3",
    categoria: "resumen",
    pregunta: "¿Incluye palabras clave relevantes al tema?",
    puntajeSugerido: 3,
  },

  // INTRODUCCIÓN
  {
    id: "p4",
    categoria: "introduccion",
    pregunta: "¿Las palabras claves se explican en el contexto económico del Tesauro de la UNESCO?",
    puntajeSugerido: 1,
  },
  {
    id: "p5",
    categoria: "introduccion",
    pregunta: "¿Se establece el posible impacto económico, social, tecnológico, ambiental y cultural de los resultados?",
    puntajeSugerido: 2,
  },
  {
    id: "p6",
    categoria: "introduccion",
    pregunta: "¿Se enmarca adecuadamente dentro de un contexto específico?",
    puntajeSugerido: 3,
  },
  {
    id: "p7",
    categoria: "introduccion",
    pregunta: "¿Contiene una descripción clara de los antecedentes del problema?",
    puntajeSugerido: 5,
  },

  // OBJETIVOS
  {
    id: "p8",
    categoria: "objetivos",
    pregunta: "¿El objetivo general es claro, medible y alcanzable?",
    puntajeSugerido: 5,
  },
  {
    id: "p9",
    categoria: "objetivos",
    pregunta: "¿Los objetivos específicos están alineados con el objetivo general?",
    puntajeSugerido: 4,
  },
  {
    id: "p10",
    categoria: "objetivos",
    pregunta: "¿Se utilizan verbos en infinitivo correctamente?",
    puntajeSugerido: 2,
  },

  // MARCO TEÓRICO
  {
    id: "p11",
    categoria: "marco-teorico",
    pregunta: "¿Se citan autores relevantes y actualizados (últimos 5 años)?",
    puntajeSugerido: 4,
  },
  {
    id: "p12",
    categoria: "marco-teorico",
    pregunta: "¿Existe coherencia entre los conceptos teóricos presentados?",
    puntajeSugerido: 5,
  },
  {
    id: "p13",
    categoria: "marco-teorico",
    pregunta: "¿Se relaciona la teoría con el problema de investigación?",
    puntajeSugerido: 6,
  },

  // METODOLOGÍA
  {
    id: "p14",
    categoria: "metodologia",
    pregunta: "¿Se describe claramente el tipo de investigación?",
    puntajeSugerido: 4,
  },
  {
    id: "p15",
    categoria: "metodologia",
    pregunta: "¿Se especifica la población y muestra de estudio?",
    puntajeSugerido: 3,
  },
  {
    id: "p16",
    categoria: "metodologia",
    pregunta: "¿Se detallan las técnicas e instrumentos de recolección de datos?",
    puntajeSugerido: 5,
  },
  {
    id: "p17",
    categoria: "metodologia",
    pregunta: "¿Se explica el procedimiento de análisis de datos?",
    puntajeSugerido: 4,
  },

  // BIBLIOGRAFÍA
  {
    id: "p18",
    categoria: "bibliografia",
    pregunta: "¿Las referencias siguen el formato APA correctamente?",
    puntajeSugerido: 3,
  },
  {
    id: "p19",
    categoria: "bibliografia",
    pregunta: "¿Todas las citas en el texto tienen su referencia bibliográfica?",
    puntajeSugerido: 4,
  },
  {
    id: "p20",
    categoria: "bibliografia",
    pregunta: "¿Se incluyen al menos 15 referencias bibliográficas?",
    puntajeSugerido: 2,
  },

  // PRESENTACIÓN
  {
    id: "p21",
    categoria: "presentacion",
    pregunta: "¿El documento cumple con el formato institucional requerido?",
    puntajeSugerido: 3,
  },
  {
    id: "p22",
    categoria: "presentacion",
    pregunta: "¿La redacción es clara y sin errores ortográficos?",
    puntajeSugerido: 4,
  },
  {
    id: "p23",
    categoria: "presentacion",
    pregunta: "¿Las figuras y tablas están correctamente numeradas y referenciadas?",
    puntajeSugerido: 3,
  },
];