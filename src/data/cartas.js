const cartas = [
  {
    id: 1,
    nombre: 'El Loco',
    imagen: '',
    tipo: 'Arcano Mayor',
    significado: 'Representa nuevos comienzos, libertad, espontaneidad y confianza en el camino.'
  },
  {
    id: 2,
    nombre: 'El Mago',
    imagen: '',
    tipo: 'Arcano Mayor',
    significado: 'Representa la creatividad, la iniciativa, el poder personal y la capacidad de manifestar ideas.'
  },
  {
    id: 3,
    nombre: 'La Sacerdotisa',
    imagen: '/images/la-sacerdotisa.jpg',
    tipo: 'Arcano Mayor',
    significado: 'Representa la intuición, los misterios, la sabiduría interior y aquello que todavía no se revela.'
  }
  ,{
    id: 4,
    nombre: 'La Emperatriz',
    imagen: '',
    tipo: 'Arcano Mayor',
    significado: 'Representa la abundancia, la creatividad, la fertilidad y la conexión con la naturaleza.'
  },
  {
    id: 5,
    nombre: 'El Emperador',
    imagen: '',
    tipo: 'Arcano Mayor',
    significado: 'Representa la autoridad, la estabilidad, la disciplina y la seguridad.'
  },
  {
    id: 6,
    nombre: 'El Hierofante',
    imagen: '',
    tipo: 'Arcano Mayor',
    significado: 'Representa la tradición, la espiritualidad, el aprendizaje y los valores.'
  },
    ,
  {
    id: 7,
    nombre: 'Los Enamorados',
    imagen: '',
    tipo: 'Arcano Mayor',
    significado: 'Representa el amor, las elecciones importantes, la unión y la armonía.'
  },
  {
    id: 8,
    nombre: 'El Carro',
    imagen: '',
    tipo: 'Arcano Mayor',
    significado: 'Representa la determinación, la voluntad, el avance y la superación de obstáculos.'
  },
  {
    id: 9,
    nombre: 'La Fuerza',
    imagen: '',
    tipo: 'Arcano Mayor',
    significado: 'Representa el coraje, la paciencia, el autocontrol y la fortaleza interior.'
  },
    {
    id: 10,
    nombre: 'El Ermitaño',
    imagen: '',
    tipo: 'Arcano Mayor',
    significado: 'Representa la introspección, la sabiduría, la soledad y la búsqueda interior.'
  },
  {
    id: 11,
    nombre: 'La Rueda de la Fortuna',
    imagen: '',
    tipo: 'Arcano Mayor',
    significado: 'Representa los ciclos de la vida, los cambios, el destino y las nuevas oportunidades.'
  },
  {
    id: 12,
    nombre: 'La Justicia',
    imagen: '',
    tipo: 'Arcano Mayor',
    significado: 'Representa el equilibrio, la verdad, la responsabilidad y las consecuencias de nuestras decisiones.'
  },
    {
    id: 13,
    nombre: 'El Colgado',
    imagen: '',
    tipo: 'Arcano Mayor',
    significado: 'Representa las pausas, los sacrificios, la paciencia y la necesidad de ver las cosas desde otra perspectiva.'
  },
  {
    id: 14,
    nombre: 'La Muerte',
    imagen: '',
    tipo: 'Arcano Mayor',
    significado: 'Representa las transformaciones profundas, los finales necesarios y los nuevos comienzos.'
  },
  {
    id: 15,
    nombre: 'La Templanza',
    imagen: '',
    tipo: 'Arcano Mayor',
    significado: 'Representa la armonía, el equilibrio, la moderación y la sanación.'
  },
    {
    id: 16,
    nombre: 'El Diablo',
    imagen: '',
    tipo: 'Arcano Mayor',
    significado: 'Representa los apegos, las tentaciones, las dependencias y aquello que nos limita.'
  },
  {
    id: 17,
    nombre: 'La Torre',
    imagen: '',
    tipo: 'Arcano Mayor',
    significado: 'Representa los cambios inesperados, las estructuras que se derrumban y las revelaciones.'
  },
  {
    id: 18,
    nombre: 'La Estrella',
    imagen: '',
    tipo: 'Arcano Mayor',
    significado: 'Representa la esperanza, la inspiración, la renovación y la fe en el futuro.'
  },
    {
    id: 19,
    nombre: 'La Luna',
    imagen: '',
    tipo: 'Arcano Mayor',
    significado: 'Representa la intuición, los sueños, los misterios y las emociones ocultas.'
  },
  {
    id: 20,
    nombre: 'El Sol',
    imagen: '',
    tipo: 'Arcano Mayor',
    significado: 'Representa la alegría, la claridad, el éxito y la vitalidad.'
  },
  {
    id: 21,
    nombre: 'El Juicio',
    imagen: '',
    tipo: 'Arcano Mayor',
    significado: 'Representa el despertar, la renovación, las decisiones y el llamado interior.'
  },
  {
    id: 22,
    nombre: 'El Mundo',
    imagen: '',
    tipo: 'Arcano Mayor',
    significado: 'Representa la realización, la plenitud, los logros y el cierre de un ciclo.'
  },
    {
    id: 23,
    nombre: 'As de Copas',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Copas',
    significado: 'Representa nuevos comienzos emocionales, amor, sensibilidad y apertura del corazón.'
  },
  {
    id: 24,
    nombre: 'Dos de Copas',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Copas',
    significado: 'Representa la unión, el amor correspondido, las conexiones profundas y la armonía entre dos personas.'
  },
  {
    id: 25,
    nombre: 'Tres de Copas',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Copas',
    significado: 'Representa la celebración, la amistad, la alegría compartida y los encuentros felices.'
  },
    {
    id: 26,
    nombre: 'Cuatro de Copas',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Copas',
    significado: 'Representa la apatía, la insatisfacción emocional, la introspección y las oportunidades que no estamos viendo.'
  },
  {
    id: 27,
    nombre: 'Cinco de Copas',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Copas',
    significado: 'Representa la tristeza, las pérdidas, la decepción y la dificultad para soltar el pasado.'
  },
  {
    id: 28,
    nombre: 'Seis de Copas',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Copas',
    significado: 'Representa la nostalgia, los recuerdos, la inocencia y los reencuentros.'
  },
    {
    id: 29,
    nombre: 'Siete de Copas',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Copas',
    significado: 'Representa las ilusiones, las posibilidades, los deseos y la necesidad de tomar decisiones con claridad.'
  },
  {
    id: 30,
    nombre: 'Ocho de Copas',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Copas',
    significado: 'Representa alejarse de aquello que ya no nos llena, buscar un propósito y comenzar un camino interior.'
  },
  {
    id: 31,
    nombre: 'Nueve de Copas',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Copas',
    significado: 'Representa la satisfacción personal, los deseos cumplidos, el bienestar y la gratitud.'
  },
    {
    id: 32,
    nombre: 'Diez de Copas',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Copas',
    significado: 'Representa la felicidad emocional, la armonía familiar, el amor y la plenitud compartida.'
  },
  {
    id: 33,
    nombre: 'Sota de Copas',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Copas',
    significado: 'Representa la sensibilidad, la creatividad, las noticias emocionales y la apertura a nuevas experiencias.'
  },
  {
    id: 34,
    nombre: 'Caballero de Copas',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Copas',
    significado: 'Representa el romanticismo, las propuestas, la sensibilidad y la búsqueda de los sueños.'
  },
    {
    id: 35,
    nombre: 'Reina de Copas',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Copas',
    significado: 'Representa la empatía, la intuición, la compasión y la madurez emocional.'
  },
  {
    id: 36,
    nombre: 'Rey de Copas',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Copas',
    significado: 'Representa el equilibrio emocional, la sabiduría, la comprensión y el control de los sentimientos.'
  },
    {
    id: 37,
    nombre: 'As de Bastos',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Bastos',
    significado: 'Representa nuevos comienzos, inspiración, energía creativa y oportunidades para actuar.'
  },
  {
    id: 38,
    nombre: 'Dos de Bastos',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Bastos',
    significado: 'Representa la planificación, las decisiones importantes, la ambición y la visión de futuro.'
  },
  {
    id: 39,
    nombre: 'Tres de Bastos',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Bastos',
    significado: 'Representa la expansión, el progreso, las oportunidades y los resultados de nuestros esfuerzos.'
  },
    {
    id: 40,
    nombre: 'Cuatro de Bastos',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Bastos',
    significado: 'Representa la celebración, la estabilidad, la armonía y los momentos felices compartidos.'
  },
  {
    id: 41,
    nombre: 'Cinco de Bastos',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Bastos',
    significado: 'Representa los desafíos, la competencia, los desacuerdos y los conflictos.'
  },
  {
    id: 42,
    nombre: 'Seis de Bastos',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Bastos',
    significado: 'Representa el reconocimiento, la victoria, el éxito y la confianza personal.'
  },
    {
    id: 43,
    nombre: 'Siete de Bastos',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Bastos',
    significado: 'Representa la perseverancia, la defensa de nuestras ideas y la valentía ante los desafíos.'
  },
  {
    id: 44,
    nombre: 'Ocho de Bastos',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Bastos',
    significado: 'Representa el movimiento, la rapidez, las noticias y los acontecimientos que avanzan.'
  },
  {
    id: 45,
    nombre: 'Nueve de Bastos',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Bastos',
    significado: 'Representa la resistencia, la protección, la fortaleza y la perseverancia después de las dificultades.'
  },
    {
    id: 46,
    nombre: 'Diez de Bastos',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Bastos',
    significado: 'Representa las responsabilidades, la sobrecarga, el esfuerzo y el cansancio.'
  },
  {
    id: 47,
    nombre: 'Sota de Bastos',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Bastos',
    significado: 'Representa el entusiasmo, la curiosidad, las nuevas ideas y las ganas de explorar.'
  },
  {
    id: 48,
    nombre: 'Caballero de Bastos',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Bastos',
    significado: 'Representa la pasión, la aventura, la acción y la determinación.'
  },
  {
    id: 49,
    nombre: 'Reina de Bastos',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Bastos',
    significado: 'Representa la confianza, el carisma, la independencia y la creatividad.'
  },
  {
    id: 50,
    nombre: 'Rey de Bastos',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Bastos',
    significado: 'Representa el liderazgo, la visión, la iniciativa y la capacidad de inspirar a otros.'
  },
    {
    id: 51,
    nombre: 'As de Oros',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Oros',
    significado: 'Representa nuevas oportunidades económicas, prosperidad, estabilidad y comienzos prometedores.'
  },
  {
    id: 52,
    nombre: 'Dos de Oros',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Oros',
    significado: 'Representa el equilibrio, la adaptación, la organización y la administración de responsabilidades.'
  },
  {
    id: 53,
    nombre: 'Tres de Oros',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Oros',
    significado: 'Representa el trabajo en equipo, el aprendizaje, la colaboración y el reconocimiento de habilidades.'
  },
    {
    id: 54,
    nombre: 'Cuatro de Oros',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Oros',
    significado: 'Representa la seguridad material, el ahorro, la estabilidad y el apego a lo que poseemos.'
  },
  {
    id: 55,
    nombre: 'Cinco de Oros',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Oros',
    significado: 'Representa las dificultades económicas, la inseguridad, las pérdidas y la necesidad de apoyo.'
  },
  {
    id: 56,
    nombre: 'Seis de Oros',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Oros',
    significado: 'Representa la generosidad, la ayuda, el intercambio y el equilibrio entre dar y recibir.'
  },
    {
    id: 57,
    nombre: 'Siete de Oros',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Oros',
    significado: 'Representa la paciencia, la perseverancia, la evaluación de resultados y las recompensas del esfuerzo.'
  },
  {
    id: 58,
    nombre: 'Ocho de Oros',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Oros',
    significado: 'Representa la dedicación, el aprendizaje, la práctica y el perfeccionamiento de habilidades.'
  },
  {
    id: 59,
    nombre: 'Nueve de Oros',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Oros',
    significado: 'Representa la independencia, la abundancia, los logros personales y la estabilidad.'
  },
    {
    id: 60,
    nombre: 'Diez de Oros',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Oros',
    significado: 'Representa la prosperidad, la herencia, la seguridad familiar y la abundancia a largo plazo.'
  },
  {
    id: 61,
    nombre: 'Sota de Oros',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Oros',
    significado: 'Representa las oportunidades de aprendizaje, los proyectos nuevos y la responsabilidad.'
  },
  {
    id: 62,
    nombre: 'Caballero de Oros',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Oros',
    significado: 'Representa la constancia, la responsabilidad, la paciencia y el trabajo disciplinado.'
  },
  {
    id: 63,
    nombre: 'Reina de Oros',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Oros',
    significado: 'Representa la generosidad, la estabilidad, el cuidado y la seguridad material.'
  },
  {
    id: 64,
    nombre: 'Rey de Oros',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Oros',
    significado: 'Representa el éxito material, la abundancia, la seguridad y la buena administración.'
  },
    {
    id: 65,
    nombre: 'As de Espadas',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Espadas',
    significado: 'Representa la claridad mental, la verdad, las nuevas ideas y las decisiones importantes.'
  },
  {
    id: 66,
    nombre: 'Dos de Espadas',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Espadas',
    significado: 'Representa la indecisión, los conflictos internos, el equilibrio y las decisiones pendientes.'
  },
  {
    id: 67,
    nombre: 'Tres de Espadas',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Espadas',
    significado: 'Representa el dolor emocional, las decepciones, las separaciones y las verdades difíciles.'
  },
    {
    id: 68,
    nombre: 'Cuatro de Espadas',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Espadas',
    significado: 'Representa el descanso, la recuperación, la tranquilidad y la necesidad de tomar una pausa.'
  },
  {
    id: 69,
    nombre: 'Cinco de Espadas',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Espadas',
    significado: 'Representa los conflictos, las discusiones, las tensiones y las victorias que pueden tener un costo emocional.'
  },
  {
    id: 70,
    nombre: 'Seis de Espadas',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Espadas',
    significado: 'Representa las transiciones, los cambios necesarios, dejar atrás dificultades y avanzar hacia algo mejor.'
  },
    {
    id: 71,
    nombre: 'Siete de Espadas',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Espadas',
    significado: 'Representa las estrategias, los secretos, la cautela y las situaciones que requieren astucia.'
  },
  {
    id: 72,
    nombre: 'Ocho de Espadas',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Espadas',
    significado: 'Representa las limitaciones mentales, los miedos y la sensación de estar atrapado en una situación.'
  },
  {
    id: 73,
    nombre: 'Nueve de Espadas',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Espadas',
    significado: 'Representa las preocupaciones, la ansiedad, las noches de insomnio y los pensamientos negativos.'
  },
    {
    id: 74,
    nombre: 'Diez de Espadas',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Espadas',
    significado: 'Representa los finales difíciles, las traiciones, el agotamiento y la posibilidad de comenzar de nuevo.'
  },
  {
    id: 75,
    nombre: 'Sota de Espadas',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Espadas',
    significado: 'Representa la curiosidad, las nuevas ideas, la observación y el deseo de aprender.'
  },
  {
    id: 76,
    nombre: 'Caballero de Espadas',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Espadas',
    significado: 'Representa la determinación, la acción rápida, la ambición y la búsqueda de objetivos.'
  },
  {
    id: 77,
    nombre: 'Reina de Espadas',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Espadas',
    significado: 'Representa la inteligencia, la independencia, la honestidad y la claridad para tomar decisiones.'
  },
  {
    id: 78,
    nombre: 'Rey de Espadas',
    imagen: '',
    tipo: 'Arcano Menor',
    palo: 'Espadas',
    significado: 'Representa la autoridad, la lógica, la sabiduría y la capacidad de tomar decisiones justas.'
  }

]

export default cartas