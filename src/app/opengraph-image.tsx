import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'ContractBeacon — Contract lifecycle management'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          background: '#534AB7',
          padding: '64px 72px',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Decorative circles */}
        <div style={{ position: 'absolute', top: -100, right: -100, width: 480, height: 480, borderRadius: '50%', background: 'rgba(255,255,255,0.06)', display: 'flex' }} />
        <div style={{ position: 'absolute', bottom: -140, left: -80, width: 560, height: 560, borderRadius: '50%', background: 'rgba(255,255,255,0.04)', display: 'flex' }} />
        <div style={{ position: 'absolute', top: 200, right: 120, width: 200, height: 200, borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'flex' }} />

        {/* Logo row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div
            style={{
              width: 48,
              height: 48,
              background: 'rgba(255,255,255,0.18)',
              borderRadius: 11,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18h6" />
              <path d="M10 22h4" />
              <path d="M12 2a7 7 0 0 1 7 7c0 2.38-1.19 4.47-3 5.74V17a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-2.26C6.19 13.47 5 11.38 5 9a7 7 0 0 1 7-7z" />
            </svg>
          </div>
          <span style={{ fontSize: 28, fontWeight: 600, color: 'white', letterSpacing: -0.3 }}>
            ContractBeacon
          </span>
        </div>

        {/* Main headline */}
        <div style={{ display: 'flex', flexDirection: 'column', marginTop: 'auto', marginBottom: 40, gap: 20 }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 700,
              color: 'white',
              lineHeight: 1.05,
              letterSpacing: -2.5,
            }}
          >
            Contract management,
            <br />
            simplified.
          </div>
          <div
            style={{
              fontSize: 26,
              color: 'rgba(255,255,255,0.68)',
              fontWeight: 400,
              lineHeight: 1.4,
              maxWidth: 680,
            }}
          >
            Track, manage, and approve contracts in one place.
          </div>
        </div>

        {/* Footer row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontSize: 18, color: 'rgba(255,255,255,0.45)', fontWeight: 400 }}>
            Lantern Community Services
          </span>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              background: 'rgba(255,255,255,0.12)',
              padding: '8px 18px',
              borderRadius: 8,
            }}
          >
            <span style={{ fontSize: 16, color: 'rgba(255,255,255,0.75)', fontWeight: 500 }}>
              contractbeacon.netlify.app
            </span>
          </div>
        </div>
      </div>
    ),
    { ...size },
  )
}
