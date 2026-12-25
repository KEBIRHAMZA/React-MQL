// import { StrictMode } from 'react';
import reactDOM from 'react-dom/client';
import './css/index.css'
//import App from './App.jsx'
import AuthorManager from './author-manager/AuthorManager.jsx';

let root = reactDOM.createRoot(document.getElementById('root'));
//root.render(<App />)

root.render(<AuthorManager/>)

// React router
// librairie react qui offre un ensemble de composant et de hook permet de gerer le routage dans une application react