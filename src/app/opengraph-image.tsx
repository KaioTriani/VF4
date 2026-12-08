import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { ImageResponse } from 'next/og'

export const alt = 'VF4 Futebol Clube. Formando talentos. Construindo campeões.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OG() {
  const root = process.cwd()
  const [xc900, s600, crest] = await Promise.all([
    readFile(path.join(root, 'src/assets/fonts/saira-xc-900.ttf')),
    readFile(path.join(root, 'src/assets/fonts/saira-600.ttf')),
    readFile(path.join(root, 'public/brand/vf4-escudo.svg')),
  ])
  const crestUrl = `data:image/svg+xml;base64,${crest.toString('base64')}`
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', background: '#000', color: '#fff', padding: '0 80px', gap: 64, position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', justifyContent: 'space-between', padding: '0 40px' }}>
          {Array.from({ length: 18 }).map((_, i) => (
            <div key={i} style={{ width: 2, height: '100%', background: 'rgba(200,144,47,0.22)' }} />
          ))}
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={crestUrl} width={300} height={360} alt="" />
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontFamily: 'Saira XC', fontSize: 120, lineHeight: 0.9, textTransform: 'uppercase' }}>VF4</div>
          <div style={{ fontFamily: 'Saira XC', fontSize: 64, lineHeight: 1, textTransform: 'uppercase', color: '#e0ad55' }}>Futebol Clube</div>
          <div style={{ fontFamily: 'Saira', fontSize: 30, marginTop: 28, color: '#ddd' }}>Formando talentos. Construindo campeões.</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Saira XC', data: xc900, weight: 900 },
        { name: 'Saira', data: s600, weight: 600 },
      ],
    },
  )
}
