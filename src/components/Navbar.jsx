
import { Link } from 'react-router-dom'
import SelectorIdioma from './SelectorIdioma'
import { useTranslation } from 'react-i18next'
import './Navbar.css'

function Navbar() {
  const { t } = useTranslation()

  return (
    <header className="encabezado">
      <div className="logo-tarot">
  <span className="logo-simbolo">☾</span>
  <h2>Tarot Místico</h2>
  <span className="logo-destello">✧</span>
</div>

      <nav>
           <a href="/#inicio">{t('inicio')}</a>
           <a href="/#cartas">{t('coleccion')}</a>
           <Link to="/consulta">{t('consulta')}</Link>
           <Link to="/historial">{t('historial')}</Link>
           <Link to="/contacto">{t('contacto')}</Link>
        <SelectorIdioma />
      </nav>
    </header>
  )
} 

export default Navbar
