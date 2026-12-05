import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Analytics } from '@vercel/analytics/react'
import App, { GameOver } from './App.jsx'
import { LangContext, useLangState } from './i18n.js'
import './index.css'

// vercel.json manda todas las rutas a index.html: cualquier ruta que no sea el inicio es GAME OVER
const home = ['/', '/index.html'].includes(location.pathname)
if (!home) {
  document.title = 'GAME OVER | Hugo Eliezer Trejo'
  document.head.insertAdjacentHTML('beforeend', '<meta name="robots" content="noindex" />')
}

// El idioma (EN por defecto, ES con el letrero del header) vale para toda la app
function Root() {
  return <LangContext value={useLangState()}>{home ? <App /> : <GameOver />}</LangContext>
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Root />
    <Analytics />
  </StrictMode>,
)
