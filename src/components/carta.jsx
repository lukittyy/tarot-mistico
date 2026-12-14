import './cartas.css'
function Carta({ nombre, imagen, significado }) {
  return (
    <article className="carta">
      <img src={imagen} alt={nombre} />

      <h3>{nombre}</h3>
      <p>{significado}</p> 
    </article>
  )
}

export default Carta 