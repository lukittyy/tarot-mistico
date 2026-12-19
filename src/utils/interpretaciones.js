import traduccionesCartas from '../data/traduccionesCartas'
import i18n from '../i18n'

function obtenerIdioma() {
  return (i18n.language || 'es').split('-')[0]
}

function obtenerTexto(tema, categoria) {
  const idioma = obtenerIdioma()
  return textos[idioma]?.[categoria]?.[tema] || textos.es[categoria][tema]
}
const textos = {
  es: {
    introducciones: {
      amor: 'En el amor, las cartas invitan a mirar tus vínculos, tus emociones y aquello que necesitás reconocer en tu vida sentimental.',
      trabajo: 'En el ámbito laboral y tus proyectos, las cartas invitan a observar tus decisiones, tus oportunidades y los desafíos que pueden estar presentes.',
      crecimiento: 'En tu camino personal, las cartas hablan de tu mundo interior, de los aprendizajes que estás atravesando y de las posibilidades de transformación.',
      energia: 'En este momento de tu vida, las cartas ofrecen una mirada general sobre tus emociones, tus circunstancias y los aspectos que merecen tu atención.'
    },
    consejos: {
      amor: 'Escuchá lo que sentís, pero no dejes de prestar atención a lo que necesitás. Recordá que un vínculo sano también debe darte tranquilidad.',
      trabajo: 'Confiá en tus capacidades y no tengas miedo de explorar nuevas oportunidades. Cada paso que das puede acercarte a lo que querés construir.',
      crecimiento: 'Permitite cambiar, aprender y soltar aquello que ya no representa quién sos. No necesitás tener todas las respuestas ahora.',
      energia: 'Tomate un momento para escucharte. A veces, hacer una pausa y mirar las cosas desde otra perspectiva también es avanzar.'
    },
        mensajesPorTema: {
      amor: {
        derecha: 'En el amor, esta energía puede ayudarte a comprender mejor tus sentimientos, tus vínculos y la forma en que te relacionás con los demás.',
        invertida: 'En el amor, esta energía puede señalar emociones difíciles de expresar, inseguridades o situaciones sentimentales que necesitan mayor claridad.'
      },
      trabajo: {
        derecha: 'En el ámbito laboral, esta energía puede relacionarse con tus capacidades, tus proyectos y las oportunidades que podés desarrollar.',
        invertida: 'En el trabajo, esta energía puede reflejar dudas sobre tus capacidades, obstáculos o decisiones que necesitan más atención.'
      },
      crecimiento: {
        derecha: 'En tu crecimiento personal, esta energía puede representar aprendizajes, descubrimientos y una mayor conexión con vos misma.',
        invertida: 'En tu camino personal, esta energía puede señalar bloqueos internos, inseguridades o aspectos de vos que necesitan ser comprendidos.'
      },
      energia: {
        derecha: 'En tu momento actual, esta energía puede ayudarte a reconocer tus posibilidades y comprender mejor lo que estás atravesando.',
        invertida: 'En tu momento actual, esta energía puede invitarte a detenerte, revisar lo que sentís y observar aquello que necesita atención.'
      },
    },
        posiciones: {
      'Pasado': 'Al mirar hacia atrás, {nombre} puede representar una experiencia o aprendizaje que todavía tiene algo para mostrarte.',
      'Presente': 'En este momento, {nombre} invita a prestar atención a lo que estás viviendo y a reconocer qué necesita tu atención ahora.',
      'Posible camino': 'De cara a lo que podría venir, {nombre} señala aspectos que vale la pena considerar. No es un destino escrito, sino una posibilidad para reflexionar sobre tus próximos pasos.',
      'Situación actual': 'Esta carta refleja aspectos importantes de la situación que estás atravesando. {nombre} te invita a observar con atención qué está ocurriendo en este momento.',
      'Obstáculo': 'En esta posición, {nombre} puede señalar una dificultad, un miedo o algo que está interfiriendo en tu camino. Reconocerlo puede ayudarte a encontrar otra perspectiva.',
      'Influencia oculta': 'Hay aspectos que quizás todavía no estás viendo con claridad. {nombre} invita a explorar emociones, pensamientos o circunstancias que podrían estar influyendo en tu situación.',
      'Influencia externa': 'Esta carta pone el foco en aquello que te rodea. {nombre} puede representar personas, circunstancias o situaciones externas que influyen en lo que estás viviendo.',
      'Consejo': 'El mensaje de {nombre} en esta posición te invita a considerar qué actitud o decisión podría ayudarte a avanzar.',
      'Posible dirección': 'Esta carta muestra una dirección que podría tomar la situación si las circunstancias actuales continúan. {nombre} te invita a reflexionar sobre las posibilidades que tenés por delante.'
    },
  },

  en: {
    introducciones: {
      amor: 'In love, the cards invite you to reflect on your relationships, your emotions, and what you need to recognize in your romantic life.',
      trabajo: 'In your career and projects, the cards invite you to consider your decisions, opportunities, and the challenges that may be present.',
      crecimiento: 'On your personal journey, the cards speak of your inner world, the lessons you are experiencing, and the possibilities for transformation.',
      energia: 'At this moment in your life, the cards offer a broader perspective on your emotions, circumstances, and the aspects that deserve your attention.'
    },
    consejos: {
      amor: 'Listen to your feelings, but do not forget to pay attention to your needs. Remember that a healthy relationship should also bring you peace.',
      trabajo: 'Trust your abilities and do not be afraid to explore new opportunities. Every step you take can bring you closer to what you want to build.',
      crecimiento: 'Allow yourself to change, learn, and let go of what no longer represents who you are. You do not need to have all the answers right now.',
      energia: 'Take a moment to listen to yourself. Sometimes, pausing and looking at things from a different perspective is also a way forward.'
    },
        mensajesPorTema: {
      amor: {
        derecha: 'In love, this energy can help you better understand your feelings, your relationships, and the way you connect with others.',
        invertida: 'In love, this energy may point to emotions that are difficult to express, insecurities, or romantic situations that need greater clarity.'
      },
      trabajo: {
        derecha: 'In your career, this energy may relate to your abilities, your projects, and the opportunities you can develop.',
        invertida: 'At work, this energy may reflect doubts about your abilities, obstacles, or decisions that require more attention.'
      },
      crecimiento: {
        derecha: 'In your personal growth, this energy may represent lessons, discoveries, and a deeper connection with yourself.',
        invertida: 'On your personal journey, this energy may point to inner blocks, insecurities, or aspects of yourself that need to be understood.'
      },
      energia: {
        derecha: 'At this moment in your life, this energy can help you recognize your possibilities and better understand what you are going through.',
        invertida: 'At this moment in your life, this energy may invite you to pause, reflect on your feelings, and notice what needs attention.'
      },
    },
        posiciones: {
      'Pasado': 'Looking back, {nombre} may represent an experience or lesson that still has something to teach you.',
      'Presente': 'At this moment, {nombre} invites you to pay attention to what you are experiencing and recognize what needs your attention now.',
      'Posible camino': 'Looking ahead, {nombre} points to aspects worth considering. It is not a written destiny, but an opportunity to reflect on your next steps.',
      'Situación actual': 'This card reflects important aspects of the situation you are going through. {nombre} invites you to carefully observe what is happening right now.',
      'Obstáculo': 'In this position, {nombre} may point to a difficulty, a fear, or something interfering with your path. Recognizing it can help you find another perspective.',
      'Influencia oculta': 'There may be aspects you cannot clearly see yet. {nombre} invites you to explore emotions, thoughts, or circumstances that could be influencing your situation.',
      'Influencia externa': 'This card focuses on what surrounds you. {nombre} may represent people, circumstances, or external situations influencing what you are experiencing.',
      'Consejo': 'The message of {nombre} in this position invites you to consider what attitude or decision could help you move forward.',
      'Posible dirección': 'This card shows a direction the situation could take if current circumstances continue. {nombre} invites you to reflect on the possibilities ahead.'
    },
  },

  pt: {
    introducciones: {
      amor: 'No amor, as cartas convidam você a refletir sobre seus relacionamentos, suas emoções e aquilo que precisa reconhecer em sua vida afetiva.',
      trabajo: 'Na vida profissional e em seus projetos, as cartas convidam você a observar suas decisões, oportunidades e os desafios que podem estar presentes.',
      crecimiento: 'Em sua jornada pessoal, as cartas falam sobre seu mundo interior, os aprendizados que está vivendo e as possibilidades de transformação.',
      energia: 'Neste momento da sua vida, as cartas oferecem uma visão geral sobre suas emoções, circunstâncias e aspectos que merecem sua atenção.'
    },
    consejos: {
      amor: 'Escute o que sente, mas não deixe de prestar atenção às suas necessidades. Lembre-se de que um relacionamento saudável também deve trazer tranquilidade.',
      trabajo: 'Confie em suas capacidades e não tenha medo de explorar novas oportunidades. Cada passo pode aproximar você daquilo que deseja construir.',
      crecimiento: 'Permita-se mudar, aprender e deixar para trás aquilo que já não representa quem você é. Você não precisa ter todas as respostas agora.',
      energia: 'Reserve um momento para se escutar. Às vezes, fazer uma pausa e olhar as coisas por outra perspectiva também é seguir em frente.'
    },
        mensajesPorTema: {
      amor: {
        derecha: 'No amor, essa energia pode ajudar você a compreender melhor seus sentimentos, seus relacionamentos e a forma como se conecta com os outros.',
        invertida: 'No amor, essa energia pode indicar emoções difíceis de expressar, inseguranças ou situações afetivas que precisam de mais clareza.'
      },
      trabajo: {
        derecha: 'No trabalho, essa energia pode estar relacionada às suas habilidades, seus projetos e às oportunidades que você pode desenvolver.',
        invertida: 'No trabalho, essa energia pode refletir dúvidas sobre suas capacidades, obstáculos ou decisões que precisam de mais atenção.'
      },
      crecimiento: {
        derecha: 'Em seu crescimento pessoal, essa energia pode representar aprendizados, descobertas e uma conexão mais profunda consigo mesma.',
        invertida: 'Em sua jornada pessoal, essa energia pode indicar bloqueios internos, inseguranças ou aspectos de você que precisam ser compreendidos.'
      },
      energia: {
        derecha: 'Neste momento da sua vida, essa energia pode ajudar você a reconhecer suas possibilidades e compreender melhor o que está vivendo.',
        invertida: 'Neste momento da sua vida, essa energia pode convidar você a fazer uma pausa, refletir sobre seus sentimentos e observar o que precisa de atenção.'
      },
    },
    posiciones: {
  'Pasado': 'Ao olhar para trás, {nombre} pode representar uma experiência ou aprendizado que ainda tem algo a ensinar a você.',
  'Presente': 'Neste momento, {nombre} convida você a prestar atenção ao que está vivendo e reconhecer o que precisa da sua atenção agora.',
  'Posible camino': 'Olhando para o futuro, {nombre} aponta aspectos que vale a pena considerar. Não é um destino escrito, mas uma oportunidade para refletir sobre seus próximos passos.',
  'Situación actual': 'Esta carta reflete aspectos importantes da situação que você está vivendo. {nombre} convida você a observar com atenção o que está acontecendo neste momento.',
  'Obstáculo': 'Nesta posição, {nombre} pode indicar uma dificuldade, um medo ou algo que está interferindo em seu caminho. Reconhecer isso pode ajudar você a encontrar outra perspectiva.',
  'Influencia oculta': 'Talvez existam aspectos que você ainda não consegue enxergar com clareza. {nombre} convida você a explorar emoções, pensamentos ou circunstâncias que podem estar influenciando sua situação.',
  'Influencia externa': 'Esta carta destaca aquilo que está ao seu redor. {nombre} pode representar pessoas, circunstâncias ou situações externas que influenciam o que você está vivendo.',
  'Consejo': 'A mensagem de {nombre} nesta posição convida você a considerar qual atitude ou decisão pode ajudar a seguir em frente.',
  'Posible dirección': 'Esta carta mostra uma direção que a situação pode tomar se as circunstâncias atuais continuarem. {nombre} convida você a refletir sobre as possibilidades à sua frente.'
},
  },
}
const conexiones = {
  pasadoPresente: 'Lo que aparece en el pasado puede seguir teniendo influencia en tu presente. Hay experiencias, emociones o aprendizajes que merecen ser reconocidos.',

  presenteFuturo: 'La relación entre tu presente y el posible camino invita a observar cómo tus decisiones actuales pueden influir en las oportunidades que se presenten.'
}
const consejosPorTema = {
  amor: 'Escuchá lo que sentís, pero no dejes de prestar atención a lo que necesitás. Recordá que un vínculo sano también debe darte tranquilidad.',

  trabajo: 'Confiá en tus capacidades y no tengas miedo de explorar nuevas oportunidades. Cada paso que das puede acercarte a lo que querés construir.',

  crecimiento: 'Permitite cambiar, aprender y soltar aquello que ya no representa quién sos. No necesitás tener todas las respuestas ahora.',

  energia: 'Tomate un momento para escucharte. A veces, hacer una pausa y mirar las cosas desde otra perspectiva también es avanzar.'
}
function obtenerNombreCarta(carta) {
  const idioma = obtenerIdioma()
  return traduccionesCartas[idioma]?.[carta.id]?.nombre || carta.nombre
}

