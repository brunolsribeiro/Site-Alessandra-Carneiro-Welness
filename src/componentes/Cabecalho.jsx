import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import './Cabecalho.css'
import Botao from './Botao.jsx'

function Cabecalho() {
  const [menuAberto, definirMenuAberto] = useState(false)

  function alternarMenu() {
    definirMenuAberto(!menuAberto)
  }

  function fecharMenu() {
    definirMenuAberto(false)
  }

  return (
    <header className="cabecalho">
      <div className="container cabecalho__inner">
        <Link to="/" className="cabecalho__logo" onClick={fecharMenu}>
          <span className="cabecalho__monograma">AC</span>
        </Link>

        <button
          className={`cabecalho__hamburguer ${menuAberto ? 'cabecalho__hamburguer--aberto' : ''}`}
          onClick={alternarMenu}
          aria-label="Abrir menu"
          aria-expanded={menuAberto}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`cabecalho__nav ${menuAberto ? 'cabecalho__nav--aberto' : ''}`}>
          <NavLink to="/" end onClick={fecharMenu}>
            Início
          </NavLink>
          <NavLink to="/sobre" onClick={fecharMenu}>
            Sobre
          </NavLink>
          <NavLink to="/servicos" onClick={fecharMenu}>
            Serviços
          </NavLink>
          <NavLink to="/contato" onClick={fecharMenu}>
            Contato
          </NavLink>
          <Botao para="https://wa.me/5511999999999" variante="secundario">
            Agendar
          </Botao>
        </nav>
      </div>
    </header>
  )
}

export default Cabecalho
