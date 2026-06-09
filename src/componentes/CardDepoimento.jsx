import './CardDepoimento.css'

function CardDepoimento({ texto, autor, cargo }) {
  return (
    <article className="card-depoimento">
      <div className="card-depoimento__aspas" aria-hidden="true">"</div>
      <p className="card-depoimento__texto">{texto}</p>
      <div className="card-depoimento__autor">
        <strong>{autor}</strong>
        <span>{cargo}</span>
      </div>
    </article>
  )
}

export default CardDepoimento
