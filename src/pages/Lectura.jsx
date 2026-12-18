import { useState, useEffect, useRef } from 'react' 
import { useLocation, useNavigate } from 'react-router-dom'
import { cartas } from '../data/cartas'
import './Lectura.css'
import { generarInterpretacion } from '../utils/interpretaciones' 
import { useTranslation } from 'react-i18next'
function Lectura() {
  const { t } = useTranslation()
  const location = useLocation()
  const navigate = useNavigate()
  const consulta = location.state
  const posiciones = {
  1: [t('mensajePrincipal')],
  3: [t('pasado'), t('presente'), t('posibleCamino')],
  6: [
    t('situacionActual'),
    t('obstaculo'),
    t('influenciaOculta'),
    t('influenciaExterna'),
    t('consejoPosicion'),
    t('posibleDireccion')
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

  const historial = JSON.parse(
    localStorage.getItem('historialTarot')
  ) || []

  historial.unshift(nuevaLectura)

  localStorage.setItem('historialTarot', JSON.stringify(historial))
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
        <span>✧ TU MOMENTO HA LLEGADO ✧</span>

        <h1>Tu lectura de Tarot</h1> 
        {consulta && (
  <div className="datos-consulta">
    <p>Tipo de lectura: {consulta.tipo}</p>
    <p>Tema: {consulta.tema || 'Lectura general'}</p>
    <p>Cantidad de cartas: {consulta.cantidad}</p>

    {consulta.pregunta && (
      <p>Tu pregunta: {consulta.pregunta}</p>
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
        ✧ {carta.posicion} ✧
      </span>

      <img
        src={carta.imagen}
        alt={carta.nombre}
        className={carta.invertida ? 'carta-invertida' : ''}
      />

      <h3>{carta.nombre}</h3>

      <span className="orientacion-carta">
        {carta.invertida ? '✧ Carta invertida' : '✧ Carta derecha'}
      </span>
    </div>
  ))}
</div>
</section>
 
<p className="mensaje-intuicion">
  ✧ Conectá con tu intuición. Hay mensajes que esperan ser descubiertos. ✧
</p> 

{mostrarInterpretacion && (
  <section
  ref={interpretacionRef}
  className="interpretacion-lectura revelar-scroll" 
> 
    <span>✧ EL MENSAJE DE LAS CARTAS ✧</span>

    <h2>Lo que las cartas cuentan sobre tu situación</h2>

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
    <span>✧ UN MENSAJE PARA VOS ✧</span>

    <h2>☾ Un consejo para vos</h2>

    <p>{consejo}</p>
  </section>
)} 
    </main>
  ) 
}

export default Lectura

