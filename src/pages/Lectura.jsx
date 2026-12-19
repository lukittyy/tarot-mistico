import { useState, useEffect, useRef } from 'react' 
import { useLocation, useNavigate } from 'react-router-dom'
import { cartas } from '../data/cartas'
import './Lectura.css'
import { generarInterpretacion } from '../utils/interpretaciones' 
import { useTranslation } from 'react-i18next'
import traduccionesCartas from '../data/traduccionesCartas'
function Lectura() {
  const { t, i18n } = useTranslation()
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
  const idioma = (i18n.resolvedLanguage || i18n.language).split('-')[0]
  const location = useLocation()
  const navigate = useNavigate()
  const consulta = location.state
  useEffect(() => {
  if (!consulta || ![1, 3, 6].includes(consulta.cantidad)) {
    navigate('/consulta', { replace: true })
  }
}, [consulta, navigate])

  const posiciones = {
  1: ['Mensaje principal'],
  3: ['Pasado', 'Presente', 'Posible camino'],
  6: [
    'Situación actual',
    'Obstáculo',
    'Influencia oculta',
    'Influencia externa',
    'Consejo',
    'Posible dirección'
  ]
}

  const [cartasSeleccionadas, setCartasSeleccionadas] = useState([])
  const [interpretacion, setInterpretacion] = useState('')
  const [consejo, setConsejo] = useState('')
  const [mostrarInterpretacion, setMostrarInterpretacion] = useState(false) 
  const [mostrarConsejo, setMostrarConsejo] = useState(false) 
  const interpretacionRef = useRef(null)
  const consejoRef = useRef(null) 
  const lecturaGuardada = useRef(false) 
  const seleccionarCartas = () => {
  const mazoMezclado = [...cartas].sort(() => Math.random() - 0.5)

  return mazoMezclado.slice(0, consulta.cantidad).map((carta, index) => ({
  ...carta,
  invertida: Math.random() < 0.5,
  posicion: posiciones[consulta.cantidad][index]
}))
} 
useEffect(() => {
  if (lecturaGuardada.current) return

  lecturaGuardada.current = true

  const nuevasCartas = seleccionarCartas()

  setCartasSeleccionadas(nuevasCartas)

  const resultado = generarInterpretacion(consulta, nuevasCartas)

  setInterpretacion(resultado.interpretacion)
  setConsejo(resultado.consejo)

  const nuevaLectura = {
    id: Date.now(),
    fecha: new Date().toLocaleString('es-AR'),
    tipo: consulta.tipo,
    tema: consulta.tema || 'general',
    cantidad: consulta.cantidad,
    pregunta: consulta.pregunta,
    cartas: nuevasCartas.map((carta) => ({
      id: carta.id,
      nombre: carta.nombre,
      imagen: carta.imagen,
      invertida: carta.invertida,
      posicion: carta.posicion
    })),
    interpretacion: resultado.interpretacion,
    consejo: resultado.consejo
  }

  try {
  const historialGuardado = localStorage.getItem('historialTarot')
  const historial = historialGuardado ? JSON.parse(historialGuardado) : []

  if (!Array.isArray(historial)) {
    throw new Error('El historial no tiene un formato válido.')
  }

  historial.unshift(nuevaLectura)

  localStorage.setItem('historialTarot', JSON.stringify(historial))
} catch (error) {
  console.error('Error al guardar la lectura:', error)
}
}, []) 

useEffect(() => {
  if (!mostrarInterpretacion) return

  const observer = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('visible')
          observer.unobserve(entrada.target)
        }
      })
    },
    { threshold: 0.2 }
  )

  if (interpretacionRef.current) {
    observer.observe(interpretacionRef.current)
  }

  if (consejoRef.current) {
    observer.observe(consejoRef.current)
  }

  return () => observer.disconnect()
}, [mostrarInterpretacion])

  return (
    <main className="pagina-lectura">
      <section className="encabezado-lectura">
        <span>{t('momentoHaLlegado')}</span>

         <h1>{t('tuLecturaTarot')}</h1> 
        {consulta && (
  <div className="datos-consulta">
  <p>{t('tipoLectura')}: {t(consulta.tipo)}</p>

  <p>{t('tema')}: {t(consulta.tema || 'general')}</p>

  <p>{t('cantidadCartas')}: {consulta.cantidad}</p>

  {consulta.pregunta && (
    <p>{t('tuPregunta')}: {consulta.pregunta}</p>
  )}
</div>
)}
<div className="cartas-seleccionadas">
  {cartasSeleccionadas.map((carta, index) => (
    <div
      className="carta-lectura"
      key={carta.id}
      style={{ animationDelay: `${index * 0.25}s` }}
      onAnimationEnd={() => {
        if (index === cartasSeleccionadas.length - 1) {
          setMostrarInterpretacion(true)
        }
      }}
    >
      <span className="posicion-carta">
        ✧ {traducirPosicion(carta.posicion)} ✧
      </span>

      <img
        src={carta.imagen}
        alt={carta.nombre}
        className={carta.invertida ? 'carta-invertida' : ''}
      />

      <h3>
        {traduccionesCartas[idioma]?.[carta.id]?.nombre || carta.nombre}
      </h3>

      <span className="orientacion-carta">
        {carta.invertida ? `✧ ${t('cartaInvertida')}` : `✧ ${t('cartaDerecha')}`}
      </span>
    </div>
  ))}
</div>
</section>
 
   <p className="mensaje-intuicion">
  {t('mensajeIntuicion')}
  </p> 

{mostrarInterpretacion && (
  <section
  ref={interpretacionRef}
  className="interpretacion-lectura revelar-scroll" 
> 
    <span>{t('mensajeDeLasCartas')}</span>

     <h2>{t('loQueCuentan')}</h2>

    <div className="texto-interpretacion">
      <p>{interpretacion}</p>
    </div>
  </section>
)}


{mostrarInterpretacion && (
  <section
    ref={consejoRef}
    className="consejo-lectura revelar-scroll"
  > 
    <span>{t('mensajeParaVos')}</span>

     <h2>{t('consejoParaVos')}</h2>

    <p>{consejo}</p>
  </section>
)} 
    </main>
  ) 
}

export default Lectura

