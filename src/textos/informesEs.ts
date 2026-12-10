/**
 * Informes del laboratorio: la misma estructura que los expedientes de los
 * proyectos (cabecera, en resumen, contexto y reto, investigación, solución,
 * decisiones, IA y resultados), contada como un informe de experimento.
 * Path 6 toma su contenido de su expediente; los observatorios, de aquí.
 * Todo sale de lo que publican las propias webs: nada inventado.
 */

export type PasoInforme = { img: string; titulo: string; texto: string }

export type Informe = {
  categoria: string
  lead: string
  ficha: { k: string; v: string }[]
  /** El experimento en vivo */
  url: string
  resumen: { problema: string; papel: string; decision: string }
  resultado: string
  reto: { titulo: string; texto: string[]; objetivo: string }
  investigacion: { titulo: string; nota: string; metodos: string[]; hallazgos: string[] }
  solucion: {
    titulo: string
    nota: string
    aviso?: string
    grupos: { titulo: string; nota?: string; formato: 'movil' | 'escritorio'; pasos: PasoInforme[] }[]
  }
  decisiones: { titulo: string; nota: string; items: { tab: string; antes: string; despues: string }[] }
  ia: { intro: string; etiquetas: string[]; pasos: { titulo: string; texto: string }[] }
  resultados: { conclusiones: string[]; limites?: string[] }
  alt: Record<string, string>
}

export type InformeObs = 'socio' | 'desinfo'

