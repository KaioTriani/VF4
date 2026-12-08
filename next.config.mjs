// Config em JavaScript puro: o servidor de build da Hostinger tem GLIBC antiga (< 2.29),
// então o compilador nativo do Next (SWC/Turbopack) não carrega lá e um next.config.ts
// não seria transpilado. O build usa webpack + SWC em WebAssembly (veja package.json).

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // O otimizador de imagens (sharp) também depende de GLIBC nova. As fotos já vêm
    // em tamanho de web (513 px), então servimos os arquivos direto.
    unoptimized: true,
    remotePatterns: [{ protocol: 'https', hostname: 'i.ytimg.com' }],
  },
  poweredByHeader: false,
}

export default nextConfig
