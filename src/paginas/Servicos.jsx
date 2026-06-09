import Botao from '../componentes/Botao.jsx'
import CardServico from '../componentes/CardServico.jsx'
import './Servicos.css'

const listaServicos = [
  {
    titulo: 'Coaching de Bem-Estar',
    descricao: 'Sessões individuais com metodologia comprovada para ajudar você a definir e alcançar metas de saúde e qualidade de vida. Inclui avaliação inicial, planejamento estratégico e acompanhamento semanal.',
    icone: '✦',
  },
  {
    titulo: 'Programas de Nutrição',
    descricao: 'Acompanhamento nutricional personalizado que respeita sua história, preferências e objetivos. Sem dietas restritivas — foco em educação alimentar e relação saudável com a comida.',
    icone: '✦',
  },
  {
    titulo: 'Práticas de Mindfulness',
    descricao: 'Técnicas de meditação e atenção plena para redução de estresse, melhora do foco e aumento da qualidade de vida. Sessões individuais ou em grupo.',
    icone: '✦',
  },
  {
    titulo: 'Avaliação de Estilo de Vida',
    descricao: 'Análise completa dos seus hábitos — alimentação, sono, atividade física, estresse e relacionamentos. Você recebe um relatório detalhado com recomendações práticas.',
    icone: '✦',
  },
  {
    titulo: 'Terapias Integrativas',
    descricao: 'Abordagens complementares como aromaterapia, florais e práticas corpo-mente que integram o cuidado físico e emocional de forma suave e profunda.',
    icone: '✦',
  },
  {
    titulo: 'Grupos de Apoio',
    descricao: 'Encontros semanais em pequenos grupos para compartilhar experiências, construir rede de apoio e manter a motivação em jornada coletiva de transformação.',
    icone: '✦',
  },
]

function Servicos() {
  return (
    <div className="servicos">
      <section className="servicos__cabecalho">
        <div className="container">
          <h1 className="servicos__titulo">Meus Serviços</h1>
          <p className="servicos__subtitulo">
            Cada programa é desenhado sob medida para atender suas necessidades
            específicas. Agende uma conversa para descobrirmos juntos o melhor
            caminho para você.
          </p>
        </div>
      </section>

      <section className="servicos__grade">
        <div className="container">
          <div className="servicos__lista">
            {listaServicos.map((servico, indice) => (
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

      <section className="servicos__cta">
        <div className="container servicos__cta-inner">
          <h2 className="servicos__cta-titulo">
            Não encontrou o que procura?
          </h2>
          <p className="servicos__cta-texto">
            Cada jornada é única. Posso criar um programa personalizado
            especialmente para você.
          </p>
          <Botao para="https://wa.me/5511999999999">
            Fale comigo
          </Botao>
        </div>
      </section>
    </div>
  )
}

export default Servicos
