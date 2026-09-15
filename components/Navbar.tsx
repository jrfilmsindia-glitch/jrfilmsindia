'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'

const NAV_LINKS = [
  { href: '/',        label: 'Home',    exact: true },
  { href: '/films',   label: 'Films' },
  { href: '/series',  label: 'Series' },
  { href: '/shorts',  label: 'Shorts' },
  { href: '/music',   label: 'Music' },
  { href: '/explore', label: 'Explore' },
]

const MORE_LINKS = [
  { href: '/about', label: 'About' },
  { href: '/team',  label: 'Team' },
]

export default function Navbar() {
  const router   = useRouter()
  const pathname = usePathname()

  const [scrolled,    setScrolled]    = useState(false)
  const [searchOpen,  setSearchOpen]  = useState(false)
  const [query,       setQuery]       = useState('')
  const [menuOpen,    setMenuOpen]    = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menu on route change
  useEffect(() => { setMenuOpen(false) }, [pathname])

  function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`)
      setSearchOpen(false)
      setQuery('')
    }
  }

  function isActive(href: string, exact?: boolean) {
    if (exact) return pathname === href
    return pathname === href || pathname.startsWith(href + '/')
  }

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? 'bg-[#0a0a0f]/98 backdrop-blur-xl border-b border-white/[0.06]'
          : 'bg-gradient-to-b from-black/80 via-black/30 to-transparent'
      }`}>
        <div className="flex items-center h-14 md:h-16 px-4 md:px-8 gap-4">

          {/* Logo */}
          <Link href="/" className="flex-shrink-0 flex items-center">
            <Image
              src="/jrf-logo.png"
              alt="JR Films India"
              width={120}
              height={76}
              className="h-8 md:h-9 w-auto object-contain"
              priority
            />
          </Link>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-0.5 ml-2">
            {NAV_LINKS.map(({ href, label, exact }) => (
              <Link
                key={href}
                href={href}
                className={`px-3 py-2 rounded-md text-[13px] font-medium transition-colors duration-150 ${
                  isActive(href, exact)
                    ? 'text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {label}
              </Link>
            ))}
            <span className="w-px h-4 bg-white/10 mx-1" />
            {MORE_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`px-3 py-2 rounded-md text-[13px] font-medium transition-colors duration-150 ${
                  isActive(href)
                    ? 'text-white'
                    : 'text-zinc-500 hover:text-white'
                }`}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Right: Search + Watchlist + CTA */}
          <div className="flex items-center gap-1.5 md:gap-2">

            {/* Search — desktop: expand inline; mobile: icon only */}
            <form onSubmit={handleSearch} className="flex items-center">
              {searchOpen ? (
                <div className="flex items-center bg-zinc-800/90 border border-white/10 rounded-lg px-3 py-1.5 gap-2">
                  <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-zinc-400 flex-shrink-0">
                    <path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z" clipRule="evenodd" />
                  </svg>
                  <input
                    autoFocus
                    value={query}
                    onChange={e => setQuery(e.target.value)}
                    onBlur={() => !query && setSearchOpen(false)}
                    onKeyDown={e => e.key === 'Escape' && setSearchOpen(false)}
                    placeholder="Search titles..."
                    className="bg-transparent text-white text-sm placeholder-zinc-500 outline-none w-40 md:w-52"
                  />
                  <button type="button" onClick={() => { setSearchOpen(false); setQuery('') }} className="text-zinc-500 hover:text-white">
                    <svg viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5">
                      <path d="M5.28 4.22a.75.75 0 00-1.06 1.06L6.94 8l-2.72 2.72a.75.75 0 101.06 1.06L8 9.06l2.72 2.72a.75.75 0 101.06-1.06L9.06 8l2.72-2.72a.75.75 0 00-1.06-1.06L8 6.94 5.28 4.22z" />
                    </svg>
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  aria-label="Search"
                  className="w-9 h-9 flex items-center justify-center text-zinc-400 hover:text-white rounded-lg hover:bg-white/8 transition-colors"
                >
                  <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                    <path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z" clipRule="evenodd" />
                  </svg>
                </button>
              )}
            </form>

            {/* My List — icon */}
            <Link
              href="/watchlist"
              aria-label="My List"
              className={`w-9 h-9 flex items-center justify-center rounded-lg transition-colors ${
                isActive('/watchlist') ? 'text-white bg-white/10' : 'text-zinc-400 hover:text-white hover:bg-white/8'
              }`}
            >
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.6} className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z" />
              </svg>
            </Link>

            {/* Work With Us CTA — desktop only */}
            <Link
              href="/start-a-project"
              className="hidden md:inline-flex items-center gap-1.5 bg-violet-600 hover:bg-violet-500 text-white text-[13px] font-semibold px-4 py-2 rounded-lg transition-colors duration-150 whitespace-nowrap"
            >
              Work With Us
            </Link>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
              className="md:hidden w-9 h-9 flex items-center justify-center text-zinc-400 hover:text-white rounded-lg hover:bg-white/8 transition-colors"
            >
              <div className="w-5 flex flex-col gap-[5px]">
                <span className={`block h-0.5 bg-current rounded-full transition-all duration-200 ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
                <span className={`block h-0.5 bg-current rounded-full transition-all duration-200 ${menuOpen ? 'opacity-0 w-0' : ''}`} />
                <span className={`block h-0.5 bg-current rounded-full transition-all duration-200 ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
              </div>
            </button>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        <div className={`md:hidden overflow-hidden transition-all duration-250 ${menuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="px-4 pb-4 pt-1 border-t border-white/[0.06]">
            {/* Search */}
            <form onSubmit={handleSearch} className="flex items-center gap-2 bg-zinc-800/60 rounded-lg px-3 py-2.5 mb-3">
              <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-zinc-500 flex-shrink-0">
                <path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z" clipRule="evenodd" />
              </svg>
              <input
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search titles..."
                className="bg-transparent text-white text-sm placeholder-zinc-500 outline-none flex-1"
              />
            </form>

            {/* Nav links */}
            <div className="space-y-0.5">
              {NAV_LINKS.map(({ href, label, exact }) => (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center justify-between py-2.5 px-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive(href, exact)
                      ? 'text-white bg-white/8'
                      : 'text-zinc-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {label}
                  {isActive(href, exact) && <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />}
                </Link>
              ))}
              <Link href="/watchlist" className="flex items-center py-2.5 px-2 rounded-lg text-sm text-zinc-400 hover:text-white hover:bg-white/5 transition-colors">
                My List
              </Link>
            </div>

            {/* About + Team */}
            <div className="mt-1 pt-2 border-t border-white/[0.06]">
              {MORE_LINKS.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center py-2.5 px-2 rounded-lg text-sm transition-colors ${
                    isActive(href) ? 'text-white bg-white/8' : 'text-zinc-500 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {label}
                </Link>
              ))}
            </div>

            {/* CTA */}
            <Link
              href="/start-a-project"
              className="mt-3 flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold py-3 rounded-lg transition-colors"
            >
              Work With Us
              <svg viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5">
                <path fillRule="evenodd" d="M6.22 4.22a.75.75 0 011.06 0l3.25 3.25a.75.75 0 010 1.06l-3.25 3.25a.75.75 0 01-1.06-1.06L9.19 8 6.22 5.03a.75.75 0 010-1.06z" clipRule="evenodd"/>
              </svg>
            </Link>
          </div>
        </div>
      </nav>
    </>
  )
}
