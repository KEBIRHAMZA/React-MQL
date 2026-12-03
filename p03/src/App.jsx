import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
// import reactLogo from './assets/react.svg'
import './css/App.css'
import BiblioLayout from './BiblioLayout'
import Home from './components/Home'
import AuthorsList from './components/AuthorsList'
import NewAuthor from './components/NewAuthor'
import SearchAuthors from './components/SearchAuthors'

export default function App() {
  
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/biblio" replace />} />
        <Route path="/biblio" element={<BiblioLayout/>}>
          {/* la route qui sera affichait par defaut a l'endroit outlet  */}
          <Route index element={<Home/>} />
          <Route path='authors' element={<AuthorsList/>}/>
          <Route path='search-authors' element={<SearchAuthors/>}/>
          <Route path='new-author' element={<NewAuthor/>}/>
        </Route>
        <Route path="*" element={<Navigate to="/biblio" replace />} />
      </Routes>
    </BrowserRouter>
  )
}