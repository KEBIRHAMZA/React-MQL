import { useContext, useEffect, useState } from "react"
import getAllAuthors from "../services/author.service";
import { AuthorContext } from "../context/AuthorContext";

export default function AuthorsList(){

    let [authors,setAuthors] = useState([]);

    let { setSelectedAuthor } = useContext(AuthorContext) // recuperer un objet de context creer a l'interieur par destructering

    useEffect(()=>{
        getAllAuthors()
        .then(data => setAuthors(data))
    },[])

    let list = authors.map(a => 
    <li key={a.id} onClick={() => setSelectedAuthor(a)} style={{cursor: "pointer"}}>
        {a.name} - {a.technology}
    </li>)    

    return (
        <div className="authors-list">
            <h2>Liste des auteurs</h2>
            <ol>
                {list}
            </ol>
        </div>
    )
}