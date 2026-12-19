
import { useState, useEffect, useRef } from 'react' 
import { useTranslation } from 'react-i18next'
import traduccionesCartas from '../data/traduccionesCartas'
import './Historial.css'
import { cartas } from '../data/cartas'
import { generarInterpretacion } from '../utils/interpretaciones'


function Historial() {
  const { t, i18n } = useTranslation()
  const idioma = (i18n.resolvedLanguage || i18n.language).split('-')[0]

  function traducirPosicion(posicion) {
    const posicionesTraducidas = {
      'Mensaje principal': t('mensajePrincipal'),
      'Pasado': t('pasado'),
      'Presente': t('presente'),
      'Posible camino': t('posibleCamino'),
      'Situación actual': t('situacionActual'),
      'Obstáculo': t('obstaculo'),
      'Influencia oculta': t('influenciaOculta'),
      'Influencia externa': t('influenciaExterna'),
      'Consejo': t('consejoPosicion'),
      'Posible dirección': t('posibleDireccion')
    }

    return posicionesTraducidas[posicion] || posicion
  }

  function obtenerNombreTraducido(carta) {
    const cartaOriginal = cartas.find(
      (original) => original.id === carta.id
    )

    return traduccionesCartas[idioma]?.[carta.id]?.nombre
      || cartaOriginal?.nombre
      || carta.nombre
  }

  function reconstruirCartas(cartasGuardadas) {
    return cartasGuardadas.map((cartaGuardada) => {
      const cartaOriginal = cartas.find(
        (carta) => carta.id === cartaGuardada.id
      )

      return {
        ...cartaOriginal,
        ...cartaGuardada
      }
    })
  }
  
  const [historial, setHistorial] = useState([])
  const [lecturaSeleccionada, setLecturaSeleccionada] = useState(null) 
  const [notaPersonal, setNotaPersonal] = useState('') 
  const [lecturaAEliminar, setLecturaAEliminar] = useState(null) 
  const [mensajeGuardado, setMensajeGuardado] = useState(false)
  const cartasReconstruidas = lecturaSeleccionada
  ? reconstruirCartas(lecturaSeleccionada.cartas)
  : []

const resultadoTraducido = lecturaSeleccionada
  ? generarInterpretacion(
      {
        tema: lecturaSeleccionada.tema || 'energia',
        pregunta: lecturaSeleccionada.pregunta,
        cantidad: lecturaSeleccionada.cantidad
      },
      cartasReconstruidas
    )
  : null
  const detalleRef = useRef(null)
  const confirmacionRef = useRef(null)

  useEffect(() => {
  try {
    const historialGuardado = JSON.parse(
      localStorage.getItem('historialTarot')
    ) || []

    setHistorial(historialGuardado)
  } catch (error) {
    console.error('Error al cargar el historial:', error)
    setHistorial([])
  }
}, [])

useEffect(() => {
  if (lecturaSeleccionada) {
    detalleRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    })
  }
}, [lecturaSeleccionada])

