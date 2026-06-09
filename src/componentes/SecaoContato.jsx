import Botao from './Botao.jsx'
import './SecaoContato.css'

function SecaoContato() {
  return (
    <section className="secao-contato">
      <div className="container secao-contato__inner">
        <h2 className="secao-contato__titulo">
          Vamos Começar<br />
          <span className="destaque">Sua Jornada</span>
        </h2>
        <p className="secao-contato__texto">
          Agende uma conversa gratuita e descubra como posso ajudar você a
          alcançar uma vida mais equilibrada e saudável.
        </p>
        <Botao para="https://wa.me/5511999999999">
          Agendar conversa
        </Botao>
      </div>
    </section>
  )
}

export default SecaoContato
