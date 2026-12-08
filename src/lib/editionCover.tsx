import 'server-only'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { ImageResponse } from 'next/og'
import type { Edition } from '@/content/types'
import { editionLabel } from '@/content/editions'
import { fmtRange } from '@/lib/format'

/**
 * Capa da edição do VF4 na Semana, gerada pelo site.
 * Formatos: 1080x1350 (feed do Instagram e WhatsApp) e 1200x630 (Open Graph).
 */
const root = process.cwd()
const font = (f: string) => readFile(path.join(root, 'src/assets/fonts', f))
const asDataUrl = async (rel: string, mime: string) =>
  `data:${mime};base64,${(await readFile(path.join(root, 'public', rel))).toString('base64')}`

export async function renderEditionCover(e: Edition, size: { width: number; height: number }) {
  const [xc900, xc700, s600, crest, photo] = await Promise.all([
    font('saira-xc-900.ttf'),
    font('saira-xc-700.ttf'),
    font('saira-600.ttf'),
    asDataUrl('brand/vf4-escudo.svg', 'image/svg+xml'),
    asDataUrl(e.cover.src.replace(/^\//, ''), 'image/jpeg'),
  ])
  const portrait = size.height > size.width
  const num = String(e.number).padStart(3, '0')
  const stripes = Array.from({ length: portrait ? 14 : 18 })

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: portrait ? 'column' : 'row', background: '#000', color: '#fff', fontFamily: 'Saira', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', justifyContent: 'space-between', padding: '0 40px' }}>
          {stripes.map((_, i) => (
            <div key={i} style={{ width: 2, height: '100%', background: 'rgba(200,144,47,0.28)' }} />
          ))}
        </div>

        <div style={{ position: 'relative', display: 'flex', width: portrait ? '100%' : '46%', height: portrait ? '52%' : '100%', overflow: 'hidden' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 30%' }} />
          <div style={{ position: 'absolute', inset: 0, background: portrait ? 'linear-gradient(180deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0) 40%, #000 100%)' : 'linear-gradient(90deg, rgba(0,0,0,0) 50%, #000 100%)' }} />
        </div>

        <div style={{ position: 'absolute', top: 44, left: 56, right: 56, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={crest} alt="" width={portrait ? 64 : 54} height={portrait ? 77 : 65} />
            <div style={{ display: 'flex', fontFamily: 'SairaXC', fontWeight: 900, fontSize: portrait ? 46 : 38, letterSpacing: 1, textTransform: 'uppercase' }}>
              VF4 na Semana
            </div>
          </div>
          <div style={{ display: 'flex', fontSize: portrait ? 24 : 22, fontWeight: 600, padding: '8px 16px', background: '#fff', color: '#000' }}>{editionLabel(e.number)}</div>
        </div>

        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'flex-end', padding: portrait ? '0 56px 60px' : '0 56px 56px 24px' }}>
          <div style={{ display: 'flex', fontFamily: 'SairaXC', fontWeight: 900, fontSize: portrait ? 300 : 230, lineHeight: 0.8, color: '#c8902f', letterSpacing: -4 }}>{num}</div>
          <div style={{ display: 'flex', fontFamily: 'SairaXC', fontWeight: 700, fontSize: portrait ? 86 : 64, lineHeight: 0.92, textTransform: 'uppercase', marginTop: 24 }}>{e.headline}</div>
          <div style={{ display: 'flex', marginTop: 28, fontSize: portrait ? 28 : 24, color: '#cfcfcf', borderTop: '2px solid #fff', paddingTop: 18, justifyContent: 'space-between' }}>
            <span>{fmtRange(e.from, e.to)}</span>
            <span>O jornal semanal do VF4</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'SairaXC', data: xc900, weight: 900 },
        { name: 'SairaXC', data: xc700, weight: 700 },
        { name: 'Saira', data: s600, weight: 600 },
      ],
      headers: { 'Cache-Control': 'public, max-age=3600, s-maxage=86400' },
    },
  )
}
