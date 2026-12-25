import { Link, Outlet, useNavigate } from "react-router-dom";

export default function BiblioLayout() {
    let navigator = useNavigate();
    return (
        <div className="biblio-layout">
            <header>
                <h1>Gestion de bibliotheque</h1>
                <nav>
                    <Link to=".">Home</Link>
                    <Link to="authors">Liste des Auteurs</Link>
                    <Link to="search-authors">Chercher un Auteur</Link>
                    <button onClick={() => navigator("new-author")}>Ajouter un Auteur</button>
                </nav>
            </header>
            <main>
                {/* l'endroi ou on peut injecter ce qui change */}
                <Outlet/> 
            </main>
            <footer>

            </footer>
        </div>
    )
}
// l'installation de react-router-dom
// BrowserRouter
// Le conteneur Routes : corespendence 
// notion de layout et de page/composant par defaut 
// Layout contient les liens
// dans Layout on peut avoire seulement un seule Outlet
// page enfant pourant injecter dans le layout