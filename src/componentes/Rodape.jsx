import { Link } from 'react-router-dom'
import './Rodape.css'

function Rodape() {
  return (
    <footer className="rodape">
      <div className="container rodape__inner">
        <div className="rodape__marca">
          <span className="rodape__monograma">AC</span>
          <p className="rodape__descricao">
            Profissional de Wellness dedicada ao seu bem-estar e qualidade de vida.
          </p>
        </div>

        <div className="rodape__links">
          <h4>Navegação</h4>
          <Link to="/">Início</Link>
          <Link to="/sobre">Sobre</Link>
          <Link to="/servicos">Serviços</Link>
          <Link to="/contato">Contato</Link>
        </div>

        <div className="rodape__contato">
          <h4>Contato</h4>
          <a href="https://wa.me/5511999999999">WhatsApp</a>
          <a href="mailto:alessandra@wellness.com">E-mail</a>
          <a href="https://instagram.com">Instagram</a>
        </div>
      </div>

      <div className="rodape__barra">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Alessandra Carneiro. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}

export default Rodape
