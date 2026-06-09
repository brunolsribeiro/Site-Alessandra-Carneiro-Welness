import './CardServico.css'

function CardServico({ titulo, descricao, icone }) {
  return (
    <article className="card-servico">
      <span className="card-servico__icone">{icone}</span>
      <h3 className="card-servico__titulo">{titulo}</h3>
      <p className="card-servico__descricao">{descricao}</p>
    </article>
  )
}

export default CardServico
