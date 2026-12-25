import { useContext } from "react"
import { AuthorContext } from "../context/AuthorContext"

export default function Header(){
    let {selectedAuthor} = useContext(AuthorContext)
    return (
        <h1 className="header">
            Gestion des auteurs {selectedAuthor && ' - ' + selectedAuthor.name}
        </h1>
    )
}