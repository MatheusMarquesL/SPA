
import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import personagens from "./personagens.jsx";

function Details() {
    const { nome } = useParams()
    const personagem = personagens[nome]

    const [favoritos, setFavoritos] = useState(() => {
        const dados = localStorage.getItem("favoritos")
        return dados ? JSON.parse(dados) : []
    })

    useEffect(() => {
        localStorage.setItem("favoritos", JSON.stringify(favoritos))
    }, [favoritos])

    const ehFavorito = favoritos.some(item => item.nome === personagem?.nome)
    
    function removerFavorito() {
        const novaLista = favoritos.filter(item => item.nome !== personagem.nome)
        setFavoritos(novaLista)
    }

    function adicionarFavorito() {
        setFavoritos([...favoritos, personagem])
    }

    if (!personagem) {
        return (
            <div className="not-found">
                <h2>Personagem não encontrado!</h2>
                <Link to="/">Voltar</Link>
            </div>
        )
    }

    return (
        <div className="details-container" style={{ backgroundColor: personagem.corFundo }}>
            <h1>{personagem.nome}</h1>
            <img src={personagem.imagem} alt={personagem.nome} className="personagem-img" />
            <p>{personagem.descricao}</p>
            <button className={`btn ${ehFavorito ? "btn-remover" : "btn-favorito"}`} 
                    onClick={ehFavorito ? removerFavorito : adicionarFavorito}>
                {ehFavorito ? "Remover dos favoritos" : "Favoritar"}
            </button>

                <br />

            <Link to="/" className="btn-voltar">Voltar</Link>
        </div>
    )
}

export default Details