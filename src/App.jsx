
import './App.css'
import Carta from './components/carta' 
import cartas from './data/cartas' 

function App() {
  return (
    <main>
      <header className="encabezado">
        <h2>✧ Tarot Místico</h2>

        <nav>
          <a href="#inicio">Inicio</a>
          <a href="#cartas">Las cartas</a>
          <a href="#tirada">Mi tirada</a>
        </nav>
      </header>

      
<section id="inicio" className="presentacion">
  <div className="presentacion-contenido">
    <span>✦ DESCUBRÍ TU CAMINO ✦</span>

    <h1>El universo tiene un mensaje para vos</h1>

    <p>
      Conectá con tu intuición y descubrí los mensajes
      que el Tarot tiene preparados para vos.. 
    </p>

    <a href="#tirada" className="boton-tirada">
      Comenzar mi lectura ✧
    </a>
  </div>

  <div className="carta-portada">
    <img
      src="/images/la-sacerdotisa.jpg"
      alt="Carta de La Sacerdotisa del Tarot Rider-Waite"
    />
  </div>
</section> 
      <section id="cartas" className="seccion-cartas">
        <h2>Nuestra primera carta</h2>

        <div className="contenedor-cartas">
  {cartas.map((carta) => (
    <Carta
      key={carta.id}
      nombre={carta.nombre}
      imagen={carta.imagen}
      significado={carta.significado}
    />
  ))}
</div>
      </section>
    </main>
  )
}

export default App
