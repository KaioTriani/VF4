import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import PlayStage from '@/components/play/PlayStage'
import { getVideos, type YTVideo } from '@/lib/youtube'

/**
 * Página de QA, só em desenvolvimento (npm run dev). Mostra o palco do VF4 Play
 * nos três estados usando um vídeo real do canal, para revisar layout e textos.
 * Em produção responde 404. Nada aqui é exibido ao torcedor.
 */
export const metadata: Metadata = { robots: { index: false, follow: false } }

export default async function StatesPreview() {
  if (process.env.NODE_ENV !== 'development') notFound()
  const { videos } = await getVideos()
  const base = videos[0]
  if (!base) return <p style={{ padding: '2rem' }}>Feed indisponível.</p>
  const inTwoDays = new Date(Date.now() + 2 * 864e5 + 3 * 36e5).toISOString()
  const states: [string, YTVideo][] = [
    ['Estado: ao vivo', { ...base, id: base.id, status: 'live' }],
    ['Estado: agendada', { ...base, status: 'upcoming', scheduledStart: inTwoDays }],
    ['Estado: encerrada', { ...base, status: 'none' }],
  ]
  return (
    <div style={{ display: 'grid', gap: '4rem', paddingBottom: '4rem' }}>
      {states.map(([label, v]) => (
        <div key={label}>
          <p style={{ padding: '1rem var(--gutter)', background: '#222', fontWeight: 800 }}>{label} (prévia de QA, dados do vídeo real)</p>
          <PlayStage video={v} source="api" />
        </div>
      ))}
    </div>
  )
}
