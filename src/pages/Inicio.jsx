
import Carta from '../components/carta'
import { Link } from 'react-router-dom' 
import CartaDelDia from '../components/CartaDelDia'
import { useTranslation } from 'react-i18next'
import traduccionesCartas from '../data/traduccionesCartas'


import {
  arcanosMayores,
  bastos,
  copas,
  espadas,
  oros
} from '../data/cartas'

function Inicio() {
  
  const { t, i18n } = useTranslation()

  const grupos = [
  {
    nombre: t('arcanos'),
    descripcion: t('descArcanos'),
    decoracion: '✧ ✦ ✧',
    cartas: arcanosMayores
  },
  {
    nombre: t('bastos'),
    descripcion: t('descBastos'),
    decoracion: '🔥 ☾ ✧ ☽',
    cartas: bastos
  },
  {
    nombre: t('copas'),
    descripcion: t('descCopas'),
    decoracion: '💧 ✧ ☽ ✧',
    cartas: copas
  },
  {
    nombre: t('espadas'),
    descripcion: t('descEspadas'),
    decoracion: '⚔️ ☽ ✦ ☾',
    cartas: espadas
  },
  {
    nombre: t('oros'),
    descripcion: t('descOros'),
    decoracion: '🪙 ✧ ☼ ✧',
    cartas: oros
  }
] 

  
return (
  <main>
    <section id="inicio" className="presentacion portada-zodiacal"> 
      <div className="presentacion-contenido">
        <span>{t('frasePortada')}</span> 

        <h1>{t('tituloPortada')}</h1>
        <p>{t('subtituloPortada')}</p>
        <Link to="/consulta" className="boton-comenzar">
          {t('botonComenzar')}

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

  <h2>{t('tituloColeccion')}</h2>

<p>{t('descripcionColeccion')}</p>

<span className="subtitulo-coleccion">{t('subtituloColeccion')}</span> 
</div> 

      <div className="coleccion-cartas"> 
        {grupos.map((grupo) => (
          <section className="grupo-cartas" key={grupo.nombre}>
            <div className="encabezado-grupo">
              <span>{grupo.decoracion}</span>
              <h2>{grupo.nombre}</h2>
              <p>{grupo.descripcion}</p>
              <span>✧ ━━━━━━━━━ ✧</span>
            </div>

            <div className="grilla-cartas"> 
              
             {grupo.cartas.map((carta) => {
             const idiomaActual = i18n.resolvedLanguage || i18n.language
             const idioma = idiomaActual.split('-')[0]
             const traduccion = traduccionesCartas[idioma]?.[carta.id]
             console.log(carta.id, carta.nombre, traduccion?.nombre)

           return (
            <Carta
              key={carta.id}
              nombre={traduccion?.nombre || carta.nombre}
              imagen={carta.imagen}
              significado={traduccion?.significado || carta.significado}
             />
            )
        })} 

            </div>
          </section>
        ))}
      </div>
    </section>
  </main>
)
}
export default Inicio 
