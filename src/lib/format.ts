const TZ = 'America/Recife'

export const fmtDate = (iso: string, opts: Intl.DateTimeFormatOptions = { day: '2-digit', month: 'short', year: 'numeric' }) =>
  new Intl.DateTimeFormat('pt-BR', { timeZone: TZ, ...opts }).format(new Date(iso)).replace(/\./g, '')

export const fmtDay = (iso: string) => fmtDate(iso, { day: '2-digit', month: '2-digit' })

export const fmtLong = (iso: string) => fmtDate(iso, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

export const fmtTime = (iso: string) => fmtDate(iso, { hour: '2-digit', minute: '2-digit' })

export const fmtDateTime = (iso: string) => `${fmtDate(iso, { day: '2-digit', month: '2-digit', year: 'numeric' })}, ${fmtTime(iso)}`

/** "2026-11-30" -> "30 nov" sem depender de fuso */
export const fmtPlainDay = (ymd: string) => {
  const [y, m, d] = ymd.split('-').map(Number)
  return new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(Date.UTC(y, m - 1, d)).replace(/\./g, '')
}

export const fmtRange = (from: string, to: string) => `${fmtPlainDay(from)} a ${fmtPlainDay(to)} de ${to.slice(0, 4)}`

export const fmtViews = (n?: number) => (n == null ? '' : `${new Intl.NumberFormat('pt-BR', { notation: n > 9999 ? 'compact' : 'standard' }).format(n)} visualizações`)

export const siteUrl = () => (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3090').replace(/\/$/, '')

/** Título do YouTube vem em caixa alta; deixamos em caixa de frase legível */
export const tidyTitle = (t: string) =>
  t
    .replace(/\s*\|\s*ao[- ]vivo\s*$/i, '')
    .toLowerCase()
    .replace(/(^|[\s|(])(\p{L})/gu, (_, p, c) => p + c.toUpperCase())
    .replace(/\b(Vf4|Fc|Ec|Cra|Fcr|Pb|Tv|Ao-Vivo|Sub)\b/g, (w) => w.toUpperCase())
    .replace(/\b(Vs|De|Da|Do|E)\b/g, (w) => (w === 'Vs' ? 'x' : w.toLowerCase()))
