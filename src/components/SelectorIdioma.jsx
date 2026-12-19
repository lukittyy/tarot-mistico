
import { useTranslation } from 'react-i18next'

function SelectorIdioma() {
  const { i18n } = useTranslation()

  function cambiarIdioma(evento) {
    i18n.changeLanguage(evento.target.value)
  }

  return (
    <select
      value={i18n.language}
      onChange={cambiarIdioma}
      aria-label="Seleccionar idioma"
      className="selector-idioma"
    >
      <option value="es">🇦🇷 Español</option>
      <option value="en">🇺🇸 English</option>
      <option value="pt">🇧🇷 Português</option>
    </select>
  )
}

export default SelectorIdioma