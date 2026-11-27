import { useState } from 'react'
import { BUILD_SHA, SITE_URL } from '../solana/network'
import { testIds } from '../testIds'
import QrCode from './QrCode'

export default function Footer() {
  const [open, setOpen] = useState(false)
  return (
    <footer>
      <button data-testid={testIds.shareApp} onClick={() => setOpen(!open)}>Share my app</button>
      {open && <QrCode value={SITE_URL} caption="Scan to open my app" testId={testIds.shareAppQr} />}
      <p>Build <code data-testid={testIds.buildSha}>{BUILD_SHA}</code></p>
    </footer>
  )
}
