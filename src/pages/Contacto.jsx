import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import './Contacto.css'

function Contacto() {
  const { t } = useTranslation()

  const [estadoEnvio, setEstadoEnvio] = useState('')

async function enviarFormulario(event) {
  event.preventDefault()

  const formulario = event.currentTarget
  setEstadoEnvio('enviando')

  try {
    const respuesta = await fetch('https://formspree.io/f/mqpbdwvk', {
      method: 'POST',
      body: new FormData(formulario),
      headers: {
        Accept: 'application/json'
      }
    })

    if (respuesta.ok) {
      setEstadoEnvio('exito')
      formulario.reset()
    } else {
      setEstadoEnvio('error')
    }
  } catch (error) {
    setEstadoEnvio('error')
  }
}

  return (
    <main className="pagina-contacto">
      <section className="encabezado-contacto">
        <span>✧ Tarot Místico ✧</span>
        <h1>{t('contactoTitulo')}</h1>
        <p>{t('contactoDescripcion')}</p>
      </section>
            <form className="formulario-contacto" onSubmit={enviarFormulario}>
        <div className="campo-contacto">
          <label htmlFor="nombre">{t('contactoNombre')}</label>
          <input
            type="text"
            id="nombre"
            name="nombre"
            placeholder={t('contactoNombre')}
            required
          />
        </div>

        <div className="campo-contacto">
          <label htmlFor="correo">{t('contactoCorreo')}</label>
          <input
            type="email"
            id="correo"
            name="correo"
            placeholder={t('contactoCorreo')}
            required
          />
        </div>

        <div className="campo-contacto">
          <label htmlFor="mensaje">{t('contactoMensaje')}</label>
          <textarea
            id="mensaje"
            name="mensaje"
            placeholder={t('contactoMensaje')}
            rows="6"
            required
          />
        </div>

        <button type="submit" disabled={estadoEnvio === 'enviando'}>
          {estadoEnvio === 'enviando' ? t('cargar') : t('contactoEnviar')}
        </button>
        
        {estadoEnvio === 'exito' && (
         <p className="mensaje-envio exitoso">
          {t('contactoExito')}
       </p>
       )}

         {estadoEnvio === 'error' && (
         <p className="mensaje-envio error">
          {t('contactoError')}
       </p>
       )}
      </form>
    </main>
  )
}

export default Contacto 