function obtenerSignificado(carta) {
  const idioma = obtenerIdioma()
  const traduccion = traduccionesCartas[idioma]?.[carta.id]

  if (!traduccion) {
    return carta.invertida
      ? carta.significadoInvertido
      : carta.significado
  }

  return carta.invertida
    ? traduccion.significadoInvertido
    : traduccion.significado
}

function interpretarPosicion(carta, tema) {
  const idioma = obtenerIdioma()
  const nombre = obtenerNombreCarta(carta)
  const posicion = textos[idioma]?.posiciones || textos.es.posiciones

  const plantilla = posicion[carta.posicion] || posicion['Situación actual']

  const mensajePosicion = plantilla.replaceAll('{nombre}', nombre)

  const mensajesTema = textos[idioma]?.mensajesPorTema || textos.es.mensajesPorTema

  const mensajeTematico = mensajesTema[tema]?.[
    carta.invertida ? 'invertida' : 'derecha'
  ] || mensajesTema.energia[carta.invertida ? 'invertida' : 'derecha']

  const significado = obtenerSignificado(carta)

  return `${mensajePosicion}

${mensajeTematico}

${significado}`
}

function relacionarCartas(primera, segunda, tema) {
  const idioma = obtenerIdioma()

  const textosConexion = {
    es: {
      contextos: {
        amor: 'tus vínculos y emociones sentimentales',
        trabajo: 'tus proyectos y decisiones laborales',
        crecimiento: 'tu desarrollo personal y mundo interior',
        energia: 'tu momento actual y las experiencias que estás atravesando'
      },
      inicio: 'Al observar',
      primera: 'aparece un primer mensaje relacionado con',
      encuentro: 'Este mensaje se encuentra con',
      segunda: 'que aporta otra perspectiva',
      cierre: 'En conjunto, ambas cartas invitan a mirar cómo estos dos mensajes se relacionan entre sí. Lo que representa la primera puede ayudarte a comprender mejor lo que la segunda está señalando en esta etapa de tu camino.'
    },
    en: {
      contextos: {
        amor: 'your relationships and romantic feelings',
        trabajo: 'your projects and career decisions',
        crecimiento: 'your personal development and inner world',
        energia: 'your current moment and the experiences you are going through'
      },
      inicio: 'When looking at',
      primera: 'a first message related to',
      encuentro: 'This message meets',
      segunda: 'which brings another perspective',
      cierre: 'Together, these two cards invite you to consider how their messages relate to each other. What the first card represents may help you better understand what the second is pointing out at this stage of your journey.'
    },
    pt: {
      contextos: {
        amor: 'seus relacionamentos e sentimentos amorosos',
        trabajo: 'seus projetos e decisões profissionais',
        crecimiento: 'seu desenvolvimento pessoal e mundo interior',
        energia: 'seu momento atual e as experiências que você está vivendo'
      },
      inicio: 'Ao observar',
      primera: 'surge uma primeira mensagem relacionada a',
      encuentro: 'Essa mensagem se encontra com',
      segunda: 'que traz outra perspectiva',
      cierre: 'Juntas, essas duas cartas convidam você a observar como as mensagens se relacionam. O que a primeira carta representa pode ajudar você a compreender melhor o que a segunda está apontando nesta etapa do seu caminho.'
    }
  }

  const idiomaActual = textosConexion[idioma] || textosConexion.es
  const contexto = idiomaActual.contextos[tema] || idiomaActual.contextos.energia

  const significadoPrimera = obtenerSignificado(primera)
  const significadoSegunda = obtenerSignificado(segunda)

  return `${idiomaActual.inicio} ${obtenerNombreCarta(primera)}, ${idiomaActual.primera} ${contexto}:\n\n${significadoPrimera}\n\n${idiomaActual.encuentro} ${obtenerNombreCarta(segunda)}, ${idiomaActual.segunda}:\n\n${significadoSegunda}\n\n${idiomaActual.cierre}`

}


