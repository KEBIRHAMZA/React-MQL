import { createContext, useState } from "react";

export const AuthorContext = createContext()

export function AuthorContextProvider({ children }){
    let [selectedAuthor,setSelectedAuthor] = useState(null);
    let initialValue = {selectedAuthor, setSelectedAuthor};
    return (
            <AuthorContext.Provider value={initialValue}> 
                {children}
            </AuthorContext.Provider>
        )   
}