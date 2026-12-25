import { useNavigate } from "react-router-dom";

export default function Home() {
    const navigate = useNavigate();

    return (
        <div className="home">
            <h1>Bienvenue à la bibliothèque</h1>
            <p>Retrouvez les auteurs et les technologies qu'ils ont créées.</p>
            <h2>Que souhaitez-vous faire ?</h2>
            <div className="home-actions">
                <button type="button" onClick={() => navigate("authors")}>Consulter les auteurs</button>
                <button type="button" onClick={() => navigate("search-authors")}>Rechercher un auteur</button>
                <button type="button" onClick={() => navigate("new-author")}>Ajouter un auteur</button>
            </div>
        </div>
    )
}