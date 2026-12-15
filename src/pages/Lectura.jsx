import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { cartas } from '../data/cartas'
import './Lectura.css'
function Lectura() {
  const location = useLocation()
  const consulta = location.state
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
  const seleccionarCartas = () => {
  const mazoMezclado = [...cartas].sort(() => Math.random() - 0.5)

  return mazoMezclado.slice(0, consulta.cantidad).map((carta, index) => ({
  ...carta,
  invertida: Math.random() < 0.5,
  posicion: posiciones[consulta.cantidad][index]
}))
} 
useEffect(() => {
  setCartasSeleccionadas(seleccionarCartas())
}, [])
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
  {cartasSeleccionadas.map((carta) => (
    <div className="carta-lectura" key={carta.id}>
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

<p>
  {carta.invertida
    ? carta.significadoInvertido
    : carta.significado}
</p> 
    </div>
  ))}
</div> 
<section className="interpretacion-lectura">
  <span>✧ EL MENSAJE DE LAS CARTAS ✧</span>

  <h2>Lo que las cartas cuentan sobre tu situación</h2>

  <div className="texto-interpretacion">
    <p>
      Las cartas tienen una historia para contarte.
      Aquí descubrirás cómo se relacionan sus mensajes
      con tu situación y qué nuevas perspectivas pueden ofrecerte.
    </p>
  </div>
</section>

        <p>
          Las cartas tienen una nueva perspectiva para ofrecerte.
          Conectá con tu intuición y descubrí lo que puede revelar esta tirada.
        </p>
      </section>
    </main>
  )
}

export default Lectura
