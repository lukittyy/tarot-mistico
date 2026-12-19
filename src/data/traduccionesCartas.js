
const traduccionesCartas = {
  en: {
    1: {
      nombre: 'The Fool',
      significado: 'Represents new beginnings, freedom, spontaneity, and trust in the journey.',
      significadoInvertido: 'Represents recklessness, impulsiveness, lack of direction, and fear of taking a new step.'
    },
    2: {
      nombre: 'The Magician',
      significado: 'Represents creativity, willpower, confidence, and the ability to turn ideas into reality.',
      significadoInvertido: 'Represents manipulation, lack of confidence, unused talents, and scattered energy.'
    },
    
    3: {
      nombre: 'The High Priestess',
      significado: 'Represents intuition, inner wisdom, mystery, and the importance of listening to your inner voice.',
      significadoInvertido: 'Represents hidden information, disconnection from intuition, and difficulty understanding your emotions.'
    },
    4: {
      nombre: 'The Empress',
      significado: 'Represents abundance, creativity, nurturing, femininity, and connection with nature.',
      significadoInvertido: 'Represents insecurity, creative blocks, dependence, and neglecting your own needs.'
    },
    5: {
      nombre: 'The Emperor',
      significado: 'Represents authority, stability, leadership, structure, and responsibility.',
      significadoInvertido: 'Represents control, rigidity, domination, and difficulty accepting authority.'
    },
         6: {
      nombre: 'The Hierophant',
      significado: 'Represents tradition, spiritual guidance, shared beliefs, and the search for wisdom.',
      significadoInvertido: 'Represents rebellion against traditions, personal beliefs, and the need to find your own path.'
    },
    7: {
      nombre: 'The Lovers',
      significado: 'Represents love, meaningful connections, harmony, and important choices.',
      significadoInvertido: 'Represents disharmony, relationship conflicts, imbalance, and difficult decisions.'
    },
    8: {
      nombre: 'The Chariot',
      significado: 'Represents determination, ambition, self-control, and overcoming obstacles.',
      significadoInvertido: 'Represents lack of direction, loss of control, aggression, and obstacles.'
    },
    9: {
      nombre: 'Strength',
      significado: 'Represents inner strength, courage, patience, compassion, and self-confidence.',
      significadoInvertido: 'Represents self-doubt, insecurity, lack of confidence, and difficulty controlling emotions.'
    },
    10: {
      nombre: 'The Hermit',
      significado: 'Represents introspection, solitude, inner wisdom, and the search for answers.',
      significadoInvertido: 'Represents isolation, loneliness, withdrawal, and resistance to self-reflection.'
    },
    11: {
      nombre: 'Wheel of Fortune',
      significado: 'Represents change, cycles, destiny, and unexpected opportunities.',
      significadoInvertido: 'Represents setbacks, resistance to change, and unexpected challenges.'
    },
    12: {
      nombre: 'Justice',
      significado: 'Represents truth, fairness, responsibility, and balanced decisions.',
      significadoInvertido: 'Represents injustice, dishonesty, lack of accountability, and unfair treatment.'
    },
    13: {
      nombre: 'The Hanged Man',
      significado: 'Represents surrender, patience, new perspectives, and personal transformation.',
      significadoInvertido: 'Represents stagnation, resistance, delays, and difficulty letting go.'
    },
    14: {
      nombre: 'Death',
      significado: 'Represents endings, transformation, renewal, and the beginning of a new chapter.',
      significadoInvertido: 'Represents resistance to change, fear of endings, and difficulty moving forward.'
    },
    15: {
      nombre: 'Temperance',
      significado: 'Represents balance, harmony, patience, and emotional moderation.',
      significadoInvertido: 'Represents imbalance, excess, impatience, and lack of harmony.'
    },
    16: {
      nombre: 'The Devil',
      significado: 'Represents temptation, attachment, material desires, and unhealthy patterns.',
      significadoInvertido: 'Represents liberation, breaking unhealthy patterns, and regaining control.'
    },
    17: {
      nombre: 'The Tower',
      significado: 'Represents sudden change, revelations, disruption, and the collapse of false foundations.',
      significadoInvertido: 'Represents fear of change, avoiding necessary endings, and resisting transformation.'
    },
    18: {
      nombre: 'The Star',
      significado: 'Represents hope, inspiration, healing, faith, and renewed optimism.',
      significadoInvertido: 'Represents discouragement, lack of faith, insecurity, and loss of hope.'
    },
    19: {
      nombre: 'The Moon',
      significado: 'Represents intuition, dreams, uncertainty, and hidden emotions.',
      significadoInvertido: 'Represents clarity, revealing hidden truths, and overcoming confusion.'
    },
    20: {
      nombre: 'The Sun',
      significado: 'Represents happiness, success, vitality, confidence, and positive energy.',
      significadoInvertido: 'Represents temporary setbacks, unrealistic optimism, and difficulty recognizing happiness.'
    },
    21: {
      nombre: 'Judgement',
      significado: 'Represents awakening, self-reflection, forgiveness, and important life decisions.',
      significadoInvertido: 'Represents self-doubt, regret, refusal to learn from the past, and fear of change.'
    },
    22: {
      nombre: 'The World',
      significado: 'Represents completion, achievement, fulfillment, and the successful end of a journey.',
      significadoInvertido: 'Represents unfinished business, delays, lack of closure, and difficulty reaching goals.'
    },
        23: {
      nombre: 'Ace of Cups',
      significado: 'Represents new emotional beginnings, love, sensitivity, and an open heart.',
      significadoInvertido: 'Represents dissatisfaction, apathy, and difficulty connecting emotionally with others.'
    },
        24: {
      nombre: 'Two of Cups',
      significado: 'Represents mutual attraction, emotional connection, partnership, and harmony.',
      significadoInvertido: 'Represents disagreements, emotional distance, imbalance, and difficulties in relationships.'
    },
        25: {
      nombre: 'Three of Cups',
      significado: 'Represents friendship, celebration, joy, and meaningful social connections.',
      significadoInvertido: 'Represents isolation, excessive socializing, gossip, and conflicts within friendships.'
    },
        26: {
      nombre: 'Four of Cups',
      significado: 'Represents contemplation, emotional withdrawal, dissatisfaction, and missed opportunities.',
      significadoInvertido: 'Represents renewed motivation, openness to new experiences, and emotional awareness.'
    },
        27: {
      nombre: 'Five of Cups',
      significado: 'Represents loss, disappointment, grief, and focusing on what has gone wrong.',
      significadoInvertido: 'Represents acceptance, emotional healing, forgiveness, and moving forward.'
    },
        28: {
      nombre: 'Six of Cups',
      significado: 'Represents nostalgia, childhood memories, kindness, and emotional connections from the past.',
      significadoInvertido: 'Represents difficulty letting go of the past, unrealistic nostalgia, and emotional immaturity.'
    },
        29: {
      nombre: 'Seven of Cups',
      significado: 'Represents multiple choices, imagination, dreams, and the need to make a clear decision.',
      significadoInvertido: 'Represents clarity, realistic choices, focus, and freedom from illusions.'
    },
        30: {
      nombre: 'Eight of Cups',
      significado: 'Represents walking away from what no longer fulfills you, emotional growth, and searching for a deeper purpose.',
      significadoInvertido: 'Represents fear of change, emotional avoidance, and difficulty leaving an unfulfilling situation.'
    },
        31: {
      nombre: 'Nine of Cups',
      significado: 'Represents satisfaction, emotional fulfillment, gratitude, and wishes coming true.',
      significadoInvertido: 'Represents dissatisfaction, unrealistic expectations, and a lack of emotional fulfillment.'
    },
        32: {
      nombre: 'Ten of Cups',
      significado: 'Represents lasting happiness, emotional harmony, family, and meaningful relationships.',
      significadoInvertido: 'Represents family conflicts, emotional disconnection, and unrealistic expectations of happiness.'
    },
        33: {
      nombre: 'Page of Cups',
      significado: 'Represents emotional sensitivity, creativity, intuition, and the beginning of new feelings.',
      significadoInvertido: 'Represents emotional immaturity, insecurity, creative blocks, and difficulty expressing feelings.'
    },
        34: {
      nombre: 'Knight of Cups',
      significado: 'Represents romance, charm, emotional expression, and following your heart.',
      significadoInvertido: 'Represents moodiness, unrealistic romantic expectations, and emotional manipulation.'
    },
        35: {
      nombre: 'Queen of Cups',
      significado: 'Represents compassion, emotional maturity, intuition, and deep understanding of others.',
      significadoInvertido: 'Represents emotional insecurity, dependency, moodiness, and difficulty setting boundaries.'
    },
        36: {
      nombre: 'King of Cups',
      significado: 'Represents emotional balance, wisdom, diplomacy, and control over feelings.',
      significadoInvertido: 'Represents emotional manipulation, moodiness, repression, and lack of emotional control.'
    },
        37: {
      nombre: 'Ace of Pentacles',
      significado: 'Represents new opportunities, prosperity, stability, and the beginning of material success.',
      significadoInvertido: 'Represents missed opportunities, financial instability, and delays in achieving goals.'
    },
        38: {
      nombre: 'Two of Pentacles',
      significado: 'Represents balance, adaptability, multitasking, and managing different responsibilities.',
      significadoInvertido: 'Represents overwhelm, disorganization, financial imbalance, and difficulty managing responsibilities.'
    },
    39: {
      nombre: 'Three of Pentacles',
      significado: 'Represents teamwork, collaboration, skill, and recognition for your efforts.',
      significadoInvertido: 'Represents lack of teamwork, poor communication, and lack of recognition.'
    },
    40: {
      nombre: 'Four of Pentacles',
      significado: 'Represents security, stability, saving resources, and protecting what you have.',
      significadoInvertido: 'Represents greed, possessiveness, fear of loss, and resistance to change.'
    },
    41: {
      nombre: 'Five of Pentacles',
      significado: 'Represents financial hardship, insecurity, loneliness, and feeling left out.',
      significadoInvertido: 'Represents recovery, renewed hope, financial improvement, and finding support.'
    },
    42: {
      nombre: 'Six of Pentacles',
      significado: 'Represents generosity, charity, balance, and giving or receiving support.',
      significadoInvertido: 'Represents inequality, selfishness, debt, and unfair exchanges.'
    },
    43: {
      nombre: 'Seven of Pentacles',
      significado: 'Represents patience, long-term investment, perseverance, and evaluating progress.',
      significadoInvertido: 'Represents frustration, impatience, wasted effort, and lack of progress.'
    },
    44: {
      nombre: 'Eight of Pentacles',
      significado: 'Represents dedication, hard work, discipline, and the development of skills.',
      significadoInvertido: 'Represents perfectionism, lack of motivation, careless work, and stagnation.'
    },
    45: {
      nombre: 'Nine of Pentacles',
      significado: 'Represents independence, abundance, self-confidence, and enjoying the rewards of hard work.',
      significadoInvertido: 'Represents financial dependence, insecurity, and overreliance on material possessions.'
    },
    46: {
      nombre: 'Ten of Pentacles',
      significado: 'Represents lasting prosperity, family stability, legacy, and long-term security.',
      significadoInvertido: 'Represents family conflicts, financial instability, and problems involving inheritance or security.'
    },
    47: {
      nombre: 'Page of Pentacles',
      significado: 'Represents ambition, new opportunities, learning, and practical beginnings.',
      significadoInvertido: 'Represents procrastination, lack of commitment, and missed opportunities.'
    },
    48: {
      nombre: 'Knight of Pentacles',
      significado: 'Represents responsibility, patience, reliability, and steady progress.',
      significadoInvertido: 'Represents stubbornness, laziness, routine, and lack of progress.'
    },
    49: {
      nombre: 'Queen of Pentacles',
      significado: 'Represents nurturing, practicality, abundance, and a balance between work and personal life.',
      significadoInvertido: 'Represents self-neglect, financial insecurity, and difficulty balancing responsibilities.'
    },
    50: {
      nombre: 'King of Pentacles',
      significado: 'Represents financial success, stability, discipline, and responsible leadership.',
      significadoInvertido: 'Represents greed, materialism, stubbornness, and misuse of power.'
    },
    51: {
      nombre: 'Ace of Swords',
      significado: 'Represents clarity, truth, new ideas, and intellectual breakthroughs.',
      significadoInvertido: 'Represents confusion, misinformation, poor judgment, and mental blocks.'
    },
    52: {
      nombre: 'Two of Swords',
      significado: 'Represents difficult decisions, indecision, balance, and avoiding a truth.',
      significadoInvertido: 'Represents confusion, information overload, and finally facing a difficult choice.'
    },
    53: {
      nombre: 'Three of Swords',
      significado: 'Represents heartbreak, grief, emotional pain, and painful truths.',
      significadoInvertido: 'Represents healing, forgiveness, recovery, and releasing emotional pain.'
    },
    54: {
      nombre: 'Four of Swords',
      significado: 'Represents rest, recovery, reflection, and the need for mental peace.',
      significadoInvertido: 'Represents exhaustion, restlessness, burnout, and resistance to taking a break.'
    },
    55: {
      nombre: 'Five of Swords',
      significado: 'Represents conflict, tension, competition, and winning at someone else’s expense.',
      significadoInvertido: 'Represents reconciliation, forgiveness, and the desire to move beyond conflict.'
    },
    56: {
      nombre: 'Six of Swords',
      significado: 'Represents transition, healing, moving forward, and leaving difficulties behind.',
      significadoInvertido: 'Represents resistance to change, unresolved problems, and difficulty moving on.'
    },
    57: {
      nombre: 'Seven of Swords',
      significado: 'Represents strategy, secrecy, independence, and acting with caution.',
      significadoInvertido: 'Represents confession, truth coming to light, and confronting dishonesty.'
    },
    58: {
      nombre: 'Eight of Swords',
      significado: 'Represents feeling trapped, limiting beliefs, fear, and mental restrictions.',
      significadoInvertido: 'Represents freedom, a new perspective, self-confidence, and overcoming limitations.'
    },
    59: {
      nombre: 'Nine of Swords',
      significado: 'Represents anxiety, worry, guilt, and sleepless nights.',
      significadoInvertido: 'Represents recovery, hope, facing fears, and releasing negative thoughts.'
    },
    60: {
      nombre: 'Ten of Swords',
      significado: 'Represents painful endings, betrayal, exhaustion, and reaching a difficult turning point.',
      significadoInvertido: 'Represents recovery, resilience, survival, and the beginning of a new chapter.'
    },
    61: {
      nombre: 'Page of Swords',
      significado: 'Represents curiosity, new ideas, communication, and a desire for knowledge.',
      significadoInvertido: 'Represents gossip, impulsive communication, dishonesty, and scattered thoughts.'
    },
    62: {
      nombre: 'Knight of Swords',
      significado: 'Represents ambition, determination, fast action, and pursuing goals with confidence.',
      significadoInvertido: 'Represents impulsiveness, aggression, recklessness, and acting without thinking.'
    },
    63: {
      nombre: 'Queen of Swords',
      significado: 'Represents independence, honesty, clear thinking, and strong boundaries.',
      significadoInvertido: 'Represents bitterness, coldness, excessive criticism, and emotional distance.'
    },
    64: {
      nombre: 'King of Swords',
      significado: 'Represents logic, authority, wisdom, and fair decision-making.',
      significadoInvertido: 'Represents manipulation, abuse of authority, harsh judgment, and misuse of intellect.'
    },
    65: {
      nombre: 'Ace of Wands',
      significado: 'Represents inspiration, creativity, passion, and exciting new beginnings.',
      significadoInvertido: 'Represents delays, lack of motivation, creative blocks, and missed opportunities.'
    },
    66: {
      nombre: 'Two of Wands',
      significado: 'Represents planning, ambition, future possibilities, and making important decisions.',
      significadoInvertido: 'Represents fear of the unknown, lack of planning, and hesitation to take action.'
    },
    67: {
      nombre: 'Three of Wands',
      significado: 'Represents expansion, progress, exploration, and looking toward the future.',
      significadoInvertido: 'Represents delays, obstacles, frustration, and unexpected setbacks.'
    },
    68: {
      nombre: 'Four of Wands',
      significado: 'Represents celebration, harmony, stability, and meaningful milestones.',
      significadoInvertido: 'Represents tension at home, instability, and delayed celebrations.'
    },
    69: {
      nombre: 'Five of Wands',
      significado: 'Represents competition, disagreements, challenges, and conflicting opinions.',
      significadoInvertido: 'Represents conflict resolution, cooperation, and avoiding unnecessary arguments.'
    },
    70: {
      nombre: 'Six of Wands',
      significado: 'Represents victory, recognition, confidence, and success after effort.',
      significadoInvertido: 'Represents self-doubt, lack of recognition, and fear of failure.'
    },
    71: {
      nombre: 'Seven of Wands',
      significado: 'Represents courage, perseverance, defending your beliefs, and standing your ground.',
      significadoInvertido: 'Represents exhaustion, feeling overwhelmed, giving up, and vulnerability.'
    },
    72: {
      nombre: 'Eight of Wands',
      significado: 'Represents rapid progress, movement, communication, and exciting developments.',
      significadoInvertido: 'Represents delays, frustration, misunderstandings, and lack of direction.'
    },
    73: {
      nombre: 'Nine of Wands',
      significado: 'Represents resilience, determination, caution, and strength through challenges.',
      significadoInvertido: 'Represents exhaustion, defensiveness, fear, and difficulty trusting others.'
    },
    74: {
      nombre: 'Ten of Wands',
      significado: 'Represents heavy responsibilities, hard work, pressure, and carrying too many burdens.',
      significadoInvertido: 'Represents releasing burdens, asking for help, and learning to delegate.'
    },
    75: {
      nombre: 'Page of Wands',
      significado: 'Represents enthusiasm, adventure, creativity, and exciting new possibilities.',
      significadoInvertido: 'Represents lack of direction, delays, impatience, and creative frustration.'
    },
    76: {
      nombre: 'Knight of Wands',
      significado: 'Represents passion, adventure, confidence, and taking bold action.',
      significadoInvertido: 'Represents impulsiveness, recklessness, frustration, and lack of commitment.'
    },
    77: {
      nombre: 'Queen of Wands',
      significado: 'Represents confidence, independence, charisma, and creative strength.',
      significadoInvertido: 'Represents insecurity, jealousy, self-doubt, and demanding attention.'
    },
    78: {
      nombre: 'King of Wands',
      significado: 'Represents leadership, vision, determination, and the courage to pursue ambitions.',
      significadoInvertido: 'Represents arrogance, impulsiveness, unrealistic expectations, and controlling behavior.'
    },
  },

  pt: {
    1: {
      nombre: 'O Louco',
      significado: 'Representa novos começos, liberdade, espontaneidade e confiança no caminho.',
      significadoInvertido: 'Representa imprudência, impulsividade, falta de direção e medo de dar um novo passo.'
    },
    2: {
      nombre: 'O Mago',
      significado: 'Representa criatividade, força de vontade, confiança e a capacidade de transformar ideias em realidade.',
      significadoInvertido: 'Representa manipulação, falta de confiança, talentos não utilizados e energia dispersa.'
    },
    3: {
      nombre: 'A Sacerdotisa',
      significado: 'Representa intuição, sabedoria interior, mistério e a importância de ouvir a própria voz interior.',
      significadoInvertido: 'Representa informações ocultas, desconexão da intuição e dificuldade para compreender as próprias emoções.'
    },
        4: {
      nombre: 'A Imperatriz',
      significado: 'Representa abundância, criatividade, cuidado, feminilidade e conexão com a natureza.',
      significadoInvertido: 'Representa insegurança, bloqueios criativos, dependência e negligência das próprias necessidades.'
    },
        5: {
      nombre: 'O Imperador',
      significado: 'Representa autoridade, estabilidade, liderança, estrutura e responsabilidade.',
      significadoInvertido: 'Representa controle, rigidez, dominação e dificuldade em aceitar autoridade.'
    },
            6: {
      nombre: 'O Hierofante',
      significado: 'Representa tradição, orientação espiritual, crenças compartilhadas e busca por sabedoria.',
      significadoInvertido: 'Representa rebeldia contra tradições, crenças pessoais e a necessidade de encontrar o próprio caminho.'
    },
    7: {
      nombre: 'Os Enamorados',
      significado: 'Representa amor, conexões significativas, harmonia e escolhas importantes.',
      significadoInvertido: 'Representa desarmonia, conflitos nos relacionamentos, desequilíbrio e decisões difíceis.'
    },
    8: {
      nombre: 'O Carro',
      significado: 'Representa determinação, ambição, autocontrole e superação de obstáculos.',
      significadoInvertido: 'Representa falta de direção, perda de controle, agressividade e obstáculos.'
    },
    9: {
      nombre: 'A Força',
      significado: 'Representa força interior, coragem, paciência, compaixão e autoconfiança.',
      significadoInvertido: 'Representa insegurança, falta de confiança e dificuldade em controlar as emoções.'
    },
    10: {
      nombre: 'O Eremita',
      significado: 'Representa introspecção, solitude, sabedoria interior e busca por respostas.',
      significadoInvertido: 'Representa isolamento, solidão, afastamento e resistência à reflexão interior.'
    },
    11: {
      nombre: 'A Roda da Fortuna',
      significado: 'Representa mudanças, ciclos, destino e oportunidades inesperadas.',
      significadoInvertido: 'Representa contratempos, resistência às mudanças e desafios inesperados.'
    },
    12: {
      nombre: 'A Justiça',
      significado: 'Representa verdade, justiça, responsabilidade e decisões equilibradas.',
      significadoInvertido: 'Representa injustiça, desonestidade, falta de responsabilidade e tratamento desigual.'
    },
    13: {
      nombre: 'O Enforcado',
      significado: 'Representa entrega, paciência, novas perspectivas e transformação pessoal.',
      significadoInvertido: 'Representa estagnação, resistência, atrasos e dificuldade em deixar algo para trás.'
    },
    14: {
      nombre: 'A Morte',
      significado: 'Representa encerramentos, transformação, renovação e o início de um novo ciclo.',
      significadoInvertido: 'Representa resistência às mudanças, medo dos finais e dificuldade em seguir em frente.'
    },
    15: {
      nombre: 'A Temperança',
      significado: 'Representa equilíbrio, harmonia, paciência e moderação emocional.',
      significadoInvertido: 'Representa desequilíbrio, excessos, impaciência e falta de harmonia.'
    },
    16: {
      nombre: 'O Diabo',
      significado: 'Representa tentações, apegos, desejos materiais e padrões prejudiciais.',
      significadoInvertido: 'Representa libertação, superação de padrões prejudiciais e recuperação do controle.'
    },
    17: {
      nombre: 'A Torre',
      significado: 'Representa mudanças repentinas, revelações, rupturas e o desmoronamento de falsas estruturas.',
      significadoInvertido: 'Representa medo de mudanças, resistência a encerramentos necessários e transformação.'
    },
    18: {
      nombre: 'A Estrela',
      significado: 'Representa esperança, inspiração, cura, fé e otimismo renovado.',
      significadoInvertido: 'Representa desânimo, falta de fé, insegurança e perda de esperança.'
    },
    19: {
      nombre: 'A Lua',
      significado: 'Representa intuição, sonhos, incertezas e emoções ocultas.',
      significadoInvertido: 'Representa clareza, revelação de verdades ocultas e superação da confusão.'
    },
    20: {
      nombre: 'O Sol',
      significado: 'Representa felicidade, sucesso, vitalidade, confiança e energia positiva.',
      significadoInvertido: 'Representa obstáculos temporários, otimismo irrealista e dificuldade em reconhecer a felicidade.'
    },
    21: {
      nombre: 'O Julgamento',
      significado: 'Representa despertar, autorreflexão, perdão e decisões importantes na vida.',
      significadoInvertido: 'Representa insegurança, arrependimento, recusa em aprender com o passado e medo de mudanças.'
    },
    22: {
      nombre: 'O Mundo',
      significado: 'Representa conclusão, conquistas, realização e o fim bem-sucedido de uma jornada.',
      significadoInvertido: 'Representa assuntos inacabados, atrasos, falta de encerramento e dificuldade em alcançar objetivos.'
    },
        23: {
      nombre: 'Ás de Copas',
      significado: 'Representa novos começos emocionais, amor, sensibilidade e um coração aberto.',
      significadoInvertido: 'Representa insatisfação, apatia e dificuldade para se conectar emocionalmente com outras pessoas.'
    },
        24: {
      nombre: 'Dois de Copas',
      significado: 'Representa atração mútua, conexão emocional, parceria e harmonia.',
      significadoInvertido: 'Representa desentendimentos, distância emocional, desequilíbrio e dificuldades nos relacionamentos.'
    },
        25: {
      nombre: 'Três de Copas',
      significado: 'Representa amizade, celebração, alegria e conexões sociais significativas.',
      significadoInvertido: 'Representa isolamento, excesso de socialização, fofocas e conflitos entre amizades.'
    },
        26: {
      nombre: 'Quatro de Copas',
      significado: 'Representa contemplação, afastamento emocional, insatisfação e oportunidades perdidas.',
      significadoInvertido: 'Representa motivação renovada, abertura para novas experiências e consciência emocional.'
    },
        27: {
      nombre: 'Cinco de Copas',
      significado: 'Representa perda, decepção, tristeza e foco no que não deu certo.',
      significadoInvertido: 'Representa aceitação, cura emocional, perdão e a capacidade de seguir em frente.'
    },
        28: {
      nombre: 'Seis de Copas',
      significado: 'Representa nostalgia, lembranças da infância, gentileza e conexões emocionais do passado.',
      significadoInvertido: 'Representa dificuldade em deixar o passado para trás, nostalgia irrealista e imaturidade emocional.'
    },
        29: {
      nombre: 'Sete de Copas',
      significado: 'Representa múltiplas escolhas, imaginação, sonhos e a necessidade de tomar uma decisão clara.',
      significadoInvertido: 'Representa clareza, escolhas realistas, foco e libertação das ilusões.'
    },
        30: {
      nombre: 'Oito de Copas',
      significado: 'Representa afastar-se do que já não traz satisfação, crescimento emocional e a busca por um propósito mais profundo.',
      significadoInvertido: 'Representa medo de mudanças, fuga emocional e dificuldade em abandonar uma situação insatisfatória.'
    },
        31: {
      nombre: 'Nove de Copas',
      significado: 'Representa satisfação, realização emocional, gratidão e desejos se tornando realidade.',
      significadoInvertido: 'Representa insatisfação, expectativas irreais e falta de realização emocional.'
    },
        32: {
      nombre: 'Dez de Copas',
      significado: 'Representa felicidade duradoura, harmonia emocional, família e relacionamentos significativos.',
      significadoInvertido: 'Representa conflitos familiares, desconexão emocional e expectativas irreais de felicidade.'
    },
        33: {
      nombre: 'Pajem de Copas',
      significado: 'Representa sensibilidade emocional, criatividade, intuição e o início de novos sentimentos.',
      significadoInvertido: 'Representa imaturidade emocional, insegurança, bloqueios criativos e dificuldade para expressar sentimentos.'
    },
        34: {
      nombre: 'Cavaleiro de Copas',
      significado: 'Representa romance, charme, expressão emocional e a capacidade de seguir o próprio coração.',
      significadoInvertido: 'Representa instabilidade emocional, expectativas românticas irreais e manipulação emocional.'
    },
        35: {
      nombre: 'Rainha de Copas',
      significado: 'Representa compaixão, maturidade emocional, intuição e uma compreensão profunda dos outros.',
      significadoInvertido: 'Representa insegurança emocional, dependência, instabilidade e dificuldade em estabelecer limites.'
    },
        36: {
      nombre: 'Rei de Copas',
      significado: 'Representa equilíbrio emocional, sabedoria, diplomacia e controle sobre os sentimentos.',
      significadoInvertido: 'Representa manipulação emocional, instabilidade, repressão e falta de controle emocional.'
    },
        37: {
      nombre: 'Ás de Ouros',
      significado: 'Representa novas oportunidades, prosperidade, estabilidade e o início do sucesso material.',
      significadoInvertido: 'Representa oportunidades perdidas, instabilidade financeira e atrasos na conquista de objetivos.'
    },
        38: {
      nombre: 'Dois de Ouros',
      significado: 'Representa equilíbrio, adaptabilidade, capacidade de realizar várias tarefas e administrar diferentes responsabilidades.',
      significadoInvertido: 'Representa sobrecarga, desorganização, desequilíbrio financeiro e dificuldade em administrar responsabilidades.'
    },
    39: {
      nombre: 'Três de Ouros',
      significado: 'Representa trabalho em equipe, colaboração, habilidade e reconhecimento pelos seus esforços.',
      significadoInvertido: 'Representa falta de colaboração, comunicação deficiente e falta de reconhecimento.'
    },
    40: {
      nombre: 'Quatro de Ouros',
      significado: 'Representa segurança, estabilidade, economia de recursos e proteção do que você possui.',
      significadoInvertido: 'Representa ganância, possessividade, medo da perda e resistência às mudanças.'
    },
    41: {
      nombre: 'Cinco de Ouros',
      significado: 'Representa dificuldades financeiras, insegurança, solidão e sensação de exclusão.',
      significadoInvertido: 'Representa recuperação, esperança renovada, melhora financeira e apoio.'
    },
    42: {
      nombre: 'Seis de Ouros',
      significado: 'Representa generosidade, caridade, equilíbrio e dar ou receber apoio.',
      significadoInvertido: 'Representa desigualdade, egoísmo, dívidas e trocas injustas.'
    },
    43: {
      nombre: 'Sete de Ouros',
      significado: 'Representa paciência, investimento a longo prazo, perseverança e avaliação do progresso.',
      significadoInvertido: 'Representa frustração, impaciência, esforços desperdiçados e falta de progresso.'
    },
    44: {
      nombre: 'Oito de Ouros',
      significado: 'Representa dedicação, trabalho árduo, disciplina e desenvolvimento de habilidades.',
      significadoInvertido: 'Representa perfeccionismo, falta de motivação, trabalho descuidado e estagnação.'
    },
    45: {
      nombre: 'Nove de Ouros',
      significado: 'Representa independência, abundância, autoconfiança e satisfação pelas conquistas do próprio esforço.',
      significadoInvertido: 'Representa dependência financeira, insegurança e apego excessivo aos bens materiais.'
    },
    46: {
      nombre: 'Dez de Ouros',
      significado: 'Representa prosperidade duradoura, estabilidade familiar, legado e segurança a longo prazo.',
      significadoInvertido: 'Representa conflitos familiares, instabilidade financeira e problemas relacionados à herança ou segurança.'
    },
    47: {
      nombre: 'Pajem de Ouros',
      significado: 'Representa ambição, novas oportunidades, aprendizado e novos começos práticos.',
      significadoInvertido: 'Representa procrastinação, falta de compromisso e oportunidades perdidas.'
    },
    48: {
      nombre: 'Cavaleiro de Ouros',
      significado: 'Representa responsabilidade, paciência, confiabilidade e progresso constante.',
      significadoInvertido: 'Representa teimosia, preguiça, rotina e falta de progresso.'
    },
    49: {
      nombre: 'Rainha de Ouros',
      significado: 'Representa cuidado, praticidade, abundância e equilíbrio entre trabalho e vida pessoal.',
      significadoInvertido: 'Representa negligência consigo mesma, insegurança financeira e dificuldade em equilibrar responsabilidades.'
    },
    50: {
      nombre: 'Rei de Ouros',
      significado: 'Representa sucesso financeiro, estabilidade, disciplina e liderança responsável.',
      significadoInvertido: 'Representa ganância, materialismo, teimosia e abuso de poder.'
    },
    51: {
      nombre: 'Ás de Espadas',
      significado: 'Representa clareza, verdade, novas ideias e avanços intelectuais.',
      significadoInvertido: 'Representa confusão, desinformação, mau julgamento e bloqueios mentais.'
    },
    52: {
      nombre: 'Dois de Espadas',
      significado: 'Representa decisões difíceis, indecisão, equilíbrio e a tentativa de evitar uma verdade.',
      significadoInvertido: 'Representa confusão, excesso de informações e a necessidade de enfrentar uma escolha difícil.'
    },
    53: {
      nombre: 'Três de Espadas',
      significado: 'Representa coração partido, tristeza, dor emocional e verdades dolorosas.',
      significadoInvertido: 'Representa cura, perdão, recuperação e libertação da dor emocional.'
    },
    54: {
      nombre: 'Quatro de Espadas',
      significado: 'Representa descanso, recuperação, reflexão e necessidade de paz mental.',
      significadoInvertido: 'Representa esgotamento, inquietação, exaustão e resistência ao descanso.'
    },
    55: {
      nombre: 'Cinco de Espadas',
      significado: 'Representa conflitos, tensão, competição e vencer às custas de outra pessoa.',
      significadoInvertido: 'Representa reconciliação, perdão e vontade de superar conflitos.'
    },
    56: {
      nombre: 'Seis de Espadas',
      significado: 'Representa transição, cura, avanço e superação de dificuldades.',
      significadoInvertido: 'Representa resistência às mudanças, problemas não resolvidos e dificuldade em seguir em frente.'
    },
    57: {
      nombre: 'Sete de Espadas',
      significado: 'Representa estratégia, segredo, independência e agir com cautela.',
      significadoInvertido: 'Representa confissão, verdades reveladas e enfrentamento da desonestidade.'
    },
    58: {
      nombre: 'Oito de Espadas',
      significado: 'Representa sentir-se presa, crenças limitantes, medo e restrições mentais.',
      significadoInvertido: 'Representa liberdade, nova perspectiva, autoconfiança e superação de limitações.'
    },
    59: {
      nombre: 'Nove de Espadas',
      significado: 'Representa ansiedade, preocupação, culpa e noites sem dormir.',
      significadoInvertido: 'Representa recuperação, esperança, enfrentamento dos medos e libertação de pensamentos negativos.'
    },
    60: {
      nombre: 'Dez de Espadas',
      significado: 'Representa finais dolorosos, traição, esgotamento e um momento difícil de transformação.',
      significadoInvertido: 'Representa recuperação, resiliência, superação e o início de um novo capítulo.'
    },
    61: {
      nombre: 'Pajem de Espadas',
      significado: 'Representa curiosidade, novas ideias, comunicação e desejo de conhecimento.',
      significadoInvertido: 'Representa fofocas, comunicação impulsiva, desonestidade e pensamentos dispersos.'
    },
    62: {
      nombre: 'Cavaleiro de Espadas',
      significado: 'Representa ambição, determinação, ação rápida e busca pelos objetivos com confiança.',
      significadoInvertido: 'Representa impulsividade, agressividade, imprudência e agir sem pensar.'
    },
    63: {
      nombre: 'Rainha de Espadas',
      significado: 'Representa independência, honestidade, clareza de pensamento e limites firmes.',
      significadoInvertido: 'Representa amargura, frieza, críticas excessivas e distanciamento emocional.'
    },
    64: {
      nombre: 'Rei de Espadas',
      significado: 'Representa lógica, autoridade, sabedoria e decisões justas.',
      significadoInvertido: 'Representa manipulação, abuso de autoridade, julgamentos severos e uso indevido da inteligência.'
    },
    65: {
      nombre: 'Ás de Paus',
      significado: 'Representa inspiração, criatividade, paixão e novos começos empolgantes.',
      significadoInvertido: 'Representa atrasos, falta de motivação, bloqueios criativos e oportunidades perdidas.'
    },
    66: {
      nombre: 'Dois de Paus',
      significado: 'Representa planejamento, ambição, possibilidades futuras e decisões importantes.',
      significadoInvertido: 'Representa medo do desconhecido, falta de planejamento e hesitação em agir.'
    },
    67: {
      nombre: 'Três de Paus',
      significado: 'Representa expansão, progresso, exploração e olhar para o futuro.',
      significadoInvertido: 'Representa atrasos, obstáculos, frustração e contratempos inesperados.'
    },
    68: {
      nombre: 'Quatro de Paus',
      significado: 'Representa celebração, harmonia, estabilidade e conquistas importantes.',
      significadoInvertido: 'Representa tensões em casa, instabilidade e celebrações adiadas.'
    },
    69: {
      nombre: 'Cinco de Paus',
      significado: 'Representa competição, desentendimentos, desafios e opiniões divergentes.',
      significadoInvertido: 'Representa resolução de conflitos, cooperação e evitar discussões desnecessárias.'
    },
    70: {
      nombre: 'Seis de Paus',
      significado: 'Representa vitória, reconhecimento, confiança e sucesso após esforço.',
      significadoInvertido: 'Representa insegurança, falta de reconhecimento e medo do fracasso.'
    },
    71: {
      nombre: 'Sete de Paus',
      significado: 'Representa coragem, perseverança, defesa das próprias crenças e firmeza.',
      significadoInvertido: 'Representa esgotamento, sensação de sobrecarga, desistência e vulnerabilidade.'
    },
    72: {
      nombre: 'Oito de Paus',
      significado: 'Representa progresso rápido, movimento, comunicação e acontecimentos empolgantes.',
      significadoInvertido: 'Representa atrasos, frustração, mal-entendidos e falta de direção.'
    },
    73: {
      nombre: 'Nove de Paus',
      significado: 'Representa resiliência, determinação, cautela e força diante dos desafios.',
      significadoInvertido: 'Representa esgotamento, defensividade, medo e dificuldade em confiar nos outros.'
    },
    74: {
      nombre: 'Dez de Paus',
      significado: 'Representa grandes responsabilidades, trabalho árduo, pressão e excesso de obrigações.',
      significadoInvertido: 'Representa libertar-se de responsabilidades, pedir ajuda e aprender a delegar.'
    },
    75: {
      nombre: 'Pajem de Paus',
      significado: 'Representa entusiasmo, aventura, criatividade e novas possibilidades empolgantes.',
      significadoInvertido: 'Representa falta de direção, atrasos, impaciência e frustração criativa.'
    },
    76: {
      nombre: 'Cavaleiro de Paus',
      significado: 'Representa paixão, aventura, confiança e coragem para agir.',
      significadoInvertido: 'Representa impulsividade, imprudência, frustração e falta de compromisso.'
    },
    77: {
      nombre: 'Rainha de Paus',
      significado: 'Representa confiança, independência, carisma e força criativa.',
      significadoInvertido: 'Representa insegurança, ciúmes, dúvidas sobre si mesma e necessidade excessiva de atenção.'
    },
    78: {
      nombre: 'Rei de Paus',
      significado: 'Representa liderança, visão, determinação e coragem para perseguir ambições.',
      significadoInvertido: 'Representa arrogância, impulsividade, expectativas irreais e comportamento controlador.'
    },
  },
}

export default traduccionesCartas
