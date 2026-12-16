
import Carta from '../components/carta'
import { Link } from 'react-router-dom' 
import CartaDelDia from '../components/CartaDelDia'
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
    decoracion: '🔥 ☾ ✧ ☽',
    cartas: bastos
  },
  {
    nombre: 'Copas',
    descripcion: 'LAS EMOCIONES · EL AMOR · LA INTUICIÓN',
    decoracion: '💧 ✧ ☽ ✧',
    cartas: copas
  },
  {
    nombre: 'Espadas',
    descripcion: 'LA MENTE · LA VERDAD · LA CLARIDAD',
    decoracion: '⚔️ ☽ ✦ ☾',
    cartas: espadas
  },
  {
    nombre: 'Oros',
    descripcion: 'LA ABUNDANCIA · LA ESTABILIDAD · LO MATERIAL',
    decoracion: '🪙 ✧ ☼ ✧',
    cartas: oros
  }
]

  
return (
  <main>
    <section id="inicio" className="presentacion portada-zodiacal"> 
      <div className="presentacion-contenido">
        <span>✦ DESCUBRÍ TU CAMINO ✦</span>

        <h1>El universo tiene un mensaje para vos</h1>

        <p>
          Conectá con tu intuición y descubrí los mensajes
          que el Tarot tiene preparados para vos.
        </p>

        <Link to="/consulta" className="boton-tirada">
            Comenzar mi lectura ✧
         </Link> 
      </div>

      <div className="circulo-zodiacal">
         <div className="anillo-zodiacal"></div>
         <div className="anillo-interior"></div>

         <svg
  className="constelaciones-zodiacales"
  viewBox="0 0 480 480"
  aria-hidden="true"
>
  <g>
    <path d="M75 105 L110 75 L140 115 L175 95" />
    <path d="M305 85 L340 115 L375 80 L405 120" />
    <path d="M70 350 L105 320 L140 360 L175 335" />
    <path d="M305 355 L340 325 L375 365 L410 340" />
  </g>

  <g className="estrellas-constelacion">
    <circle cx="75" cy="105" r="3" />
    <circle cx="110" cy="75" r="4" />
    <circle cx="140" cy="115" r="3" />
    <circle cx="175" cy="95" r="2.5" />

    <circle cx="305" cy="85" r="3" />
    <circle cx="340" cy="115" r="4" />
    <circle cx="375" cy="80" r="3" />
    <circle cx="405" cy="120" r="2.5" />

    <circle cx="70" cy="350" r="3" />
    <circle cx="105" cy="320" r="4" />
    <circle cx="140" cy="360" r="3" />
    <circle cx="175" cy="335" r="2.5" />

    <circle cx="305" cy="355" r="3" />
    <circle cx="340" cy="325" r="4" />
    <circle cx="375" cy="365" r="3" />
    <circle cx="410" cy="340" r="2.5" />
  </g>
</svg> 

         <span className="simbolo-zodiacal aries">♈</span>
         <span className="simbolo-zodiacal tauro">♉</span>
         <span className="simbolo-zodiacal geminis">♊</span>
         <span className="simbolo-zodiacal cancer">♋</span>
         <span className="simbolo-zodiacal leo">♌</span>
         <span className="simbolo-zodiacal virgo">♍</span>
         <span className="simbolo-zodiacal libra">♎</span>
         <span className="simbolo-zodiacal escorpio">♏</span>
         <span className="simbolo-zodiacal sagitario">♐</span>
         <span className="simbolo-zodiacal capricornio">♑</span>
         <span className="simbolo-zodiacal acuario">♒</span>
         <span className="simbolo-zodiacal piscis">♓</span>

  <span className="luna-zodiacal">☾</span>
</div> 
    </section>

    <CartaDelDia /> 

    <section id="cartas" className="seccion-cartas">
      <div className="titulo-coleccion">
  <span className="adorno-coleccion">✧ ━━━━━ ☾ ━━━━━ ✧</span>

  <h2>Nuestra colección de cartas</h2>

  <p>78 cartas, infinitos mensajes por descubrir</p>

  <span className="subtitulo-coleccion">✦ EXPLORÁ LOS SECRETOS DEL TAROT ✦</span>
</div> 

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
