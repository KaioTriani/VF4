import { CREST } from './crestPaths'

type Props = { className?: string; title?: string; mono?: boolean }

/** Escudo VF4 em SVG. Vetorização provisória: troque pelo arquivo oficial quando o clube enviar. */
export default function Crest({ className, title = 'Escudo do VF4 Futebol Clube', mono }: Props) {
  const light = mono ? 'currentColor' : '#fff'
  const dark = mono ? 'var(--crest-dark, #000)' : '#000'
  const { tab, crossV, crossH } = CREST
  return (
    <svg className={className} viewBox="0 0 200 240" role="img" aria-label={title}>
      <rect x={tab.x} y={tab.y} width={tab.w} height={tab.h} rx={tab.r} fill={light} />
      <path d={CREST.outer} fill={light} />
      <path d={CREST.frame} fill={dark} />
      <path d={CREST.field} fill={light} />
      <rect x={crossV.x} y={crossV.y} width={crossV.w} height={crossV.h} fill={dark} />
      <rect x={crossH.x} y={crossH.y} width={crossH.w} height={crossH.h} fill={dark} />
      <g fill={dark}>
        {CREST.letters.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </svg>
  )
}
