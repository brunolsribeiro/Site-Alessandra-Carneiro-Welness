import Botao from './Botao.jsx'
import './SecaoHero.css'

function SecaoHero() {
  return (
    <section className="hero">
      <div className="container hero__grid">
        <div className="hero__conteudo">
          <h1 className="hero__titulo">
            Bem-estar que<br />
            <span className="destaque">transforma</span>
            <br />
            sua vida
          </h1>
          <p className="hero__subtitulo">
            Alessandra Carneiro — profissional de Wellness dedicada a guiar você
            em uma jornada de autoconhecimento, equilíbrio e saúde integral.
          </p>
          <Botao para="https://wa.me/5511999999999">
            Agendar conversa
          </Botao>
        </div>

        <div className="hero__imagem">
          <div className="hero__moldura">
            <img
              src="/imagens/hero-alessandra.jpg"
              alt="Alessandra Carneiro — Profissional de Wellness"
            />
          </div>
        </div>
      </div>

      <div className="hero__arco" aria-hidden="true" />
    </section>
  )
}

export default SecaoHero
