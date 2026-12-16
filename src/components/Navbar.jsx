
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <header className="encabezado">
      <div className="logo-tarot">
  <span className="logo-simbolo">☾</span>
  <h2>Tarot Místico</h2>
  <span className="logo-destello">✧</span>
</div>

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
