import { useContext } from "react";
import { AuthorContext } from "../context/AuthorContext";

export default function AuthorCard(){
    let { selectedAuthor } = useContext(AuthorContext);
    if(!selectedAuthor){
        return null;
    }
    let path = '/images/authors/'
    return (
        <div className="author-card">
             <img src={path + selectedAuthor.photo} alt={selectedAuthor.name} />
        </div>
    )
}