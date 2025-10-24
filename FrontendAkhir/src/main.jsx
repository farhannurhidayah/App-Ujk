import { StrictMode } from 'react' // untuk menemukan potensi bug pada console
import { createRoot } from 'react-dom/client'
// import './app.css'
// index.css nya dihapus agar navbar diatas -f
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
