import { BrowserRouter } from 'react-router-dom'
import './App.css'
import Rodape from './components/rodape'

export default function App() {
    return (
        <>
        <BrowserRouter>
        <Cabecalho />
        <Routes>
            <Route path ='/' element={Home />}/>
        </Routes>
        <Rodape />
        </BrowserRouter>
        </>
    )
}