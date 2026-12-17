import type { NextConfig } from "next";

const apiDestination =
  process.env.INTERNAL_BACKEND_URL ||
  'https://api.alotio.com.br';

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  turbopack: {
    root: __dirname,
  },
  // Caching agressivo e imutável para arquivos estáticos públicos (imagens, ícones, fontes)
  // Evita revalidação contínua (max-age=0) na borda e nos navegadores
  async headers() {
    const cdnCacheHeaders = [
      {
        key: 'Vercel-CDN-Cache-Control',
        value: 'public, s-maxage=86400, stale-while-revalidate=604800',
      },
    ];
    return [
      {
        source: '/:all*(svg|jpg|jpeg|png|gif|ico|webp|avif|woff|woff2)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      { source: '/tios/:id', headers: cdnCacheHeaders },
      { source: '/sindicatos/:slug', headers: cdnCacheHeaders },
      { source: '/lojas/:slug', headers: cdnCacheHeaders },
      { source: '/escolas-parceiras/:slug', headers: cdnCacheHeaders },
    ];
  },

  // Redireciona qualquer chamada legada ou de bot em /api/* direto para a API oficial (Cloudflare + Koyeb)
  // usando 307 (Temporary Redirect) para não transferir payloads pesados pelo proxy da Vercel.
  async redirects() {
    return [
      {
        source: '/guias/contrato-transporte-escolar-clausulas-direitos',
        destination: '/guias/contrato-transporte-escolar-cuidados',
        permanent: true,
      },
      {
        source: '/guias/exigencias-legais-van-escolar-ctb',
        destination: '/guias/legislacao-transporte-escolar-ctb',
        permanent: true,
      },
      {
        source: '/guias/manutencao-preventiva-van-escolar-vistoria',
        destination: '/guias/checklist-vistoria-van-escolar-equipamentos-obrigatorios',
        permanent: true,
      },
      {
        source: '/guias/adaptacao-crianca-transporte-escolar-dicas',
        destination: '/guias/adaptacao-escolar-e-primeira-viagem-de-van',
        permanent: true,
      },
      {
        source: '/guias/direitos-deveres-pais-transporte-escolar',
        destination: '/guias/direitos-dos-pais-no-transporte-escolar',
        permanent: true,
      },
      {
        source: '/transporte-escolar/:citySlug/bairro/:bairroSlug',
        destination: '/tios?cidade=:citySlug&bairro=:bairroSlug',
        permanent: true,
      },
      {
        source: '/api/:path*',
        destination: `${apiDestination}/api/:path*`,
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
