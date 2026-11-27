import { QRCodeSVG } from 'qrcode.react'

export default function QrCode({ value, caption, testId }: { value: string; caption?: string; testId?: string }) {
  return (
    <figure className="qr">
      <QRCodeSVG value={value} size={220} marginSize={2} data-testid={testId} />
      {caption && <figcaption>{caption}</figcaption>}
      <button onClick={() => navigator.clipboard.writeText(value)}>Copy</button>
    </figure>
  )
}
