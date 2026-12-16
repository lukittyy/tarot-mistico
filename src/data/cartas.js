const cartas = [
  {
    id: 1,
    nombre: 'El Loco',
    imagen: '/images/01-TheFool.jpg', 
    tipo: 'Arcano Mayor',
    significado: 'Representa nuevos comienzos, libertad, espontaneidad y confianza en el camino.',
    significadoInvertido: 'Representa la imprudencia, la impulsividad, la falta de dirección y el miedo a dar un nuevo paso.' 
  },
  {
    id: 2,
    nombre: 'El Mago',
    imagen: '/images/02-TheMagician.jpg', 
    tipo: 'Arcano Mayor',
    significado: 'Representa la creatividad, la iniciativa, el poder personal y la capacidad de manifestar ideas.',
    significadoInvertido: 'Representa la manipulación, el engaño, el talento desaprovechado y la falta de confianza en las propias capacidades.'
  },
  {
    id: 3, 
    nombre: 'La Sacerdotisa',
    imagen: '/images/03-TheHighPriestress.jpg',
    tipo: 'Arcano Mayor',
    significado: 'Representa la intuición, los misterios, la sabiduría interior y aquello que todavía no se revela.',
    significadoInvertido: 'Representa la desconexión con la intuición, los secretos ocultos, la confusión y la dificultad para escuchar la voz interior.' 
  }
  ,{
    id: 4,
    nombre: 'La Emperatriz',
    imagen: '/images/04-TheEmpress.jpg',  
    tipo: 'Arcano Mayor',
    significado: 'Representa la abundancia, la creatividad, la fertilidad y la conexión con la naturaleza.',
    significadoInvertido: 'Representa la inseguridad, la dependencia emocional, el descuido personal y la dificultad para expresar el amor.'
  },
  {
    id: 5,
    nombre: 'El Emperador',
    imagen: '/images/05-TheEmperor.jpg',
    tipo: 'Arcano Mayor',
    significado: 'Representa la autoridad, la estabilidad, la disciplina y la seguridad.',
    significadoInvertido: 'Representa el autoritarismo, la rigidez, la necesidad de control y la falta de estabilidad.'

  },
  {
    id: 6,
    nombre: 'El Hierofante',
    imagen: '/images/06-TheHierophant.jpg', 
    tipo: 'Arcano Mayor',
    significado: 'Representa la tradición, la espiritualidad, el aprendizaje y los valores.',
    significadoInvertido: 'Representa la rebeldía, el cuestionamiento de las tradiciones y el rechazo a las normas establecidas.' 
  }, 
  {
    id: 7,
    nombre: 'Los Enamorados',
    imagen: '/images/07-TheLovers.jpg',
    tipo: 'Arcano Mayor',
    significado: 'Representa el amor, las elecciones importantes, la unión y la armonía.',
    significadoInvertido: 'Representa los conflictos afectivos, la indecisión, la falta de compromiso y las relaciones desequilibradas.'
  },
  {
    id: 8,
    nombre: 'El Carro',
    imagen: '/images/08-TheChariot.jpg',
    tipo: 'Arcano Mayor',
    significado: 'Representa la determinación, la voluntad, el avance y la superación de obstáculos.',
    significadoInvertido: 'Representa la falta de dirección, los obstáculos, la impulsividad y la dificultad para controlar el rumbo de la vida.'

  },
  {
    id: 9,
    nombre: 'La Fuerza',
    imagen: '/images/09-Strenght.jpg',
    tipo: 'Arcano Mayor',
    significado: 'Representa el coraje, la paciencia, el autocontrol y la fortaleza interior.',
    significadoInvertido: 'Representa la inseguridad, la falta de confianza, el miedo y la dificultad para controlar los impulsos.'

  },
    {
    id: 10,
    nombre: 'El Ermitaño',
    imagen: '/images/10-TheHermit.jpg',
    tipo: 'Arcano Mayor',
    significado: 'Representa la introspección, la sabiduría, la soledad y la búsqueda interior.',
    significadoInvertido: 'Representa el aislamiento excesivo, la soledad, el miedo a abrirse y la desconexión con los demás.'

  },
  {
    id: 11,
    nombre: 'La Rueda de la Fortuna',
    imagen: '/images/11-WheelOfFortune.jpg',
    tipo: 'Arcano Mayor',
    significado: 'Representa los ciclos de la vida, los cambios, el destino y las nuevas oportunidades.',
    significadoInvertido: 'Representa los cambios inesperados, los retrasos, la resistencia al destino y la sensación de estar estancado.'

  },
  {
    id: 12,
    nombre: 'La Justicia',
    imagen: '/images/12-Justice.jpg',
    tipo: 'Arcano Mayor',
    significado: 'Representa el equilibrio, la verdad, la responsabilidad y las consecuencias de nuestras decisiones.',
    significadoInvertido: 'Representa la injusticia, la falta de responsabilidad, los prejuicios y las decisiones poco equilibradas.'

  },
    {
    id: 13, 
    nombre: 'El Colgado',
    imagen: '/images/13-TheHangedMan.jpg',
    tipo: 'Arcano Mayor',
    significado: 'Representa las pausas, los sacrificios, la paciencia y la necesidad de ver las cosas desde otra perspectiva.',
    significadoInvertido: 'Representa el estancamiento, la resistencia al cambio, los sacrificios innecesarios y la dificultad para soltar.'

  },
  {
    id: 14,
    nombre: 'La Muerte',
    imagen: '/images/14-Death.jpg',
    tipo: 'Arcano Mayor',
    significado: 'Representa las transformaciones profundas, los finales necesarios y los nuevos comienzos.',
    significadoInvertido: 'Representa el miedo a los cambios, la resistencia a cerrar ciclos y la dificultad para dejar atrás el pasado.'

  },
  {
    id: 15,
    nombre: 'La Templanza',
    imagen: '/images/15-Temperance.jpg',
    tipo: 'Arcano Mayor',
    significado: 'Representa la armonía, el equilibrio, la moderación y la sanación.',
    significadoInvertido: 'Representa los desequilibrios, los excesos, la impaciencia y la falta de armonía interior.'

  },
    {
    id: 16,
    nombre: 'El Diablo',
    imagen: '/images/16-TheDevil.jpg',
    tipo: 'Arcano Mayor',
    significado: 'Representa los apegos, las tentaciones, las dependencias y aquello que nos limita.',
    significadoInvertido: 'Representa la liberación de ataduras, el reconocimiento de dependencias y el comienzo de una transformación personal.'

  },
  {
    id: 17,
    nombre: 'La Torre',
    imagen: '/images/17-TheTower.jpg',
    tipo: 'Arcano Mayor',
    significado: 'Representa los cambios inesperados, las estructuras que se derrumban y las revelaciones.',
    significadoInvertido: 'Representa el miedo a los cambios inevitables, la negación de la verdad y la resistencia a reconstruir.'

  },
  {
    id: 18,
    nombre: 'La Estrella',
    imagen: '/images/18-TheStar.jpg',
    tipo: 'Arcano Mayor',
    significado: 'Representa la esperanza, la inspiración, la renovación y la fe en el futuro.',
    significadoInvertido: 'Representa la pérdida de esperanza, el desánimo, la inseguridad y la dificultad para confiar en el futuro.'

  },
    {
    id: 19,
    nombre: 'La Luna',
    imagen: '/images/19-TheMoon.jpg',
    tipo: 'Arcano Mayor',
    significado: 'Representa la intuición, los sueños, los misterios y las emociones ocultas.',
    significadoInvertido: 'Representa la confusión, la ilusión, la falta de claridad y la influencia de las emociones reprimidas.'
  },
  {
    id: 20,
    nombre: 'El Sol',
    imagen: '/images/20-TheSun.jpg',
    tipo: 'Arcano Mayor',
    significado: 'Representa la alegría, la claridad, el éxito y la vitalidad.',
    significadoInvertido: 'Representa la alegría opacada, el pesimismo, los retrasos y la dificultad para reconocer lo positivo.'

  },
  {
    id: 21,
    nombre: 'El Juicio',
    imagen: '/images/21-Judgement.jpg',
    tipo: 'Arcano Mayor',
    significado: 'Representa el despertar, la renovación, las decisiones y el llamado interior.',
    significadoInvertido: 'Representa las dudas, el miedo a tomar decisiones, la autocrítica excesiva y la resistencia a aprender del pasado.'

  },
  {
    id: 22,
    nombre: 'El Mundo',
    imagen: '/images/22-TheWorld.jpg',
    tipo: 'Arcano Mayor',
    significado: 'Representa la realización, la plenitud, los logros y el cierre de un ciclo.',
    significadoInvertido: 'Representa los asuntos pendientes, los ciclos inconclusos, los retrasos y la sensación de no haber alcanzado una meta.'
  },
    {
    id: 23,
    nombre: 'As de Copas',
    imagen: '/images/23-AceOfCups.jpg', 
    tipo: 'Arcano Menor',
    palo: 'Copas',
    significado: 'Representa nuevos comienzos emocionales, amor, sensibilidad y apertura del corazón.',
    significadoInvertido: 'Representa la insatisfacción, la apatía y la dificultad para conectar emocionalmente con los demás.'
  },
  {
    id: 24,
    nombre: 'Dos de Copas',
    imagen: '/images/24-TwoOfCups.jpg',
    tipo: 'Arcano Menor',
    palo: 'Copas',
    significado: 'Representa la unión, la reciprocidad y el equilibrio emocional entre dos partes que se eligen y se conectan desde un lugar sincero.',
    significadoInvertido: 'Representa la desconfianza, la falta de reciprocidad y el desequilibrio emocional en las relaciones.'
  },
  {
    id: 25,
    nombre: 'Tres de Copas',
    imagen: '/images/25-ThreeOfCups.jpg',
    tipo: 'Arcano Menor',
    palo: 'Copas',
    significado: 'Representa la celebración, la amistad, la alegría compartida y los logros colectivos.',
    significadoInvertido: 'Representa la falta de armonía, los conflictos en las relaciones y la dificultad para disfrutar de los logros compartidos.'
  },
    {
    id: 26,
    nombre: 'Cuatro de Copas',
    imagen: '/images/26-FourOfCups.jpg',
    tipo: 'Arcano Menor',
    palo: 'Copas',
    significado: 'Representa la introspección, la insatisfacción, la apatía y la necesidad de reevaluar las oportunidades emocionales.',
    significadoInvertido: 'Representa la apertura a nuevas oportunidades, la gratitud y la disposición para aceptar lo que la vida ofrece.'
  },
  {
    id: 27,
    nombre: 'Cinco de Copas',
    imagen: '/images/27-FiveOfCups.jpg', 
    tipo: 'Arcano Menor',
    palo: 'Copas',
    significado: 'Representa la pérdida, el duelo, la decepción y la necesidad de aceptar lo que no se puede cambiar.',
    significadoInvertido: 'Representa la aceptación, la sanación y la capacidad de encontrar luz en medio de la tristeza.'
  },
  {
    id: 28,
    nombre: 'Seis de Copas',
    imagen: '/images/28-SixOfCups.jpg',
    tipo: 'Arcano Menor',
    palo: 'Copas',
    significado: 'Representa la nostalgia, los recuerdos felices, la inocencia y la conexión con el pasado.',
    significadoInvertido: 'Representa la falta de conexión con el pasado, la dificultad para aprender de las experiencias y la tendencia a idealizar lo que ya no existe.'
  },
    {
    id: 29,
    nombre: 'Siete de Copas',
    imagen: '/images/29-SevenOfCups.jpg',
    tipo: 'Arcano Menor',
    palo: 'Copas',
    significado: 'Representa la imaginación, las ilusiones, las opciones y la necesidad de tomar decisiones con claridad.',
    significadoInvertido: 'Representa la confusión, la indecisión, las ilusiones y la dificultad para distinguir entre lo real y lo imaginario.'
  },
  {
    id: 30,
    nombre: 'Ocho de Copas',
    imagen: '/images/30-EightOfCups.jpg', 
    tipo: 'Arcano Menor',
    palo: 'Copas',
    significado: 'Representa la búsqueda de algo más significativo, la introspección y la necesidad de dejar atrás lo que ya no sirve.',
    significadoInvertido: 'Representa la resistencia al cambio, la falta de dirección y la dificultad para dejar atrás lo que ya no es útil.'
  },
  {
    id: 31,
    nombre: 'Nueve de Copas',
    imagen: '/images/31-NineOfCups.jpg', 
    tipo: 'Arcano Menor',
    palo: 'Copas',
    significado: 'Representa la satisfacción, la gratitud, los logros emocionales y la realización de deseos.',
    significadoInvertido: 'Representa la insatisfacción, la falta de gratitud y la dificultad para disfrutar de los logros alcanzados.'
  },
    {
    id: 32,
    nombre: 'Diez de Copas',
    imagen: '/images/32-TenOfCups.jpg',
    tipo: 'Arcano Menor',
    palo: 'Copas',
    significado: 'Representa la felicidad familiar, la armonía, el amor duradero y la realización emocional.',
    significadoInvertido: 'Representa los conflictos familiares, la falta de armonía y la dificultad para mantener relaciones afectivas saludables.'
  },
  {
    id: 33,
    nombre: 'Sota de Copas',
    imagen: '/images/33-PageOfCups.jpg',
    tipo: 'Arcano Menor',
    palo: 'Copas',
    significado: 'Representa la sensibilidad, la creatividad, la intuición y la apertura a nuevas experiencias emocionales.',
    significadoInvertido: 'Representa la indiferencia, la falta de creatividad, la dificultad para confiar en la intuición y el cierre a nuevas experiencias emocionales.'
  },
  {
    id: 34,
    nombre: 'Caballero de Copas',
    imagen: '/images/34-KnightOfCups.jpg',
    tipo: 'Arcano Menor',
    palo: 'Copas',
    significado: 'Representa la búsqueda del amor, la inspiración, la aventura romántica y la expresión de los sentimientos.',
    significadoInvertido: 'Representa la falta de compromiso, la indecisión, la superficialidad en las relaciones y la dificultad para expresar los sentimientos.'
  },
    {
    id: 35,
    nombre: 'Reina de Copas',
    imagen: '/images/35-QueenOfCups.jpg',
    tipo: 'Arcano Menor',
    palo: 'Copas',
    significado: 'Representa la empatía, la intuición, la compasión y la conexión con las emociones propias y ajenas.',
    significadoInvertido: 'Representa la falta de empatía, la intuición poco desarrollada, la indiferencia y la dificultad para conectar con las emociones propias y ajenas.'
  },
  {
    id: 36,
    nombre: 'Rey de Copas',
    imagen: '/images/36-KingOfCups.jpg',
    tipo: 'Arcano Menor',
    palo: 'Copas',
    significado: 'Representa la estabilidad emocional, la diplomacia, la sabiduría y el control de los sentimientos.',
    significadoInvertido: 'Representa la inestabilidad emocional, la falta de diplomacia, la ignorancia y el descontrol de los sentimientos.'
  },
    {
    id: 37,
    nombre: 'As de Oros',
    imagen: '/images/37-AceOfPentacles.jpg',
    tipo: 'Arcano Menor',
    palo: 'Oros',
    significado: 'Representa nuevos comienzos materiales, oportunidades financieras, prosperidad y estabilidad.',
    significadoInvertido: 'Representa la falta de oportunidades, la inestabilidad financiera, la pérdida de recursos y la dificultad para alcanzar la prosperidad.'
  },
  {
    id: 38,
    nombre: 'Dos de Oros',
    imagen: '/images/38-TwoOfCoins.jpg', 
    tipo: 'Arcano Menor',
    palo: 'Oros',
    significado: 'Representa el equilibrio, la adaptabilidad, la flexibilidad y la capacidad de manejar múltiples responsabilidades.',
    significadoInvertido: 'Representa la falta de equilibrio, la dificultad para adaptarse, la sobrecarga de responsabilidades y la inestabilidad.'
  },
  {
    id: 39,
    nombre: 'Tres de Oros',
    imagen: '/images/39-ThreeOfCoins.jpg',
    tipo: 'Arcano Menor',
    palo: 'Oros',
    significado: 'Representa la colaboración, el trabajo en equipo, la habilidad y el reconocimiento de los logros.',
    significadoInvertido: 'Representa la falta de colaboración, la dificultad para trabajar en equipo, la falta de reconocimiento y la subestimación de las habilidades propias.'
  },
    {
    id: 40,
    nombre: 'Cuatro de Oros',
    imagen: '/images/40-FourOfCoins.jpg',
    tipo: 'Arcano Menor',
    palo: 'Oros',
    significado: 'Representa la estabilidad material, el ahorro y la necesidad de control sobre lo que ya conseguiste.',
    significadoInvertido: 'Representa la avaricia, la falta de generosidad, el miedo a perder lo que se tiene y la dificultad para compartir.'
  },
  {
    id: 41,
    nombre: 'Cinco de Oros',
    imagen: '/images/41-FiveOfCoins.jpg',
    tipo: 'Arcano Menor',
    palo: 'Oros',
    significado: 'Representa las dificultades materiales, la inseguridad, la sensación de pérdida y los momentos en los que necesitamos aceptar ayuda.',
    significadoInvertido: 'Representa la recuperación, la superación de dificultades, la llegada de apoyo y la posibilidad de encontrar estabilidad.'
  },
  {
    id: 42,
    nombre: 'Seis de Oros',
    imagen: '/images/42-SixOfCoins.jpg',
    tipo: 'Arcano Menor',
    palo: 'Oros',
    significado: 'Representa la generosidad, la ayuda mutua, el equilibrio y la justicia en las relaciones.',
    significadoInvertido: 'Representa la falta de generosidad, la desigualdad, la injusticia y la dificultad para mantener el equilibrio en las relaciones.'
  },
    {
    id: 43,
    nombre: 'Siete de Oros',
    imagen: '/images/43-SevenOfCoins.jpg',
    tipo: 'Arcano Menor',
    palo: 'Oros',
    significado: 'Representa la paciencia, la perseverancia, la evaluación de resultados y la planificación a largo plazo.',
    significadoInvertido: 'Representa la impaciencia, la falta de perseverancia, la evaluación incorrecta de resultados y la dificultad para planificar a largo plazo.'
  },
  {
    id: 44,
    nombre: 'Ocho de Oros',
    imagen: '/images/44-EightOfCoins.jpg',
    tipo: 'Arcano Menor',
    palo: 'Oros',
    significado: 'Representa la dedicación, la disciplina, el aprendizaje y la mejora continua en nuestras habilidades.',
    significadoInvertido: 'Representa la falta de dedicación, la dispersión, la falta de disciplina y la dificultad para mejorar nuestras habilidades.'
  },
  {
    id: 45,
    nombre: 'Nueve de Oros',
    imagen: '/images/45-NineOfCoins.jpg',
    tipo: 'Arcano Menor',
    palo: 'Oros',
    significado: 'Representa la independencia, la seguridad, la confianza y la satisfacción personal.',
    significadoInvertido: 'Representa la dependencia, la inseguridad, la falta de confianza y la insatisfacción personal.'
  },
    {
    id: 46,
    nombre: 'Diez de Oros',
    imagen: '/images/46-TenOfCoins.jpg',
    tipo: 'Arcano Menor',
    palo: 'Oros',
    significado: 'Representa la culminación, la estabilidad, la seguridad y el éxito en los proyectos y relaciones.',
    significadoInvertido: 'Representa la incompletitud, la inestabilidad, la inseguridad y el fracaso en los proyectos y relaciones.'
  },
  {
    id: 47,
    nombre: 'Sota de Oros',
    imagen: '/images/47-PageOfPentacles.jpg', 
    tipo: 'Arcano Menor',
    palo: 'Oros',
    significado: 'Representa la curiosidad, la observación, la búsqueda de conocimiento y el aprendizaje práctico.',
    significadoInvertido: 'Representa la falta de curiosidad, la indiferencia, la resistencia al aprendizaje y la dificultad para adquirir conocimiento.'
  },
  {
    id: 48,
    nombre: 'Caballero de Oros',
    imagen: '/images/48-KnightOfPentacles.jpg',
    tipo: 'Arcano Menor',
    palo: 'Oros',
    significado: 'Representa la responsabilidad, la dedicación, la paciencia y la perseverancia en el trabajo y los proyectos.',
    significadoInvertido: 'Representa la falta de responsabilidad, la impaciencia, la dispersión y la dificultad para mantener el enfoque en el trabajo y los proyectos.'
  },
  {
    id: 49,
    nombre: 'Reina de Oros',
    imagen: '/images/49-QueenOfPentacles.jpg',
    tipo: 'Arcano Menor',
    palo: 'Oros',
    significado: 'Representa la abundancia práctica, la estabilidad material y el cuidado afectivo de quienes nos rodean.',
    significadoInvertido: 'Representa la falta de estabilidad, la dependencia material, la negligencia y la dificultad para cuidar de uno mismo y de los demás.'
  },
  {
    id: 50,
    nombre: 'Rey de Oros',
    imagen: '/images/50-KingOfPentacles.jpg',
    tipo: 'Arcano Menor',
    palo: 'Oros',
    significado: 'Representa la autoridad, la estabilidad, la seguridad y la capacidad de tomar decisiones justas.',
    significadoInvertido: 'Representa la falta de autoridad, la inestabilidad, la inseguridad y la dificultad para tomar decisiones justas.'
  },
    {
    id: 51,
    nombre: 'As de Espadas',
    imagen: '/images/51-AceOfSwords.jpg', 
    tipo: 'Arcano Menor',
    palo: 'Espadas',
    significado: 'Representa la claridad mental, la verdad, la justicia y la capacidad de tomar decisiones con objetividad.',
    significadoInvertido: 'Representa la confusión, la falta de claridad, la injusticia y la dificultad para tomar decisiones objetivas.'
  },
  {
    id: 52,
    nombre: 'Dos de Espadas',
    imagen: '/images/52-TwoOfSwords.jpg',
    tipo: 'Arcano Menor',
    palo: 'Espadas',
    significado: 'Representa indecisión, punto muerto y una pausa mental ante dos opciones que parecen igual de complicadas.',
    significadoInvertido: 'Representa la claridad mental, la toma de decisiones y la resolución de conflictos internos.'
  },
  {
    id: 53,
    nombre: 'Tres de Espadas',
    imagen: '/images/53-ThreeOfSwords.jpg',
    tipo: 'Arcano Menor',
    palo: 'Espadas',
    significado: 'Representa la tristeza, la pérdida, el dolor emocional y la necesidad de superar las dificultades.',
    significadoInvertido: 'Representa la recuperación emocional, la superación del dolor y la capacidad de aprender de las experiencias difíciles.'
  },
    {
    id: 54,
    nombre: 'Cuatro de Espadas',
    imagen: '/images/54-FourOfSwords.jpg',
    tipo: 'Arcano Menor',
    palo: 'Espadas',
    significado: 'Representa la introspección, la reflexión, la meditación y la necesidad de descanso y recuperación.',
    significadoInvertido: 'Representa la falta de descanso, la sobrecarga mental, la dificultad para encontrar paz interior y la necesidad de tomar un tiempo para uno mismo.'
  },
  
  {
    id: 55,
    nombre: 'Cinco de Espadas',
    imagen: '/images/55-FiveOfSwords.jpg',
    tipo: 'Arcano Menor',
    palo: 'Espadas',
    significado: 'Representa la competencia, los conflictos, las derrotas y la necesidad de aprender de las experiencias difíciles.',
    significadoInvertido: 'Representa la reconciliación, la resolución de conflictos, la superación de derrotas y la capacidad de aprender de las experiencias difíciles.'
  },
  {
    id: 56,
    nombre: 'Seis de Espadas',
    imagen: '/images/56-SixOfSwords.jpg',
    tipo: 'Arcano Menor',
    palo: 'Espadas',
    significado: 'Representa la transición, el cambio, la superación de obstáculos y la búsqueda de soluciones.',
    significadoInvertido: 'Representa la resistencia al cambio, la dificultad para superar obstáculos y la sensación de estancamiento.'
  },
    {
    id: 57,
    nombre: 'Siete de Espadas',
    imagen: '/images/57-SevenOfSwords.jpg',
    tipo: 'Arcano Menor',
    palo: 'Espadas',
    significado: 'Representa la estrategia, la planificación, la astucia y la necesidad de actuar con cautela.',
    significadoInvertido: 'Representa la falta de estrategia, la impulsividad, la deshonestidad y la dificultad para actuar con cautela.'
  },
  {
    id: 58,
    nombre: 'Ocho de Espadas',
    imagen: '/images/58-EightOfSwords.jpg',
    tipo: 'Arcano Menor',
    palo: 'Espadas',
    significado: 'Representa la sensación de estar atrapado, la falta de claridad, la indecisión y la necesidad de buscar soluciones.',
    significadoInvertido: 'Representa la liberación de limitaciones, la claridad mental, la toma de decisiones y la capacidad de encontrar soluciones.'
  },
  {
    id: 59,
    nombre: 'Nueve de Espadas',
    imagen: '/images/59-NineOfSwords.jpg',
    tipo: 'Arcano Menor',
    palo: 'Espadas',
    significado: 'Representa ansiedad, angustia mental, preocupación excesiva e insomnio, a menudo provocados por pensamientos que giran en bucle más que por hechos reales.',
    significadoInvertido: 'Representa la superación de la ansiedad, la liberación de preocupaciones y la capacidad de encontrar paz mental.'
  },
    {
    id: 60,
    nombre: 'Diez de Espadas',
    imagen: '/images/60-TenOfSwords.jpg',
    tipo: 'Arcano Menor',
    palo: 'Espadas',
    significado: 'Representa la finalización de un ciclo, la liberación de cargas, la aceptación de cambios y la superación de dificultades.',
    significadoInvertido: 'Representa la resistencia a los cambios, la dificultad para aceptar finales y la sensación de estar atrapado en situaciones difíciles.'
  },
  {
    id: 61,
    nombre: 'Sota de Espadas',
    imagen: '/images/61-PageOfSwords.jpg',
    tipo: 'Arcano Menor',
    palo: 'Espadas',
    significado: 'Representa la curiosidad, la comunicación, la observación y la búsqueda de conocimiento.',
    significadoInvertido: 'Representa la falta de curiosidad, la dificultad para comunicarse, la desinformación y la tendencia a malinterpretar situaciones.'
  },
  {
    id: 62,
    nombre: 'Caballero de Espadas',
    imagen: '/images/62-KnightOfSwords.jpg',
    tipo: 'Arcano Menor',
    palo: 'Espadas',
    significado: 'Representa avanzar con claridad hacia una meta, decir las cosas sin rodeos y actuar con rapidez.',
    significadoInvertido: 'Representa la impulsividad, la falta de planificación, la agresividad y la tendencia a actuar sin pensar en las consecuencias.'
  },
  {
    id: 63,
    nombre: 'Reina de Espadas',
    imagen: '/images/63-QueenOfSwords.jpg',
    tipo: 'Arcano Menor',
    palo: 'Espadas',
    significado: 'Representa la capacidad de ver las cosas como son, sin adornos ni autoengaños, y actuar con criterio propio.',
    significadoInvertido: 'Representa la falta de claridad, la tendencia a justificar acciones poco éticas y la dificultad para tomar decisiones racionales.'
  },
  {
    id: 64,
    nombre: 'Rey de Espadas',
    imagen: '/images/64-KingOfSwords.jpg',
    tipo: 'Arcano Menor',
    palo: 'Espadas',
    significado: 'Representa la sabiduría, la experiencia, la autoridad y la capacidad de tomar decisiones justas.',
    significadoInvertido: 'Representa la falta de sabiduría, la injusticia, la manipulación y la dificultad para tomar decisiones éticas.'
  },
    {
    id: 65,
    nombre: 'As de Bastos',
    imagen: '/images/65-AceOfWands.jpg',
    tipo: 'Arcano Menor',
    palo: 'Bastos',
    significado: 'Representa la inspiración, la creatividad, la energía y los nuevos comienzos en proyectos o ideas.',
    significadoInvertido: 'Representa la falta de inspiración, la rigidez, la falta de energía y la resistencia a nuevos comienzos.'
  },
  {
    id: 66,
    nombre: 'Dos de Bastos',
    imagen: '/images/66-TwoOfWands.jpg',
    tipo: 'Arcano Menor',
    palo: 'Bastos',
    significado: 'Representa la planificación, la visión a largo plazo, la expansión y la preparación para el futuro.',
    significadoInvertido: 'Representa el miedo a salir de la zona de confort, la indecisión y los planes que no llegan a concretarse.'

  },
  {
    id: 67,
    nombre: 'Tres de Bastos',
    imagen: '/images/67-ThreeOfWands.jpg',
    tipo: 'Arcano Menor',
    palo: 'Bastos',
    significado: 'Representa la expansión, los primeros resultados de un esfuerzo, las oportunidades que llegan y la confianza para avanzar hacia nuevos horizontes.',
    significadoInvertido: 'Representa los retrasos, los obstáculos inesperados, la falta de planificación y la frustración ante oportunidades que no se concretan.'

  },
    {
    id: 68,
    nombre: 'Cuatro de Bastos',
    imagen: '/images/68-FourOfWands.jpg',
    tipo: 'Arcano Menor',
    palo: 'Bastos',
    significado: 'Representa la celebración, la estabilidad, la armonía y los momentos felices compartidos.',
    significadoInvertido: 'Representa la inestabilidad, los conflictos familiares, la falta de armonía y los cambios en el hogar.'

  },
  {
    id: 69,
    nombre: 'Cinco de Bastos',
    imagen: '/images/69-FiveOfWands.jpg',
    tipo: 'Arcano Menor',
    palo: 'Bastos',
    significado: 'Representa los conflictos, la competencia, los desafíos y la necesidad de adaptarse a situaciones difíciles.',
    significadoInvertido: 'Representa los conflictos internos, la tensión acumulada y la dificultad para resolver desacuerdos.'

  },
  {
    id: 70,
    nombre: 'Seis de Bastos',
    imagen: '/images/70-SixOfWands.jpg',
    tipo: 'Arcano Menor',
    palo: 'Bastos',
    significado: 'Representa el reconocimiento, la victoria, el éxito y la superación de obstáculos.',
    significadoInvertido: 'Representa la falta de reconocimiento, el orgullo herido, los fracasos y la inseguridad personal.'

  },
    {
    id: 71,
    nombre: 'Siete de Bastos',
    imagen: '/images/71-SevenOfWands.jpg',
    tipo: 'Arcano Menor',
    palo: 'Bastos',
    significado: 'Representa la competencia, los desafíos, la defensa de nuestras ideas y la necesidad de mantenernos firmes.',
    significadoInvertido: 'Representa el agotamiento, la sensación de estar superado y la dificultad para defender las propias convicciones.'

  },
  {
    id: 72,
    nombre: 'Ocho de Bastos',
    imagen: '/images/72-EightOfWands.jpg',
    tipo: 'Arcano Menor',
    palo: 'Bastos',
    significado: 'Representa la acción rápida, la comunicación, los viajes y los cambios que se producen de manera repentina.',
    significadoInvertido: 'Representa la falta de dirección, la confusión y los cambios no deseados.'
  },
  {
    id: 73,
    nombre: 'Nueve de Bastos',
    imagen: '/images/73-NineOfWands.jpg',
    tipo: 'Arcano Menor',
    palo: 'Bastos',
    significado: 'Representa la perseverancia, la resiliencia, la protección y la preparación para enfrentar desafíos.',
    significadoInvertido: 'Representa la debilidad, la falta de apoyo y la dificultad para superar adversidades.'
  },
    {
    id: 74,
    nombre: 'Diez de Bastos',
    imagen: '/images/74-TenOfWands.jpg',
    tipo: 'Arcano Menor',
    palo: 'Bastos',
    significado: 'Representa la responsabilidad, la carga, el esfuerzo y la necesidad de delegar o soltar aquello que nos agobia.',
    significadoInvertido: 'Representa la carga excesiva, la sensación de ser abrumado y la dificultad para manejar las responsabilidades.'
  },
  {
    id: 75,
    nombre: 'Sota de Bastos',
    imagen: '/images/75-PageOfWands.jpg',
    tipo: 'Arcano Menor',
    palo: 'Bastos',
    significado: 'Representa la creatividad, la inspiración, la curiosidad y el entusiasmo por explorar nuevas ideas y proyectos.',
    significadoInvertido: 'Representa la falta de dirección, la confusión y la dificultad para tomar decisiones.'
  },
  {
    id: 76,
    nombre: 'Caballero de Bastos',
    imagen: '/images/76-KnightOfWands.jpg',
    tipo: 'Arcano Menor',
    palo: 'Bastos',
    significado: 'Representa la acción, la aventura, la pasión y la energía para perseguir metas y sueños.',
    significadoInvertido: 'Representa la impulsividad, la imprudencia y la dificultad para mantener el enfoque en los objetivos.'
  },
  {
    id: 77,
    nombre: 'Reina de Bastos',
    imagen: '/images/77-QueenOfWands.jpg',
    tipo: 'Arcano Menor',
    palo: 'Bastos',
    significado: 'Representa la confianza, el carisma, la independencia, la creatividad y la capacidad de inspirar a los demás.',
    significadoInvertido: 'Representa la inseguridad, los celos, la falta de confianza y las dificultades para expresar el propio potencial.' 
  },
  {
    id: 78,
    nombre: 'Rey de Bastos',
    imagen: '/images/78-KingOfWands.jpg',
    tipo: 'Arcano Menor',
    palo: 'Bastos',
    significado: 'Representa el liderazgo visionario, la acción decidida y la pasión madura.',
    significadoInvertido: 'Representa la falta de liderazgo, la indecisión y la dificultad para tomar decisiones.'
  }

]
const bastos = cartas.filter(carta => carta.palo === 'Bastos')
const copas = cartas.filter(carta => carta.palo === 'Copas')
const espadas = cartas.filter(carta => carta.palo === 'Espadas')
const oros = cartas.filter(carta => carta.palo === 'Oros') 
const arcanosMayores = cartas.filter(carta => carta.tipo === 'Arcano Mayor') 
const cartasOrdenadas = [
  ...arcanosMayores,
  ...bastos,
  ...copas,
  ...espadas,
  ...oros
]

export { cartas, cartasOrdenadas, arcanosMayores, bastos, copas, espadas, oros } 