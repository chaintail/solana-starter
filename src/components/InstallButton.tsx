import { useEffect, useState } from 'react'
import { testIds } from '../testIds'

export default function InstallButton() {
  const [ready, setReady] = useState(!!window.__installPrompt)
  useEffect(() => {
    const show = () => setReady(true)
    const hide = () => setReady(false)
    window.addEventListener('install-ready', show)
    window.addEventListener('appinstalled', hide)
    return () => {
      window.removeEventListener('install-ready', show)
      window.removeEventListener('appinstalled', hide)
    }
  }, [])
  if (!ready) return null
  return (
    <button data-testid={testIds.installButton} onClick={() => window.__installPrompt?.prompt()}>
      Install app
    </button>
  )
}
