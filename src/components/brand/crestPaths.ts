/** Geometria do escudo VF4 (viewBox 0 0 200 240). Fonte única para SVG e 3D. */
export const CREST = {
  tab: { x: 56, y: 2, w: 88, h: 36, r: 7 },
  outer: 'M6 28H194L172 170Q170 178 163 184L106 232Q100 237 94 232L37 184Q30 178 28 170Z',
  frame: 'M20 42H180L160 166L100 217L40 166Z',
  field: 'M47 57H153L139 158L100 192L61 158Z',
  crossV: { x: 91, y: 42, w: 18, h: 168 },
  crossH: { x: 34, y: 88, w: 132, h: 17 },
  letters: [
    'M66 9H72L76 23L80 9H86L79 31H73Z',
    'M90 9H107V14.5H95.5V18H104V23H95.5V31H90Z',
    'M111 9H116.5V19H123V9H128.5V19H133V24H128.5V31H123V24H111Z',
  ],
} as const
