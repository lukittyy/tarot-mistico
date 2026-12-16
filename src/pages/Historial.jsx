
import { useState, useEffect, useRef } from 'react' 
import './Historial.css'

function Historial() {
  const [historial, setHistorial] = useState([])
  const [lecturaSeleccionada, setLecturaSeleccionada] = useState(null) 
  const [notaPersonal, setNotaPersonal] = useState('') 
  const [lecturaAEliminar, setLecturaAEliminar] = useState(null) 
  const [mensajeGuardado, setMensajeGuardado] = useState(false)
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
  const nuevoHistorial = historial.filter((lectura) => lectura.id !== id)

  setHistorial(nuevoHistorial)

  localStorage.setItem('historialTarot', JSON.stringify(nuevoHistorial))

  if (lecturaSeleccionada?.id === id) {
    setLecturaSeleccionada(null)
  }
}

  function guardarNota() {
  if (!lecturaSeleccionada) return

  const nuevoHistorial = historial.map((lectura) =>
    lectura.id === lecturaSeleccionada.id
      ? { ...lectura, notaPersonal }
      : lectura
  )

  setHistorial(nuevoHistorial)

  localStorage.setItem('historialTarot', JSON.stringify(nuevoHistorial))

  setLecturaSeleccionada({
    ...lecturaSeleccionada,
    notaPersonal
  })
  setMensajeGuardado(true) 
} 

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
        <button
            onClick={() => { setLecturaSeleccionada(lectura) 
             setNotaPersonal(lectura.notaPersonal || '') 
             setMensajeGuardado(false) 
             }}
            > 
            Ver lectura
        </button> 

         <button
             onClick={() => {
                console.log('Clic en Eliminar')
                console.log('Lectura:', lectura)
                setLecturaAEliminar(lectura)
            }}
>
              Eliminar
         </button> 
      </article>
    ))}
  </div>
)}
      {lecturaSeleccionada && (
  <div className="detalle-lectura" ref={detalleRef}> 
    <h2>Tu lectura</h2>

    <button onClick={() => setLecturaSeleccionada(null)}>
        Volver al historial
    </button> 

    {lecturaSeleccionada.cartas.map((carta) => (
      <div key={carta.id}>
        <h3>{carta.nombre}</h3>
        <p>{carta.posicion}</p>
        <p>{carta.invertida ? 'Carta invertida' : 'Carta derecha'}</p>
        <img src={carta.imagen} alt={carta.nombre} />
      </div>
    ))}

    

    <h3>Interpretación</h3>
    <p>{lecturaSeleccionada.interpretacion}</p>

    <h3>Un consejo para vos</h3>
    <p>{lecturaSeleccionada.consejo}</p>
     <div className="reflexion-personal">
  <h3>✧ Mi reflexión personal</h3>

  <p>¿Qué te dejó esta lectura? Podés guardar aquí tus pensamientos.</p>

  <textarea
    value={notaPersonal}
    onChange={(e) => setNotaPersonal(e.target.value)}
    placeholder="Escribí tu reflexión aquí..."
    rows="5"
  />
</div> 
     <button onClick={guardarNota}>
  {lecturaSeleccionada.notaPersonal
    ? 'Actualizar reflexión'
    : 'Guardar reflexión'}
</button>  
    {mensajeGuardado && (
  <p className="mensaje-guardado">
    ✧ Tu reflexión fue guardada correctamente ✧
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
    <h3 id="titulo-eliminar">¿Eliminar esta lectura?</h3> 

    <p id="descripcion-eliminar">
        Esta acción eliminará la lectura de tu historial y no se podrá recuperar.
    </p> 

    <button
  onClick={() => {
  console.log('Se hizo clic en eliminar')
  console.log('Lectura seleccionada:', lecturaAEliminar)

  eliminarLectura(lecturaAEliminar.id)
  setLecturaAEliminar(null)
}} 
> 
      Sí, eliminar
    </button>

    <button type="button" onClick={() => setLecturaAEliminar(null)}>
      Cancelar
    </button>
  </div>
)} 
      </section>
    </main>
  )
}

export default Historial
