import type { PostId, PostQA } from "@/lib/blog/types";

// Lo esencial (al principio de cada guía) y preguntas frecuentes (al final,
// con datos estructurados FAQ).
const qa: Record<PostId, PostQA> = {
  "dissertation-length": {
    takeaways: [
      "Un TFG suele tener 30 a 60 páginas, un TFM 50 a 100 páginas y una tesis doctoral 200 a 400 páginas.",
      "Una página contiene unas 275 palabras a doble espacio, 410 con interlineado 1,5 y 550 a espacio sencillo.",
      "Reparto habitual: introducción 10 %, marco teórico 20–30 %, metodología 10–15 %, resultados y discusión 15–20 % cada uno, conclusiones 5–10 %.",
      "La bibliografía, los anexos, la portada y el resumen no suelen contar; manda la normativa de tu universidad.",
    ],
    faqs: [
      {
        question: "¿Cuántas páginas tiene un TFG?",
        answer: "Normalmente entre 30 y 60 páginas sin anexos, unas 10.000 a 18.000 palabras. La extensión exacta la fija la guía docente de tu grado.",
      },
      {
        question: "¿Cuántas palabras tiene un TFM?",
        answer: "Suele tener entre 15.000 y 30.000 palabras, es decir, 50 a 100 páginas con interlineado 1,5.",
      },
      {
        question: "¿La bibliografía cuenta en la extensión?",
        answer: "Normalmente no: la bibliografía, los anexos, el índice y la portada quedan fuera. Las notas a pie suelen contar.",
      },
      {
        question: "¿Puedo pasarme de la extensión máxima?",
        answer: "Muchas universidades admiten un margen del 10 %. Más allá puede restar nota: elimina repeticiones y pasa los datos brutos a anexos.",
      },
    ],
  },
  "thesis-statement": {
    takeaways: [
      "La tesis es la postura que defiende tu ensayo, expresada en una o dos frases al final de la introducción.",
      "Una buena tesis es discutible, concreta y lo bastante acotada para defenderla en la extensión del ensayo.",
      "Redáctala en tres pasos: convierte el tema en pregunta, respóndela en una frase y añade razones y límites.",
      "Revisa la tesis al terminar para que coincida con el argumento que realmente has desarrollado.",
    ],
    faqs: [
      {
        question: "¿Cuánto debe medir la tesis de un ensayo?",
        answer: "Una o dos frases. Debe poder leerse de un tirón y resumir tu postura y tus razones principales.",
      },
      {
        question: "¿Dónde se coloca la tesis?",
        answer: "Normalmente al final de la introducción, después del gancho y del contexto.",
      },
      {
        question: "¿La tesis puede ser una pregunta?",
        answer: "No. Una pregunta plantea el tema; la tesis debe dar tu respuesta.",
      },
      {
        question: "¿Qué diferencia hay entre tesis y argumento?",
        answer: "La tesis es la idea principal que defiendes; los argumentos son las razones y pruebas que la sostienen en cada párrafo.",
      },
    ],
  },
  "methodology-chapter": {
    takeaways: [
      "La metodología explica qué hiciste para responder a tu pregunta de investigación y por qué ese enfoque era adecuado.",
      "Incluye el diseño, la muestra, la recogida y el análisis de datos, la ética y las limitaciones.",
      "Cada decisión debe justificarse, a ser posible con bibliografía metodológica.",
      "Suele ocupar entre el 10 y el 15 % del trabajo y se redacta en pasado.",
    ],
    faqs: [
      {
        question: "¿Qué extensión debe tener la metodología?",
        answer: "Entre el 10 y el 15 % del trabajo: unas 4 a 6 páginas en un TFG de 40 páginas.",
      },
      {
        question: "¿Qué diferencia hay entre método y metodología?",
        answer: "El método es la herramienta concreta, como una encuesta o unas entrevistas; la metodología es el enfoque global y su justificación.",
      },
      {
        question: "¿En qué tiempo verbal se escribe la metodología?",
        answer: "En pasado en el trabajo final, porque la investigación ya se hizo. La propuesta describe la metodología prevista en futuro.",
      },
      {
        question: "¿Dónde pongo el cuestionario o el guion de entrevista?",
        answer: "En los anexos, con una referencia en la metodología, que describe su contenido y cómo se elaboró.",
      },
    ],
  },
  "data-analysis-method": {
    takeaways: [
      "Elige el método de análisis primero según la pregunta de investigación, después según los datos y el programa al final.",
      "Las preguntas de cantidad o de efecto piden análisis cuantitativo; las de experiencias y significados, análisis cualitativo.",
      "SPSS sirve para empezar en ciencias sociales, R y Python para análisis avanzados, Stata para economía y salud, y NVivo o ATLAS.ti para codificar datos cualitativos.",
      "Comprueba siempre los supuestos de cada prueba e interpreta los resultados en relación con tu pregunta.",
    ],
    faqs: [
      {
        question: "¿SPSS o R para un TFG o TFM?",
        answer: "SPSS es más fácil de aprender y habitual en psicología, educación y enfermería. R es gratuito y más potente, pero requiere programar. Usa el que se use en tu facultad.",
      },
      {
        question: "¿Cuál es el método cualitativo más usado?",
        answer: "El análisis temático, que identifica patrones de significado en entrevistas o respuestas abiertas.",
      },
      {
        question: "¿Necesito NVivo para analizar entrevistas?",
        answer: "No. Ayuda a organizar los códigos cuando hay muchas entrevistas, pero unas pocas pueden codificarse con rigor en Word o Excel.",
      },
      {
        question: "¿Qué prueba uso para comparar dos grupos?",
        answer: "La prueba t si los datos son aproximadamente normales; si no, la U de Mann-Whitney. Para tres grupos o más, ANOVA o Kruskal-Wallis.",
      },
    ],
  },
  "reviewer-response": {
    takeaways: [
      "Responde a cada comentario de los revisores punto por punto, copiando el comentario antes de tu respuesta.",
      "En cada cambio, indica qué cambiaste y dónde, con página y líneas del manuscrito revisado.",
      "Puedes discrepar de un revisor, pero con cortesía y con pruebas.",
      "Mantén un tono agradecido y objetivo: el editor también lee tu carta.",
    ],
    faqs: [
      {
        question: "¿Qué extensión debe tener la carta de respuesta?",
        answer: "La necesaria para responder con claridad a cada comentario: breve en los puntos menores y completa en los cambios importantes.",
      },
      {
        question: "¿Puedo rechazar una sugerencia de un revisor?",
        answer: "Sí, si lo justificas con bibliografía o datos y, cuando sea posible, añades una aclaración al manuscrito.",
      },
      {
        question: "¿Cuánto tiempo hay para enviar la revisión?",
        answer: "Suele haber 30 a 90 días para revisiones mayores y menos para las menores. Pide una prórroga antes de que venza el plazo si la necesitas.",
      },
      {
        question: "¿Revisiones mayores significa que aceptarán el artículo?",
        answer: "No automáticamente, pero la revista está interesada. Una revisión minuciosa y bien documentada aumenta mucho las posibilidades.",
      },
    ],
  },
  "research-problem": {
    takeaways: [
      "El problema de investigación es la laguna o contradicción que tu trabajo aborda; es más concreto que el tema.",
      "Se encuentra leyendo revisiones recientes y las líneas futuras de los estudios de tu área.",
      "Redáctalo en un párrafo: qué se sabe, qué falta y por qué importa.",
      "Conviértelo en una pregunta de investigación concreta y viable, a menudo con cómo, por qué o en qué medida.",
    ],
    faqs: [
      {
        question: "¿Qué diferencia hay entre el problema y la pregunta de investigación?",
        answer: "El problema describe lo que se desconoce o no está claro; la pregunta es la forma precisa en que tu trabajo lo aborda.",
      },
      {
        question: "¿Cómo sé si mi pregunta es demasiado amplia?",
        answer: "Si no puedes responderla del todo en la extensión y el tiempo previstos. Acota la población, el lugar o el periodo.",
      },
      {
        question: "¿Dónde va el planteamiento del problema?",
        answer: "En la introducción, después del contexto y antes de los objetivos y las preguntas de investigación.",
      },
      {
        question: "¿Cuántas preguntas de investigación debe tener un TFG?",
        answer: "Normalmente una pregunta principal, con dos a cuatro preguntas secundarias que la desarrollan.",
      },
    ],
  },
  "systematic-review": {
    takeaways: [
      "Una revisión bibliográfica ofrece una visión temática de un tema; una revisión sistemática responde a una pregunta precisa con todos los estudios relevantes.",
      "La revisión sistemática sigue un protocolo con búsqueda documentada en varias bases, criterios de inclusión explícitos y evaluación de la calidad.",
      "Sus resultados se presentan a menudo con un diagrama PRISMA y, a veces, se combinan en un metaanálisis.",
      "Para el marco teórico de un TFG basta una revisión bibliográfica; la sistemática se usa cuando la revisión es el propio estudio.",
    ],
    faqs: [
      {
        question: "¿Una revisión sistemática es una revisión bibliográfica?",
        answer: "Sí, es su forma más rigurosa, con un método definido de antemano y reproducible.",
      },
      {
        question: "¿Cuánto tarda una revisión sistemática?",
        answer: "A menudo varios meses. Para un TFG o TFM, lo realista son de 3 a 6 meses de trabajo.",
      },
      {
        question: "¿Qué es PRISMA?",
        answer: "Una guía para informar revisiones sistemáticas. Su diagrama de flujo muestra cuántos estudios se encontraron, cribaron, excluyeron e incluyeron.",
      },
      {
        question: "¿Qué es una revisión de alcance?",
        answer: "Una revisión que mapea de forma sistemática la investigación sobre un tema amplio sin evaluar la calidad de cada estudio.",
      },
    ],
  },
  "dissertation-structure": {
    takeaways: [
      "Un TFG o TFM suele incluir resumen, introducción, marco teórico, metodología, resultados, discusión, conclusiones, bibliografía y anexos.",
      "Proporciones habituales: introducción 10 %, marco teórico 20–30 %, metodología 10–15 %, resultados y discusión 15–20 % cada uno, conclusiones 5–10 %.",
      "En humanidades, la metodología, los resultados y la discusión suelen sustituirse por capítulos temáticos.",
      "Escribe el resumen al final y sigue siempre la normativa de tu facultad.",
    ],
    faqs: [
      {
        question: "¿Qué partes tiene un TFG?",
        answer: "Normalmente introducción, marco teórico, metodología, resultados, discusión y conclusiones, con resumen al principio y bibliografía y anexos al final.",
      },
      {
        question: "¿Qué diferencia hay entre resultados y discusión?",
        answer: "Los resultados presentan lo que encontraste sin interpretarlo; la discusión explica qué significa y lo compara con estudios previos.",
      },
      {
        question: "¿Por qué capítulo empiezo a escribir?",
        answer: "Muchos estudiantes empiezan por el marco teórico y la metodología, y dejan la introducción, las conclusiones y el resumen para el final.",
      },
      {
        question: "¿El TFM tiene la misma estructura que el TFG?",
        answer: "En general sí; cambian la extensión y el nivel de profundidad, no las partes.",
      },
    ],
  },
  "literature-review": {
    takeaways: [
      "La revisión bibliográfica muestra qué se sabe de un tema, cómo se relacionan los estudios y dónde está la laguna de tu investigación.",
      "Se hace en seis pasos: delimitar, buscar con método, evaluar, identificar temas y lagunas, elegir una estructura y escribir de forma crítica.",
      "Organízala por temas o debates, no como una lista de resúmenes de estudios.",
      "En un TFG o TFM suele ocupar el 20–30 % de la extensión.",
    ],
    faqs: [
      {
        question: "¿Cuántas fuentes necesita una revisión bibliográfica?",
        answer: "A menudo 20 a 40 en un TFG, 40 a 80 en un TFM y más en una tesis doctoral. Importa más la pertinencia que el número.",
      },
      {
        question: "¿Cómo se estructura una revisión bibliográfica?",
        answer: "Casi siempre por temas; a veces de forma cronológica o metodológica. Cada apartado compara estudios y termina con lo que queda por saber.",
      },
      {
        question: "¿Es lo mismo marco teórico que revisión bibliográfica?",
        answer: "Se solapan: la revisión resume la investigación previa y el marco teórico presenta las teorías y conceptos que guían tu estudio. Muchos trabajos los integran en un capítulo.",
      },
      {
        question: "¿Puedo dar mi opinión en la revisión?",
        answer: "Das una valoración crítica basada en pruebas: qué estudios son más sólidos, dónde discrepan y qué falta, no una opinión personal.",
      },
    ],
  },
  "citation-styles": {
    takeaways: [
      "APA es la más usada en psicología, educación, enfermería, empresa y ciencias sociales; MLA en filología; Chicago en historia.",
      "Harvard es frecuente en escuelas de negocios; Vancouver e IEEE usan referencias numeradas en medicina e ingeniería.",
      "Sigue la norma que indique tu guía docente y aplícala de forma coherente en todo el trabajo.",
      "Un gestor como Zotero, Mendeley o EndNote ahorra tiempo y evita errores.",
    ],
    faqs: [
      {
        question: "¿Qué norma de citación se usa más en España?",
        answer: "APA 7.ª edición, sobre todo en ciencias sociales, educación y salud. En humanidades también se usan MLA y Chicago.",
      },
      {
        question: "¿Qué diferencia hay entre APA y Harvard?",
        answer: "Ambas son de autor-fecha. APA tiene un manual oficial único; Harvard tiene muchas versiones según la universidad.",
      },
      {
        question: "¿Bibliografía o referencias bibliográficas?",
        answer: "Las referencias incluyen solo las fuentes citadas; la bibliografía puede incluir también obras consultadas y no citadas.",
      },
      {
        question: "¿Hay que citar una idea parafraseada?",
        answer: "Sí. Toda idea, dato o hallazgo tomado de una fuente debe citarse, aunque lo expreses con tus palabras.",
      },
    ],
  },
  "research-proposal": {
    takeaways: [
      "Una propuesta de investigación demuestra que tu proyecto es relevante, original, viable y está bien planificado.",
      "Suele incluir título, contexto, objetivos y preguntas, estado de la cuestión, metodología, ética, cronograma y bibliografía.",
      "Una propuesta de TFG o TFM tiene 1.000 a 2.000 palabras; una de doctorado, 2.000 a 5.000.",
      "Sé concreto en el método y el calendario: los planes vagos son la causa más común de rechazo.",
    ],
    faqs: [
      {
        question: "¿Qué extensión tiene una propuesta de investigación?",
        answer: "Unas 1.000 a 2.000 palabras para un TFG o TFM y 2.000 a 5.000 para un doctorado. Respeta el límite indicado.",
      },
      {
        question: "¿Qué es lo más importante de la propuesta?",
        answer: "La pregunta de investigación y la metodología: quieren ver una pregunta clara y una forma realista de responderla.",
      },
      {
        question: "¿Puedo cambiar el trabajo después de aprobar la propuesta?",
        answer: "Los ajustes son normales. Si el cambio es grande, coméntalo con tu tutor y explícalo en la metodología.",
      },
      {
        question: "¿La propuesta necesita bibliografía?",
        answer: "Sí: debe citar los trabajos clave que muestran la laguna y justifican el método.",
      },
    ],
  },
  "essay-introduction": {
    takeaways: [
      "La introducción de un ensayo tiene tres partes: un gancho, el contexto y la tesis.",
      "Ocupa en torno al 10 % del ensayo: unas 100 palabras en uno de 1.000 y 200 a 250 en uno de 2.500.",
      "Termina con una tesis clara y, en ensayos largos, con un breve anticipo de la estructura.",
      "Muchos redactores escriben la versión final de la introducción al terminar el ensayo.",
    ],
    faqs: [
      {
        question: "¿Qué extensión debe tener la introducción?",
        answer: "En torno al 10 % del total, normalmente un párrafo en ensayos de menos de 3.000 palabras.",
      },
      {
        question: "¿Cómo empezar la introducción de un ensayo?",
        answer: "Con un dato, un ejemplo breve o un problema relacionado directamente con el tema. Evita las definiciones de diccionario y las frases demasiado generales.",
      },
      {
        question: "¿Escribo la introducción al principio o al final?",
        answer: "Haz un borrador breve al principio para orientarte y reescríbelo al final para que coincida con el argumento definitivo.",
      },
      {
        question: "¿Se puede escribir en primera persona?",
        answer: "Depende de la disciplina y del profesor. Muchos ensayos académicos prefieren un estilo impersonal.",
      },
    ],
  },
};

export default qa;
