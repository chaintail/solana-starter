// Token amounts are whole numbers on chain. "1.5" with 6 decimals is 1500000.
const U64_MAX = 2n ** 64n - 1n

export const toBaseUnits = (text: string, decimals: number): bigint => {
  const match = /^(\d*)(?:\.(\d*))?$/.exec(text.trim())
  if (!match || (match[1] === '' && !match[2])) throw new Error('Not a number')
  const [, whole, fraction = ''] = match
  if (fraction.length > decimals) throw new Error('Too many decimal places')
  const amount = BigInt((whole || '0') + fraction.padEnd(decimals, '0'))
  if (amount > U64_MAX) throw new Error('Too big')
  return amount
}

export const fromBaseUnits = (amount: bigint, decimals: number): string => {
  const text = amount.toString().padStart(decimals + 1, '0')
  const whole = text.slice(0, text.length - decimals)
  const fraction = text.slice(text.length - decimals).replace(/0+$/, '')
  return fraction ? `${whole}.${fraction}` : whole
}
