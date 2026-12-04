import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'JR Films India — Stories That Connect. Brands That Grow.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #0a0010 0%, #0d0020 40%, #05000f 100%)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Background glow */}
        <div
          style={{
            position: 'absolute',
            top: -100,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 700,
            height: 700,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(150,80,255,0.25) 0%, rgba(100,40,200,0.1) 50%, transparent 70%)',
          }}
        />
        {/* Logo image */}
        <img
          src="https://www.jrfilmsindia.com/jrf-brand-logo.jpg"
          width={220}
          height={140}
          style={{ objectFit: 'contain', marginBottom: 8 }}
        />
        {/* Label */}
        <div
          style={{
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: 4,
            textTransform: 'uppercase',
            color: '#c9a84c',
            marginBottom: 16,
          }}
        >
          FILM PRODUCTION · DIGITAL MEDIA · BRAND COLLABORATIONS
        </div>
        {/* Divider */}
        <div style={{ width: 60, height: 1, background: '#c9a84c', opacity: 0.6, marginBottom: 20 }} />
        {/* Tagline */}
        <div
          style={{
            fontSize: 32,
            color: 'rgba(255,255,255,0.7)',
            letterSpacing: 1,
            marginBottom: 20,
            display: 'flex',
          }}
        >
          Stories That Connect.&nbsp;
          <span style={{ color: '#c9a84c', fontStyle: 'italic' }}>Brands That Grow.</span>
        </div>
        {/* URL */}
        <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.35)', letterSpacing: 3 }}>
          www.jrfilmsindia.com
        </div>
      </div>
    ),
    { ...size }
  )
}
