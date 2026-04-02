import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import personagens from "./personagens.jsx";

function Home() {

    const [favoritos, setFavoritos] = useState([])

    useEffect(() => {
        const dados = localStorage.getItem("favoritos")
        if (dados) {
            setFavoritos(JSON.parse(dados))
        }
    }, [])

    function removerFavorito(nome) {
        const novaLista = favoritos.filter(item => item.nome !== nome)

        setFavoritos(novaLista)
        localStorage.setItem("favoritos", JSON.stringify(novaLista))
    }

    return (
        <div className="home-container">
            <h1>Selecione um Personagem</h1>
            <div className="personagens-lista">
                {Object.keys(personagens).map(key => (
                    <Link key={key} to={`/personagem/${key}`} className="personagem-link">
                        {personagens[key].nome}
                    </Link>
                ))}
            </div>

            <h2 style={{ marginTop: "40px" }}> Meus Favoritos </h2>
            {favoritos.length === 0 ? (
                <p>Nenhum favorito ainda</p>
            ) : (
                <div className="personagens-lista">
                    {favoritos.map(item => (
                        <div key={item.nome} className="personagem-link">
                            <p>{item.nome}</p>

                            <button className="btn btn-remover" 
                            onClick={() => removerFavorito(item.nome)}>
                                Remover
                            </button>
                        </div>
                    ))}
                </div>
            )}

        </div>
    )
}

export default Home