
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <header className="encabezado">
      <h2>✧ Tarot Místico</h2>

      <nav>
        <a href="/#inicio">Inicio</a>
        <a href="/#cartas">Las cartas</a>
        <Link to="/consulta">Mi lectura</Link> 
        <Link to="/historial">Mi historial</Link> 
      </nav>
    </header>
  )
} 

export default Navbar
