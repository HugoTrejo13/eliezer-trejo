import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Analytics } from '@vercel/analytics/react'
import App, { GameOver } from './App.jsx'
import { MonPointPage } from './Sections.jsx'
import { monpoint } from './data.js'
import { LangContext, useLangState } from './i18n.js'
import './index.css'

// Vercel entrega index.html para las rutas directas y las recargas.
const routes = new Map([
  ['/', App],
  ['/index.html', App],
  [monpoint.path, MonPointPage],
  [monpoint.path + '/', MonPointPage],
])
const Page = routes.get(location.pathname) ?? GameOver
if (Page === GameOver) {
  document.title = 'GAME OVER | Hugo Eliezer Trejo'
  document.head.insertAdjacentHTML('beforeend', '<meta name="robots" content="noindex" />')
}

// El idioma (EN por defecto, ES con el letrero del header) vale para toda la app
function Root() {
  return <LangContext value={useLangState()}><Page /></LangContext>
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Root />
    <Analytics />
  </StrictMode>,
)
