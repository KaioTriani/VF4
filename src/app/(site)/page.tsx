import Hero from '@/components/site/Hero'
import ClubSection from '@/components/site/ClubSection'
import NumbersSection from '@/components/site/NumbersSection'
import JoinSection from '@/components/site/JoinSection'
import Marquee from '@/components/motion/Marquee'
import MatchesSection from '@/components/site/MatchesSection'
import MediaHub from '@/components/site/MediaHub'
import GallerySection from '@/components/site/GallerySection'
import FansSection from '@/components/site/FansSection'
import PartnersSection from '@/components/site/PartnersSection'
import { pastMatches, upcomingMatches } from '@/content/matches'
import { sortedArticles } from '@/content/news'
import { publishedEditions } from '@/content/editions'
import { GALLERY } from '@/content/gallery'
import { SPONSORS } from '@/content/sponsors'
import { getLiveState, getVideos } from '@/lib/youtube'
import { fmtDay } from '@/lib/format'

export const revalidate = 300

export default async function HomePage() {
  const [{ videos }, live] = await Promise.all([getVideos(), getLiveState()])
  const past = pastMatches()
  const last = past.find((m) => m.score)
  const lastResult = last?.score
    ? `${last.home.short} ${last.score.home} x ${last.score.away} ${last.away.short}, ${fmtDay(last.date)}`
    : null

  return (
    <>
      <Hero lastResult={lastResult} />
      <Marquee words={['Formando talentos', 'Construindo campeões', '#BaseForte', 'Pantera']} />
      <ClubSection />
      <NumbersSection />
      <MatchesSection upcoming={upcomingMatches()} past={past} />
      <MediaHub articles={sortedArticles()} edition={publishedEditions()[0]} videos={videos} live={live} />
      <GallerySection items={GALLERY} />
      <FansSection />
      <Marquee words={['VF4 Futebol Clube', 'João Pessoa', 'Paraíba', 'Desde 2018']} tone="dark" reverse />
      <JoinSection />
      <PartnersSection sponsors={SPONSORS} />
    </>
  )
}
