import { useState } from 'react'
import Botao from '../componentes/Botao.jsx'
import './Contato.css'

function Contato() {
  const [formulario, definirFormulario] = useState({
    nome: '',
    email: '',
    telefone: '',
    mensagem: '',
  })

  const [enviado, definirEnviado] = useState(false)

  function handleChange(evento) {
    const { name, value } = evento.target
    definirFormulario({ ...formulario, [name]: value })
  }

  function handleSubmit(evento) {
    evento.preventDefault()
    definirEnviado(true)
  }

  return (
    <div className="contato">
      <section className="contato__cabecalho">
        <div className="container">
          <h1 className="contato__titulo">Entre em Contato</h1>
          <p className="contato__subtitulo">
            Estou pronta para ouvir você. Agende uma conversa ou envie sua
            mensagem pelos canais abaixo.
          </p>
        </div>
      </section>

      <section className="contato__conteudo">
        <div className="container contato__grid">
          <div className="contato__formulario">
            {enviado ? (
              <div className="contato__sucesso">
                <span className="contato__sucesso-icone">✦</span>
                <h2>Mensagem enviada!</h2>
                <p>Obrigada pelo contato. Responderei em até 24 horas.</p>
                <Botao tipo="botao" aoClicar={() => definirEnviado(false)}>
                  Enviar outra
                </Botao>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="contato__campo">
                  <label htmlFor="nome">Nome</label>
                  <input
                    type="text"
                    id="nome"
                    name="nome"
                    value={formulario.nome}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="contato__campo">
                  <label htmlFor="email">E-mail</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formulario.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="contato__campo">
                  <label htmlFor="telefone">Telefone / WhatsApp</label>
                  <input
                    type="tel"
                    id="telefone"
                    name="telefone"
                    value={formulario.telefone}
                    onChange={handleChange}
                  />
                </div>
                <div className="contato__campo">
                  <label htmlFor="mensagem">Mensagem</label>
                  <textarea
                    id="mensagem"
                    name="mensagem"
                    rows={5}
                    value={formulario.mensagem}
                    onChange={handleChange}
                    required
                  />
                </div>
                <Botao tipo="botao" variante="primario">
                  Enviar mensagem
                </Botao>
              </form>
            )}
          </div>

          <div className="contato__info">
            <div className="contato__card">
              <h3>WhatsApp</h3>
              <a href="https://wa.me/5511999999999">(11) 99999-9999</a>
              <p>Clique para conversar diretamente</p>
            </div>
            <div className="contato__card">
              <h3>E-mail</h3>
              <a href="mailto:alessandra@wellness.com">alessandra@wellness.com</a>
            </div>
            <div className="contato__card">
              <h3>Redes Sociais</h3>
              <a href="https://instagram.com">@alessandrawellness</a>
              <a href="https://linkedin.com">LinkedIn</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contato
