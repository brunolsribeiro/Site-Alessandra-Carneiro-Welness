import CardServico from './CardServico.jsx'
import './SecaoServicos.css'

const servicos = [
  {
    titulo: 'Coaching de Bem-Estar',
    descricao: 'Sessões individuais para alinhar seus objetivos de saúde física, emocional e mental com um plano personalizado.',
    icone: '✦',
  },
  {
    titulo: 'Programas de Nutrição',
    descricao: 'Acompanhamento nutricional baseado em evidências, respeitando sua individualidade e estilo de vida.',
    icone: '✦',
  },
  {
    titulo: 'Práticas de Mindfulness',
    descricao: 'Técnicas de meditação e atenção plena para reduzir estresse e aumentar sua qualidade de vida.',
    icone: '✦',
  },
  {
    titulo: 'Avaliação de Estilo de Vida',
    descricao: 'Análise completa dos seus hábitos diários para identificar oportunidades de melhoria e transformação.',
    icone: '✦',
  },
  {
    titulo: 'Terapias Integrativas',
    descricao: 'Abordagens complementares que integram corpo e mente para promover equilíbrio e bem-estar.',
    icone: '✦',
  },
  {
    titulo: 'Grupos de Apoio',
    descricao: 'Encontros em grupo para compartilhar experiências e construir uma rede de suporte mútuo.',
    icone: '✦',
  },
]

function SecaoServicos() {
  return (
    <section className="secao-servicos" id="servicos">
      <div className="container">
        <h2 className="secao-servicos__titulo">Meus Serviços</h2>
        <p className="secao-servicos__subtitulo">
          Cada jornada é única. Ofereço programas personalizados para
          acompanhar você em cada etapa do seu processo de transformação.
        </p>
        <div className="secao-servicos__grade">
          {servicos.map((servico, indice) => (
            <CardServico
              key={indice}
              titulo={servico.titulo}
              descricao={servico.descricao}
              icone={servico.icone}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default SecaoServicos
