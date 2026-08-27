'use client'
import { useReveal, useRevealChildren } from '@/hooks/useReveal'
import { useState } from 'react'
import Link from 'next/link'

const SERVICES = [
  { num: '01', title: 'Film Production',       desc: 'Concept to screen — narrative films, brand films, documentary.' },
  { num: '02', title: 'Brand Films',            desc: 'Cinematic stories that make your brand unforgettable.' },
  { num: '03', title: 'Corporate Content',      desc: 'Professional video for pitches, events and internal comms.' },
  { num: '04', title: 'Social Media Content',   desc: 'Platform-native content engineered for engagement.' },
  { num: '05', title: 'Reels & Short-Form',     desc: 'Vertical-first storytelling for Instagram and YouTube Shorts.' },
  { num: '06', title: 'Music Videos',           desc: 'Cinematic visuals that bring your music to life.' },
  { num: '07', title: 'Product Videos',         desc: 'Showcase your product at its absolute best.' },
  { num: '08', title: 'YouTube Content',        desc: 'Long-form video strategy and production for growing channels.' },
  { num: '09', title: 'Cinematography',         desc: 'Expert camera work — lighting, framing, movement.' },
  { num: '10', title: 'Direction',              desc: 'Creative vision from script to final cut.' },
  { num: '11', title: 'Editing & Post',         desc: 'Colour grading, sound design, VFX and finishing.' },
  { num: '12', title: 'End-to-End Production',  desc: 'One team. Every stage. Zero compromise.' },
]

export default function WhatWeDo() {
  const headerRef = useReveal<HTMLDivElement>()
  const listRef   = useRevealChildren<HTMLUListElement>({ threshold: 0.05 })
  const [active, setActive] = useState<number | null>(null)

  return (
    <section className="py-24 md:py-36 bg-[#0a0710] px-6 md:px-12 lg:px-20">
      <div className="max-w-6xl mx-auto">
        <div ref={headerRef} className="reveal-up mb-12 md:mb-16">
          <p className="text-label text-purple-400 mb-3">Services</p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="text-cinematic text-white text-fluid-xl">What We Do</h2>
            <Link href="/services" className="text-gray-500 hover:text-white text-sm font-semibold transition-colors flex items-center gap-1.5">
              All services
              <svg viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5">
                <path fillRule="evenodd" d="M6.22 4.22a.75.75 0 011.06 0l3.25 3.25a.75.75 0 010 1.06l-3.25 3.25a.75.75 0 01-1.06-1.06L9.19 8 6.22 5.03a.75.75 0 010-1.06z" clipRule="evenodd"/>
              </svg>
            </Link>
          </div>
        </div>

        <ul ref={listRef} className="reveal-stagger divide-y divide-white/[0.06]">
          {SERVICES.map((svc, i) => (
            <li key={svc.num} className="group relative"
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
            >
              <div className="flex items-baseline gap-4 md:gap-8 py-5 md:py-6 cursor-default">
                <span className="text-gray-700 text-xs font-mono tracking-wider flex-shrink-0 w-6 group-hover:text-purple-500 transition-colors duration-200">
                  {svc.num}
                </span>
                <span className={`text-lg md:text-2xl lg:text-3xl font-bold tracking-tight transition-colors duration-200 ${
                  active === i ? 'text-white' : 'text-gray-300 group-hover:text-white'
                }`}>
                  {svc.title}
                </span>
                <span className={`hidden md:block text-gray-500 text-sm leading-relaxed ml-auto max-w-xs text-right transition-all duration-300 ${
                  active === i ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2'
                }`}>
                  {svc.desc}
                </span>
                <span className={`flex-shrink-0 text-purple-500 hidden md:block transition-opacity duration-200 ${active === i ? 'opacity-100' : 'opacity-0'}`}>
                  <svg viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4">
                    <path fillRule="evenodd" d="M6.22 4.22a.75.75 0 011.06 0l3.25 3.25a.75.75 0 010 1.06l-3.25 3.25a.75.75 0 01-1.06-1.06L9.19 8 6.22 5.03a.75.75 0 010-1.06z" clipRule="evenodd"/>
                  </svg>
                </span>
              </div>
              <p className="md:hidden text-gray-500 text-sm pb-4 leading-relaxed pl-10">{svc.desc}</p>
              <div className={`absolute bottom-0 left-0 h-px bg-purple-500/40 transition-all duration-300 ${active === i ? 'w-full' : 'w-0'}`} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
