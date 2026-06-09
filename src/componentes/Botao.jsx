import { Link } from 'react-router-dom'
import './Botao.css'

function Botao({ children, para, tipo = 'link', aoClicar, variante = 'primario' }) {
  if (tipo === 'botao') {
    return (
      <button className={`botao botao--${variante}`} onClick={aoClicar}>
        {children}
      </button>
    )
  }

  const Componente = para?.startsWith('/') ? Link : 'a'
  const props = para?.startsWith('/')
    ? { to: para }
    : { href: para, target: '_blank', rel: 'noopener noreferrer' }

  return (
    <Componente className={`botao botao--${variante}`} {...props}>
      {children}
    </Componente>
  )
}

export default Botao
