'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'

export default function Navbar() {
  const router = useRouter()
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`)
      setSearchOpen(false)
      setMenuOpen(false)
      setQuery('')
    }
  }

  const mainLinks = [
    { href: '/our-work', label: 'Our Work' },
    { href: '/services', label: 'Services' },
    { href: '/series', label: 'Series' },
    { href: '/shorts', label: 'Shorts' },
    { href: '/about', label: 'About' },
    { href: '/team', label: 'Team' },
    { href: '/contact', label: 'Contact' },
  ]

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/')

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled
        ? 'bg-black/90 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-black/50'
        : 'bg-gradient-to-b from-black/90 via-black/50 to-transparent'
    }`}>
      <div className="px-5 md:px-10 py-3 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 flex-shrink-0">
          <Image src="/jrf-logo.png" alt="JR Films India" width={140} height={89} className="h-9 w-auto object-contain" priority />
        </Link>

        {/* Desktop nav links */}
        <div className="hidden lg:flex items-center gap-0.5 flex-1">
          {mainLinks.map(l => (
            <Link
              key={l.href}
              href={l.href}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
                isActive(l.href)
                  ? 'text-white bg-white/10'
                  : 'text-gray-400 hover:text-white hover:bg-white/8'
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* Right side */}
        <div className="hidden lg:flex items-center gap-2 flex-shrink-0">
          {/* Search */}
          <form
            onSubmit={handleSearch}
            className={`flex items-center transition-all duration-300 overflow-hidden rounded-full border ${
              searchOpen
                ? 'bg-white/10 border-white/20 px-4 py-1.5 w-48'
                : 'bg-transparent border-transparent w-9'
            }`}
          >
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="text-gray-400 hover:text-white flex-shrink-0 w-5 h-5 flex items-center justify-center"
            >
              <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                <path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z" clipRule="evenodd" />
              </svg>
            </button>
            {searchOpen && (
              <input
                autoFocus
                value={query}
                onChange={e => setQuery(e.target.value)}
                onBlur={() => !query && setSearchOpen(false)}
                placeholder="Search..."
                className="bg-transparent text-white text-sm placeholder-gray-400 outline-none ml-2 w-full"
              />
            )}
          </form>

          {/* START A PROJECT CTA */}
          <Link
            href="/start-a-project"
            className="inline-flex items-center gap-1.5 bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-all duration-150 shadow-lg shadow-purple-900/30 whitespace-nowrap"
          >
            Start a Project
            <svg viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5">
              <path fillRule="evenodd" d="M6.22 4.22a.75.75 0 011.06 0l3.25 3.25a.75.75 0 010 1.06l-3.25 3.25a.75.75 0 01-1.06-1.06L9.19 8 6.22 5.03a.75.75 0 010-1.06z" clipRule="evenodd"/>
            </svg>
          </Link>
        </div>

        {/* Mobile right: CTA + hamburger */}
        <div className="lg:hidden flex items-center gap-2">
          <Link
            href="/start-a-project"
            className="inline-flex items-center bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold px-3 py-2 rounded-lg transition whitespace-nowrap"
          >
            Start a Project
          </Link>
          <button
            className="text-white p-1.5 rounded-lg hover:bg-white/10 transition"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            <div className="w-5 h-4 flex flex-col justify-between">
              <span className={`block h-0.5 bg-white rounded transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
              <span className={`block h-0.5 bg-white rounded transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`block h-0.5 bg-white rounded transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[9px]' : ''}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`lg:hidden transition-all duration-300 overflow-hidden ${menuOpen ? 'max-h-[500px]' : 'max-h-0'}`}>
        <div className="px-5 pb-5 bg-black/98 backdrop-blur-xl border-t border-white/5">
          <form onSubmit={handleSearch} className="flex items-center bg-white/10 rounded-xl px-4 py-2.5 mt-4 mb-3">
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-gray-400 flex-shrink-0">
              <path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z" clipRule="evenodd" />
            </svg>
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search videos..."
              className="bg-transparent text-white text-sm placeholder-gray-400 outline-none ml-3 w-full"
            />
          </form>
          {mainLinks.map(l => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className={`flex items-center py-3 border-b border-white/5 text-sm font-medium transition ${
                isActive(l.href) ? 'text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              {l.label}
              {isActive(l.href) && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-purple-400" />}
            </Link>
          ))}
          {/* Extra links */}
          <Link href="/browse" onClick={() => setMenuOpen(false)} className="flex items-center py-3 border-b border-white/5 text-sm text-gray-500 hover:text-white transition">Browse All</Link>
          <Link href="/watchlist" onClick={() => setMenuOpen(false)} className="flex items-center py-3 text-sm text-gray-500 hover:text-white transition">Watchlist</Link>
        </div>
      </div>
    </nav>
  )
}
