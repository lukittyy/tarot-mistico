
const introducciones = {
  amor: 'En el amor, las cartas invitan a mirar tus vínculos, tus emociones y aquello que necesitás reconocer en tu vida sentimental.',

  trabajo: 'En el ámbito laboral y tus proyectos, las cartas invitan a observar tus decisiones, tus oportunidades y los desafíos que pueden estar presentes.',

  crecimiento: 'En tu camino personal, las cartas hablan de tu mundo interior, de los aprendizajes que estás atravesando y de las posibilidades de transformación.',

  energia: 'En este momento de tu vida, las cartas ofrecen una mirada general sobre tus emociones, tus circunstancias y los aspectos que merecen tu atención.'
}

function generarInterpretacion(consulta, cartas) {
  const introduccion = introducciones[consulta.tema] || introducciones.energia

  const interpretacionesCartas = cartas.map((carta) => {
    const significado = carta.invertida
      ? carta.significadoInvertido
      : carta.significado

    return `${carta.posicion}: ${carta.nombre}. ${significado}`
  })

  return `${introduccion}\n\n${interpretacionesCartas.join('\n\n')}`
}

export { generarInterpretacion }
