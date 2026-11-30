/*
 * Encuesta sobre el prototipo de Path 6, en castellano e inglés. Las dos
 * versiones llevan los mismos id y el mismo orden de opciones, para poder
 * juntar las respuestas.
 */
export type Pregunta = {
  id: string
  pregunta: string
  ayuda?: string
  obligatoria?: boolean
} & (
  | { tipo: 'una' | 'varias'; opciones: string[] }
  | { tipo: 'escala'; desde: number; hasta: number; extremos: [string, string] }
  | { tipo: 'matriz'; filas: string[]; extremos: [string, string] }
  | { tipo: 'texto' | 'email' }
)

export type TextosEncuesta = {
  /** Texto de la tira, cerrada y desplegada */
  abrir: string
  cerrar: string
  titulo: string
  intro: string
  empezar: string
  /** Primera pregunta: con la última opción (no probado) no se sigue */
  probado: { pregunta: string; opciones: string[] }
  sinProbar: string
  secciones: { titulo: string; nota?: string; preguntas: Pregunta[] }[]
  paso: (n: number, total: number) => string
  atras: string
  siguiente: string
  enviar: string
  falta: string
  faltanFilas: string
  privacidad: string
  ok: string
}

export const encuestaEs: TextosEncuesta = {
  abrir: '¿Lo has probado? Dame tu opinión',
  cerrar: 'Cerrar la encuesta',
  titulo: '¿Qué piensas de Path 6?',
  intro:
    'Quiero saber qué piensas de la app antes de seguir desarrollándola: qué se entiende, qué cuesta, qué te resulta útil y qué falta. Son unos 7 minutos y casi todo se responde con un toque. No hay respuestas buenas ni malas: lo que no te guste es lo que más me sirve.',
  empezar: 'Empezar la encuesta',
  probado: {
    pregunta: '¿Has probado el prototipo?',
    opciones: ['Sí, lo he recorrido con calma', 'Sí, lo he mirado un rato', 'Todavía no'],
  },
  sinProbar:
    'Pruébalo primero aquí arriba o en pantalla completa: elige un perfil y recorre la app unos minutos. Después vuelve y cambia esta respuesta.',
  secciones: [
    {
      titulo: 'Sobre ti',
      preguntas: [
        {
          id: 'perfil',
          tipo: 'varias',
          pregunta: '¿Qué eres en el mundo del libro?',
          ayuda: 'Puedes elegir varias.',
          obligatoria: true,
          opciones: ['Autor/a', 'Lector/a beta', 'Corrector/a', 'Ilustrador/a', 'Leo por gusto', 'Otro'],
        },
        {
          id: 'experiencia',
          tipo: 'una',
          pregunta: '¿En qué momento estás?',
          opciones: ['Empezando o en formación', 'Con algún trabajo o libro terminado', 'Con varios trabajos o libros publicados', 'No me dedico a ello'],
        },
        {
          id: 'colaborado',
          tipo: 'una',
          pregunta: '¿Has contratado o hecho alguna vez lectura beta, corrección o ilustración?',
          opciones: ['Sí, varias veces', 'Sí, una vez', 'No, pero lo he buscado', 'No'],
        },
        {
          id: 'dispositivo',
          tipo: 'una',
          pregunta: '¿Dónde has probado el prototipo?',
          opciones: ['Móvil', 'Ordenador', 'Tablet', 'En varios'],
        },
        {
          id: 'roles',
          tipo: 'varias',
          pregunta: '¿Con qué perfiles lo has probado?',
          ayuda: 'Puedes elegir varios.',
          opciones: ['Autor/a (Ana)', 'Lector/a beta (Lucía)', 'Corrector/a (Pablo)', 'Ilustrador/a (Irene)'],
        },
      ],
    },
    {
      titulo: 'Primera impresión',
      preguntas: [
        { id: 'explica', tipo: 'texto', pregunta: 'Si se lo contaras a alguien, ¿qué dirías que es Path 6?' },
        {
          id: 'claro',
          tipo: 'una',
          pregunta: '¿Entendiste para qué sirve nada más entrar?',
          obligatoria: true,
          opciones: ['Sí, a la primera', 'Me costó un poco', 'Lo entendí al rato de usarla', 'Sigo sin tenerlo claro'],
        },
        {
          id: 'palabras',
          tipo: 'varias',
          pregunta: '¿Qué palabras la describen mejor?',
          ayuda: 'Elige las que quieras.',
          opciones: ['Clara', 'Confusa', 'Cercana', 'Fría', 'Profesional', 'Infantil', 'Moderna', 'Recargada', 'Fiable', 'Poco fiable', 'Original', 'Aburrida'],
        },
        {
          id: 'diseno',
          tipo: 'escala',
          pregunta: '¿Qué te parece el diseño: colores, letra e ilustraciones?',
          desde: 1,
          hasta: 5,
          extremos: ['No me gusta', 'Me encanta'],
        },
      ],
    },
    {
      titulo: 'Facilidad de uso',
      nota: 'Diez frases. Marca cuánto estás de acuerdo con cada una y fíjate: unas son positivas y otras negativas.',
      preguntas: [
        {
          id: 'sus',
          tipo: 'matriz',
          pregunta: '¿Cuánto estás de acuerdo?',
          obligatoria: true,
          extremos: ['Nada de acuerdo', 'Totalmente de acuerdo'],
          filas: [
            'Creo que usaría esta app con frecuencia.',
            'La app me ha parecido más complicada de lo necesario.',
            'La app me ha parecido fácil de usar.',
            'Creo que necesitaría ayuda de otra persona para usarla.',
            'Las distintas funciones están bien integradas.',
            'Hay demasiadas cosas incoherentes en la app.',
            'Imagino que la mayoría aprendería a usarla muy rápido.',
            'La app me ha parecido incómoda de usar.',
            'Me he sentido con seguridad al usarla.',
            'He tenido que aprender muchas cosas antes de poder manejarme.',
          ],
        },
        { id: 'atasco', tipo: 'texto', pregunta: '¿En qué momento te has perdido o atascado?', ayuda: 'Cuéntame qué querías hacer y qué ha pasado.' },
      ],
    },
    {
      titulo: 'Las funciones',
      preguntas: [
        {
          id: 'utilidad',
          tipo: 'matriz',
          pregunta: '¿Cómo de útil te parece cada una?',
          ayuda: 'Deja en blanco las que no hayas visto.',
          extremos: ['Nada útil', 'Muy útil'],
          filas: [
            'El camino del libro por etapas',
            'Buscar profesionales con filtros',
            'Los perfiles con nivel, formación y motivo',
            'Las pruebas gratis de un capítulo para comparar',
            'El visor de correcciones e informes',
            'El precio recomendado según el nivel',
            'El pago protegido',
            'El camino profesional de quien trabaja',
          ],
        },
        {
          id: 'favorita',
          tipo: 'una',
          pregunta: 'Si solo pudiera quedar una, ¿cuál sería?',
          opciones: ['El camino del libro', 'La búsqueda', 'Los perfiles', 'Las pruebas gratis', 'El visor', 'El precio recomendado', 'El pago protegido', 'El camino profesional'],
        },
        { id: 'falta', tipo: 'texto', pregunta: '¿Qué función echas en falta?' },
      ],
    },
    {
      titulo: 'Confianza y precio',
      preguntas: [
        {
          id: 'confianza',
          tipo: 'escala',
          pregunta: '¿Te fiarías de contratar o trabajar a través de Path 6?',
          obligatoria: true,
          desde: 1,
          hasta: 5,
          extremos: ['Nada', 'Del todo'],
        },
        {
          id: 'mas-confianza',
          tipo: 'varias',
          pregunta: '¿Qué te daría más confianza?',
          ayuda: 'Puedes elegir varias.',
          opciones: ['Más valoraciones reales', 'Formación verificada', 'Ver trabajos anteriores', 'Hablar antes de contratar', 'Un contrato claro', 'Devolución del dinero', 'Proteger mi manuscrito', 'Ya me da confianza'],
        },
        {
          id: 'precio',
          tipo: 'una',
          pregunta: '¿Se entiende por qué cada profesional cuesta lo que cuesta?',
          opciones: ['Sí, perfectamente', 'Más o menos', 'No', 'No me he fijado'],
        },
        {
          id: 'justo',
          tipo: 'una',
          pregunta: '¿Cómo ves los precios que aparecen?',
          opciones: ['Demasiado bajos', 'Algo bajos', 'Justos', 'Algo altos', 'Demasiado altos', 'No lo sé'],
        },
        {
          id: 'modelo',
          tipo: 'una',
          pregunta: '¿Cómo preferirías pagar por usar Path 6?',
          opciones: ['Gratis con comisión por encargo', 'Gratis con funciones de pago', 'Suscripción mensual', 'Gratis con anuncios', 'No pagaría'],
        },
      ],
    },
    {
      titulo: 'Para terminar',
      preguntas: [
        {
          id: 'usaria',
          tipo: 'una',
          pregunta: '¿Usarías Path 6 cuando salga?',
          obligatoria: true,
          opciones: ['Sí, seguro', 'Probablemente sí', 'No lo sé', 'Probablemente no', 'No'],
        },
        {
          id: 'nps',
          tipo: 'escala',
          pregunta: '¿La recomendarías a alguien que escriba, corrija o ilustre?',
          obligatoria: true,
          desde: 0,
          hasta: 10,
          extremos: ['Nada probable', 'Muy probable'],
        },
        { id: 'porque', tipo: 'texto', pregunta: '¿Por qué esa nota?' },
        { id: 'gusta', tipo: 'texto', pregunta: '¿Qué es lo que más te ha gustado?' },
        { id: 'cambia', tipo: 'texto', pregunta: 'Si pudieras cambiar una sola cosa, ¿cuál sería?' },
        {
          id: 'entrevista',
          tipo: 'una',
          pregunta: '¿Harías una videollamada de 20 minutos para contarme más?',
          opciones: ['Sí', 'Quizá', 'No'],
        },
        { id: 'email', tipo: 'email', pregunta: 'Tu email', ayuda: 'Solo si quieres que te escriba. Sin él, la encuesta es anónima.' },
      ],
    },
  ],
  paso: (n, total) => `Parte ${n} de ${total}`,
  atras: 'Atrás',
  siguiente: 'Siguiente',
  enviar: 'Enviar la encuesta',
  falta: 'Responde a esta pregunta para seguir.',
  faltanFilas: 'Falta responder alguna frase.',
  privacidad: 'Tus respuestas me llegan por correo y solo las uso para mejorar Path 6 y contar los resultados de forma anónima.',
  ok: '¡Encuesta enviada! Muchas gracias: tu opinión decide lo siguiente que cambio.',
}

