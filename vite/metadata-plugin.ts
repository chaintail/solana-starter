import { readdirSync, readFileSync } from 'node:fs'
import type { Plugin } from 'vite'
import { APP, MY_TOKEN, MY_NFT } from '../src/config.ts'
import { checkConfig } from '../src/configCheck.ts'

const MAX_BYTES = 1024 * 1024

function readPicture(folder: string, name: string): Buffer | string {
  let files: string[] = []
  try {
    files = readdirSync(`public/${folder}`)
  } catch {}
  const file = files.find((f) => f.toLowerCase() === `${name}.png`)
  const other = files.find((f) => f.toLowerCase().startsWith(`${name}.`))
  if (!file) {
    return other
      ? `public/${folder}/${other} is not a PNG. Convert it to a square PNG (for example at squoosh.app) and name it ${name}.png.`
      : `public/${folder}: no picture found. Add a square ${name}.png.`
  }
  const data = readFileSync(`public/${folder}/${file}`)
  const isPng = data.length > 24 && data.subarray(1, 4).toString() === 'PNG'
  if (!isPng) return `public/${folder}/${file} is not a real PNG file. Export it again as PNG (for example at squoosh.app).`
  const width = data.readUInt32BE(16)
  const height = data.readUInt32BE(20)
  if (width !== height) return `public/${folder}/${file} is ${width}x${height}. It must be square, for example 512x512.`
  if (data.length > MAX_BYTES) return `public/${folder}/${file} is bigger than 1 MB. Make it smaller (512x512 is enough).`
  return data
}

export function metadataPlugin(siteUrl: string): Plugin {
  let problem = checkConfig()
  const pictures: Record<string, Buffer> = {}
  for (const [folder, name] of [['token', 'logo'], ['nft', 'art']]) {
    const picture = readPicture(folder, name)
    if (typeof picture === 'string') problem = problem || picture
    else pictures[`${folder}/image.png`] = picture
  }

  const nftJson = {
    name: MY_NFT.name,
    symbol: MY_NFT.symbol,
    description: MY_NFT.description,
    image: `${siteUrl}nft/image.png`,
    external_url: siteUrl,
    attributes: [{ trait_type: 'Paid with', value: `${MY_NFT.price} ${MY_TOKEN.symbol}` }],
    properties: { files: [{ uri: `${siteUrl}nft/image.png`, type: 'image/png' }], category: 'image' },
  }
  const tokenJson = {
    name: MY_TOKEN.name,
    symbol: MY_TOKEN.symbol,
    description: MY_TOKEN.description,
    image: `${siteUrl}token/image.png`,
  }
  const files: Record<string, Buffer | string> = {
    ...pictures,
    'token/token.json': JSON.stringify(tokenJson, null, 2),
    'nft/nft.json': JSON.stringify(nftJson, null, 2),
  }
  let base = '/'
  let building = false

  return {
    name: 'metadata',
    configResolved(config) {
      base = config.base
      building = config.command === 'build'
    },
    buildStart() {
      if (problem && building) {
        console.error(problem)
        process.exit(1)
      }
    },
    configureServer(server) {
      if (problem) console.log(problem)
      server.middlewares.use((req, res, next) => {
        const path = (req.url || '').split('?')[0]
        const key = path.startsWith(base) ? path.slice(base.length) : ''
        const body = files[key]
        if (!body) return next()
        res.setHeader('Content-Type', key.endsWith('.json') ? 'application/json' : 'image/png')
        res.end(body)
      })
    },
    generateBundle() {
      for (const [fileName, source] of Object.entries(files)) this.emitFile({ type: 'asset', fileName, source })
    },
    transformIndexHtml(html) {
      const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
      return html
        .replace(/<title>.*<\/title>/, `<title>${escape(APP.name)}</title>`)
        .replace('content="#9945FF"', `content="${APP.color}"`)
        .replace('content="dev"', `content="${process.env.VITE_BUILD_SHA || 'dev'}"`)
    },
  }
}
