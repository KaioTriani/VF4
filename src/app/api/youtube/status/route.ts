import { NextResponse } from 'next/server'
import { getLiveState } from '@/lib/youtube'

export const revalidate = 60

/** Estado do canal para o selo AO VIVO do menu. Cache de 60s no servidor. */
export async function GET() {
  const s = await getLiveState()
  const pick = (v: NonNullable<typeof s.live>) => ({ id: v.id, title: v.title, scheduledStart: v.scheduledStart ?? null })
  return NextResponse.json(
    {
      source: s.source,
      live: s.live ? pick(s.live) : null,
      next: s.upcoming[0] ? pick(s.upcoming[0]) : null,
      checkedAt: s.checkedAt,
    },
    { headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=120' } },
  )
}
