
import { useState, useEffect } from 'react'
import './Historial.css'

function Historial() {
  const [historial, setHistorial] = useState([])

  useEffect(() => {
    const historialGuardado = JSON.parse(
      localStorage.getItem('historialTarot')
    ) || []

    setHistorial(historialGuardado)
  }, [])

  return (

    <main className="pagina-historial">
      <section className="presentacion-historial">
        <span>✧ TU CAMINO Y TUS MENSAJES ✧</span>

        <h1>Mi historial</h1>

        <p>
          Un espacio para volver a tus lecturas, recordar sus mensajes
          y descubrir cómo evoluciona tu camino.
        </p>
      </section>

      <section className="lista-historial">
        <h2>Tus lecturas anteriores</h2>

        {historial.length === 0 ? (
  <p className="historial-vacio">
    Todavía no tenés lecturas guardadas.
    Cuando realices una tirada, podrás encontrarla aquí.
  </p>
) : (
  <div className="tarjetas-historial">
    {historial.map((lectura) => (
      <article className="tarjeta-historial" key={lectura.id}>
        <h3>{lectura.tema}</h3>

        <p>Fecha: {lectura.fecha}</p>
        <p>Tipo de lectura: {lectura.tipo}</p>
        <p>Cantidad de cartas: {lectura.cantidad}</p>

        {lectura.pregunta && (
          <p>Tu pregunta: {lectura.pregunta}</p>
        )}
      </article>
    ))}
  </div>
)}
      </section>
    </main>
  )
}

export default Historial
