
import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import './CartaDelDia.css' 
import traduccionesCartaDelDia from '../data/traduccionesCartaDelDia'

function CartaDelDia() {
  const { t, i18n } = useTranslation()
  const idiomaActual = (i18n.resolvedLanguage || i18n.language).split('-')[0]
  const [carta, setCarta] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  async function obtenerCarta(url) {
    setCargando(true)
    setError('')

    try {
      const respuesta = await fetch(url)

      if (!respuesta.ok) {
        throw new Error('No se pudo obtener la carta.')
      }

      const datos = await respuesta.json()

       if (!datos || !datos.name || !datos.image) {
       throw new Error('Los datos de la carta no son válidos.')
      }

      setCarta(datos)
    } catch (error) {
      setError(t('errorCarta'))
    } finally {
      setCargando(false)
    }
  }

  useEffect(() => {
    obtenerCarta('https://tarostarot.com/api/v1/daily-card')
  }, [])

  function sacarOtraCarta() {
    obtenerCarta('https://tarostarot.com/api/v1/daily-card?mode=random')
  }

  if (cargando) {
  return <p>{t('cargandoCarta')} ✧</p>
} 

  if (error) {
    return (
      <div>
        <p>{error}</p>
        <button onClick={() => obtenerCarta('https://tarostarot.com/api/v1/daily-card')}>
          {t('intentar')} 
        </button>
      </div>
    )
  }

const traduccion = traduccionesCartaDelDia[carta?.slug]?.[idiomaActual] 

const nombreCarta = traduccion?.nombre || carta.name

const significadoCarta =
  carta.orientation === 'reversed'
    ? traduccion?.invertida || carta.meaning
    : traduccion?.derecha || traduccion?.direita || carta.meaning  

  return (
    <section className="carta-del-dia">
      <h2>✧ {t('cartaDelDia')} ✧</h2> 

      {carta && (
        <>
          <img
               src={carta.image}
               alt={carta.name}
               style={{
                transform: carta.orientation === 'reversed' ? 'rotate(180deg)' : 'none'
            }}
            />

          <h3>{nombreCarta}</h3>
          <p>
              {carta.orientation === 'reversed'
                ? t('cartaInvertida')
              : t('cartaDerecha')}
          </p>
           <p>{significadoCarta}</p>

          <button onClick={sacarOtraCarta}>
            {t('descubrirOtra')}
          </button>
        </>
      )} 
    </section>
  )
}

export default CartaDelDia
