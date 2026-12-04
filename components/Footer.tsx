import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="relative mt-16">
      <div className="section-divider-gold" />

      <div className="bg-gradient-to-b from-[#0d0d0d] to-black px-6 md:px-16 py-12 md:py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10 mb-10 md:mb-12">

            {/* Brand */}
            <div className="col-span-2 md:col-span-1">
              <div className="mb-4">
                <Image src="/jrf-logo.png" alt="JR Films India" width={130} height={82} className="h-10 w-auto object-contain" />
              </div>
              <p className="text-[#c9a84c]/70 text-xs font-semibold uppercase tracking-widest mb-2">
                Film · Production · Digital Media
              </p>
              <p className="text-zinc-600 text-sm leading-relaxed mb-5">
                Creating films, branded content, corporate videos and digital stories for brands, businesses and creators across India.
              </p>
              <div className="flex gap-3">
                <a href="https://www.youtube.com/@JR_Films2023" target="_blank" rel="noopener" aria-label="YouTube"
                  className="w-8 h-8 rounded-lg bg-white/5 hover:bg-red-600/80 flex items-center justify-center transition-all duration-150 group">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-zinc-500 group-hover:text-white">
                    <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </a>
                <a href="https://www.instagram.com/jrfilms_india" target="_blank" rel="noopener" aria-label="Instagram"
                  className="w-8 h-8 rounded-lg bg-white/5 hover:bg-gradient-to-br hover:from-purple-600 hover:to-pink-500 flex items-center justify-center transition-all duration-150 group">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-zinc-500 group-hover:text-white">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                  </svg>
                </a>
                <a href="https://www.facebook.com/justrealfilms/followers/" target="_blank" rel="noopener" aria-label="Facebook"
                  className="w-8 h-8 rounded-lg bg-white/5 hover:bg-blue-600/80 flex items-center justify-center transition-all duration-150 group">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-zinc-500 group-hover:text-white">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Collaborate */}
            <div>
              <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-4 opacity-50">Collaborate</h4>
              <ul className="space-y-2.5">
                {([
                  ['/brand-collaborations', 'Brand Collaborations'],
                  ['/brand-collaborations#enquiry', 'Partner With Us'],
                  ['/start-a-project', 'Start a Project'],
                  ['/services', 'Production Services'],
                  ['/explore', 'Our Work'],
                ] as [string, string][]).map(([href, label]) => (
                  <li key={href}>
                    <Link href={href} className="text-zinc-500 text-sm hover:text-[#c9a84c] transition-colors duration-150">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-4 opacity-50">Company</h4>
              <ul className="space-y-2.5">
                {([
                  ['/', 'Home'],
                  ['/about', 'About Us'],
                  ['/services', 'Production Services'],
                  ['/explore', 'Our Work'],
                  ['/team', 'Our Team'],
                  ['/contact', 'Contact'],
                ] as [string, string][]).map(([href, label]) => (
                  <li key={href}>
                    <Link href={href} className="text-zinc-500 text-sm hover:text-[#c9a84c] transition-colors duration-150">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-4 opacity-50">Contact</h4>
              <ul className="space-y-3 mb-6">
                <li>
                  <p className="text-zinc-500 text-xs font-semibold uppercase tracking-wider mb-1">Brand Partnerships</p>
                  <a href="mailto:jrftunetalkies@gmail.com" className="text-zinc-400 text-sm hover:text-[#c9a84c] transition-colors duration-150">
                    jrftunetalkies@gmail.com
                  </a>
                </li>
                <li>
                  <p className="text-zinc-500 text-xs font-semibold uppercase tracking-wider mb-1">Production Enquiries</p>
                  <a href="mailto:jrftunetalkies@gmail.com" className="text-zinc-400 text-sm hover:text-[#c9a84c] transition-colors duration-150">
                    jrftunetalkies@gmail.com
                  </a>
                </li>
                <li>
                  <p className="text-zinc-500 text-xs font-semibold uppercase tracking-wider mb-1">Phone / WhatsApp</p>
                  <a href="tel:+918329270539" className="text-zinc-400 text-sm hover:text-[#c9a84c] transition-colors duration-150">
                    +91 83292 70539
                  </a>
                </li>
                <li className="text-zinc-600 text-sm">Mumbai, India</li>
              </ul>
              <Link
                href="/brand-collaborations#enquiry"
                className="inline-flex items-center gap-1.5 btn-gold px-4 py-2.5 rounded-lg text-xs font-bold shadow-lg shadow-yellow-900/20"
              >
                Partner With Us →
              </Link>
              <ul className="space-y-2 mt-5">
                {([['privacy-policy', 'Privacy Policy'], ['terms-of-use', 'Terms of Use']] as [string, string][]).map(([href, label]) => (
                  <li key={href}>
                    <Link href={`/${href}`} className="text-zinc-700 text-xs hover:text-zinc-400 transition-colors">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-white/5 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="text-zinc-700 text-xs">© 2026 JR Films India. All rights reserved.</p>
            <p className="text-zinc-700 text-xs flex items-center gap-1.5">
              Film Production · Digital Media · Brand Collaborations · Made with <span className="text-red-600">♥</span> in India
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
