'use client'
import { useReveal, useRevealChildren } from '@/hooks/useReveal'

const STAGES = [
  { label: 'Concept',         icon: '💡', desc: 'Idea & brief' },
  { label: 'Script',          icon: '✍️', desc: 'Story & scripting' },
  { label: 'Pre-Production',  icon: '🎬', desc: 'Plan & prepare' },
  { label: 'Production',      icon: '🎥', desc: 'Shoot' },
  { label: 'Post-Production', icon: '🎞️', desc: 'Edit & grade' },
  { label: 'Delivery',        icon: '🚀', desc: 'Final output' },
]

export default function ProductionTimeline() {
  const headerRef  = useReveal<HTMLDivElement>()
  const lineRef    = useReveal<HTMLDivElement>({ threshold: 0.3 })
  const stagesRef  = useRevealChildren<HTMLDivElement>({ threshold: 0.1 })
  const mobileRef  = useRevealChildren<HTMLDivElement>({ threshold: 0.05 })

  return (
    <section className="py-24 md:py-36 px-6 md:px-12 lg:px-20 bg-[#060510] overflow-hidden">
      <div className="max-w-6xl mx-auto">

        <div ref={headerRef} className="reveal-up mb-14 md:mb-20">
          <p className="text-label text-purple-400 mb-3">Our Process</p>
          <h2 className="text-cinematic text-white text-fluid-xl">
            Concept<br className="hidden md:block" />
            <span className="text-gradient-purple"> to Screen.</span>
          </h2>
        </div>

        {/* Desktop horizontal */}
        <div className="hidden md:block relative">
          <div className="absolute top-8 left-0 right-0 h-px bg-white/[0.07]" />
          {/* CSS-animated fill line */}
          <div ref={lineRef} className="timeline-line absolute top-8 left-0 right-0 h-px bg-gradient-to-r from-purple-500 to-pink-500" />

          <div ref={stagesRef} className="reveal-stagger relative grid grid-cols-6 gap-4">
            {STAGES.map((stage) => (
              <div key={stage.label} className="flex flex-col items-center text-center">
                <div className="w-4 h-4 rounded-full bg-[#060510] border-2 border-purple-500 mb-5 relative z-10 flex-shrink-0" />
                <div className="text-2xl mb-2">{stage.icon}</div>
                <p className="text-white text-sm font-bold mb-1">{stage.label}</p>
                <p className="text-gray-600 text-xs leading-relaxed">{stage.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile vertical */}
        <div className="md:hidden relative pl-8">
          <div className="absolute left-3 top-2 bottom-2 w-px bg-white/10" />
          <div ref={mobileRef} className="reveal-stagger space-y-8">
            {STAGES.map((stage) => (
              <div key={stage.label} className="flex items-start gap-5 relative">
                <div className="absolute -left-5 top-1 w-3 h-3 rounded-full bg-purple-500 border-2 border-[#060510] z-10" />
                <div>
                  <div className="text-xl mb-1">{stage.icon}</div>
                  <p className="text-white text-sm font-bold">{stage.label}</p>
                  <p className="text-gray-600 text-xs">{stage.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
