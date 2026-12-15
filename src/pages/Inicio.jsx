
import Carta from '../components/carta'
import {
  arcanosMayores,
  bastos,
  copas,
  espadas,
  oros
} from '../data/cartas'

function Inicio() {


  const grupos = [
    {
      nombre: 'Arcanos Mayores',
      descripcion: 'LOS SECRETOS DEL UNIVERSO',
      decoracion: '✧ ✦ ✧',
      cartas: arcanosMayores
    },
    {
      nombre: 'Bastos',
      descripcion: 'EL FUEGO · LA PASIÓN · LA ACCIÓN',
      decoracion: '☾ ✧ ☽',
      cartas: bastos
    },
    {
      nombre: 'Copas',
      descripcion: 'LAS EMOCIONES · EL AMOR · LA INTUICIÓN',
      decoracion: '✧ ☽ ✧',
      cartas: copas
    },
    {
      nombre: 'Espadas',
      descripcion: 'LA MENTE · LA VERDAD · LA CLARIDAD',
      decoracion: '☽ ✦ ☾',
      cartas: espadas
    },
    {
      nombre: 'Oros',
      descripcion: 'LA ABUNDANCIA · LA ESTABILIDAD · LO MATERIAL',
      decoracion: '✧ ☼ ✧',
      cartas: oros
    }
  ]

  
return (
  <main>
    <section id="inicio" className="presentacion">
      <div className="presentacion-contenido">
        <span>✦ DESCUBRÍ TU CAMINO ✦</span>

        <h1>El universo tiene un mensaje para vos</h1>

        <p>
          Conectá con tu intuición y descubrí los mensajes
          que el Tarot tiene preparados para vos.
        </p>

        <a href="/consulta" className="boton-tirada">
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
      <h2>Nuestra colección de cartas</h2>

      <div className="contenedor-cartas">
        {grupos.map((grupo) => (
          <section className="grupo-cartas" key={grupo.nombre}>
            <div className="encabezado-grupo">
              <span>{grupo.decoracion}</span>
              <h2>{grupo.nombre}</h2>
              <p>{grupo.descripcion}</p>
              <span>✧ ━━━━━━━━━ ✧</span>
            </div>

            <div className="contenedor-cartas">
              {grupo.cartas.map((carta) => (
                <Carta
                  key={carta.id}
                  nombre={carta.nombre}
                  imagen={carta.imagen}
                  significado={carta.significado}
                />
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  </main>
)
}
export default Inicio 
