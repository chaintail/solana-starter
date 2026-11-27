import './polyfills'
import { createRoot } from 'react-dom/client'
import '@solana/wallet-adapter-react-ui/styles.css'
import './styles.css'
import { APP } from './config'
import App from './App'

document.documentElement.style.setProperty('--brand', APP.color)
document.documentElement.style.setProperty('--bg', APP.background)

createRoot(document.getElementById('root')!).render(<App />)
