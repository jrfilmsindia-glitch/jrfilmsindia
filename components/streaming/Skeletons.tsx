/**
 * Skeleton loading states for streaming UI.
 */

export function HeroSkeleton() {
  return (
    <div className="relative w-full h-[56vh] md:h-[70vh] lg:h-[76vh] overflow-hidden">
      <div className="skeleton absolute inset-0 rounded-none" />
      <div className="absolute bottom-0 left-0 right-0 p-4 md:p-10 pb-10 md:pb-14 space-y-3">
        <div className="skeleton h-3 w-20 rounded" />
        <div className="skeleton h-10 md:h-14 w-64 md:w-80 rounded" />
        <div className="skeleton h-3 w-80 md:w-96 rounded" />
        <div className="skeleton h-3 w-72 rounded" />
        <div className="flex gap-3 pt-2">
          <div className="skeleton h-11 w-28 rounded-lg" />
          <div className="skeleton h-11 w-28 rounded-lg" />
        </div>
      </div>
    </div>
  )
}

export function CardSkeleton({ variant = 'landscape' }: { variant?: 'landscape' | 'poster' | 'short' | 'music' }) {
  const configs: Record<string, { w: string; aspect: string }> = {
    landscape: { w: 'w-[240px] md:w-[280px]', aspect: 'aspect-video' },
    poster:    { w: 'w-[140px] md:w-[160px]', aspect: 'aspect-[2/3]' },
    short:     { w: 'w-[110px] md:w-[130px]', aspect: 'aspect-[9/16]' },
    music:     { w: 'w-[160px] md:w-[180px]', aspect: 'aspect-[4/3]' },
  }
  const { w, aspect } = configs[variant]
  return (
    <div className={`flex-shrink-0 ${w}`}>
      <div className={`${aspect} skeleton rounded-[4px]`} />
      {variant !== 'short' && (
        <div className="mt-2 space-y-1.5">
          <div className="skeleton h-3 w-4/5 rounded" />
          <div className="skeleton h-2.5 w-1/3 rounded" />
        </div>
      )}
    </div>
  )
}

export function RailSkeleton({ variant = 'landscape', count = 6 }: { variant?: 'landscape' | 'poster' | 'short' | 'music'; count?: number }) {
  return (
    <section className="py-2 md:py-3">
      <div className="px-4 md:px-10 mb-3">
        <div className="skeleton h-4 w-36 rounded" />
      </div>
      <div className="flex gap-2.5 overflow-hidden px-4 md:px-10">
        {Array.from({ length: count }).map((_, i) => (
          <CardSkeleton key={i} variant={variant} />
        ))}
      </div>
    </section>
  )
}

export function GridSkeleton({ count = 12 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i}>
          <div className="aspect-video skeleton rounded-[4px]" />
          <div className="mt-2 space-y-1.5">
            <div className="skeleton h-3 w-4/5 rounded" />
            <div className="skeleton h-2.5 w-1/3 rounded" />
          </div>
        </div>
      ))}
    </div>
  )
}

export function WatchPageSkeleton() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] pt-16">
      <div className="skeleton aspect-video md:aspect-[21/9] w-full" />
      <div className="px-4 md:px-10 py-6 space-y-4">
        <div className="skeleton h-3 w-20 rounded" />
        <div className="skeleton h-8 w-3/4 rounded" />
        <div className="skeleton h-4 w-full rounded" />
        <div className="skeleton h-4 w-4/5 rounded" />
      </div>
    </div>
  )
}
