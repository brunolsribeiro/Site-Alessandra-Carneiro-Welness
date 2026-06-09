import { Routes, Route } from 'react-router-dom'
import Cabecalho from './componentes/Cabecalho.jsx'
import Rodape from './componentes/Rodape.jsx'
import Inicio from './paginas/Inicio.jsx'
import Sobre from './paginas/Sobre.jsx'
import Servicos from './paginas/Servicos.jsx'
import Contato from './paginas/Contato.jsx'

function Aplicativo() {
  return (
    <>
      <Cabecalho />
      <main>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/servicos" element={<Servicos />} />
          <Route path="/contato" element={<Contato />} />
        </Routes>
      </main>
      <Rodape />
    </>
  )
}

export default Aplicativo
