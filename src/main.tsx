import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import Conta from './Conta.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Conta>
      <App />
    </Conta>
  </StrictMode>,
)
