import Image from 'next/image'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Our Team | JR Films India',
  description: 'Meet the visionary filmmakers, performers, and creative minds driving JR Films India.',
}

const team = [
  {
    name: 'Dhiraj Adik',
    role: 'Founder & Visionary',
    image: '/team-dhiraj.jpg',
    instagram: 'https://www.instagram.com/adik_dheeraj',
    handle: '@adik_dheeraj',
    bio: [
      'Dhiraj Adik is the founder and creative driving force behind JR Films India. With a relentless commitment to authentic regional storytelling, he has steered the company into a recognized production house and digital media brand.',
      'His leadership combines creative intuition with commercial precision — identifying stories that resonate with millions while creating robust digital distribution pipelines across YouTube and social platforms.',
      'Dhiraj oversees creative direction, production scale, and brand partnerships, constantly elevating the cinematic benchmark for vernacular entertainment.',
    ],
  },
  {
    name: 'Ashwini Bhande',
    role: 'Core Pillar & Lead Artist',
    image: '/team-ashwini.jpg',
    instagram: 'https://www.instagram.com/ashwinibhande_official',
    handle: '@ashwinibhande_official',
    bio: [
      'Ashwini Bhande is one of JR Films India’s strongest artistic pillars. An exceptional screen performer with natural emotive power, she brings authenticity and life to every character she portrays.',
      'Beyond her on-screen presence, Ashwini plays a pivotal role in shaping creative treatments, character dynamics, and maintaining the highest performance standards across our productions.',
      'Her deep connection with Marathi and Hindi audiences has helped build an intensely loyal fan community across our social and video channels.',
    ],
  },
]

export default function TeamPage() {
  return (
    <main className="min-h-screen bg-[#0d0d0d] text-white">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-44 md:pb-28 px-6 text-center overflow-hidden bg-[#0d0d0d]">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] rounded-full bg-[#c9a84c]/5 blur-[120px] pointer-events-none" />

        <div className="max-w-4xl mx-auto relative z-10">
          <p className="text-label text-[#c9a84c] mb-6 flex items-center justify-center gap-3">
            <span className="w-8 h-px bg-[#c9a84c]" />
            Creative Leadership
            <span className="w-8 h-px bg-[#c9a84c]" />
          </p>
          <h1 className="text-cinematic text-white text-fluid-2xl mb-8 leading-[0.98]">
            The Creative Minds<br />
            <span className="text-gold-gradient">Behind the Screen.</span>
          </h1>
          <p className="text-zinc-400 text-base md:text-xl max-w-xl mx-auto leading-relaxed">
            The visionary directors, performers, and storytellers shaping the future of JR Films India.
          </p>
        </div>

        <div className="section-divider-gold absolute bottom-0 inset-x-0" />
      </section>

      {/* Team members */}
      <section className="max-w-5xl mx-auto px-6 py-20 space-y-24">
        {team.map((member, i) => (
          <div
            key={member.name}
            className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 items-center`}
          >
            {/* Photo */}
            <div className="flex-shrink-0 w-72 md:w-84">
              <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden ring-1 ring-[#c9a84c]/30 shadow-2xl shadow-yellow-900/10">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover object-top"
                  sizes="350px"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>
            </div>

            {/* Info */}
            <div className="flex-1">
              <p className="text-label text-[#c9a84c] mb-2">{member.role}</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-3">{member.name}</h2>

              {member.instagram && (
                <a
                  href={member.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mb-6 text-sm font-semibold text-pink-400 hover:text-pink-300 transition-colors"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                  </svg>
                  {member.handle}
                </a>
              )}

              <div className="space-y-4 text-zinc-300 text-sm md:text-base leading-relaxed">
                {member.bio.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#111111] relative text-center">
        <div className="section-divider-gold absolute top-0 inset-x-0" />
        <div className="max-w-2xl mx-auto px-6">
          <p className="text-label text-[#c9a84c] mb-4">Collaborate With Our Creative Leads</p>
          <h2 className="text-cinematic text-white text-3xl md:text-4xl mb-6">
            Partner With Our Team
          </h2>
          <p className="text-zinc-400 text-sm md:text-base mb-8 leading-relaxed">
            Connect directly with JR Films India for brand integrations, co-productions, or creative direction inquiries.
          </p>
          <Link
            href="/brand-collaborations"
            className="btn-gold px-8 py-3.5 rounded-xl font-bold text-sm shadow-xl shadow-yellow-900/20 inline-flex items-center gap-2"
          >
            Partner With Us
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
