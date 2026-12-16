
const introducciones = {
  amor: 'En el amor, las cartas invitan a mirar tus vínculos, tus emociones y aquello que necesitás reconocer en tu vida sentimental.',

  trabajo: 'En el ámbito laboral y tus proyectos, las cartas invitan a observar tus decisiones, tus oportunidades y los desafíos que pueden estar presentes.',

  crecimiento: 'En tu camino personal, las cartas hablan de tu mundo interior, de los aprendizajes que estás atravesando y de las posibilidades de transformación.',

  energia: 'En este momento de tu vida, las cartas ofrecen una mirada general sobre tus emociones, tus circunstancias y los aspectos que merecen tu atención.'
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
function obtenerSignificado(carta) {
  return carta.invertida
    ? carta.significadoInvertido
    : carta.significado
}
function interpretarCartaPorTema(carta, tema) {
  const mensajes = {
    amor: carta.invertida
      ? `En el amor, ${carta.nombre} puede invitarte a observar si hay falta de sinceridad, manipulación o situaciones que no terminan de ser claras. Prestá atención a los hechos y no solamente a las palabras.`
      : `En el amor, ${carta.nombre} te invita a reconocer cómo esta energía puede influir en tus vínculos y en la manera en que expresás tus sentimientos.`,

    trabajo: carta.invertida
      ? `En el trabajo, ${carta.nombre} puede señalar inseguridad sobre tus capacidades, talentos desaprovechados o situaciones que necesitan mayor claridad.`
      : `En el trabajo, ${carta.nombre} te invita a reconocer tus habilidades y las oportunidades que podés construir a partir de ellas.`,

    crecimiento: carta.invertida
      ? `En tu camino personal, ${carta.nombre} puede hablar de dudas, bloqueos internos o falta de confianza en vos misma. Es un momento para recuperar tu seguridad.`
      : `En tu crecimiento personal, ${carta.nombre} te invita a confiar en tus capacidades y reconocer todo lo que estás aprendiendo.`,

    energia: carta.invertida
      ? `En tu momento actual, ${carta.nombre} puede señalar una energía que necesita atención, reflexión y una nueva perspectiva.`
      : `En tu momento actual, ${carta.nombre} te invita a reconocer las posibilidades que tenés delante y escuchar tu intuición.`
  }

  return mensajes[tema] || mensajes.energia
}

function interpretarPosicion(carta, tema) {
  const significado = obtenerSignificado(carta) 

  const mensajesPorTema = {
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
    }
  }

  const temaActual = mensajesPorTema[tema] || mensajesPorTema.energia

  const interpretacionTematica = carta.invertida
    ? temaActual.invertida
    : temaActual.derecha


  
const mensajes = {
  Pasado: `Al mirar hacia atrás, ${carta.nombre} puede representar una experiencia o aprendizaje que todavía tiene algo para mostrarte. ${interpretacionTematica} ${significado}`,

  Presente: `En este momento, ${carta.nombre} invita a prestar atención a lo que estás viviendo y a reconocer qué necesita tu atención ahora. ${interpretacionTematica} ${significado}`,

  'Posible camino': `De cara a lo que podría venir, ${carta.nombre} señala aspectos que vale la pena considerar. No es un destino escrito, sino una posibilidad para reflexionar sobre tus próximos pasos. ${interpretacionTematica} ${significado}`,

  'Situación actual': `Esta carta refleja aspectos importantes de la situación que estás atravesando. ${carta.nombre} te invita a observar con atención qué está ocurriendo en este momento. ${interpretacionTematica} ${significado}`,

  Obstáculo: `En esta posición, ${carta.nombre} puede señalar una dificultad, un miedo o algo que está interfiriendo en tu camino. Reconocerlo puede ayudarte a encontrar otra perspectiva. ${interpretacionTematica} ${significado}`,

  'Influencia oculta': `Hay aspectos que quizás todavía no estás viendo con claridad. ${carta.nombre} invita a explorar emociones, pensamientos o circunstancias que podrían estar influyendo en tu situación. ${interpretacionTematica} ${significado}`,

  'Influencia externa': `Esta carta pone el foco en aquello que te rodea. ${carta.nombre} puede representar personas, circunstancias o situaciones externas que influyen en lo que estás viviendo. ${interpretacionTematica} ${significado}`,

  Consejo: `El mensaje de ${carta.nombre} en esta posición te invita a considerar qué actitud o decisión podría ayudarte a avanzar. ${interpretacionTematica} ${significado}`,

  'Posible dirección': `Esta carta muestra una dirección que podría tomar la situación si las circunstancias actuales continúan. ${carta.nombre} te invita a reflexionar sobre las posibilidades que tenés por delante. ${interpretacionTematica} ${significado}`
}
 
  return mensajes[carta.posicion] || `${carta.nombre}: ${significado}`
}


function relacionarCartas(primera, segunda, tema) {
  const contextos = {
    amor: 'tus vínculos y emociones sentimentales',
    trabajo: 'tus proyectos y decisiones laborales',
    crecimiento: 'tu desarrollo personal y mundo interior',
    energia: 'tu momento actual y las experiencias que estás atravesando'
  }

  const contexto = contextos[tema] || contextos.energia

  const significadoPrimera = obtenerSignificado(primera)
  const significadoSegunda = obtenerSignificado(segunda)

  return `Al observar ${primera.nombre} en ${primera.posicion.toLowerCase()}, aparece un primer mensaje relacionado con ${contexto}:

${significadoPrimera}

Este mensaje se encuentra con ${segunda.nombre}, que aparece en ${segunda.posicion.toLowerCase()} y aporta otra perspectiva:

${significadoSegunda}

En conjunto, ambas cartas invitan a mirar cómo estos dos mensajes se relacionan entre sí. Lo que representa la primera puede ayudarte a comprender mejor lo que la segunda está señalando en esta etapa de tu camino.`
}

function generarConsejoPersonalizado(tema, cartas) {
  const carta = cartas.find((carta) => carta.invertida) || cartas[0]

  const significado = obtenerSignificado(carta)

 
  const interpretacionTematica = interpretarCartaPorTema(carta, tema) 
  const consejoDelTema = consejosPorTema[tema] || consejosPorTema.energia 

  const contextos = {
    amor: 'tus vínculos y tu vida sentimental',
    trabajo: 'tus proyectos y decisiones laborales',
    crecimiento: 'tu desarrollo personal',
    energia: 'el momento que estás atravesando'
  }

  const contexto = contextos[tema] || contextos.energia

  return `La carta ${carta.nombre}, ${
  carta.invertida ? 'en posición invertida' : 'en posición derecha'
}, merece especialmente tu atención.

${significado}

${interpretacionTematica}

${consejoDelTema} 

Tomá este mensaje como una invitación a reflexionar sobre lo que estás viviendo y sobre cómo podés actuar a partir de ello.` 
} 

function generarInterpretacion(consulta, cartas) {
  const introduccion = introducciones[consulta.tema] || introducciones.energia
  const pregunta = consulta.pregunta?.trim() 
  const consejo = generarConsejoPersonalizado(consulta.tema, cartas)
  

  const interpretacionesCartas = cartas.map((carta) => {
  return interpretarPosicion(carta, consulta.tema) 
})

  let interpretacionCompleta = `${introduccion}${pregunta ? `\n\nTu pregunta: "${pregunta}"\n\nTomá esta inquietud como punto de partida para comprender los mensajes de las cartas.` : ''}\n\n${interpretacionesCartas.join('\n\n')}` 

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