export const informesEs: Record<InformeObs, Informe> = {
  socio: {
    categoria: 'Datos abiertos · IA · Mapa interactivo',
    lead: 'Un observatorio que intenta entender qué divide a cada sociedad, de qué se habla y con qué enfoque, y cómo es su tejido social. Cada mañana publica un mapa del mundo y otro de España por comunidades con la crispación política, el riesgo y su tendencia, a partir de fuentes abiertas.',
    ficha: [
      { k: 'Cliente', v: 'Proyecto propio' },
      { k: 'Mi rol', v: 'Concepto, diseño de la información, interfaz web y dirección del sistema de agentes de IA' },
      { k: 'Equipo', v: 'Proyecto individual' },
      { k: 'Contexto', v: 'Proyecto propio · 2026 · se publica cada día' },
      { k: 'Herramientas', v: 'Claude (agentes de IA) · GDELT · V-Dem · UCDP · INFORM · Eurostat · Bluesky' },
    ],
    url: 'https://observatorio-sociocultural.vercel.app/',
    resumen: {
      problema:
        'La información sobre el clima social de un país está repartida entre índices anuales, registros de conflictos y miles de noticias diarias, y casi nunca explica de dónde sale cada cifra ni cuánto fiarse de ella.',
      papel:
        'Ideé y diseñé el observatorio: qué medir, cómo leerlo en un mapa y cómo contar la incertidumbre. Lo construí con agentes de IA, separando el código que calcula de la IA que redacta.',
      decision:
        'La IA nunca calcula ni cambia una cifra: un programa con reglas fijas hace las cuentas, los agentes de IA solo leen titulares y redactan, y el código rechaza cualquier texto con un número que no esté en los datos.',
    },
    resultado:
      'Un observatorio que se publica solo cada mañana: 249 países y 19 comunidades autónomas en el mapa, con fichas, narrativas, una bitácora de cada paso y una auditoría de lo publicado.',
    reto: {
      titulo: 'Contexto y reto',
      texto: [
        'Para entender una sociedad no basta con saber si está en crisis: hay que saber qué la divide, de qué se habla y con qué enfoque. Los índices que lo miden se publican una vez al año, y la prensa cambia cada día.',
        'Juntar las dos cosas tiene trampas: un país con mucha prensa parece más tenso, una región con cinco noticias puede pintarse de rojo por un solo suceso y un modelo de lenguaje puede inventarse una cifra.',
        'El reto era diseñar un barómetro diario comprensible para cualquiera y honesto con lo que no sabe.',
      ],
      objetivo: 'Que cualquiera vea de un vistazo el clima social de cada país y de cada comunidad, y pueda comprobar de dónde sale cada cifra.',
    },
    investigacion: {
      titulo: 'Investigación',
      nota: 'Antes de diseñar el mapa definí qué se mide y con qué fuentes. Separé tres capas que a menudo se confunden (clima social, tejido social y riesgo) y elegí para cada una fuentes públicas y datos agregados, nunca de personas concretas.',
      metodos: ['Fuentes abiertas', 'Índices compuestos', 'Análisis de prensa · GDELT', 'Análisis de sensibilidad', 'Validación externa', 'Diseño de la información'],
      hallazgos: [
        'Contar noticias engaña: de un país grande siempre hay más. Por eso se mira qué parte de su prensa habla de cada cosa, no cuántas noticias hay.',
        'Con pocas noticias, un solo suceso lo llena todo; pasó con Murcia y Castilla-La Mancha. Ahora cada zona parte de un punto prudente y, con menos de 50 sucesos en 7 días, sale con rayas.',
        'La prensa cuenta, pero no es lo que pasa: el riesgo se apoya en hechos verificados (UCDP) y en la fragilidad de fondo (INFORM y Banco Mundial), y la prensa queda como señal temprana.',
        'Crispación no es riesgo: un país muy polarizado puede ser estable, así que son dos índices separados.',
        'Los pesos son una decisión: recalculado cada día con 18 combinaciones distintas, la clasificación se parece al menos en un 99 %.',
        'Frente a los 30 países que ACLED sitúa en conflicto extremo o alto, el índice da más riesgo al país en conflicto 99 veces de cada 100.',
      ],
    },
    solucion: {
      titulo: 'La solución',
      nota: 'Un mapa claro como pieza central, con tres capas (crispación, riesgo y tendencia), un panorama del día y una ficha por país. Cada capa se ve por separado, y la metodología y el trabajo de la IA no están escondidos: tienen sus propias pestañas.',
      grupos: [
        {
          titulo: 'El observatorio, pestaña a pestaña',
          formato: 'escritorio',
          pasos: [
            { img: 'mundo', titulo: 'Mundo', texto: 'Mapa de crispación política, panorama del día y los países más crispados. Las zonas con pocos datos salen con rayas.' },
            { img: 'ficha', titulo: 'Ficha de país', texto: 'Su resumen, la crispación desglosada pieza a pieza, el tejido social y otras señales, con un enlace para ver su riesgo.' },
            { img: 'segunda', titulo: 'España por comunidades', texto: 'El mismo barómetro por comunidades autónomas, en la misma escala que los países. En la capa de riesgo, cada comunidad se colorea con la tensión de su prensa.' },
            { img: 'ia', titulo: 'Cómo trabaja la IA', texto: 'Tres reglas y los diez pasos de cada mañana, en dos fases, con la auditoría de lo publicado.' },
            { img: 'metodo', titulo: 'Metodología', texto: 'Cómo se hacen las cifras, paso a paso y en lenguaje llano, con sus límites y las fuentes usadas hoy.' },
          ],
        },
        {
          titulo: 'En el móvil',
          formato: 'movil',
          pasos: [{ img: 'movil', titulo: 'Móvil', texto: 'El mapa ocupa la pantalla y la clasificación pasa abajo.' }],
        },
      ],
    },
    decisiones: {
      titulo: 'Decisiones de diseño',
      nota: 'Las decisiones que hacen que el observatorio sea legible y honesto. Pasa las pestañas.',
      items: [
        { tab: 'Medida', antes: 'Contar noticias hace que los países grandes parezcan más tensos.', despues: 'Se mira qué parte de la prensa de cada zona trata de cada tema y se compara con el resto del mundo, de 0 a 100.' },
        { tab: 'Pocos datos', antes: 'Una región con cinco noticias podía pintarse de rojo por un solo suceso.', despues: 'Un punto de partida prudente y rayas en el mapa cuando no hay datos para sacar conclusiones.' },
        { tab: 'IA', antes: 'Un modelo de lenguaje puede inventar o redondear una cifra.', despues: 'La IA solo redacta; el código calcula y rechaza cualquier texto con un número que no esté en los datos.' },
        { tab: 'Pesos', antes: 'Unos pesos fijos parecen una verdad única.', despues: 'En la leyenda se eligen los pesos (del observatorio, iguales o a medida) y todo se recalcula al momento.' },
        { tab: 'Mapa', antes: 'Un mapa sobre fondo negro, como un panel de control.', despues: 'Un mapa claro: mar gris claro, zonas sin datos en gris medio, rojos para el riesgo y violetas para la crispación; cuanto más oscuro, más alto.' },
        { tab: 'Capas', antes: 'Crispación y riesgo compartían ficha y textos.', despues: 'Cada capa se ve por separado: con una elegida, la ficha y los textos no muestran nada de la otra, y un enlace cambia de capa.' },
        { tab: 'Lenguaje', antes: 'Las etiquetas de un bando pueden colarse en los resúmenes.', despues: 'Un agente revisor descarta las narrativas que las hacen suyas y el auditor corrige las que no son neutrales.' },
      ],
    },
    ia: {
      intro: 'Cada mañana, primero un programa con reglas fijas calcula todas las cifras y, después, varios agentes de IA (Claude) leen los titulares y escriben los textos. Con tres reglas: la IA no calcula ni cambia cifras, solo las pone en palabras; lo que escribe un agente lo revisa otro distinto; y si un texto usa un número que no está en los datos, se descarta.',
      etiquetas: ['Agentes de IA', 'Claude', 'Código con reglas fijas', 'Revisión cruzada', 'Auditoría', 'Trazabilidad'],
      pasos: [
        { titulo: 'Recolector', texto: 'Hacia las 07:17 en Madrid, sin IA, reúne las noticias de los últimos 7 días, Bluesky y los datos oficiales, por país y comunidad.' },
        { titulo: 'Analista', texto: 'Calcula todas las cifras: crispación, riesgo, tendencias y cuánto fiarse de cada zona.' },
        { titulo: 'Orquestador y presentador', texto: 'Eligen los países que se analizan a fondo y publican el mapa; hasta que llega la IA, cada ficha lleva una frase automática con sus cifras.' },
        { titulo: 'Lector y revisor', texto: 'Hacia las 08:47, un agente propone de qué se habla en cada país y otro distinto descarta lo que no se sostiene o hace suyas las etiquetas de un bando.' },
        { titulo: 'Redactor', texto: 'Escribe el panorama y el resumen de cada país: primero el clima social y los debates, después el riesgo, y cada frase sobre una sola capa.' },
        { titulo: 'Auditores y traductor', texto: 'Se rehacen las cuentas, se corrige lo que no cuadra con los datos y los textos revisados pasan al inglés.' },
      ],
    },
    resultados: {
      conclusiones: [
        'Un mapa del mundo y otro de España que se publican solos cada mañana.',
        'Cada cifra se puede rastrear hasta su fuente, y cada paso del día queda en una bitácora.',
        'La incertidumbre se ve: rayas cuando hay pocos datos y avisos cuando una cifra depende de los pesos.',
        'La IA redacta pero no calcula, y lo que escribe un agente lo revisa otro distinto.',
        'Funciona en español y en inglés, en escritorio y en móvil.',
      ],
      limites: [
        'La prensa mide de qué se habla, no lo que pasa, y los hechos verificados llegan con uno o dos meses de retraso.',
        'La prensa en inglés pesa más: los países con poca prensa digital se ven menos.',
        'Bluesky no representa a la población; es solo una señal secundaria.',
      ],
    },
    alt: {
      mundo: 'Observatorio sociocultural: mapa del mundo sobre fondo gris claro, en violetas según la crispación política, con el panorama del día y la clasificación',
      ficha: 'Observatorio sociocultural: ficha de Birmania, con su crispación política de 99 y su desglose',
      segunda: 'Observatorio sociocultural: mapa de España por comunidades autónomas',
      ia: 'Observatorio sociocultural: pestaña «Cómo trabaja la IA» con sus tres reglas y los pasos de cada mañana',
      metodo: 'Observatorio sociocultural: metodología, con cada paso del cálculo',
      movil: 'Observatorio sociocultural en un móvil: el mapa del mundo',
    },
  },

  desinfo: {
    categoria: 'Datos abiertos · IA · Mapa interactivo',
    lead: 'Un observatorio que mide lo expuesto que está el entorno informativo de 177 países a la desinformación y qué narrativas falsas, ya verificadas, cubren sus medios, con la metodología, los pesos y los límites a la vista.',
    ficha: [
      { k: 'Cliente', v: 'Proyecto propio' },
      { k: 'Mi rol', v: 'Concepto, diseño del índice y de la información, interfaz web y dirección de los agentes de IA' },
      { k: 'Equipo', v: 'Proyecto individual' },
      { k: 'Contexto', v: 'Proyecto propio · 2026 · narrativas al día' },
      { k: 'Herramientas', v: 'Agentes de IA · V-Dem · RSF · EDMO · GDELT · ClaimReview' },
    ],
    url: 'https://observatorio-desinformacion.vercel.app/',
    resumen: {
      problema:
        'Se habla mucho de desinformación, pero es difícil saber qué países están más expuestos, por qué y qué bulos circulan, y los rankings rara vez explican de dónde salen sus notas.',
      papel:
        'Diseñé el índice y la forma de contarlo: cuatro factores, un mapa, un ranking, una ficha por país y una metodología legible. Lo construí con agentes de IA que recogen, calculan y redactan con reglas fijas.',
      decision:
        'Que la IA no opine: no decide qué es un bulo ni cuánto está expuesto un país. Eso lo dicen expertos y verificadores humanos; la IA solo lo reúne y lo muestra.',
    },
    resultado:
      'Un índice de exposición para 177 países, siete narrativas verificadas con su cobertura en cada país y una tarea diaria que solo publica si dos revisiones lo aprueban.',
    reto: {
      titulo: 'Contexto y reto',
      texto: [
        'Desinformación no es lo mismo que error ni que opinión. Partí de la definición de la Comisión Europea: información comprobablemente falsa o engañosa que se difunde para engañar o sacar provecho y puede causar un daño público.',
        'La desinformación entra en un país por puertas distintas (el propio gobierno, otros países, los partidos) y la libertad de prensa decide cuánto se puede desmentir. Mezclarlo todo en una sola nota esconde por dónde entra.',
        'Además, un mapa más oscuro puede leerse como una población más crédula o culpable, y no lo es.',
      ],
      objetivo: 'Que cualquiera entienda lo expuesto que está cada país, por qué y qué bulos circulan, sin que el mapa culpe a su población.',
    },
    investigacion: {
      titulo: 'Investigación',
      nota: 'Partí de fuentes primarias y de la definición de la Comisión Europea. Combiné indicadores de V-Dem y RSF, sondeé unas 4.500 verificaciones de la red europea EDMO y contrasté el resultado con fuentes independientes.',
      metodos: ['Fuentes primarias', 'Índice compuesto', 'Análisis de sensibilidad', 'Validación externa', 'Análisis de prensa · GDELT', 'Diseño de la información'],
      hallazgos: [
        'Cuatro puertas, medidas por separado: el propio gobierno (25 %), otros países (20 %), los partidos y el discurso de odio (25 %) y la falta de libertad de prensa (30 %).',
        'Con 2000 combinaciones de pesos al azar, el orden de los países apenas cambia: coincidencia mediana de 0,99 sobre 1.',
        'Frente a fuentes que no entran en el cálculo, la coincidencia es de 0,7 con Freedom on the Net 2026 y de 0,83 con el Media Literacy Index 2026.',
        'En las verificaciones europeas de octubre, el contenido hecho con IA es la narrativa que más pesa (18 %), por delante de la inmigración (9 %).',
        'WhatsApp y Telegram casi no aparecen en los enlaces de los verificadores: sus mensajes no se pueden enlazar.',
        'Una regla contaba «zbulon» (en albanés, «revela») como «bulo» y disparaba Albania y Kosovo. La revisión lo detectó y se recalculó.',
      ],
    },
    solucion: {
      titulo: 'La solución',
      nota: 'Un mapa claro con el índice total y sus cuatro factores como capas, un ranking, una ficha por país y una pestaña de narrativas. Cada vista dice de cuándo son sus datos.',
      grupos: [
        {
          titulo: 'El observatorio, pestaña a pestaña',
          formato: 'escritorio',
          pasos: [
            { img: 'mundo', titulo: 'Mundo', texto: 'Índice de exposición de 0 a 100, con la definición de desinformación, las fechas de cada dato y el ranking de países.' },
            { img: 'ficha', titulo: 'Ficha de país', texto: 'La nota, su margen de incertidumbre, el cambio frente a 2024 y de dónde sale: cada factor frente a la media mundial.' },
            { img: 'segunda', titulo: 'Narrativas', texto: 'Las narrativas más verificadas, cuánto las cubren los medios de cada país frente a la media y ejemplos de bulos verificados.' },
            { img: 'ia', titulo: 'Cómo trabaja la IA', texto: 'Qué hace, qué no hace y dónde decide una persona, en lenguaje llano.' },
            { img: 'metodo', titulo: 'Metodología', texto: 'Factores, cálculo, pesos, incertidumbre, contraste con otras fuentes y límites, uno a uno.' },
          ],
        },
        {
          titulo: 'En el móvil',
          formato: 'movil',
          pasos: [{ img: 'movil', titulo: 'Móvil', texto: 'El mismo mapa y sus capas, pensados para el dedo.' }],
        },
      ],
    },
    decisiones: {
      titulo: 'Decisiones de diseño',
      nota: 'Las decisiones que hacen que el índice se entienda y no se malinterprete. Pasa las pestañas.',
      items: [
        { tab: 'Definición', antes: 'Llamar bulo a cualquier cosa discutible.', despues: 'La definición de la Comisión Europea: no cuentan los errores de buena fe ni las opiniones.' },
        { tab: 'Factores', antes: 'Una sola nota que esconde por dónde entra la desinformación.', despues: 'Cuatro factores medidos por separado, cada uno como una capa del mapa.' },
        { tab: 'Lectura', antes: 'Un país oscuro puede leerse como una población crédula.', despues: 'Junto al mapa: «más oscuro = entorno más expuesto, no población más crédula ni culpable».' },
        { tab: 'Escala', antes: 'En una escala relativa, si todos empeoran nadie cambia de nota.', despues: 'Una escala fija desde el año 2000 para ver si el mundo mejora o empeora.' },
        { tab: 'Pesos', antes: 'Pesos elegidos a mano, sin forma de comprobarlos.', despues: 'Se pueden comparar con pesos iguales, y el análisis de sensibilidad muestra que el orden apenas depende de ellos.' },
        { tab: 'Fechas', antes: 'Datos anuales y diarios mezclados en la misma vista.', despues: 'Cada vista indica las fechas de los datos que usa.' },
        { tab: 'Mapa', antes: 'Un mapa sobre fondo negro, como un panel de control.', despues: 'Un mapa claro, con el mar en gris azulado y los países sin datos en gris; el índice en añil y las narrativas en verde azulado, más oscuros cuanto más alto.' },
      ],
    },
    ia: {
      intro: 'La IA hace de equipo técnico del observatorio: recoge los datos, los ordena, hace las cuentas, escribe los textos y revisa que todo cuadre. No opina: qué es un bulo y cuánto está expuesto un país lo dicen expertos y verificadores humanos.',
      etiquetas: ['Agentes de IA', 'Reglas fijas', 'Revisión humana', 'Auditor independiente', 'Fuentes primarias', 'Trazabilidad'],
      pasos: [
        { titulo: 'Descarga', texto: 'Cada día a las 7:58 (hora de Madrid), noticias de GDELT y verificaciones de ClaimReview de las últimas 12 semanas.' },
        { titulo: 'Clasificación', texto: 'Reglas fijas, legibles en el código, asignan cada noticia a una narrativa: el resultado se puede repetir.' },
        { titulo: 'Fuentes nuevas', texto: 'Si EDMO, RSF o V-Dem publican datos nuevos, avisa para que una persona los revise; no los añade sola.' },
        { titulo: 'Doble revisión', texto: 'Un script comprueba países, rangos y enlaces, y otro agente independiente aprueba o rechaza los cambios.' },
        { titulo: 'Publicación', texto: 'Solo si las dos revisiones aprueban. Si no, ese día no se publica nada.' },
      ],
    },
    resultados: {
      conclusiones: [
        'Un índice de exposición para 177 países, con su ficha, su margen de incertidumbre y su evolución desde 2000.',
        'Siete narrativas verificadas, con cuánto las cubren los medios de cada país.',
        'La metodología, los pesos y los límites se explican en la propia web.',
        'La IA no decide qué es un bulo: lo deciden expertos y verificadores humanos.',
        'Todo es rastreable hasta su fuente, y los errores se pueden señalar en GitHub.',
      ],
      limites: [
        'Cubrir no es difundir: GDELT mide de qué hablan los medios, no lo que circula entre la gente.',
        'WhatsApp, Telegram y los vídeos de TikTok quedan fuera de los datos públicos.',
        'V-Dem se basa en valoraciones de expertos y puede tener sesgos culturales.',
      ],
    },
    alt: {
      mundo: 'Observatorio de desinformación: mapa del mundo en tonos añil con el índice de exposición y el ranking de países',
      ficha: 'Observatorio de desinformación: ficha de Georgia, con su nota de 88 y el desglose por factores',
      segunda: 'Observatorio de desinformación: pestaña de narrativas con la cobertura de la inmigración por país',
      ia: 'Observatorio de desinformación: pestaña «Cómo trabaja la IA»',
      metodo: 'Observatorio de desinformación: metodología, con la definición de desinformación',
      movil: 'Observatorio de desinformación en un móvil: el mapa del mundo',
    },
  },
}
