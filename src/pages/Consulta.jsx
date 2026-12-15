import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Consulta.css'
function Consulta() {
  const [selectedTheme, setSelectedTheme] = useState(null)
  const [selectedReading, setSelectedReading] = useState(null)
  const [selectedCards, setSelectedCards] = useState(null)
  const [mensajeError, setMensajeError] = useState('')
  const [pregunta, setPregunta] = useState('')
  const navigate = useNavigate()
  const handleComenzar = () => {
  if (!selectedReading || !selectedCards) {
    setMensajeError('Elegí tu tipo de lectura y la cantidad de cartas.')
    return
  }

  if (selectedReading === 'guiada' && !selectedTheme) {
    setMensajeError('Elegí un tema para tu lectura.')
    return
  }
  const consultaActual = {
  tipo: selectedReading,
  tema: selectedTheme,
  cantidad: selectedCards,
  pregunta: pregunta.trim()
}

navigate('/lectura', {
  state: consultaActual
})

  setMensajeError('')
}

  return (
    <main className="pagina-consulta">
      <div className="encabezado-consulta">
        <span>✧ UN MOMENTO PARA VOS ✧</span>

        <h1>¿Qué deseas consultar?</h1>

        <p>
          Tomate un momento, conectá con tu pregunta
          y elegí el camino que quieras explorar.
        </p>
      </div>

      <div className="opciones-consulta">
        <h2>Elegí tu experiencia</h2>

        <div className="tipos-lectura">
          <button className={selectedReading === 'guiada' ? 'opcion-lectura seleccionada' : 'opcion-lectura'} onClick={() => setSelectedReading('guiada')}>
            <span>☾</span>
            <h3>Lectura guiada</h3>
            <p>Dejá que las cartas te orienten según el tema que elijas.</p>
          </button>

          <button className={selectedReading === 'libre' ? 'opcion-lectura seleccionada' : 'opcion-lectura'} onClick={() => setSelectedReading('libre')}> 
            <span>✧</span>
            <h3>Lectura libre</h3>
            <p>Hacé tu propia pregunta y explorá lo que quieras descubrir.</p>
          </button>
        </div>
      </div>

<div className="temas-consulta">
  <h2>¿Sobre qué querés consultar?</h2>

  <div className="lista-temas">
    <button className={selectedTheme === 'amor' ? 'tema seleccionada' : 'tema'} onClick={() => setSelectedTheme('amor')}>
      ♡ Amor y relaciones
    </button>

    <button className={selectedTheme === 'trabajo' ? 'tema seleccionada' : 'tema'} onClick={() => setSelectedTheme('trabajo')}>
      ✧ Trabajo y proyectos
    </button>

    <button className={selectedTheme === 'crecimiento' ? 'tema seleccionada' : 'tema'} onClick={() => setSelectedTheme('crecimiento')}>
      ☾ Crecimiento personal
    </button>

    <button className={selectedTheme === 'energia' ? 'tema seleccionada' : 'tema'} onClick={() => setSelectedTheme('energia')}>
      ✦ Energía general
    </button>
  </div>
</div>

<div className="pregunta-consulta">
  <h2>¿Hay algo más que quieras preguntar?</h2>

  <p>
    Podés escribir una pregunta o simplemente dejar
    que las cartas te sorprendan.
  </p>

  <textarea
  placeholder="Escribí tu pregunta aquí..."
  rows="4"
  value={pregunta}
  onChange={(e) => setPregunta(e.target.value)}
/>
</div>

<div className="cantidad-cartas">
  <h2>Elegí tu tirada</h2>

  <p>¿Cuántas cartas querés que formen parte de tu lectura?</p>

  <div className="opciones-cantidad">
    <button className={selectedCards === 1 ? 'cantidad seleccionada' : 'cantidad'} onClick={() => setSelectedCards(1)}>
      <span>✧ 1 ✧</span>
      <h3>Una carta</h3>
      <p>Un mensaje para reflexionar.</p>
    </button>

    <button className={selectedCards === 3 ? 'cantidad seleccionada' : 'cantidad'} onClick={() => setSelectedCards(3)}>
      <span>✧ 3 ✧</span>
      <h3>Tres cartas</h3>
      <p>Pasado, presente y posible camino.</p>
    </button>

    <button className={selectedCards === 6 ? 'cantidad seleccionada' : 'cantidad'} onClick={() => setSelectedCards(6)}>
      <span>✧ 6 ✧</span>
      <h3>Seis cartas</h3>
      <p>Una mirada más profunda sobre tu situación.</p>
    </button>
  </div>
</div>

<div className="aclaracion-tarot">
  <span>✧ Un mensaje para recordar ✧</span>

  <p>
    El tarot no decide tu camino. Esta experiencia busca
    ofrecerte nuevas perspectivas para reflexionar sobre
    tu situación. Tus decisiones siempre están en tus manos.
  </p>
</div>

<div className="comenzar-consulta">
  <button
    type="button"
    className="boton-comenzar"
    onClick={handleComenzar}
  >
    Comenzar mi lectura ✧
  </button>

  {mensajeError && (
    <p className="mensaje-error">{mensajeError}</p>
  )}
</div>

    </main>
  )
}

export default Consulta