useEffect(() => {
  if (lecturaAEliminar) {
    confirmacionRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    })
  }
}, [lecturaAEliminar])

  function eliminarLectura(id) {
  try {
    const nuevoHistorial = historial.filter((lectura) => lectura.id !== id)

    localStorage.setItem('historialTarot', JSON.stringify(nuevoHistorial))

    setHistorial(nuevoHistorial)

    if (lecturaSeleccionada?.id === id) {
      setLecturaSeleccionada(null)
    }
  } catch (error) {
    console.error('Error al eliminar la lectura:', error)
  }
}

  function guardarNota() {
  if (!lecturaSeleccionada) return

  try {
    const nuevoHistorial = historial.map((lectura) =>
      lectura.id === lecturaSeleccionada.id
        ? { ...lectura, notaPersonal }
        : lectura
    )

    localStorage.setItem('historialTarot', JSON.stringify(nuevoHistorial))

    setHistorial(nuevoHistorial)

    setLecturaSeleccionada({
      ...lecturaSeleccionada,
      notaPersonal
    })

    setMensajeGuardado(true)
  } catch (error) {
    console.error('Error al guardar la reflexión:', error)
    setMensajeGuardado(false)
  }
}

  return (

    <main className="pagina-historial">
      <section className="presentacion-historial">
       <span>✧ {t('tuCamino')} ✧</span>
       <h1>{t('historial')}</h1>
       <p>{t('descripcionHistorial')}</p>
     </section>

      <section className="lista-historial">
        <h2>{t('lecturasAnteriores')}</h2>

        {historial.length === 0 ? (
  <p className="historial-vacio">
     {t('historialVacio')}
    {' '}
     {t('cuandoRealices')}
  </p>

) : (
  <div className="tarjetas-historial">
    {historial.map((lectura) => (
      <article className="tarjeta-historial" key={lectura.id}>
        <h3>{t(lectura.tema || 'general')}</h3>
        <p>{t('fechaLectura')}: {lectura.fecha}</p>
        <p>{t('tipoLectura')}: {t(lectura.tipo)}</p>
        <p>{t('cantidadCartas')}: {lectura.cantidad}</p>

        {lectura.pregunta && (
          <p>Tu pregunta: {lectura.pregunta}</p>
        )}
        <button
            onClick={() => { setLecturaSeleccionada(lectura) 
             setNotaPersonal(lectura.notaPersonal || '') 
             setMensajeGuardado(false) 
             }}
            > 
            {t('verLectura')}
        </button> 

         <button
             onClick={() => {
                console.log('Clic en Eliminar')
                console.log('Lectura:', lectura)
                setLecturaAEliminar(lectura)
            }}
>
              {t('eliminar')}
         </button> 
      </article>
    ))}
  </div>
)}
      {lecturaSeleccionada && (
  <div className="detalle-lectura" ref={detalleRef}>
  <h2>{t('tuLectura')}</h2>
  <button onClick={() => setLecturaSeleccionada(null)}>
    {t('volverHistorial')}
  </button>

    {lecturaSeleccionada.cartas.map((carta) => (
  <div key={carta.id}>
    <h3>{obtenerNombreTraducido(carta)}</h3>
    <p>{traducirPosicion(carta.posicion)}</p> 
    <p>{carta.invertida ? t('cartaInvertida') : t('cartaDerecha')}</p>
    <img
      src={carta.imagen}
      alt={obtenerNombreTraducido(carta)}
    />
  </div>
))}

    
    <h3>{t('interpretacion')}</h3>
     <p>{resultadoTraducido?.interpretacion}</p>

    <h3>{t('consejoLectura')}</h3>
     <p>{resultadoTraducido?.consejo}</p>

     <div className="reflexion-personal">
      <h3>{t('reflexionPersonal')}</h3>
       <p>{t('queTeDejo')}</p>

  <textarea
    value={notaPersonal}
    onChange={(e) => setNotaPersonal(e.target.value)}
    placeholder={t('placeholderReflexion')}
    rows="5"
  />
</div> 
     <button onClick={guardarNota}>
  {lecturaSeleccionada.notaPersonal
  ? t('actualizarReflexion')
  : t('guardarReflexion')}
</button>  
    {mensajeGuardado && (
  <p className="mensaje-guardado">
    {t('reflexionGuardada')}
  </p>
)} 
  </div>
    
)} 

{lecturaAEliminar && (
  <div
    className="confirmacion-eliminar"
    ref={confirmacionRef} 
    role="alertdialog"
    aria-modal="true"
    aria-labelledby="titulo-eliminar"
    aria-describedby="descripcion-eliminar"
  > 
    <h3 id="titulo-eliminar">{t('confirmarEliminar')}</h3>
     <p id="descripcion-eliminar">
      {t('descripcionEliminar')}
     </p> 

    <button
  onClick={() => {
  console.log('Se hizo clic en eliminar')
  console.log('Lectura seleccionada:', lecturaAEliminar)

  eliminarLectura(lecturaAEliminar.id)
  setLecturaAEliminar(null)
}} 
> 
      {t('siEliminar')}
    </button>

    <button type="button" onClick={() => setLecturaAEliminar(null)}>
      {t('cancelar')}
    </button>
  </div>
)} 
      </section>
    </main>
  )
}

export default Historial
