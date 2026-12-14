// Reconstruido a partir del informe: no contiene nombres ni teléfonos.
window.UNIVERSIDADES = {
 "UMSA": {
  "nombre": "Universidad Mayor de San Andrés",
  "carrera": "Informática",
  "poblacion": 723,
  "muestra": 44,
  "dato": "490 (I/2026) + 233 (II/2026), según el Director de Carrera",
  "encuestados": 42
 },
 "UPEA": {
  "nombre": "Universidad Pública de El Alto",
  "carrera": "Ingeniería de Sistemas",
  "poblacion": 750,
  "muestra": 45,
  "dato": "Estimación: 3 000 ingresantes proyectados en 4 años",
  "encuestados": 45
 },
 "UNIFRANZ": {
  "nombre": "Universidad Privada Franz Tamayo",
  "carrera": "Ingeniería de Sistemas e Innovación Digital",
  "poblacion": 150,
  "muestra": 9,
  "dato": "Estimación (sin acceso al Kardex)",
  "encuestados": 9
 }
};
window.PREGUNTAS = [
 {
  "id": "P1",
  "titulo": "Género",
  "opciones": [
   "Masculino",
   "Femenino"
  ]
 },
 {
  "id": "P4",
  "titulo": "Semestre / año que cursa actualmente",
  "opciones": [
   "1er - 2do Semestre",
   "3er - 4to Semestre",
   "5to - 6to Semestre",
   "7mo - 8vo Semestre",
   "9no - 10mo Semestre"
  ]
 },
 {
  "id": "P5",
  "titulo": "¿Cuenta con un dispositivo (Laptop/PC) para programar?",
  "opciones": [
   "Sí",
   "No"
  ]
 },
 {
  "id": "P6",
  "titulo": "¿Conoces o has utilizado alguna herramienta de IA para programar?",
  "opciones": [
   "Sí",
   "No"
  ]
 },
 {
  "id": "P7",
  "titulo": "¿Con qué frecuencia usas la IA en tus tareas de programación?",
  "opciones": [
   "Siempre",
   "Frecuentemente",
   "Ocasionalmente",
   "Nunca"
  ]
 },
 {
  "id": "P8",
  "titulo": "¿En qué etapa del aprendizaje la IA te ayuda más?",
  "opciones": [
   "Para entender la teoría y conceptos",
   "Para escribir código desde cero",
   "Para encontrar y corregir errores (debugging)",
   "Para documentar o comentar código",
   "No me ayuda en ninguna etapa"
  ]
 },
 {
  "id": "P9",
  "titulo": "¿El uso de la IA ha mejorado tu rendimiento académico?",
  "opciones": [
   "Sí, notablemente",
   "Sí, un poco",
   "No ha cambiado nada",
   "No, ha empeorado mi rendimiento"
  ]
 },
 {
  "id": "P10",
  "titulo": "¿El uso excesivo de IA puede afectar tu capacidad de resolver problemas por ti mismo?",
  "opciones": [
   "Sí, mucho",
   "Sí, un poco",
   "No, en absoluto",
   "No estoy seguro"
  ]
 },
 {
  "id": "P11",
  "titulo": "¿Tus docentes te permiten o incentivan el uso de IA en tus trabajos prácticos?",
  "opciones": [
   "Sí",
   "No"
  ]
 },
 {
  "id": "P12",
  "titulo": "¿La IA debería ser una herramienta formal en el plan de estudios de Informática?",
  "opciones": [
   "Sí",
   "No"
  ]
 },
 {
  "id": "P13",
  "titulo": "¿Cuál es el principal riesgo del uso de IA en el aprendizaje de programación?",
  "opciones": [
   "La dependencia excesiva y pérdida de lógica",
   "La comisión de errores o sesgos en el código",
   "El plagio académico",
   "La falta de privacidad de los datos",
   "Ningún riesgo"
  ]
 },
 {
  "id": "P14",
  "titulo": "¿Qué tipo de apoyo te gustaría recibir de tu universidad respecto a la IA?",
  "opciones": [
   "Capacitaciones y talleres",
   "Acceso a licencias premium de herramientas IA",
   "Guías éticas sobre su uso",
   "No necesito apoyo"
  ]
 },
 {
  "id": "P15",
  "titulo": "¿Recomendarías el uso de IA a otros estudiantes de programación?",
  "opciones": [
   "Sí",
   "No"
  ]
 }
];
window.ENCUESTAS = [
{"n": 1, "uni": "UPEA", "edad": 28, "P1": "Masculino", "P4": "5to - 6to Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para entender la teoría y conceptos", "P9": "No ha cambiado nada", "P10": "Sí, un poco", "P11": "Sí", "P12": "Sí", "P13": "El plagio académico", "P14": "Capacitaciones y talleres", "P15": "Sí", "P11txt": "Para impleme ya que todo esta enpesando a usar IA", "P15txt": "Para escrivir codigo mar rapido y solo revisarlo"},
{"n": 2, "uni": "UPEA", "edad": 24, "P1": "Femenino", "P4": "7mo - 8vo Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para encontrar y corregir errores (debugging)", "P9": "Sí, notablemente", "P10": "Sí, mucho", "P11": "Sí", "P12": "Sí", "P13": "El plagio académico", "P14": "Capacitaciones y talleres", "P15": "Sí", "P11txt": "Lo recomiendan un 50 % de los docentes", "P15txt": "Chat gpt"},
{"n": 3, "uni": "UPEA", "edad": 27, "P1": "Femenino", "P4": "7mo - 8vo Semestre", "P5": "Sí", "P6": "Sí", "P7": "Siempre", "P8": "Para encontrar y corregir errores (debugging)", "P9": "Sí, notablemente", "P10": "Sí, un poco", "P11": "Sí", "P12": "Sí", "P13": "La dependencia excesiva y pérdida de lógica", "P14": "Acceso a licencias premium de herramientas IA", "P15": "Sí", "P11txt": "Si - para ver qué errores tenemos y corregir investigando más", "P15txt": "Si - Deepseek - Claude - qween"},
{"n": 4, "uni": "UPEA", "edad": 23, "P1": "Masculino", "P4": "7mo - 8vo Semestre", "P5": "No", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para encontrar y corregir errores (debugging)", "P9": "Sí, un poco", "P10": "Sí, un poco", "P11": "No", "P12": "Sí", "P13": "La falta de privacidad de los datos", "P14": "Acceso a licencias premium de herramientas IA", "P15": "Sí", "P11txt": null, "P15txt": "Si"},
{"n": 5, "uni": "UPEA", "edad": 22, "P1": "Masculino", "P4": "7mo - 8vo Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para encontrar y corregir errores (debugging)", "P9": "Sí, un poco", "P10": "Sí, mucho", "P11": "Sí", "P12": "Sí", "P13": "La dependencia excesiva y pérdida de lógica", "P14": "Acceso a licencias premium de herramientas IA", "P15": "Sí", "P11txt": "Si, pero con ciertos criterios.", "P15txt": "Si cualquiera, pero que sepa identificar que es lo que te da la ia"},
{"n": 6, "uni": "UPEA", "edad": 22, "P1": "Masculino", "P4": "5to - 6to Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para encontrar y corregir errores (debugging)", "P9": "Sí, un poco", "P10": "Sí, mucho", "P11": "No", "P12": "Sí", "P13": "La dependencia excesiva y pérdida de lógica", "P14": "Guías éticas sobre su uso", "P15": "No", "P11txt": null, "P15txt": null},
{"n": 7, "uni": "UPEA", "edad": 29, "P1": "Masculino", "P4": "3er - 4to Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para encontrar y corregir errores (debugging)", "P9": "Sí, notablemente", "P10": "Sí, mucho", "P11": "Sí", "P12": "Sí", "P13": "El plagio académico", "P14": "Capacitaciones y talleres", "P15": "Sí", "P11txt": "Si, pero como hipótesis y no un apoyo completo", "P15txt": "Si, pero con limitaciones"},
{"n": 8, "uni": "UMSA", "edad": 20, "P1": "Masculino", "P4": "1er - 2do Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para encontrar y corregir errores (debugging)", "P9": "Sí, un poco", "P10": "Sí, mucho", "P11": "No", "P12": "Sí", "P13": "La dependencia excesiva y pérdida de lógica", "P14": "Acceso a licencias premium de herramientas IA", "P15": "Sí", "P11txt": null, "P15txt": "Si"},
{"n": 9, "uni": "UMSA", "edad": 18, "P1": "Masculino", "P4": "1er - 2do Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para encontrar y corregir errores (debugging)", "P9": "Sí, un poco", "P10": "No, en absoluto", "P11": "Sí", "P12": "Sí", "P13": "La dependencia excesiva y pérdida de lógica", "P14": "Guías éticas sobre su uso", "P15": "Sí", "P11txt": "Si, porque te puede ayudar en ocasiones muy específicas y no depender excesivamente de la ia", "P15txt": "Si en cualquiera que neseciten"},
{"n": 10, "uni": "UMSA", "edad": 20, "P1": "Masculino", "P4": "1er - 2do Semestre", "P5": "Sí", "P6": "Sí", "P7": "Siempre", "P8": "Para entender la teoría y conceptos", "P9": "Sí, notablemente", "P10": "Sí, mucho", "P11": "No", "P12": "Sí", "P13": "La dependencia excesiva y pérdida de lógica", "P14": "Capacitaciones y talleres", "P15": "Sí", "P11txt": null, "P15txt": "Si Gémini"},
{"n": 11, "uni": "UMSA", "edad": 20, "P1": "Masculino", "P4": "1er - 2do Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para entender la teoría y conceptos", "P9": "Sí, un poco", "P10": "No, en absoluto", "P11": "No", "P12": "No", "P13": "La dependencia excesiva y pérdida de lógica", "P14": "Guías éticas sobre su uso", "P15": "Sí", "P11txt": null, "P15txt": "Si, para ayudar a entender cosas que no se entendió"},
{"n": 12, "uni": "UMSA", "edad": 19, "P1": "Masculino", "P4": "1er - 2do Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para escribir código desde cero", "P9": "Sí, notablemente", "P10": "Sí, un poco", "P11": "Sí", "P12": "Sí", "P13": "El plagio académico", "P14": "Acceso a licencias premium de herramientas IA", "P15": "Sí", "P11txt": "Siento que no es tanto así osea si básicamente ay algunos docentes míos que nos incentivan pero que al menos aprendimos lo que no esta diciendo la IA y no como sea", "P15txt": "Básicamente recomendaría más que todo no hagan una copia y pega y no aprendan nada que hagan una copia pero que aprendan lo que está diciendo la IA que entiendan el como tenemos una herramienta muy poderosa en nuestras manos pero el uso irresponsable de esta puede llegar a fallas muy notables"},
{"n": 13, "uni": "UMSA", "edad": 20, "P1": "Masculino", "P4": "3er - 4to Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para escribir código desde cero", "P9": "Sí, notablemente", "P10": "Sí, un poco", "P11": "Sí", "P12": "Sí", "P13": "La dependencia excesiva y pérdida de lógica", "P14": "Acceso a licencias premium de herramientas IA", "P15": "Sí", "P11txt": "Aveces pero solo para confirmar o para aclarar dudas que tenemos", "P15txt": "Si en la parte de front end o para aprender comandos básicos de algun lenguaje nuevo"},
{"n": 14, "uni": "UMSA", "edad": 20, "P1": "Masculino", "P4": "3er - 4to Semestre", "P5": "Sí", "P6": "No", "P7": "Ocasionalmente", "P8": "Para escribir código desde cero", "P9": "Sí, un poco", "P10": "Sí, un poco", "P11": "Sí", "P12": "Sí", "P13": "La falta de privacidad de los datos", "P14": "Guías éticas sobre su uso", "P15": "Sí", "P11txt": "Si pero para investigación", "P15txt": "Si géminis bueno para aprender y enseñar"},
{"n": 15, "uni": "UMSA", "edad": 18, "P1": "Masculino", "P4": "1er - 2do Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para encontrar y corregir errores (debugging)", "P9": "Sí, un poco", "P10": "Sí, mucho", "P11": "No", "P12": "No", "P13": "La dependencia excesiva y pérdida de lógica", "P14": "No necesito apoyo", "P15": "No", "P11txt": null, "P15txt": null},
{"n": 16, "uni": "UMSA", "edad": 19, "P1": "Masculino", "P4": "1er - 2do Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para encontrar y corregir errores (debugging)", "P9": "Sí, un poco", "P10": "No, en absoluto", "P11": "No", "P12": "Sí", "P13": "La dependencia excesiva y pérdida de lógica", "P14": "Guías éticas sobre su uso", "P15": "Sí", "P11txt": null, "P15txt": "Si en el ámbito de ver los errores de tu código"},
{"n": 17, "uni": "UMSA", "edad": 18, "P1": "Masculino", "P4": "1er - 2do Semestre", "P5": "Sí", "P6": "Sí", "P7": "Siempre", "P8": "Para escribir código desde cero", "P9": "Sí, notablemente", "P10": "Sí, un poco", "P11": "Sí", "P12": "Sí", "P13": "Ningún riesgo", "P14": "No necesito apoyo", "P15": "Sí", "P11txt": "a, porq la IA es el ahora y el futuro, y quedarse en el pasado aprendiendo obligatoriamente cada concepto es absurdo", "P15txt": "a, en claude"},
{"n": 18, "uni": "UMSA", "edad": 67, "P1": "Masculino", "P4": "9no - 10mo Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para encontrar y corregir errores (debugging)", "P9": "Sí, un poco", "P10": "Sí, mucho", "P11": null, "P12": "Sí", "P13": "La dependencia excesiva y pérdida de lógica", "P14": "Capacitaciones y talleres", "P15": null, "P11txt": null, "P15txt": null},
{"n": 19, "uni": "UMSA", "edad": 20, "P1": "Femenino", "P4": "3er - 4to Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para escribir código desde cero", "P9": "Sí, un poco", "P10": "Sí, mucho", "P11": "No", "P12": "Sí", "P13": "La dependencia excesiva y pérdida de lógica", "P14": "Capacitaciones y talleres", "P15": "Sí", "P11txt": null, "P15txt": "Si, pero con conciencia, recomiendo para teoría a Gémini y para código a Claude"},
{"n": 21, "uni": "UMSA", "edad": 18, "P1": "Femenino", "P4": "1er - 2do Semestre", "P5": "Sí", "P6": "Sí", "P7": "Siempre", "P8": "Para encontrar y corregir errores (debugging)", "P9": "No ha cambiado nada", "P10": "Sí, mucho", "P11": "Sí", "P12": "Sí", "P13": "La dependencia excesiva y pérdida de lógica", "P14": "Capacitaciones y talleres", "P15": "Sí", "P11txt": "a) lo permiten para la teoría y corrección de código", "P15txt": "a) si pero de manera consciente y no depender de ella. les recomendaría Gemini y Claude"},
{"n": 22, "uni": "UMSA", "edad": 19, "P1": "Femenino", "P4": "3er - 4to Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para encontrar y corregir errores (debugging)", "P9": "Sí, un poco", "P10": "Sí, mucho", "P11": "No", "P12": "Sí", "P13": "La dependencia excesiva y pérdida de lógica", "P14": "Guías éticas sobre su uso", "P15": "No", "P11txt": null, "P15txt": null},
{"n": 23, "uni": "UMSA", "edad": 19, "P1": "Femenino", "P4": "1er - 2do Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para encontrar y corregir errores (debugging)", "P9": "Sí, notablemente", "P10": "Sí, mucho", "P11": "Sí", "P12": "Sí", "P13": "La dependencia excesiva y pérdida de lógica", "P14": "Acceso a licencias premium de herramientas IA", "P15": "Sí", "P11txt": "Si porque aveces nos dicen que utilicemos la ia para preguntar las cosas que no conocemos", "P15txt": "Herramientas de ia"},
{"n": 24, "uni": "UMSA", "edad": 20, "P1": "Masculino", "P4": "5to - 6to Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para encontrar y corregir errores (debugging)", "P9": "No, ha empeorado mi rendimiento", "P10": "Sí, mucho", "P11": "Sí", "P12": "No", "P13": "La dependencia excesiva y pérdida de lógica", "P14": "Capacitaciones y talleres", "P15": "No", "P11txt": "Si, generalmente se tiene mucho la aprobación de el uso de la IA ya que la mayoría de docentes lo consideran una herramienta, no como muchos de los estudiantes que suelen tergiversar la idea, usado en páginas web que requieren una visualización compleja.", "P15txt": null},
{"n": 25, "uni": "UMSA", "edad": 35, "P1": "Femenino", "P4": "1er - 2do Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para encontrar y corregir errores (debugging)", "P9": "Sí, un poco", "P10": "No, en absoluto", "P11": "No", "P12": "Sí", "P13": "La comisión de errores o sesgos en el código", "P14": "Capacitaciones y talleres", "P15": "Sí", "P11txt": null, "P15txt": "Si, para tener a la mano mas librerías, antes hace unos 10 años si no sabias inglés estabas en problemas porque la mayoría de libros de programación estaban en inglés y a la hora de pasar a un lenguaje de programación tu diagrama de flujo tenias problemas si no conocias librerías o funciones, ahora con la IA puedes preguntarle sobre esas librerías y te dice cuales son, y te ayuda mucho, obvio que no le pides que haga todo porque ahi pues perderías el sentido de ser programador, pero la IA si es útil"},
{"n": 26, "uni": "UMSA", "edad": 15, "P1": "Masculino", "P4": "3er - 4to Semestre", "P5": "No", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para encontrar y corregir errores (debugging)", "P9": "Sí, un poco", "P10": "Sí, un poco", "P11": "No", "P12": "No", "P13": "La falta de privacidad de los datos", "P14": "Guías éticas sobre su uso", "P15": "No", "P11txt": null, "P15txt": null},
{"n": 27, "uni": "UMSA", "edad": 20, "P1": "Masculino", "P4": "1er - 2do Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para escribir código desde cero", "P9": "Sí, un poco", "P10": "Sí, un poco", "P11": "No", "P12": "Sí", "P13": "La comisión de errores o sesgos en el código", "P14": "Guías éticas sobre su uso", "P15": "No", "P11txt": null, "P15txt": null},
{"n": 28, "uni": "UPEA", "edad": 20, "P1": "Masculino", "P4": "1er - 2do Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para entender la teoría y conceptos", "P9": "Sí, un poco", "P10": "Sí, mucho", "P11": "No", "P12": "Sí", "P13": "El plagio académico", "P14": "Capacitaciones y talleres", "P15": "No", "P11txt": null, "P15txt": null},
{"n": 29, "uni": "UMSA", "edad": 22, "P1": "Femenino", "P4": "1er - 2do Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para encontrar y corregir errores (debugging)", "P9": "Sí, un poco", "P10": "Sí, un poco", "P11": "No", "P12": "Sí", "P13": "La dependencia excesiva y pérdida de lógica", "P14": "Acceso a licencias premium de herramientas IA", "P15": "Sí", "P11txt": null, "P15txt": "A"},
{"n": 30, "uni": "UMSA", "edad": 21, "P1": "Masculino", "P4": "1er - 2do Semestre", "P5": "No", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para encontrar y corregir errores (debugging)", "P9": "Sí, un poco", "P10": "Sí, un poco", "P11": "No", "P12": "Sí", "P13": "La dependencia excesiva y pérdida de lógica", "P14": "Acceso a licencias premium de herramientas IA", "P15": "Sí", "P11txt": null, "P15txt": "Si para iniciar en aprendizaje de entender como funciona el código"},
{"n": 31, "uni": "UPEA", "edad": 27, "P1": "Masculino", "P4": "7mo - 8vo Semestre", "P5": "No", "P6": "No", "P7": "Nunca", "P8": "No me ayuda en ninguna etapa", "P9": "No, ha empeorado mi rendimiento", "P10": "Sí, mucho", "P11": "Sí", "P12": "No", "P13": "La dependencia excesiva y pérdida de lógica", "P14": "No necesito apoyo", "P15": "No", "P11txt": "Si, porque les conviene", "P15txt": null},
{"n": 32, "uni": "UMSA", "edad": 19, "P1": "Masculino", "P4": "5to - 6to Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para documentar o comentar código", "P9": "Sí, un poco", "P10": "No estoy seguro", "P11": "Sí", "P12": "Sí", "P13": "La comisión de errores o sesgos en el código", "P14": "Capacitaciones y talleres", "P15": "No", "P11txt": "Para poder asimilar mejor", "P15txt": null},
{"n": 33, "uni": "UMSA", "edad": 19, "P1": "Masculino", "P4": "1er - 2do Semestre", "P5": "No", "P6": "No", "P7": "Siempre", "P8": "Para escribir código desde cero", "P9": "Sí, notablemente", "P10": "No, en absoluto", "P11": "No", "P12": "No", "P13": "Ningún riesgo", "P14": "Acceso a licencias premium de herramientas IA", "P15": "No", "P11txt": null, "P15txt": null},
{"n": 34, "uni": "UMSA", "edad": 19, "P1": "Masculino", "P4": "1er - 2do Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para entender la teoría y conceptos", "P9": "Sí, un poco", "P10": "Sí, mucho", "P11": "No", "P12": "Sí", "P13": "La dependencia excesiva y pérdida de lógica", "P14": "Acceso a licencias premium de herramientas IA", "P15": "Sí", "P11txt": null, "P15txt": "Si en todo Bro"},
{"n": 36, "uni": "UMSA", "edad": 18, "P1": "Masculino", "P4": "1er - 2do Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para encontrar y corregir errores (debugging)", "P9": "Sí, notablemente", "P10": "Sí, un poco", "P11": "Sí", "P12": "Sí", "P13": "La dependencia excesiva y pérdida de lógica", "P14": "Acceso a licencias premium de herramientas IA", "P15": "Sí", "P11txt": "a), Motivos como el acompañamiento al estudio, es una gran herramienta de aprendizaje, aunque conlleve sus riesgos de uso, se nos recomienda usarlo con moderación.", "P15txt": "a), cualquier IA en general, es sabido que están dispuestas para distintas labores y tareas."},
{"n": 37, "uni": "UMSA", "edad": 19, "P1": "Femenino", "P4": "3er - 4to Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para encontrar y corregir errores (debugging)", "P9": "Sí, notablemente", "P10": "Sí, mucho", "P11": "No", "P12": "Sí", "P13": "La dependencia excesiva y pérdida de lógica", "P14": "Capacitaciones y talleres", "P15": "Sí", "P11txt": null, "P15txt": "A) hay ocasiones se se presentan tareas donde el docente no explica del todo y por tanto debes usar tus recursos ya sea libro o una IA . Pero una ia puede explicarte mejor y eso que en estoy momentos es preferible un dispositivo movil que un libro."},
{"n": 38, "uni": "UMSA", "edad": 18, "P1": "Masculino", "P4": "1er - 2do Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para encontrar y corregir errores (debugging)", "P9": "Sí, un poco", "P10": "Sí, mucho", "P11": "Sí", "P12": "Sí", "P13": "La dependencia excesiva y pérdida de lógica", "P14": "Acceso a licencias premium de herramientas IA", "P15": "Sí", "P11txt": "Depende el docente", "P15txt": "Si en la herramienta de Claude"},
{"n": 39, "uni": "UMSA", "edad": 26, "P1": "Masculino", "P4": "5to - 6to Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para encontrar y corregir errores (debugging)", "P9": "Sí, un poco", "P10": "Sí, un poco", "P11": "Sí", "P12": null, "P13": "La dependencia excesiva y pérdida de lógica", "P14": "Acceso a licencias premium de herramientas IA", "P15": "Sí", "P11txt": "Si", "P15txt": "Si"},
{"n": 40, "uni": "UMSA", "edad": 30, "P1": "Masculino", "P4": "1er - 2do Semestre", "P5": "Sí", "P6": "No", "P7": "Nunca", "P8": "No me ayuda en ninguna etapa", "P9": "No, ha empeorado mi rendimiento", "P10": "Sí, un poco", "P11": "No", "P12": "Sí", "P13": "La dependencia excesiva y pérdida de lógica", "P14": "Capacitaciones y talleres", "P15": "Sí", "P11txt": null, "P15txt": "Si, despues de una capacitacion por parte de Docentes de informatica."},
{"n": 41, "uni": "UMSA", "edad": 18, "P1": "Femenino", "P4": "1er - 2do Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para entender la teoría y conceptos", "P9": "Sí, un poco", "P10": "Sí, mucho", "P11": "No", "P12": "Sí", "P13": "La comisión de errores o sesgos en el código", "P14": "Guías éticas sobre su uso", "P15": "No", "P11txt": null, "P15txt": null},
{"n": 42, "uni": "UMSA", "edad": 18, "P1": "Masculino", "P4": "1er - 2do Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para entender la teoría y conceptos", "P9": "Sí, un poco", "P10": "Sí, un poco", "P11": "No", "P12": "Sí", "P13": "La dependencia excesiva y pérdida de lógica", "P14": "Acceso a licencias premium de herramientas IA", "P15": "Sí", "P11txt": null, "P15txt": "Si, apoya a iniciar desde 0"},
{"n": 43, "uni": "UMSA", "edad": 20, "P1": "Masculino", "P4": "1er - 2do Semestre", "P5": "No", "P6": "No", "P7": "Nunca", "P8": "Para entender la teoría y conceptos", "P9": "Sí, un poco", "P10": "No estoy seguro", "P11": "No", "P12": "No", "P13": "La dependencia excesiva y pérdida de lógica", "P14": "No necesito apoyo", "P15": "No", "P11txt": null, "P15txt": null},
{"n": 44, "uni": "UMSA", "edad": 21, "P1": "Masculino", "P4": "1er - 2do Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para encontrar y corregir errores (debugging)", "P9": "Sí, notablemente", "P10": "Sí, mucho", "P11": "No", "P12": "Sí", "P13": "La comisión de errores o sesgos en el código", "P14": "Capacitaciones y talleres", "P15": "Sí", "P11txt": null, "P15txt": "Si, entender bases y conceptos"},
{"n": 45, "uni": "UMSA", "edad": 18, "P1": "Femenino", "P4": "1er - 2do Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para entender la teoría y conceptos", "P9": "Sí, un poco", "P10": "Sí, un poco", "P11": "No", "P12": "Sí", "P13": "La comisión de errores o sesgos en el código", "P14": "Guías éticas sobre su uso", "P15": "No", "P11txt": null, "P15txt": null},
{"n": 46, "uni": "UMSA", "edad": 18, "P1": "Masculino", "P4": "1er - 2do Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para entender la teoría y conceptos", "P9": "Sí, un poco", "P10": "No estoy seguro", "P11": "No", "P12": "Sí", "P13": "La comisión de errores o sesgos en el código", "P14": "Acceso a licencias premium de herramientas IA", "P15": "No", "P11txt": null, "P15txt": null},
{"n": 47, "uni": "UMSA", "edad": 18, "P1": "Masculino", "P4": "1er - 2do Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para entender la teoría y conceptos", "P9": "Sí, notablemente", "P10": "Sí, un poco", "P11": "Sí", "P12": "Sí", "P13": "La dependencia excesiva y pérdida de lógica", "P14": "Capacitaciones y talleres", "P15": "Sí", "P11txt": "Si porque nos ayuda a programar", "P15txt": "Para optimizar procesos"},
{"n": 48, "uni": "UMSA", "edad": 19, "P1": "Masculino", "P4": "1er - 2do Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para encontrar y corregir errores (debugging)", "P9": "Sí, un poco", "P10": "Sí, mucho", "P11": "No", "P12": "No", "P13": "La dependencia excesiva y pérdida de lógica", "P14": "Acceso a licencias premium de herramientas IA", "P15": "No", "P11txt": null, "P15txt": null},
{"n": 49, "uni": "UMSA", "edad": 21, "P1": "Masculino", "P4": "1er - 2do Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para entender la teoría y conceptos", "P9": "No ha cambiado nada", "P10": "Sí, un poco", "P11": "No", "P12": "No", "P13": "La dependencia excesiva y pérdida de lógica", "P14": "Capacitaciones y talleres", "P15": "Sí", "P11txt": null, "P15txt": "de apoyo"},
{"n": 50, "uni": "UMSA", "edad": 19, "P1": "Masculino", "P4": "1er - 2do Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para entender la teoría y conceptos", "P9": "Sí, notablemente", "P10": "Sí, un poco", "P11": "Sí", "P12": "Sí", "P13": "La dependencia excesiva y pérdida de lógica", "P14": "Capacitaciones y talleres", "P15": "Sí", "P11txt": "A", "P15txt": "A"},
{"n": 51, "uni": "UNIFRANZ", "edad": 20, "P1": "Femenino", "P4": "1er - 2do Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para encontrar y corregir errores (debugging)", "P9": "Sí, un poco", "P10": "Sí, un poco", "P11": "No", "P12": "Sí", "P13": "La dependencia excesiva y pérdida de lógica", "P14": "Acceso a licencias premium de herramientas IA", "P15": "Sí", "P11txt": null, "P15txt": "Si, facilita mucho la programacion"},
{"n": 52, "uni": "UNIFRANZ", "edad": 19, "P1": "Masculino", "P4": "1er - 2do Semestre", "P5": "Sí", "P6": "No", "P7": "Nunca", "P8": "No me ayuda en ninguna etapa", "P9": "No ha cambiado nada", "P10": "No estoy seguro", "P11": "No", "P12": "No", "P13": "El plagio académico", "P14": "No necesito apoyo", "P15": "No", "P11txt": null, "P15txt": null},
{"n": 53, "uni": "UPEA", "edad": 21, "P1": "Femenino", "P4": "3er - 4to Semestre", "P5": "Sí", "P6": "Sí", "P7": "Siempre", "P8": "Para escribir código desde cero", "P9": "Sí, notablemente", "P10": "Sí, un poco", "P11": "No", "P12": "Sí", "P13": "La comisión de errores o sesgos en el código", "P14": "Capacitaciones y talleres", "P15": "Sí", "P11txt": null, "P15txt": "A Gemini"},
{"n": 54, "uni": "UNIFRANZ", "edad": 20, "P1": "Femenino", "P4": "1er - 2do Semestre", "P5": "No", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para escribir código desde cero", "P9": "Sí, notablemente", "P10": "Sí, un poco", "P11": "Sí", "P12": "Sí", "P13": "La comisión de errores o sesgos en el código", "P14": "Acceso a licencias premium de herramientas IA", "P15": "Sí", "P11txt": "SI, con claude", "P15txt": "Si, me ayuda con la programacion"},
{"n": 55, "uni": "UNIFRANZ", "edad": 19, "P1": "Masculino", "P4": "1er - 2do Semestre", "P5": "No", "P6": "No", "P7": "Nunca", "P8": "No me ayuda en ninguna etapa", "P9": "No ha cambiado nada", "P10": "Sí, mucho", "P11": "No", "P12": "Sí", "P13": "La dependencia excesiva y pérdida de lógica", "P14": "Capacitaciones y talleres", "P15": "No", "P11txt": null, "P15txt": null},
{"n": 56, "uni": "UNIFRANZ", "edad": 19, "P1": "Masculino", "P4": "1er - 2do Semestre", "P5": "No", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para escribir código desde cero", "P9": "Sí, un poco", "P10": "Sí, un poco", "P11": "No", "P12": "Sí", "P13": "La comisión de errores o sesgos en el código", "P14": "Capacitaciones y talleres", "P15": "Sí", "P11txt": null, "P15txt": "Ayuda a escribir codigos grandes"},
{"n": 57, "uni": "UNIFRANZ", "edad": 20, "P1": "Masculino", "P4": "1er - 2do Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para encontrar y corregir errores (debugging)", "P9": "Sí, notablemente", "P10": "No estoy seguro", "P11": "No", "P12": "Sí", "P13": "La comisión de errores o sesgos en el código", "P14": "Acceso a licencias premium de herramientas IA", "P15": "No", "P11txt": null, "P15txt": null},
{"n": 58, "uni": "UPEA", "edad": 27, "P1": "Femenino", "P4": "9no - 10mo Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para entender la teoría y conceptos", "P9": "Sí, notablemente", "P10": "Sí, mucho", "P11": "No", "P12": "Sí", "P13": "La dependencia excesiva y pérdida de lógica", "P14": "Guías éticas sobre su uso", "P15": "Sí", "P11txt": null, "P15txt": "a) Sí, ChatGPT y Gemini"},
{"n": 59, "uni": "UPEA", "edad": 27, "P1": "Masculino", "P4": "5to - 6to Semestre", "P5": "No", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para entender la teoría y conceptos", "P9": "Sí, notablemente", "P10": "No estoy seguro", "P11": "No", "P12": "Sí", "P13": "La dependencia excesiva y pérdida de lógica", "P14": "Capacitaciones y talleres", "P15": "Sí", "P11txt": null, "P15txt": "a) Sí, GitHub Copilot"},
{"n": 60, "uni": "UPEA", "edad": 22, "P1": "Femenino", "P4": "1er - 2do Semestre", "P5": "Sí", "P6": "Sí", "P7": "Siempre", "P8": "Para escribir código desde cero", "P9": "Sí, un poco", "P10": "Sí, mucho", "P11": "No", "P12": "Sí", "P13": "La dependencia excesiva y pérdida de lógica", "P14": "Acceso a licencias premium de herramientas IA", "P15": "Sí", "P11txt": null, "P15txt": "a) Sí, GitHub Copilot"},
{"n": 61, "uni": "UPEA", "edad": 24, "P1": "Femenino", "P4": "9no - 10mo Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para entender la teoría y conceptos", "P9": "Sí, un poco", "P10": "Sí, mucho", "P11": "No", "P12": "No", "P13": "La comisión de errores o sesgos en el código", "P14": "Capacitaciones y talleres", "P15": "Sí", "P11txt": null, "P15txt": "a) Sí, GitHub Copilot"},
{"n": 62, "uni": "UPEA", "edad": 22, "P1": "Masculino", "P4": "7mo - 8vo Semestre", "P5": "Sí", "P6": "No", "P7": "Nunca", "P8": "No me ayuda en ninguna etapa", "P9": "No ha cambiado nada", "P10": "Sí, un poco", "P11": "No", "P12": "Sí", "P13": "La dependencia excesiva y pérdida de lógica", "P14": "Acceso a licencias premium de herramientas IA", "P15": "No", "P11txt": null, "P15txt": null},
{"n": 63, "uni": "UPEA", "edad": 22, "P1": "Masculino", "P4": "5to - 6to Semestre", "P5": "No", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para encontrar y corregir errores (debugging)", "P9": "Sí, notablemente", "P10": "No estoy seguro", "P11": "No", "P12": "No", "P13": "La comisión de errores o sesgos en el código", "P14": "Guías éticas sobre su uso", "P15": "Sí", "P11txt": null, "P15txt": "a) Sí, ChatGPT"},
{"n": 64, "uni": "UPEA", "edad": 23, "P1": "Masculino", "P4": "3er - 4to Semestre", "P5": "Sí", "P6": "No", "P7": "Nunca", "P8": "No me ayuda en ninguna etapa", "P9": "No ha cambiado nada", "P10": "Sí, un poco", "P11": "No", "P12": "Sí", "P13": "La comisión de errores o sesgos en el código", "P14": "Capacitaciones y talleres", "P15": "No", "P11txt": null, "P15txt": null},
{"n": 65, "uni": "UPEA", "edad": 23, "P1": "Masculino", "P4": "3er - 4to Semestre", "P5": "No", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para escribir código desde cero", "P9": "Sí, notablemente", "P10": "Sí, un poco", "P11": "No", "P12": "Sí", "P13": "La comisión de errores o sesgos en el código", "P14": "Acceso a licencias premium de herramientas IA", "P15": "Sí", "P11txt": null, "P15txt": "a) Sí, GitHub Copilot"},
{"n": 66, "uni": "UPEA", "edad": 24, "P1": "Masculino", "P4": "7mo - 8vo Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para entender la teoría y conceptos", "P9": "Sí, notablemente", "P10": "No estoy seguro", "P11": "No", "P12": "Sí", "P13": "La comisión de errores o sesgos en el código", "P14": "Guías éticas sobre su uso", "P15": "Sí", "P11txt": null, "P15txt": "a) Sí, ChatGPT"},
{"n": 67, "uni": "UPEA", "edad": 25, "P1": "Femenino", "P4": "3er - 4to Semestre", "P5": "Sí", "P6": "Sí", "P7": "Siempre", "P8": "Para encontrar y corregir errores (debugging)", "P9": "Sí, un poco", "P10": "Sí, mucho", "P11": "No", "P12": "Sí", "P13": "La dependencia excesiva y pérdida de lógica", "P14": "Guías éticas sobre su uso", "P15": "Sí", "P11txt": null, "P15txt": "a) Sí, Claude"},
{"n": 68, "uni": "UPEA", "edad": 23, "P1": "Masculino", "P4": "1er - 2do Semestre", "P5": "Sí", "P6": "Sí", "P7": "Siempre", "P8": "Para entender la teoría y conceptos", "P9": "Sí, notablemente", "P10": "No estoy seguro", "P11": "No", "P12": "Sí", "P13": "La dependencia excesiva y pérdida de lógica", "P14": "Capacitaciones y talleres", "P15": "Sí", "P11txt": null, "P15txt": "a) Sí, Claude"},
{"n": 69, "uni": "UPEA", "edad": 24, "P1": "Masculino", "P4": "5to - 6to Semestre", "P5": "Sí", "P6": "Sí", "P7": "Siempre", "P8": "Para documentar o comentar código", "P9": "Sí, notablemente", "P10": "Sí, un poco", "P11": "No", "P12": "Sí", "P13": "El plagio académico", "P14": "Capacitaciones y talleres", "P15": "Sí", "P11txt": null, "P15txt": "a) Sí, GitHub Copilot"},
{"n": 70, "uni": "UPEA", "edad": 20, "P1": "Femenino", "P4": "7mo - 8vo Semestre", "P5": "No", "P6": "Sí", "P7": "Siempre", "P8": "Para documentar o comentar código", "P9": "Sí, un poco", "P10": "Sí, un poco", "P11": "No", "P12": "Sí", "P13": "La comisión de errores o sesgos en el código", "P14": "Acceso a licencias premium de herramientas IA", "P15": "Sí", "P11txt": null, "P15txt": "a) Sí, ChatGPT y Gemini"},
{"n": 71, "uni": "UPEA", "edad": 26, "P1": "Masculino", "P4": "1er - 2do Semestre", "P5": "Sí", "P6": "No", "P7": "Nunca", "P8": "No me ayuda en ninguna etapa", "P9": "No ha cambiado nada", "P10": "Sí, un poco", "P11": "No", "P12": "Sí", "P13": "El plagio académico", "P14": "Guías éticas sobre su uso", "P15": "No", "P11txt": null, "P15txt": null},
{"n": 72, "uni": "UPEA", "edad": 20, "P1": "Masculino", "P4": "5to - 6to Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para documentar o comentar código", "P9": "Sí, notablemente", "P10": "No estoy seguro", "P11": "No", "P12": "Sí", "P13": "El plagio académico", "P14": "Capacitaciones y talleres", "P15": "Sí", "P11txt": null, "P15txt": "a) Sí, GitHub Copilot"},
{"n": 73, "uni": "UPEA", "edad": 25, "P1": "Masculino", "P4": "9no - 10mo Semestre", "P5": "Sí", "P6": "Sí", "P7": "Siempre", "P8": "Para documentar o comentar código", "P9": "Sí, notablemente", "P10": "Sí, mucho", "P11": "No", "P12": "Sí", "P13": "El plagio académico", "P14": "Guías éticas sobre su uso", "P15": "Sí", "P11txt": null, "P15txt": "a) Sí, ChatGPT y Gemini"},
{"n": 74, "uni": "UPEA", "edad": 23, "P1": "Femenino", "P4": "3er - 4to Semestre", "P5": "Sí", "P6": "Sí", "P7": "Siempre", "P8": "Para escribir código desde cero", "P9": "Sí, notablemente", "P10": "Sí, un poco", "P11": "No", "P12": "Sí", "P13": "El plagio académico", "P14": "Capacitaciones y talleres", "P15": "Sí", "P11txt": null, "P15txt": "a) Sí, ChatGPT y Gemini"},
{"n": 75, "uni": "UPEA", "edad": 25, "P1": "Femenino", "P4": "5to - 6to Semestre", "P5": "Sí", "P6": "Sí", "P7": "Siempre", "P8": "Para encontrar y corregir errores (debugging)", "P9": "Sí, notablemente", "P10": "Sí, mucho", "P11": "No", "P12": "Sí", "P13": "La comisión de errores o sesgos en el código", "P14": "Acceso a licencias premium de herramientas IA", "P15": "Sí", "P11txt": null, "P15txt": "a) Sí, ChatGPT y Gemini"},
{"n": 76, "uni": "UPEA", "edad": 20, "P1": "Masculino", "P4": "9no - 10mo Semestre", "P5": "Sí", "P6": "Sí", "P7": "Siempre", "P8": "Para encontrar y corregir errores (debugging)", "P9": "Sí, un poco", "P10": "Sí, un poco", "P11": "No", "P12": "Sí", "P13": "La dependencia excesiva y pérdida de lógica", "P14": "Guías éticas sobre su uso", "P15": "Sí", "P11txt": null, "P15txt": "a) Sí, ChatGPT"},
{"n": 77, "uni": "UPEA", "edad": 25, "P1": "Masculino", "P4": "7mo - 8vo Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para entender la teoría y conceptos", "P9": "Sí, un poco", "P10": "No estoy seguro", "P11": "No", "P12": "No", "P13": "La comisión de errores o sesgos en el código", "P14": "Capacitaciones y talleres", "P15": "Sí", "P11txt": null, "P15txt": "a) Sí, ChatGPT y Gemini"},
{"n": 78, "uni": "UPEA", "edad": 19, "P1": "Masculino", "P4": "1er - 2do Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para escribir código desde cero", "P9": "Sí, un poco", "P10": "Sí, un poco", "P11": "No", "P12": "Sí", "P13": "La comisión de errores o sesgos en el código", "P14": "Guías éticas sobre su uso", "P15": "Sí", "P11txt": null, "P15txt": "a) Sí, GitHub Copilot"},
{"n": 79, "uni": "UPEA", "edad": 25, "P1": "Masculino", "P4": "1er - 2do Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para documentar o comentar código", "P9": "Sí, notablemente", "P10": "Sí, mucho", "P11": "No", "P12": "No", "P13": "La comisión de errores o sesgos en el código", "P14": "Guías éticas sobre su uso", "P15": "Sí", "P11txt": null, "P15txt": "a) Sí, Claude"},
{"n": 80, "uni": "UPEA", "edad": 23, "P1": "Masculino", "P4": "5to - 6to Semestre", "P5": "Sí", "P6": "No", "P7": "Nunca", "P8": "No me ayuda en ninguna etapa", "P9": "No ha cambiado nada", "P10": "Sí, mucho", "P11": "No", "P12": "Sí", "P13": "El plagio académico", "P14": "Guías éticas sobre su uso", "P15": "No", "P11txt": null, "P15txt": null},
{"n": 81, "uni": "UPEA", "edad": 23, "P1": "Masculino", "P4": "5to - 6to Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para encontrar y corregir errores (debugging)", "P9": "Sí, un poco", "P10": "Sí, mucho", "P11": "No", "P12": "Sí", "P13": "La dependencia excesiva y pérdida de lógica", "P14": "Guías éticas sobre su uso", "P15": "Sí", "P11txt": null, "P15txt": "a) Sí, ChatGPT"},
{"n": 82, "uni": "UPEA", "edad": 24, "P1": "Masculino", "P4": "1er - 2do Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para entender la teoría y conceptos", "P9": "Sí, notablemente", "P10": "Sí, mucho", "P11": "No", "P12": "Sí", "P13": "La comisión de errores o sesgos en el código", "P14": "Guías éticas sobre su uso", "P15": "Sí", "P11txt": null, "P15txt": "a) Sí, GitHub Copilot"},
{"n": 83, "uni": "UPEA", "edad": 19, "P1": "Femenino", "P4": "9no - 10mo Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para escribir código desde cero", "P9": "Sí, notablemente", "P10": "Sí, mucho", "P11": "No", "P12": "Sí", "P13": "El plagio académico", "P14": "Capacitaciones y talleres", "P15": "Sí", "P11txt": null, "P15txt": "a) Sí, ChatGPT"},
{"n": 84, "uni": "UPEA", "edad": 27, "P1": "Masculino", "P4": "1er - 2do Semestre", "P5": "Sí", "P6": "Sí", "P7": "Siempre", "P8": "Para entender la teoría y conceptos", "P9": "Sí, un poco", "P10": "Sí, un poco", "P11": "No", "P12": "No", "P13": "El plagio académico", "P14": "Guías éticas sobre su uso", "P15": "Sí", "P11txt": null, "P15txt": "a) Sí, ChatGPT"},
{"n": 85, "uni": "UPEA", "edad": 22, "P1": "Masculino", "P4": "5to - 6to Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para documentar o comentar código", "P9": "Sí, un poco", "P10": "No estoy seguro", "P11": "No", "P12": "Sí", "P13": "La dependencia excesiva y pérdida de lógica", "P14": "Capacitaciones y talleres", "P15": "Sí", "P11txt": null, "P15txt": "a) Sí, ChatGPT"},
{"n": 86, "uni": "UPEA", "edad": 22, "P1": "Femenino", "P4": "5to - 6to Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para documentar o comentar código", "P9": "Sí, notablemente", "P10": "No estoy seguro", "P11": "No", "P12": "Sí", "P13": "El plagio académico", "P14": "Acceso a licencias premium de herramientas IA", "P15": "Sí", "P11txt": null, "P15txt": "a) Sí, Claude"},
{"n": 87, "uni": "UPEA", "edad": 20, "P1": "Masculino", "P4": "3er - 4to Semestre", "P5": "Sí", "P6": "No", "P7": "Nunca", "P8": "No me ayuda en ninguna etapa", "P9": "No ha cambiado nada", "P10": "No estoy seguro", "P11": "No", "P12": "Sí", "P13": "El plagio académico", "P14": "Acceso a licencias premium de herramientas IA", "P15": "No", "P11txt": null, "P15txt": null},
{"n": 88, "uni": "UPEA", "edad": 25, "P1": "Masculino", "P4": "3er - 4to Semestre", "P5": "Sí", "P6": "Sí", "P7": "Siempre", "P8": "Para encontrar y corregir errores (debugging)", "P9": "Sí, un poco", "P10": "Sí, mucho", "P11": "No", "P12": "Sí", "P13": "La comisión de errores o sesgos en el código", "P14": "Acceso a licencias premium de herramientas IA", "P15": "Sí", "P11txt": null, "P15txt": "a) Sí, Claude"},
{"n": 89, "uni": "UPEA", "edad": 24, "P1": "Masculino", "P4": "3er - 4to Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para documentar o comentar código", "P9": "Sí, un poco", "P10": "Sí, un poco", "P11": "Sí", "P12": "Sí", "P13": "El plagio académico", "P14": "Acceso a licencias premium de herramientas IA", "P15": "Sí", "P11txt": "a) Sí, por algunos pocos docentes para buscar errores", "P15txt": "a) Sí, ChatGPT"},
{"n": 90, "uni": "UPEA", "edad": 23, "P1": "Masculino", "P4": "7mo - 8vo Semestre", "P5": "Sí", "P6": "No", "P7": "Nunca", "P8": "No me ayuda en ninguna etapa", "P9": "No ha cambiado nada", "P10": "Sí, un poco", "P11": "No", "P12": "Sí", "P13": "La comisión de errores o sesgos en el código", "P14": "Guías éticas sobre su uso", "P15": "No", "P11txt": null, "P15txt": null},
{"n": 91, "uni": "UPEA", "edad": 20, "P1": "Femenino", "P4": "7mo - 8vo Semestre", "P5": "Sí", "P6": "Sí", "P7": "Siempre", "P8": "Para documentar o comentar código", "P9": "Sí, notablemente", "P10": "Sí, mucho", "P11": "No", "P12": "Sí", "P13": "El plagio académico", "P14": "Guías éticas sobre su uso", "P15": "Sí", "P11txt": null, "P15txt": "a) Sí, Claude"},
{"n": 92, "uni": "UPEA", "edad": 20, "P1": "Masculino", "P4": "5to - 6to Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para documentar o comentar código", "P9": "Sí, notablemente", "P10": "No estoy seguro", "P11": "No", "P12": "Sí", "P13": "La comisión de errores o sesgos en el código", "P14": "Capacitaciones y talleres", "P15": "Sí", "P11txt": null, "P15txt": "a) Sí, Claude"},
{"n": 93, "uni": "UMSA", "edad": 25, "P1": "Masculino", "P4": "9no - 10mo Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para escribir código desde cero", "P9": "Sí, notablemente", "P10": "Sí, un poco", "P11": "Sí", "P12": "Sí", "P13": "El plagio académico", "P14": "Capacitaciones y talleres", "P15": "Sí", "P11txt": "Si por la razón de que lo vemos como una herramienta de apoyo.", "P15txt": "Si por la razón que la IA es como una docente privado"},
{"n": 94, "uni": "UMSA", "edad": 19, "P1": "Masculino", "P4": "1er - 2do Semestre", "P5": "Sí", "P6": "Sí", "P7": "Siempre", "P8": "Para encontrar y corregir errores (debugging)", "P9": "Sí, notablemente", "P10": "Sí, un poco", "P11": "No", "P12": "Sí", "P13": "La comisión de errores o sesgos en el código", "P14": "Acceso a licencias premium de herramientas IA", "P15": "Sí", "P11txt": null, "P15txt": "Si nos ayuda a comprender mejor el código"},
{"n": 95, "uni": "UMSA", "edad": 19, "P1": "Femenino", "P4": "3er - 4to Semestre", "P5": "Sí", "P6": "Sí", "P7": "Siempre", "P8": "Para encontrar y corregir errores (debugging)", "P9": "Sí, notablemente", "P10": "No, en absoluto", "P11": "Sí", "P12": "Sí", "P13": "La dependencia excesiva y pérdida de lógica", "P14": "Guías éticas sobre su uso", "P15": "Sí", "P11txt": "Sí, para explorar y comprender conceptos, y generar ideas que estructuren el pensamiento.", "P15txt": "Si, ChatGPT, Claude y GitHub Copilot, para resolver dudas de sintaxis, explicar fragmentos de código y como guía de apoyo."},
{"n": 96, "uni": "UNIFRANZ", "edad": 19, "P1": "Femenino", "P4": "1er - 2do Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para entender la teoría y conceptos", "P9": "No ha cambiado nada", "P10": "Sí, un poco", "P11": "No", "P12": "Sí", "P13": "La dependencia excesiva y pérdida de lógica", "P14": "Acceso a licencias premium de herramientas IA", "P15": "Sí", "P11txt": null, "P15txt": "Si, para guiarse"},
{"n": 97, "uni": "UNIFRANZ", "edad": 21, "P1": "Masculino", "P4": "1er - 2do Semestre", "P5": "Sí", "P6": "Sí", "P7": "Ocasionalmente", "P8": "Para encontrar y corregir errores (debugging)", "P9": "Sí, un poco", "P10": "Sí, mucho", "P11": "No", "P12": "No", "P13": "Ningún riesgo", "P14": "Capacitaciones y talleres", "P15": "Sí", "P11txt": null, "P15txt": "para corregir los errores"},
{"n": 98, "uni": "UNIFRANZ", "edad": 20, "P1": "Masculino", "P4": "3er - 4to Semestre", "P5": "Sí", "P6": "No", "P7": "Ocasionalmente", "P8": "Para entender la teoría y conceptos", "P9": "Sí, un poco", "P10": "Sí, mucho", "P11": "No", "P12": "Sí", "P13": "La dependencia excesiva y pérdida de lógica", "P14": "Capacitaciones y talleres", "P15": "No", "P11txt": null, "P15txt": null}
];
