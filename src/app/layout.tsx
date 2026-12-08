import type { Metadata, Viewport } from 'next'
import { Saira, Source_Serif_4 } from 'next/font/google'
import { CLUB } from '@/content/club'
import { siteUrl } from '@/lib/format'
import SmoothScroll from '@/components/motion/SmoothScroll'
import JsonLd from '@/components/JsonLd'
import { INTRO_GATE } from '@/components/motion/introGate'
import './globals.css'

const saira = Saira({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-saira',
  display: 'swap',
})

const serif = Source_Serif_4({
  subsets: ['latin'],
  axes: ['opsz'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: 'VF4 Futebol Clube | Formando talentos. Construindo campeões.',
    template: '%s | VF4 Futebol Clube',
  },
  description:
    'Site oficial do VF4 Futebol Clube, clube formador de João Pessoa, bicampeão paraibano sub-15. Jogos, VF4 NEWS e transmissões ao vivo na VF4 PLAY.',
  applicationName: 'VF4 Futebol Clube',
  keywords: ['VF4', 'VF4 Futebol Clube', 'categorias de base', 'Paraibano Sub-15', 'João Pessoa', 'VF4 TV', 'Pantera'],
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'VF4 Futebol Clube',
  },
  twitter: { card: 'summary_large_image' },
  alternates: { canonical: '/' },
  category: 'sports',
}

export const viewport: Viewport = {
  themeColor: '#000000',
  colorScheme: 'dark',
  viewportFit: 'cover',
}

const orgLd = {
  '@context': 'https://schema.org',
  '@type': 'SportsTeam',
  name: CLUB.name,
  alternateName: [CLUB.shortName, 'Pantera'],
  sport: 'Futebol',
  slogan: CLUB.motto,
  foundingDate: String(CLUB.since),
  url: siteUrl(),
  logo: `${siteUrl()}/brand/vf4-escudo.svg`,
  location: { '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: CLUB.city, addressRegion: CLUB.state, addressCountry: 'BR' } },
  email: CLUB.contact.sponsorshipEmail,
  sameAs: [CLUB.social.instagram, CLUB.social.youtube, CLUB.social.linktree],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${saira.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        {/* Decide antes da primeira pintura se a abertura da home roda (evita piscar) */}
        <script dangerouslySetInnerHTML={{ __html: INTRO_GATE }} />
      </head>
      <body>
        <a className="skip" href="#conteudo">
          Pular para o conteúdo
        </a>
        <JsonLd data={orgLd} />
        <SmoothScroll />
        {children}
      </body>
    </html>
  )
}
