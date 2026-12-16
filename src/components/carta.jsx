import { useState } from 'react'
import './cartas.css'

function Carta({ nombre, imagen, significado }) {
  const [isReversed, setIsReversed] = useState(false)

  const handleCardClick = () => {
    setIsReversed(!isReversed)
  }

  return (
    <button
  type="button"
  className={`carta ${isReversed ? 'revelada' : ''}`}
  onClick={handleCardClick}
  aria-label={`${isReversed ? 'Ocultar' : 'Revelar'} carta ${nombre}`}
  aria-pressed={isReversed}
> 
      <div className="carta-interior">
        <div className="carta-frente">
          {imagen ? (
            <img src={imagen} alt={nombre} />
          ) : (
            <div className="carta-reverso">
              <span>✧</span>
              <span>☾</span>
              <span>✧</span>
            </div>
          )}
        </div>

        <div className="carta-atras">
          <h3>{nombre}</h3>
          <p>{significado}</p>
        </div>
      </div>
    </button>
  )
}

export default Carta