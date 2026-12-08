import Link from 'next/link'
import YouTubeLite from '@/components/media/YouTubeLite'
import ShareButtons from '@/components/news/ShareButtons'
import Countdown from './Countdown'
import LiveChat from './LiveChat'
import type { YTVideo } from '@/lib/youtube'
import { CHANNEL } from '@/lib/youtube'
import { MATCHES } from '@/content/matches'
import { fmtDate, fmtDateTime, fmtViews, tidyTitle } from '@/lib/format'
import s from './PlayStage.module.css'

type Props = { video: YTVideo; source: 'api' | 'feed' }

const STATUS = {
  live: { label: 'Ao vivo', tone: 'live' },
  upcoming: { label: 'Agendada', tone: 'gold' },
  none: { label: 'Transmissão encerrada', tone: 'plain' },
} as const

/** Palco principal da VF4 PLAY: player oficial + painel da partida. */
export default function PlayStage({ video, source }: Props) {
  const match = MATCHES.find((m) => m.youtubeId === video.id)
  const st = STATUS[video.status]
  const watchUrl = `https://www.youtube.com/watch?v=${video.id}`

  return (
    <section id="agora" className={s.stage} data-status={video.status} aria-labelledby="stage-title">
      <div className={s.playerCol}>
        {video.status === 'upcoming' ? (
          <div className={s.poster}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={video.thumbnail} alt="" width={1280} height={720} fetchPriority="high" />
            <div className={s.posterOverlay}>
              <p className={s.posterKicker}>Começa em</p>
              {video.scheduledStart && <Countdown to={video.scheduledStart} />}
              <a href={watchUrl} target="_blank" rel="noopener noreferrer" className={s.remind}>
                Ativar lembrete no YouTube
              </a>
            </div>
          </div>
        ) : (
          <YouTubeLite id={video.id} title={video.title} eager={video.status === 'live'} live={video.status === 'live'} className={s.player} />
        )}
      </div>

      <aside className={s.panel}>
        <span className={s.status} data-tone={st.tone}>
          {video.status === 'live' && <i aria-hidden="true" />}
          {st.label}
        </span>
        <h1 id="stage-title" className={s.title}>
          {tidyTitle(video.title)}
        </h1>

        {match ? (
          <div className={s.match}>
            <div className={s.board}>
              <span>{match.home.name}</span>
              <span className="t-num">{match.score && video.status === 'none' ? `${match.score.home} x ${match.score.away}` : 'x'}</span>
              <span>{match.away.name}</span>
            </div>
            <dl className={s.facts}>
              <div>
                <dt>Competição</dt>
                <dd>
                  {match.competition} {match.category}
                  {match.stage ? `, ${match.stage}` : ''}
                </dd>
              </div>
              <div>
                <dt>Data</dt>
                <dd>{match.hasTime ? fmtDateTime(match.date) : fmtDate(match.date)}</dd>
              </div>
              <div>
                <dt>Local</dt>
                <dd>
                  {match.venue}, {match.city}
                </dd>
              </div>
              {match.note && video.status === 'none' && (
                <div>
                  <dt>Resultado</dt>
                  <dd>{match.note}</dd>
                </div>
              )}
            </dl>
          </div>
        ) : (
          <dl className={s.facts}>
            {video.competition && (
              <div>
                <dt>Competição</dt>
                <dd>{video.competition}</dd>
              </div>
            )}
            {(video.scheduledStart || video.publishedAt) && (
              <div>
                <dt>{video.status === 'upcoming' ? 'Início' : 'Publicado'}</dt>
                <dd>{video.status === 'upcoming' && video.scheduledStart ? fmtDateTime(video.scheduledStart) : fmtDate(video.publishedAt)}</dd>
              </div>
            )}
            {video.views != null && video.status !== 'upcoming' && (
              <div>
                <dt>Audiência</dt>
                <dd>{fmtViews(video.views)}</dd>
              </div>
            )}
          </dl>
        )}

        <div className={s.actions}>
          <a href={watchUrl} target="_blank" rel="noopener noreferrer" className={s.yt}>
            Abrir no YouTube
          </a>
          <a href={CHANNEL.subscribeUrl} target="_blank" rel="noopener noreferrer" className={s.ytGhost}>
            Inscrever-se
          </a>
          <Link href={`/play/assistir/${video.id}`} className={s.ytGhost}>
            Página do vídeo
          </Link>
        </div>
        <ShareButtons title={tidyTitle(video.title)} path={`/play/assistir/${video.id}`} tone="dark" />

        {source === 'feed' && (
          <p className={s.note}>
            Status lido do feed oficial do canal. A detecção automática de transmissões ao vivo e agendadas liga quando a chave da YouTube Data API for configurada.
          </p>
        )}
      </aside>

      {video.status === 'live' && <LiveChat videoId={video.id} />}
    </section>
  )
}
