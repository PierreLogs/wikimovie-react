import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// BrowserRouter (React Router) hace que la app lea la dirección del navegador
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
