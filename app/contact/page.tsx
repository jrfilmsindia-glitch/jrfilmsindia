import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'Contact – JR Films India',
  description: 'Get in touch with JR Films India for film production, branded content, corporate videos and social media content.',
}

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#08060f] text-white">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-16 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(124,58,237,0.25),transparent)] pointer-events-none" />
        <p className="text-purple-400 text-xs font-bold tracking-[0.3em] uppercase mb-4">Get in Touch</p>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 bg-gradient-to-br from-white via-white to-purple-300 bg-clip-text text-transparent">
          Contact Us
        </h1>
        <p className="text-gray-400 text-base md:text-lg max-w-xl mx-auto">
          Have a project in mind? We'd love to hear from you.
        </p>
      </section>

      <section className="max-w-5xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

          {/* Contact details */}
          <div>
            <h2 className="text-white font-bold text-xl mb-6">JR Films India</h2>
            <p className="text-gray-400 text-sm leading-relaxed mb-8">
              Film & Content Production House. We create films, branded content, corporate videos, social media content and digital stories.
            </p>

            <div className="space-y-5">
              <ContactRow icon={
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              }>
                <a href="mailto:jrftunetalkies@gmail.com" className="text-purple-400 hover:text-purple-300 transition text-sm">
                  jrftunetalkies@gmail.com
                </a>
              </ContactRow>

              <ContactRow icon={
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              }>
                <span className="text-gray-400 text-sm">Mumbai, India</span>
              </ContactRow>
            </div>

            {/* Social links */}
            <div className="mt-8">
              <p className="text-gray-600 text-xs uppercase font-bold tracking-widest mb-4">Follow Us</p>
              <div className="flex gap-3">
                <SocialLink href="https://www.youtube.com/@JR_Films2023" label="YouTube" color="hover:bg-red-600/80">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                    <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </SocialLink>
                <SocialLink href="https://www.instagram.com/jrfilms_india" label="Instagram" color="hover:bg-gradient-to-br hover:from-purple-600 hover:to-pink-500">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                  </svg>
                </SocialLink>
                <SocialLink href="https://www.facebook.com/share/1G6cE8i68Z/" label="Facebook" color="hover:bg-blue-600/80">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </SocialLink>
              </div>
            </div>
          </div>

          {/* CTA card */}
          <div className="flex flex-col gap-5">
            <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-8 flex flex-col items-start">
              <p className="text-purple-400 text-xs font-bold tracking-[0.2em] uppercase mb-3">Start a Project</p>
              <h3 className="text-white font-bold text-xl mb-3">Ready to work together?</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Fill out our project inquiry form and tell us about what you need. We'll review your requirements and get back to you.
              </p>
              <Link
                href="/start-a-project"
                className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white font-bold px-6 py-3 rounded-xl transition text-sm shadow-lg shadow-purple-900/40 w-full justify-center"
              >
                Start a Project
                <svg viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4">
                  <path fillRule="evenodd" d="M6.22 4.22a.75.75 0 011.06 0l3.25 3.25a.75.75 0 010 1.06l-3.25 3.25a.75.75 0 01-1.06-1.06L9.19 8 6.22 5.03a.75.75 0 010-1.06z" clipRule="evenodd"/>
                </svg>
              </Link>
            </div>

            <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-8">
              <p className="text-purple-400 text-xs font-bold tracking-[0.2em] uppercase mb-3">Email Us</p>
              <h3 className="text-white font-bold text-xl mb-3">Have a quick question?</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                For general enquiries, collaborations or to just say hello.
              </p>
              <a
                href="mailto:jrftunetalkies@gmail.com"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 text-white font-semibold px-6 py-3 rounded-xl transition text-sm w-full justify-center"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                jrftunetalkies@gmail.com
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

function ContactRow({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 flex-shrink-0">{icon}</div>
      <div className="pt-2">{children}</div>
    </div>
  )
}

function SocialLink({ href, label, color, children }: { href: string; label: string; color: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      aria-label={label}
      className={`w-10 h-10 rounded-xl bg-white/5 ${color} flex items-center justify-center transition-all duration-150 group text-gray-400 group-hover:text-white`}
    >
      {children}
    </a>
  )
}
