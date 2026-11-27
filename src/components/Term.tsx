const repo = import.meta.env.VITE_REPO || 'chaintail/solana-starter'

// A word that links to the glossary in the README.
export default function Term({ children }: { children: string }) {
  return <a href={`https://github.com/${repo}#glossary`} target="_blank" rel="noreferrer">{children}</a>
}
