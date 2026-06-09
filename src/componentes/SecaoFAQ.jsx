import { useState } from 'react'
import './SecaoFAQ.css'

const perguntas = [
  {
    pergunta: 'Como funciona a primeira sessão?',
    resposta: 'A primeira sessão é uma conversa para entendermos suas necessidades, objetivos e histórico. É gratuita e sem compromisso.',
  },
  {
    pergunta: 'Os programas são presenciais ou online?',
    resposta: 'Ofereço atendimento tanto presencial quanto online, para atender melhor sua rotina e preferência.',
  },
  {
    pergunta: 'Quanto tempo dura cada programa?',
    resposta: 'Cada programa é personalizado, mas em média os ciclos duram de 8 a 12 semanas com encontros semanais.',
  },
  {
    pergunta: 'Preciso ter algum preparo prévio?',
    resposta: 'Não é necessário nenhum preparo especial. Trago todo o material e guia necessários para cada etapa.',
  },
  {
    pergunta: 'Qual a diferença entre coaching e terapia?',
    resposta: 'O coaching de bem-estar foca em metas e ações práticas para o presente e futuro, enquanto a terapia aprofunda questões emocionais do passado. São abordagens complementares.',
  },
]

function SecaoFAQ() {
  const [perguntaAberta, definirPerguntaAberta] = useState(null)

  function alternarPergunta(indice) {
    definirPerguntaAberta(perguntaAberta === indice ? null : indice)
  }

  return (
    <section className="secao-faq">
      <div className="container">
        <h2 className="secao-faq__titulo">Perguntas Frequentes</h2>
        <div className="secao-faq__lista">
          {perguntas.map((item, indice) => (
            <div
              key={indice}
              className={`secao-faq__item ${perguntaAberta === indice ? 'secao-faq__item--aberto' : ''}`}
            >
              <button
                className="secao-faq__pergunta"
                onClick={() => alternarPergunta(indice)}
                aria-expanded={perguntaAberta === indice}
              >
                <span>{item.pergunta}</span>
                <span className="secao-faq__icone" aria-hidden="true">
                  {perguntaAberta === indice ? '−' : '+'}
                </span>
              </button>
              <div className="secao-faq__resposta">
                <p>{item.resposta}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SecaoFAQ
