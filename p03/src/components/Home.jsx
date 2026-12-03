import { Link } from "react-router-dom";

export default function Home() {
    return (
        <div className="home">
            <h1>Gestion de Bibliothèque</h1>
            <p>Consultez les auteurs, recherchez par nom ou par technologie, ou ajoutez un nouvel auteur.</p>
            <div className="home-actions">
                <Link to="authors">Voir la liste des auteurs</Link>
                <Link to="search-authors">Chercher un auteur</Link>
                <Link to="new-author">Ajouter un auteur</Link>
            </div>
        </div>
    )
}