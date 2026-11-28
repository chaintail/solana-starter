import { createRoot } from 'react-dom/client'
import './styles.css'
import { APP } from './config'
import App from './App'

document.documentElement.style.setProperty('--brand', APP.color)
document.documentElement.style.setProperty('--bg', APP.background)

// Only Android phones load the mobile wallet code.
if (/Android/i.test(navigator.userAgent)) {
  import('./solana/mobileWallet')
    .then((m) => m.addMobileWallet())
    .catch((err) => console.error('The mobile wallet code did not load. Reload the page.', err))
}

createRoot(document.getElementById('root')!).render(<App />)
