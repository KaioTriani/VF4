/**
 * Vídeo de abertura da home.
 * Quando o clube enviar o filme oficial, salve em /public/media/hero/ e preencha:
 *   export const HERO_VIDEO = { src: '/media/hero/hero.mp4', poster: '/media/hero/hero-poster.jpg' }
 * Recomendado: 1920x1080, H.264, 12 a 20 segundos em loop, até 8 MB, sem áudio.
 * Enquanto for null, o hero usa a fotografia oficial do aquecimento.
 */
export const HERO_VIDEO: { src: string; poster: string } | null = null
