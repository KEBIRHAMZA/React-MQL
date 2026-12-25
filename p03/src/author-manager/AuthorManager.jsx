import AuthorCard from "./components/AuthorCard";
import AuthorsList from "./components/AuthorsList";
import Header from "./components/Header";
import {AuthorContextProvider } from "./context/AuthorContext.jsx";
import './css/AuthorManager.css'


/**
 * Utilisation du context pour la resolution du probleme de "Prop Drilling"
 * 
 * createContext
 * useContext
 * Provider (avant la v 19 on faisait .Provider, a partie de 19 le provider est implicite)
 */

export default function AuthorManager(){
    // let [selectedAuthor,setSelectedAuthor] = useState(null);
    // let initialValue = {selectedAuthor, setSelectedAuthor}; // tous ce que je veut qu'il soit partager par tous les composants pour initialise le context
    // envoloper tous les composants qui utilisent le context
    return (
        //<AuthorContext.Provider value={initialValue}> 
        <AuthorContextProvider>
            <div className="author-manager">
                <Header/>
                <table>
                    <tbody>
                        <tr>
                        <td>
                            <AuthorsList />
                        </td>
                        <td>
                            <AuthorCard />
                        </td>
                        </tr>
                    </tbody>
                    </table>
            </div>
        </AuthorContextProvider>
        //</AuthorContext.Provider>
    )
}