function generarConsejoPersonalizado(tema, cartas) {
      const carta = cartas.find((carta) => carta.invertida) || cartas[0]
  const significado = obtenerSignificado(carta)
  const idioma = obtenerIdioma()

  const textosConsejo = {
    es: {
      invertida: 'en posición invertida',
      derecha: 'en posición derecha',
      inicio: 'merece especialmente tu atención.',
      cierre: 'Tomá este mensaje como una invitación a reflexionar sobre lo que estás viviendo y sobre cómo podés actuar a partir de ello.'
    },
    en: {
      invertida: 'in reversed position',
      derecha: 'in upright position',
      inicio: 'deserves your special attention.',
      cierre: 'Take this message as an invitation to reflect on what you are experiencing and how you can act from here.'
    },
    pt: {
      invertida: 'na posição invertida',
      derecha: 'na posição normal',
      inicio: 'merece especialmente sua atenção.',
      cierre: 'Receba esta mensagem como um convite para refletir sobre o que você está vivendo e sobre como pode agir a partir disso.'
    }
  }

  const idiomaActual = textosConsejo[idioma] || textosConsejo.es

  return `${idioma === 'es' ? 'La carta' : idioma === 'en' ? 'The card' : 'A carta'} ${obtenerNombreCarta(carta)}, ${
  carta.invertida ? idiomaActual.invertida : idiomaActual.derecha
}, ${idiomaActual.inicio}

${significado}

${idiomaActual.cierre}`
}

