import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Consulta.css'
import { useTranslation } from 'react-i18next'
function Consulta() {
  const { t } = useTranslation()
  const [selectedTheme, setSelectedTheme] = useState(null)
  const [selectedReading, setSelectedReading] = useState(null)
  const [selectedCards, setSelectedCards] = useState(null)
  const [mensajeError, setMensajeError] = useState('')
  const [pregunta, setPregunta] = useState('')
  const navigate = useNavigate()
  const handleComenzar = () => {
  if (!selectedReading || !selectedCards) {
    setMensajeError(t('errorSeleccion'))
    return
  }

  if (selectedReading === 'guiada' && !selectedTheme) {
    setMensajeError(t('errorTema'))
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
           <span>{t('momentoConsulta')}</span>

           <h1>{t('tituloConsulta')}</h1>

           <p>{t('descripcionConsulta')}</p>
</div>

      <div className="opciones-consulta">
  <h2>{t('elegirExperiencia')}</h2>

  <div className="tipos-lectura">
    <button
      className={selectedReading === 'guiada' ? 'opcion-lectura seleccionada' : 'opcion-lectura'}
      onClick={() => setSelectedReading('guiada')}
    >
      <span>☾</span>
      <h3>{t('lecturaGuiada')}</h3>
      <p>{t('descripcionGuiada')}</p>
    </button>

    <button
      className={selectedReading === 'libre' ? 'opcion-lectura seleccionada' : 'opcion-lectura'}
      onClick={() => setSelectedReading('libre')}
    >
      <span>✧</span>
      <h3>{t('lecturaLibre')}</h3>
      <p>{t('descripcionLibre')}</p>
    </button>
  </div>
</div> 

<div className="temas-consulta">
  <h2>{t('temaConsulta')}</h2>

  <div className="lista-temas">
    <button className={selectedTheme === 'amor' ? 'tema seleccionada' : 'tema'} onClick={() => setSelectedTheme('amor')}>
      {t('amor')}
    </button>

    <button className={selectedTheme === 'trabajo' ? 'tema seleccionada' : 'tema'} onClick={() => setSelectedTheme('trabajo')}>
      {t('trabajo')}
    </button>

    <button className={selectedTheme === 'crecimiento' ? 'tema seleccionada' : 'tema'} onClick={() => setSelectedTheme('crecimiento')}>
      {t('crecimiento')}
    </button>

    <button className={selectedTheme === 'energia' ? 'tema seleccionada' : 'tema'} onClick={() => setSelectedTheme('energia')}>
      {t('energia')}
    </button>
  </div>
</div>

<div className="pregunta-consulta">
  <h2>{t('preguntaAdicional')}</h2>

  <p>{t('descripcionPregunta')}</p>

  <textarea
    placeholder={t('placeholderPregunta')}
    rows="4"
    value={pregunta}
    onChange={(e) => setPregunta(e.target.value)}
  />
</div>


<div className="cantidad-cartas">
  <h2>{t('elegirTirada')}</h2>

  <p>{t('cantidadPregunta')}</p>

  <div className="opciones-cantidad">
    <button className={selectedCards === 1 ? 'cantidad seleccionada' : 'cantidad'} onClick={() => setSelectedCards(1)}>
      <span>✧ 1 ✧</span>
      <h3>{t('unaCarta')}</h3>
      <p>{t('descripcionUnaCarta')}</p>
    </button>

    <button className={selectedCards === 3 ? 'cantidad seleccionada' : 'cantidad'} onClick={() => setSelectedCards(3)}>
      <span>✧ 3 ✧</span>
      <h3>{t('tresCartas')}</h3>
      <p>{t('descripcionTresCartas')}</p>
    </button>

    <button className={selectedCards === 6 ? 'cantidad seleccionada' : 'cantidad'} onClick={() => setSelectedCards(6)}>
      <span>✧ 6 ✧</span>
      <h3>{t('seisCartas')}</h3>
      <p>{t('descripcionSeisCartas')}</p>
    </button>
  </div>
</div>


<div className="aclaracion-tarot">
  <span>{t('mensajeTarot')}</span>

  <p>{t('aclaracionTarot')}</p>
</div>

<div className="comenzar-consulta">
  <button
  type="button"
  className="boton-comenzar"
  onClick={handleComenzar}
>
  {t('comenzarLectura')}
</button> 

  {mensajeError && (
    <p className="mensaje-error">{mensajeError}</p>
  )}
</div>

    </main>
  )
}

export default Consulta
