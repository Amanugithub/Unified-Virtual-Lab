import { pulseAction } from './app/actionPulse'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router'
import { App } from './app/App'
import './style.css'

document.addEventListener('click', pulseAction, true)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
)
import './motion.css'
import './app/discovery.css'
import './framework/apparatus.css'
import './app/personality.css'
import './app/navigation.css'
import './theme.css'