function generarInterpretacion(consulta, cartas) {
  const introduccion = obtenerTexto(consulta.tema || 'energia', 'introducciones')
  const pregunta = consulta.pregunta?.trim() 
  const consejo = generarConsejoPersonalizado(consulta.tema || 'energia', cartas)
  
  
  const interpretacionesCartas = cartas.map((carta) => {
  return interpretarPosicion(carta, consulta.tema) 
})

  const textosPregunta = {
  es: {
    titulo: 'Tu pregunta:',
    mensaje: 'Tomá esta inquietud como punto de partida para comprender los mensajes de las cartas.'
  },
  en: {
    titulo: 'Your question:',
    mensaje: 'Use this question as a starting point to understand the messages of the cards.'
  },
  pt: {
    titulo: 'Sua pergunta:',
    mensaje: 'Use esta pergunta como ponto de partida para compreender as mensagens das cartas.'
  }
}

const textoActual = textosPregunta[obtenerIdioma()] || textosPregunta.es

let interpretacionCompleta = `${introduccion}${pregunta ? `\n\n${textoActual.titulo} "${pregunta}"\n\n${textoActual.mensaje}` : ''}\n\n${interpretacionesCartas.join('\n\n')}` 

if (consulta.cantidad === 3) {
  interpretacionCompleta += `\n\n${relacionarCartas(cartas[0], cartas[1], consulta.tema)}`

  interpretacionCompleta += `\n\n${relacionarCartas(cartas[1], cartas[2], consulta.tema)}`
} 

return {
  interpretacion: interpretacionCompleta,
  consejo: consejo
} 
}

export { generarInterpretacion }
