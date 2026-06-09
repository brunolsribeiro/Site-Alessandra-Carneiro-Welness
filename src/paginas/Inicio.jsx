import SecaoHero from '../componentes/SecaoHero.jsx'
import SecaoMissao from '../componentes/SecaoMissao.jsx'
import SecaoServicos from '../componentes/SecaoServicos.jsx'
import SecaoComoFunciona from '../componentes/SecaoComoFunciona.jsx'
import SecaoDepoimentos from '../componentes/SecaoDepoimentos.jsx'
import SecaoFAQ from '../componentes/SecaoFAQ.jsx'
import SecaoContato from '../componentes/SecaoContato.jsx'

function Inicio() {
  return (
    <>
      <SecaoHero />
      <SecaoMissao />
      <SecaoServicos />
      <SecaoComoFunciona />
      <SecaoDepoimentos />
      <SecaoFAQ />
      <SecaoContato />
    </>
  )
}

export default Inicio
