import Link from 'next/link'
import Crest from '@/components/brand/Crest'

export default function NotFound() {
  return (
    <main id="conteudo" style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: '4rem var(--gutter)', background: '#000', color: '#fff' }}>
      <div style={{ display: 'grid', justifyItems: 'start', gap: '1.25rem', maxWidth: 640 }}>
        <div style={{ width: 72 }}><Crest /></div>
        <h1 style={{ fontSize: 'clamp(3rem, 9vw, 6.5rem)', fontWeight: 900, fontVariationSettings: "'wdth' 60", lineHeight: 0.9, textTransform: 'uppercase' }}>
          Bola fora
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.78)' }}>Esta página não existe ou mudou de endereço.</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          <Link href="/" className="btn">Início</Link>
          <Link href="/news" className="btn">VF4 News</Link>
          <Link href="/play" className="btn">VF4 Play</Link>
        </div>
      </div>
    </main>
  )
}
