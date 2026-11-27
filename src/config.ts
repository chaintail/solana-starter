export const APP = {
  name: "My Solana App",
  shortName: "My Solana",
  color: "#9945FF",
  background: "#0E0E14",
}

export const MY_TOKEN = {
  name: "My Token",
  symbol: "MYT",
  description: "My first token on Solana.",
  decimals: 6,
  supply: 1_000_000,
}

export const MY_NFT = {
  name: "My First NFT",
  symbol: "MYNFT",
  description: "Minted with my own token.",
  price: 10,
}

export const MY_TOKEN_MINT: Record<"devnet" | "mainnet-beta", string> = {
  devnet: "",
  "mainnet-beta": "",
}

export const MY_PROGRAM_ID: Record<"devnet" | "mainnet-beta", string> = {
  devnet: "",
  "mainnet-beta": "",
}
