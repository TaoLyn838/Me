import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { PAGES } from './lib/pages'

// Each HTML entry names its page on the root element: data-page="swe" etc.
const root = document.getElementById('root')
const page = PAGES.includes(root.dataset.page) ? root.dataset.page : 'home'

createRoot(root).render(
  <StrictMode>
    <App page={page} />
  </StrictMode>
)
