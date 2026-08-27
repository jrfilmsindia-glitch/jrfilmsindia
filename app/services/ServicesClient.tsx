'use client'
/**
 * ServicesClient — animated editorial numbered service list.
 * Same visual language as WhatWeDo on the homepage.
 * Desktop: hover reveals description. Mobile: always visible.
 */
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { gsap, ScrollTrigger } from '@/lib/gsap'

interface Service {
  name: string
  description: string
  icon?: string
}

export default function ServicesClient({ services }: { services: Service[] }) {
  const sectionRef = useRef<HTMLElement>(null)
  const listRef    = useRef<HTMLUListElement>(null)
  const [active, setActive] = useState<number | null>(null)

  useEffect(() => {
    const list = listRef.current
    if (!list) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      gsap.set(Array.from(list.children), { opacity: 1, y: 0 })
      return
    }

    gsap.set(Array.from(list.children), { opacity: 0, y: 24 })

    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 80%',
      onEnter: () => {
        gsap.to(Array.from(list.children), {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          stagger: 0.035,
        })
      },
    })

    return () => ScrollTrigger.getAll().forEach(st => st.trigger === sectionRef.current && st.kill())
  }, [])

  return (
    <section ref={sectionRef} className="py-8 md:py-12 px-6 md:px-12 lg:px-20 bg-[#080610]">
      <div className="max-w-6xl mx-auto">
        <ul ref={listRef} className="divide-y divide-white/[0.05]">
          {services.map((svc, i) => {
            const num = String(i + 1).padStart(2, '0')
            return (
              <li
                key={svc.name}
                className="group relative"
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
              >
                <div className="flex items-baseline gap-4 md:gap-8 py-5 md:py-6">
                  {/* Number */}
                  <span className="text-gray-700 text-xs font-mono tracking-wider flex-shrink-0 w-6 group-hover:text-purple-500 transition-colors duration-200">
                    {num}
                  </span>

                  {/* Service name */}
                  <span className={`text-lg md:text-2xl lg:text-3xl font-bold tracking-tight transition-colors duration-200 flex-shrink-0 ${
                    active === i ? 'text-white' : 'text-gray-300 group-hover:text-white'
                  }`}>
                    {svc.name}
                  </span>

                  {/* Description — desktop reveal on hover */}
                  <span className={`
                    hidden md:block text-gray-500 text-sm leading-relaxed ml-auto max-w-md text-right transition-all duration-300
                    ${active === i ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2'}
                  `}>
                    {svc.description}
                  </span>

                  {/* Arrow — desktop */}
                  <span className={`flex-shrink-0 text-purple-500 transition-all duration-200 hidden md:block ${
                    active === i ? 'opacity-100' : 'opacity-0'
                  }`}>
                    <svg viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4">
                      <path fillRule="evenodd" d="M6.22 4.22a.75.75 0 011.06 0l3.25 3.25a.75.75 0 010 1.06l-3.25 3.25a.75.75 0 01-1.06-1.06L9.19 8 6.22 5.03a.75.75 0 010-1.06z" clipRule="evenodd"/>
                    </svg>
                  </span>
                </div>

                {/* Description — mobile, always visible */}
                <p className="md:hidden text-gray-500 text-sm pb-4 leading-relaxed pl-10">
                  {svc.description}
                </p>

                {/* Hover underline sweep */}
                <div className={`absolute bottom-0 left-0 h-px bg-purple-500/40 transition-all duration-300 ${
                  active === i ? 'w-full' : 'w-0'
                }`} />
              </li>
            )
          })}
        </ul>

        {/* CTA below list */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            Don&apos;t see exactly what you need?{' '}
            <span className="text-gray-400">We&apos;re flexible — tell us what you have in mind.</span>
          </p>
          <Link
            href="/start-a-project"
            className="flex-shrink-0 inline-flex items-center gap-2 text-purple-400 hover:text-white text-sm font-semibold transition-colors duration-200"
          >
            Discuss your project →
          </Link>
        </div>
      </div>
    </section>
  )
}
