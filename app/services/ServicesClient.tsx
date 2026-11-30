'use client'
import { useRevealChildren } from '@/hooks/useReveal'
import { useState } from 'react'
import Link from 'next/link'

interface Service {
  name: string
  description: string
  icon?: string
}

export default function ServicesClient({ services }: { services: Service[] }) {
  const listRef = useRevealChildren<HTMLUListElement>({ threshold: 0.03 })
  const [active, setActive] = useState<number | null>(null)

  return (
    <section className="py-12 md:py-16 px-6 md:px-12 lg:px-20 bg-[#111111]">
      <div className="max-w-6xl mx-auto">
        <ul ref={listRef} className="reveal-stagger divide-y divide-white/[0.06]">
          {services.map((svc, i) => {
            const num = String(i + 1).padStart(2, '0')
            return (
              <li key={svc.name} className="group relative"
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
              >
                <div className="flex items-baseline gap-4 md:gap-8 py-5 md:py-7">
                  <span className="text-zinc-600 text-xs font-mono tracking-wider flex-shrink-0 w-8 group-hover:text-[#c9a84c] transition-colors duration-200">
                    {num}
                  </span>
                  <span className={`text-lg md:text-2xl lg:text-3xl font-bold tracking-tight transition-colors duration-200 flex-shrink-0 ${
                    active === i ? 'text-[#c9a84c]' : 'text-zinc-300 group-hover:text-white'
                  }`}>
                    {svc.name}
                  </span>
                  <span className={`hidden md:block text-zinc-400 text-sm leading-relaxed ml-auto max-w-md text-right transition-all duration-300 ${
                    active === i ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2'
                  }`}>
                    {svc.description}
                  </span>
                  <span className={`flex-shrink-0 text-[#c9a84c] hidden md:block transition-opacity duration-200 ${active === i ? 'opacity-100' : 'opacity-0'}`}>
                    <svg viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4">
                      <path fillRule="evenodd" d="M6.22 4.22a.75.75 0 011.06 0l3.25 3.25a.75.75 0 010 1.06l-3.25 3.25a.75.75 0 01-1.06-1.06L9.19 8 6.22 5.03a.75.75 0 010-1.06z" clipRule="evenodd"/>
                    </svg>
                  </span>
                </div>
                <p className="md:hidden text-zinc-400 text-sm pb-4 leading-relaxed pl-12">{svc.description}</p>
                <div className={`absolute bottom-0 left-0 h-px bg-[#c9a84c]/50 transition-all duration-300 ${active === i ? 'w-full' : 'w-0'}`} />
              </li>
            )
          })}
        </ul>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-zinc-500 text-sm">
            Have a unique brief or multi-format requirement?{' '}
            <span className="text-zinc-400">We produce across formats — let&apos;s discuss.</span>
          </p>
          <Link href="/start-a-project" className="flex-shrink-0 inline-flex items-center gap-2 text-[#c9a84c] hover:text-[#e2c07a] text-sm font-semibold transition-colors duration-200">
            Discuss your project →
          </Link>
        </div>
      </div>
    </section>
  )
}
