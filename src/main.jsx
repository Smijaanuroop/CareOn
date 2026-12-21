import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css' //   - global .page + Lato + focus
import './App.css'   //   - phone-shell, 
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)