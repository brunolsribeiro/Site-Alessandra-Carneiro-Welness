import CardDepoimento from './CardDepoimento.jsx'
import './SecaoDepoimentos.css'

const depoimentos = [
  {
    texto: 'A Alessandra transformou minha relação com a comida e com meu corpo. Em poucos meses, senti uma mudança profunda no meu bem-estar físico e emocional.',
    autor: 'Marina S.',
    cargo: 'Cliente — Programa de Nutrição',
  },
  {
    texto: 'As sessões de mindfulness com a Alessandra me ajudaram a lidar com a ansiedade de uma forma que eu nunca imaginei ser possível. Sou eternamente grata.',
    autor: 'Carlos A.',
    cargo: 'Cliente — Mindfulness',
  },
  {
    texto: 'O coaching de bem-estar foi um divisor de águas na minha vida. Aprendi a priorizar minha saúde sem culpa e com muito mais consciência.',
    autor: 'Juliana M.',
    cargo: 'Cliente — Coaching',
  },
]

function SecaoDepoimentos() {
  return (
    <section className="secao-depoimentos">
      <div className="container">
        <h2 className="secao-depoimentos__titulo">O Que Dizem</h2>
        <div className="secao-depoimentos__grade">
          {depoimentos.map((depoimento, indice) => (
            <CardDepoimento
              key={indice}
              texto={depoimento.texto}
              autor={depoimento.autor}
              cargo={depoimento.cargo}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default SecaoDepoimentos
