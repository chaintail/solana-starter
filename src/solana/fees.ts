import { client } from './client'
import { NETWORK } from './network'

// Mainnet only: a small tip per compute unit so busy validators still take our transaction.
export const getPriorityFee = async (): Promise<number> => {
  if (NETWORK !== 'mainnet-beta') return 0
  try {
    const fees = await client.rpc.getRecentPrioritizationFees().send()
    const sorted = fees.map((f) => Number(f.prioritizationFee)).sort((a, b) => a - b)
    const median = sorted[Math.floor(sorted.length / 2)] ?? 0
    return Math.min(median, 200_000)
  } catch {
    return 0
  }
}