export const encuestaEn: TextosEncuesta = {
  abrir: 'Have you tried it? Tell me what you think',
  cerrar: 'Close the survey',
  titulo: 'What do you think of Path 6?',
  intro:
    'I want to know what you think of the app before developing it further: what’s clear, what’s hard, what’s useful and what’s missing. It takes about 7 minutes and most answers are a single tap. There are no right or wrong answers: what you don’t like helps me the most.',
  empezar: 'Start the survey',
  probado: {
    pregunta: 'Have you tried the prototype?',
    opciones: ['Yes, I explored it properly', 'Yes, I had a quick look', 'Not yet'],
  },
  sinProbar:
    'Try it first, right above or in full screen: pick a profile and explore the app for a few minutes. Then come back and change this answer.',
  secciones: [
    {
      titulo: 'About you',
      preguntas: [
        {
          id: 'perfil',
          tipo: 'varias',
          pregunta: 'What are you in the book world?',
          ayuda: 'You can choose several.',
          obligatoria: true,
          opciones: ['Author', 'Beta reader', 'Proofreader', 'Illustrator', 'I read for pleasure', 'Other'],
        },
        {
          id: 'experiencia',
          tipo: 'una',
          pregunta: 'Where are you right now?',
          opciones: ['Starting out or training', 'With a job or book finished', 'With several jobs or books published', 'I don’t do this'],
        },
        {
          id: 'colaborado',
          tipo: 'una',
          pregunta: 'Have you ever hired or done beta reading, proofreading or illustration?',
          opciones: ['Yes, several times', 'Yes, once', 'No, but I’ve looked for it', 'No'],
        },
        {
          id: 'dispositivo',
          tipo: 'una',
          pregunta: 'Where did you try the prototype?',
          opciones: ['Phone', 'Computer', 'Tablet', 'On several'],
        },
        {
          id: 'roles',
          tipo: 'varias',
          pregunta: 'Which profiles did you try?',
          ayuda: 'You can choose several.',
          opciones: ['Author (Ana)', 'Beta reader (Lucía)', 'Proofreader (Pablo)', 'Illustrator (Irene)'],
        },
      ],
    },
    {
      titulo: 'First impression',
      preguntas: [
        { id: 'explica', tipo: 'texto', pregunta: 'If you told someone about it, what would you say Path 6 is?' },
        {
          id: 'claro',
          tipo: 'una',
          pregunta: 'Did you understand what it’s for right away?',
          obligatoria: true,
          opciones: ['Yes, straight away', 'It took me a moment', 'After using it for a while', 'I’m still not sure'],
        },
        {
          id: 'palabras',
          tipo: 'varias',
          pregunta: 'Which words describe it best?',
          ayuda: 'Choose as many as you like.',
          opciones: ['Clear', 'Confusing', 'Friendly', 'Cold', 'Professional', 'Childish', 'Modern', 'Cluttered', 'Trustworthy', 'Untrustworthy', 'Original', 'Boring'],
        },
        {
          id: 'diseno',
          tipo: 'escala',
          pregunta: 'What do you think of the design: colours, type and illustrations?',
          desde: 1,
          hasta: 5,
          extremos: ['I don’t like it', 'I love it'],
        },
      ],
    },
    {
      titulo: 'Ease of use',
      nota: 'Ten statements. Mark how much you agree with each, and take care: some are positive and some negative.',
      preguntas: [
        {
          id: 'sus',
          tipo: 'matriz',
          pregunta: 'How much do you agree?',
          obligatoria: true,
          extremos: ['Strongly disagree', 'Strongly agree'],
          filas: [
            'I think I would use this app frequently.',
            'I found the app unnecessarily complex.',
            'I thought the app was easy to use.',
            'I think I would need someone’s help to use it.',
            'I found the various functions well integrated.',
            'There was too much inconsistency in the app.',
            'I imagine most people would learn to use it very quickly.',
            'I found the app awkward to use.',
            'I felt confident using it.',
            'I needed to learn a lot before I could get going.',
          ],
        },
        { id: 'atasco', tipo: 'texto', pregunta: 'When did you get lost or stuck?', ayuda: 'Tell me what you wanted to do and what happened.' },
      ],
    },
    {
      titulo: 'The features',
      preguntas: [
        {
          id: 'utilidad',
          tipo: 'matriz',
          pregunta: 'How useful is each one?',
          ayuda: 'Leave blank the ones you haven’t seen.',
          extremos: ['Not useful', 'Very useful'],
          filas: [
            'The book’s path in stages',
            'Searching for professionals with filters',
            'Profiles with level, training and reason',
            'Free one-chapter samples to compare',
            'The correction and report viewer',
            'The recommended price by level',
            'Protected payment',
            'The professional’s own career path',
          ],
        },
        {
          id: 'favorita',
          tipo: 'una',
          pregunta: 'If only one could stay, which would it be?',
          opciones: ['The book’s path', 'Search', 'Profiles', 'Free samples', 'The viewer', 'The recommended price', 'Protected payment', 'The career path'],
        },
        { id: 'falta', tipo: 'texto', pregunta: 'What feature is missing?' },
      ],
    },
    {
      titulo: 'Trust and price',
      preguntas: [
        {
          id: 'confianza',
          tipo: 'escala',
          pregunta: 'Would you trust Path 6 to hire or work through?',
          obligatoria: true,
          desde: 1,
          hasta: 5,
          extremos: ['Not at all', 'Completely'],
        },
        {
          id: 'mas-confianza',
          tipo: 'varias',
          pregunta: 'What would make you trust it more?',
          ayuda: 'You can choose several.',
          opciones: ['More real reviews', 'Verified training', 'Seeing previous work', 'Talking before hiring', 'A clear contract', 'Money back', 'Protecting my manuscript', 'I already trust it'],
        },
        {
          id: 'precio',
          tipo: 'una',
          pregunta: 'Is it clear why each professional costs what they cost?',
          opciones: ['Yes, perfectly', 'More or less', 'No', 'I didn’t notice'],
        },
        {
          id: 'justo',
          tipo: 'una',
          pregunta: 'How do you see the prices shown?',
          opciones: ['Far too low', 'A bit low', 'Fair', 'A bit high', 'Far too high', 'I don’t know'],
        },
        {
          id: 'modelo',
          tipo: 'una',
          pregunta: 'How would you rather pay to use Path 6?',
          opciones: ['Free with a fee per job', 'Free with paid features', 'Monthly subscription', 'Free with ads', 'I wouldn’t pay'],
        },
      ],
    },
    {
      titulo: 'To finish',
      preguntas: [
        {
          id: 'usaria',
          tipo: 'una',
          pregunta: 'Would you use Path 6 when it launches?',
          obligatoria: true,
          opciones: ['Yes, definitely', 'Probably', 'I don’t know', 'Probably not', 'No'],
        },
        {
          id: 'nps',
          tipo: 'escala',
          pregunta: 'Would you recommend it to someone who writes, proofreads or illustrates?',
          obligatoria: true,
          desde: 0,
          hasta: 10,
          extremos: ['Not likely', 'Very likely'],
        },
        { id: 'porque', tipo: 'texto', pregunta: 'Why that score?' },
        { id: 'gusta', tipo: 'texto', pregunta: 'What did you like most?' },
        { id: 'cambia', tipo: 'texto', pregunta: 'If you could change just one thing, what would it be?' },
        {
          id: 'entrevista',
          tipo: 'una',
          pregunta: 'Would you do a 20-minute video call to tell me more?',
          opciones: ['Yes', 'Maybe', 'No'],
        },
        { id: 'email', tipo: 'email', pregunta: 'Your email', ayuda: 'Only if you’d like me to write to you. Without it, the survey is anonymous.' },
      ],
    },
  ],
  paso: (n, total) => `Part ${n} of ${total}`,
  atras: 'Back',
  siguiente: 'Next',
  enviar: 'Send the survey',
  falta: 'Answer this question to continue.',
  faltanFilas: 'Some statements are still unanswered.',
  privacidad: 'Your answers reach me by email and I only use them to improve Path 6 and share the results anonymously.',
  ok: 'Survey sent! Thank you so much: your opinion decides what I change next.',
}
