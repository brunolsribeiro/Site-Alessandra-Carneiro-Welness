import Botao from '../componentes/Botao.jsx'
import './Sobre.css'

function Sobre() {
  return (
    <div className="sobre">
      <section className="sobre__hero">
        <div className="container sobre__grid">
          <div className="sobre__imagem">
            <div className="sobre__moldura">
              <img
                src="/imagens/sobre-alessandra.jpg"
                alt="Alessandra Carneiro"
              />
            </div>
          </div>

          <div className="sobre__conteudo">
            <h1 className="sobre__titulo">
              Alessandra<br />
              <span className="destaque">Carneiro</span>
            </h1>
            <p className="sobre__texto">
              Minha trajetória no universo da saúde começou há mais de 10 anos,
              quando decidi unir minha paixão pelo cuidado humano com uma
              formação sólida em Wellness.
            </p>
            <p className="sobre__texto">
              Acredito que cada pessoa possui um potencial único de
              transformação, e meu papel é criar as condições para que esse
              potencial floresça. Com uma abordagem que integra ciência e
              acolhimento, construo pontes entre onde você está e onde deseja
              chegar.
            </p>
            <Botao para="https://wa.me/5511999999999">
              Agendar conversa
            </Botao>
          </div>
        </div>
      </section>

      <section className="sobre__formacao">
        <div className="container">
          <h2 className="sobre__subtitulo">Formação e Experiência</h2>
          <div className="sobre__lista">
            <div className="sobre__item">
              <span className="sobre__ano">2014</span>
              <div>
                <h3>Graduação em Nutrição</h3>
                <p>Universidade Federal — Bacharelado com ênfase em comportamento alimentar</p>
              </div>
            </div>
            <div className="sobre__item">
              <span className="sobre__ano">2017</span>
              <div>
                <h3>Especialização em Mindfulness</h3>
                <p>Formação em MBSR (Redução de Estresse Baseada em Mindfulness)</p>
              </div>
            </div>
            <div className="sobre__item">
              <span className="sobre__ano">2020</span>
              <div>
                <h3>Certificação em Coaching de Bem-Estar</h3>
                <p>Wellness Coaching Academy — Abordagem integrativa</p>
              </div>
            </div>
            <div className="sobre__item">
              <span className="sobre__ano">2023</span>
              <div>
                <h3>Terapias Integrativas</h3>
                <p>Formação em aromaterapia, florais e práticas corpo-mente</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Sobre
