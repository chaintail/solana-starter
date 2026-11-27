import { Scanner } from '@yudiel/react-qr-scanner'
import { prepareZXingModule } from 'barcode-detector/ponyfill'
import wasmUrl from 'zxing-wasm/reader/zxing_reader.wasm?url'

// Load the QR decoder from our own site, not from a CDN.
prepareZXingModule({
  overrides: { locateFile: (path: string, prefix: string) => (path.endsWith('.wasm') ? wasmUrl : prefix + path) },
})

// No minimum camera size, so small laptop cameras (640x480) work too.
export default function QrScanner({ onText, onError }: { onText: (text: string) => void; onError: (kind: string) => void }) {
  return (
    <Scanner
      formats={['qr_code']}
      constraints={{ facingMode: 'environment', width: { ideal: 720 }, height: { ideal: 720 } }}
      sound={false}
      onScan={(codes) => codes[0] && onText(codes[0].rawValue)}
      onError={(error) => onError(error.kind)}
    />
  )
}
