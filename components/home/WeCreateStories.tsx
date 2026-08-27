'use client'
import { useReveal, useRevealChildren } from '@/hooks/useReveal'

const WORDS = ['FILM', 'BRAND', 'DIGITAL', 'SOCIAL', 'MUSIC']

export default function WeCreateStories() {
  const headlineRef = useReveal<HTMLDivElement>({ rootMargin: '0px 0px -80px 0px' })
  const wordsRef    = useRevealChildren<HTMLDivElement>({ rootMargin: '0px 0px -60px 0px' })
  const bodyRef     = useReveal<HTMLParagraphElement>({ rootMargin: '0px 0px -40px 0px' })

  return (
    <section className="relative bg-[#060510] py-28 md:py-40 px-6 md:px-12 lg:px-20 overflow-hidden">
      <div className="absolute left-12 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-purple-500/20 to-transparent hidden md:block" />

      <div className="max-w-6xl mx-auto">
        <p className="text-label text-purple-400 mb-10 md:mb-14">What We Do</p>

        <div ref={headlineRef} className="reveal-up mb-12 md:mb-16">
          <h2 className="text-cinematic text-white text-fluid-2xl leading-[0.9]">
            We Create<br />
            <span className="text-gradient-purple">Stories.</span>
          </h2>
        </div>

        <div ref={wordsRef} className="reveal-stagger flex flex-wrap gap-4 md:gap-6 items-center">
          {WORDS.map((word, i) => (
            <span key={word} className="flex items-center gap-4 md:gap-6">
              <span className="text-white text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight hover:text-gradient-purple transition-all duration-300 cursor-default">
                {word}
              </span>
              {i < WORDS.length - 1 && (
                <span className="w-1.5 h-1.5 rounded-full bg-purple-500/50 flex-shrink-0 hidden sm:block" />
              )}
            </span>
          ))}
        </div>

        <p ref={bodyRef} className="reveal-up text-gray-500 text-sm md:text-base mt-10 md:mt-14 max-w-xl leading-relaxed">
          From concept to final delivery — we handle every stage of production
          for brands, businesses and creators who want content that works.
        </p>
      </div>
    </section>
  )
}
