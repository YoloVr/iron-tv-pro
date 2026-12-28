import { ImageResponse } from 'next/og'
import type { NextRequest } from 'next/server'
import { SITE } from '@/lib/site'

const geistFont = fetch(new URL('../../assets/Geist-Regular.ttf', import.meta.url))
  .then((response) => response.arrayBuffer())
  .catch(() => null)

function clampText(value: string | null, maxLength: number, fallback: string) {
  const text = (value ?? '').replace(/\s+/g, ' ').trim() || fallback
  return text.length > maxLength ? `${text.slice(0, maxLength - 1).trimEnd()}…` : text
}

export async function GET(request: NextRequest) {
  const title = clampText(request.nextUrl.searchParams.get('title'), 96, SITE.shortTitle)
  const subtitle = clampText(request.nextUrl.searchParams.get('subtitle'), 150, SITE.shortDescription)
  const font = await geistFont

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: 'linear-gradient(140deg, #07142e 0%, #0d2552 52%, #144a9e 100%)',
          color: '#ffffff',
          fontFamily: font ? 'Geist' : 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          <div
            style={{
              width: '58px',
              height: '58px',
              borderRadius: '16px',
              background: '#1b5cbe',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px',
              letterSpacing: '2px',
              color: '#dbe8fb',
            }}
          >
            TV
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '26px', letterSpacing: '6px', color: '#ffffff' }}>IRON TV PRO</span>
            <span style={{ fontSize: '19px', color: '#9cc0ff', marginTop: '4px' }}>
              Abonnements Iron TV Pro &amp; Iron TV Max
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <span
            style={{
              fontSize: title.length > 58 ? '48px' : '62px',
              lineHeight: 1.12,
              letterSpacing: '-1px',
              color: '#ffffff',
            }}
          >
            {title}
          </span>
          <span style={{ fontSize: '25px', lineHeight: 1.45, color: '#c9dcff' }}>{subtitle}</span>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            fontSize: '22px',
            color: '#dbe8fb',
            borderTop: '1px solid rgba(219, 232, 251, 0.25)',
            paddingTop: '24px',
          }}
        >
          <span>15 000+ chaînes</span>
          <span style={{ color: '#5b8de0' }}>·</span>
          <span>80 000+ films &amp; séries</span>
          <span style={{ color: '#5b8de0' }}>·</span>
          <span>4K UHD</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      ...(font ? { fonts: [{ name: 'Geist', data: font, style: 'normal' as const, weight: 400 as const }] } : {}),
      headers: {
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    },
  )
}
