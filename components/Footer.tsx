import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="relative mt-16">
      <div className="h-px bg-gradient-to-r from-transparent via-purple-500/40 to-transparent" />

      <div className="bg-gradient-to-b from-[#0d0a14] to-black px-5 md:px-16 py-10 md:py-14">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 mb-8 md:mb-10">

            {/* Brand */}
            <div className="col-span-2 md:col-span-1">
              <div className="mb-4">
                <Image src="/jrf-logo.png" alt="JR Films India" width={120} height={76} className="h-10 w-auto object-contain" />
              </div>
              <p className="text-purple-400/70 text-xs font-semibold uppercase tracking-widest mb-2">Film & Content Production House</p>
              <p className="text-gray-600 text-sm leading-relaxed mb-5">
                Creating films, branded content, corporate videos and digital stories for brands, businesses and creators.
              </p>
              <div className="flex gap-3">
                <a href="https://www.youtube.com/@JR_Films2023" target="_blank" rel="noopener" aria-label="YouTube" className="w-8 h-8 rounded-lg bg-white/5 hover:bg-red-600/80 flex items-center justify-center transition-all duration-150 group">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-gray-500 group-hover:text-white">
                    <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </a>
                <a href="https://www.instagram.com/jrfilms_india" target="_blank" rel="noopener" aria-label="Instagram" className="w-8 h-8 rounded-lg bg-white/5 hover:bg-gradient-to-br hover:from-purple-600 hover:to-pink-500 flex items-center justify-center transition-all duration-150 group">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-gray-500 group-hover:text-white">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                  </svg>
                </a>
                <a href="https://www.facebook.com/share/1G6cE8i68Z/" target="_blank" rel="noopener" aria-label="Facebook" className="w-8 h-8 rounded-lg bg-white/5 hover:bg-blue-600/80 flex items-center justify-center transition-all duration-150 group">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-gray-500 group-hover:text-white">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Production */}
            <div>
              <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-4 opacity-60">Production</h4>
              <ul className="space-y-2.5">
                {([
                  ['/start-a-project', 'Start a Project'],
                  ['/services', 'Our Services'],
                  ['/our-work', 'Our Work'],
                  ['/about', 'About Us'],
                  ['/team', 'Our Team'],
                  ['/contact', 'Contact'],
                ] as [string, string][]).map(([href, label]) => (
                  <li key={href}>
                    <Link href={href} className="text-gray-500 text-sm hover:text-purple-400 transition-colors duration-150">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Content */}
            <div>
              <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-4 opacity-60">Content</h4>
              <ul className="space-y-2.5">
                {([
                  ['/', 'Home'],
                  ['/browse', 'Browse All'],
                  ['/series', 'Series'],
                  ['/shorts', 'Shorts'],
                  ['/watchlist', 'Watchlist'],
                ] as [string, string][]).map(([href, label]) => (
                  <li key={href}>
                    <Link href={href} className="text-gray-500 text-sm hover:text-purple-400 transition-colors duration-150">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-4 opacity-60">Contact</h4>
              <ul className="space-y-2.5 mb-5">
                <li>
                  <a href="mailto:jrftunetalkies@gmail.com" className="text-gray-500 text-sm hover:text-purple-400 transition-colors duration-150 flex items-center gap-2">
                    <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                    jrftunetalkies@gmail.com
                  </a>
                </li>
                <li className="text-gray-600 text-sm flex items-center gap-2">
                  <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                  Mumbai, India
                </li>
              </ul>
              <Link
                href="/start-a-project"
                className="inline-flex items-center gap-1.5 bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold px-4 py-2.5 rounded-lg transition"
              >
                Start a Project →
              </Link>
              <ul className="space-y-2 mt-5">
                {([['privacy-policy', 'Privacy Policy'], ['terms-of-use', 'Terms of Use']] as [string, string][]).map(([href, label]) => (
                  <li key={href}>
                    <Link href={`/${href}`} className="text-gray-600 text-xs hover:text-gray-400 transition-colors">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-white/5 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="text-gray-700 text-xs">© 2026 JR Films India. All rights reserved.</p>
            <p className="text-gray-700 text-xs flex items-center gap-1.5">
              Film & Content Production House · Made with <span className="text-red-600">♥</span> in India
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
