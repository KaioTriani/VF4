import type { Metadata } from 'next'
import PlayStage from '@/components/play/PlayStage'
import LiveProbe from '@/components/play/LiveProbe'
import VideoLibrary from '@/components/play/VideoLibrary'
import { CHANNEL, getLiveState, getVideos } from '@/lib/youtube'
import { upcomingMatches } from '@/content/matches'
import { fmtDate, fmtDateTime, tidyTitle } from '@/lib/format'
import s from './page.module.css'

export const revalidate = 60

export const metadata: Metadata = {
  openGraph: {
    title: 'VF4 Play',
    description: 'Transmissões oficiais do VF4 Futebol Clube pela VF4 TV.',
    url: '/play',
  },
}

export default async function PlayPage() {
  const [state, { videos }] = await Promise.all([getLiveState(), getVideos()])
  const games = videos.filter((v) => v.kind === 'jogo' && v.status === 'none')
  const others = videos.filter((v) => v.kind !== 'jogo' && v.status === 'none')

  // Prioridade do palco: ao vivo, depois a próxima agendada, depois o último jogo.
  const featured = state.live ?? state.upcoming[0] ?? games[0] ?? videos[0] ?? null
  const nextApi = state.upcoming.filter((v) => v.id !== featured?.id)
  const nextCalendar = upcomingMatches()

  return (
    <>
      {featured ? (
        <PlayStage video={featured} source={state.source} />
      ) : (
        <section id="agora" className={s.empty}>
          <h1>VF4 Play</h1>
          <p>
            Não foi possível ler o canal agora. Os jogos continuam disponíveis direto na{' '}
            <a href={CHANNEL.url} target="_blank" rel="noopener noreferrer">
              VF4 TV no YouTube
            </a>
            .
          </p>
        </section>
      )}

      {state.source === 'feed' && !state.live && <LiveProbe />}

      {(nextApi.length > 0 || nextCalendar.length > 0) && (
        <section className={s.next} aria-labelledby="proximas-t">
          <h2 id="proximas-t">Próximas transmissões</h2>
          <ul className={s.nextList}>
            {nextApi.map((v) => (
              <li key={v.id} className={s.nextItem}>
                <span className={s.nextWhen}>{v.scheduledStart ? fmtDateTime(v.scheduledStart) : 'Agendada'}</span>
                <span className={s.nextTitle}>{tidyTitle(v.title)}</span>
                <a className={s.nextLink} href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noopener noreferrer">
                  Ativar lembrete
                </a>
              </li>
            ))}
            {nextApi.length === 0 &&
              nextCalendar.map((m) => (
                <li key={m.id} className={s.nextItem}>
                  <span className={s.nextWhen}>{m.hasTime ? fmtDateTime(m.date) : fmtDate(m.date)}</span>
                  <span className={s.nextTitle}>
                    {m.home.short} x {m.away.short}, {m.competition}
                  </span>
                  <a className={s.nextLink} href={CHANNEL.subscribeUrl} target="_blank" rel="noopener noreferrer">
                    Receber aviso no canal
                  </a>
                </li>
              ))}
          </ul>
        </section>
      )}

      {games.length > 0 && <VideoLibrary id="transmissoes" title="Últimas transmissões" videos={games} />}
      {others.length > 0 && <VideoLibrary id="bastidores" title="Bastidores e conteúdo" videos={others} />}
    </>
  )
}
