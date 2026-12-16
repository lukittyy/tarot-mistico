
import { useState, useEffect } from 'react'
import './CartaDelDia.css'

function CartaDelDia() {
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
      setCarta(datos)
    } catch (error) {
      setError('No pudimos conectar con el universo. Intentá nuevamente.')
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
    return <p>Cargando tu carta del día... ✧</p>
  }

  if (error) {
    return (
      <div>
        <p>{error}</p>
        <button onClick={() => obtenerCarta('https://tarostarot.com/api/v1/daily-card')}>
          Intentar nuevamente
        </button>
      </div>
    )
  }

  return (
    <section className="carta-del-dia">
      <h2>✧ Tu carta del día ✧</h2>

      {carta && (
        <>
          <img
               src={carta.image}
               alt={carta.name}
               style={{
                transform: carta.orientation === 'reversed' ? 'rotate(180deg)' : 'none'
            }}
            />

          <h3>{carta.name}</h3>
          <p>{carta.orientation === 'reversed' ? 'Carta invertida' : 'Carta derecha'}</p>
          <p>{carta.meaning}</p>

          <button onClick={sacarOtraCarta}>
            Descubrir otra carta ✧
          </button>
        </>
      )}
    </section>
  )
}

export default CartaDelDia
