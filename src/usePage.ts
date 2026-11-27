import { useEffect, useState } from 'react'

export type Page = 'home' | 'wallet' | 'token' | 'send' | 'nft' | 'swap' | 'program'
const pages: Page[] = ['home', 'wallet', 'token', 'send', 'nft', 'swap', 'program']

const readPage = (): Page => {
  const name = location.hash.replace('#/', '')
  return (pages.find((page) => page === name) as Page) || 'home'
}

export const goTo = (page: Page) => {
  location.hash = page === 'home' ? '#/' : '#/' + page
}

export const usePage = (): Page => {
  const [page, setPage] = useState(readPage())
  useEffect(() => {
    const onChange = () => setPage(readPage())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return page
}
