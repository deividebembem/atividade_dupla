import { useEffect, useState } from "react"
import "./style.css"
import "../../services/api"
import api from "../../services/api"

export default function List(){
    const [reclamacoes, setReclamacoes] = useState([])
    const [carregando, setCarregando] = useState(true)
    const [erro, setErro] = useState('')

    useEffect(()=>{
        async function carregarDados(){
            try {
                const response = await api.get("/reclamacoes")
                setReclamacoes(response.data)
            } catch (error) {
                console.log('Erro ao buscar reclamações', error)
                setErro('Não foi possível carregar os clientes.')
            } finally {
                setCarregando(false)
            }
        }

        carregarDados()

    },[])

    return(
        <section className="reclamacoes-page">
            <header className="topo-page">
            <span className="subtitulo">Reclamações</span>
            <h1>Reclamações</h1>
            <p>Consulte todas as reclamações já reclamadas por reclamadores</p>
            </header>
            
        </section>
    )
}