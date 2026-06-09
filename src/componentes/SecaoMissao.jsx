import './SecaoMissao.css'

function SecaoMissao() {
  return (
    <section className="missao">
      <div className="container missao__inner">
        <div className="missao__linha" aria-hidden="true" />
        <p className="missao__texto">
          Acredito que o verdadeiro bem-estar nasce do equilíbrio entre
          <span className="destaque"> corpo </span>
          e
          <span className="destaque"> mente</span>.
          Minha missão é criar um espaço seguro onde você possa se reconectar
          consigo mesmo, cultivar hábitos saudáveis e descobrir uma nova
          forma de viver com mais leveza e propósito.
        </p>
      </div>
    </section>
  )
}

export default SecaoMissao
