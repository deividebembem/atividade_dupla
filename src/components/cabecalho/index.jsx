import { Link } from 'react-router-dom'
import './style.css'

export default function Cabecalho(){
    return(
        <header className='header-site'>
            <Link className='logo-retorno' to={'/'} aria-label='Voltar para o inicio'>
            <span className='sub-titulo'>Reclame <span className='sub-titulo-marcado'>Ja</span></span>
            </Link>
        </header>
    )
}