import './SecaoComoFunciona.css'

const passos = [
  {
    numero: '01',
    titulo: 'Conversa Inicial',
    descricao: 'Agende uma conversa gratuita para conhecermos suas necessidades, objetivos e expectativas.',
  },
  {
    numero: '02',
    titulo: 'Plano Personalizado',
    descricao: 'Desenvolvemos juntos um plano de ação sob medida para a sua realidade e seus objetivos.',
  },
  {
    numero: '03',
    titulo: 'Acompanhamento',
    descricao: 'Sessões regulares com ajustes contínuos para garantir que você alcance os melhores resultados.',
  },
]

function SecaoComoFunciona() {
  return (
    <section className="como-funciona">
      <div className="container">
        <h2 className="como-funciona__titulo">Como Funciona</h2>
        <div className="como-funciona__passos">
          {passos.map((passo, indice) => (
            <div key={indice} className="como-funciona__passo">
              <span className="como-funciona__numero">{passo.numero}</span>
              <div className="como-funciona__linha" aria-hidden="true" />
              <h3 className="como-funciona__passo-titulo">{passo.titulo}</h3>
              <p className="como-funciona__passo-descricao">{passo.descricao}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SecaoComoFunciona
