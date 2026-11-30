'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'

const NAV_LINKS = [
  { href: '/',                      label: 'Home',                 exact: true },
  { href: '/about',                 label: 'About Us' },
  { href: '/brand-collaborations',  label: 'Brand Collaborations' },
  { href: '/services',              label: 'Production Services' },
  { href: '/our-work',              label: 'Our Work' },
  { href: '/contact',               label: 'Contact' },
]

export default function Navbar() {
  const pathname = usePathname()
  const [scrolled,  setScrolled]  = useState(false)
  const [menuOpen,  setMenuOpen]  = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [pathname])

  function isActive(href: string, exact?: boolean) {
    if (exact) return pathname === href
    return pathname === href || pathname.startsWith(href + '/')
  }

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? 'bg-[#0d0d0d]/98 backdrop-blur-xl border-b border-white/[0.06]'
          : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent'
      }`}>
        <div className="flex items-center h-16 md:h-18 px-5 md:px-10 gap-6">

          {/* Logo */}
          <Link href="/" className="flex-shrink-0 flex items-center">
            <Image
              src="/jrf-logo.png"
              alt="JR Films India"
              width={130}
              height={82}
              className="h-9 md:h-10 w-auto object-contain"
              priority
            />
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-0.5 ml-2">
            {NAV_LINKS.map(({ href, label, exact }) => (
              <Link
                key={href}
                href={href}
                className={`px-3 py-2 rounded-md text-[13px] font-medium transition-colors duration-150 whitespace-nowrap ${
                  isActive(href, exact)
                    ? 'text-[#c9a84c]'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Partner With Us CTA */}
          <Link
            href="/brand-collaborations"
            className="hidden md:inline-flex items-center gap-2 btn-gold px-5 py-2.5 rounded-lg text-[13px] shadow-lg shadow-yellow-900/20 whitespace-nowrap"
          >
            Partner With Us
          </Link>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
            className="lg:hidden w-9 h-9 flex items-center justify-center text-zinc-400 hover:text-white rounded-lg hover:bg-white/8 transition-colors"
          >
            <div className="w-5 flex flex-col gap-[5px]">
              <span className={`block h-0.5 bg-current rounded-full transition-all duration-200 ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
              <span className={`block h-0.5 bg-current rounded-full transition-all duration-200 ${menuOpen ? 'opacity-0 w-0' : ''}`} />
              <span className={`block h-0.5 bg-current rounded-full transition-all duration-200 ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
            </div>
          </button>
        </div>

        {/* Mobile menu */}
        <div className={`lg:hidden overflow-hidden transition-all duration-250 ${menuOpen ? 'max-h-[520px] opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="px-5 pb-5 pt-1 border-t border-white/[0.06]">
            <div className="space-y-0.5">
              {NAV_LINKS.map(({ href, label, exact }) => (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center justify-between py-3 px-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive(href, exact)
                      ? 'text-[#c9a84c] bg-[#c9a84c]/8'
                      : 'text-zinc-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {label}
                  {isActive(href, exact) && <span className="w-1.5 h-1.5 rounded-full bg-[#c9a84c]" />}
                </Link>
              ))}
            </div>

            <Link
              href="/brand-collaborations"
              className="mt-4 flex items-center justify-center gap-2 btn-gold py-3 rounded-xl text-sm font-bold shadow-lg shadow-yellow-900/20"
            >
              Partner With Us →
            </Link>
          </div>
        </div>
      </nav>
    </>
  )
}
