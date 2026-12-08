import SiteNav from '@/components/site/SiteNav'
import SiteFooter from '@/components/site/SiteFooter'
import ScrollEffects from '@/components/motion/ScrollEffects'
import Intro from '@/components/motion/Intro'
import MobileDock from '@/components/site/MobileDock'

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Intro />
      <div className="progress" data-progress aria-hidden="true" />
      <SiteNav />
      <main id="conteudo">{children}</main>
      <SiteFooter />
      <MobileDock />
      <ScrollEffects />
    </>
  )
}
