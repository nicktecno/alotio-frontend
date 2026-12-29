import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://alotio.com.br';

  return {
    rules: [
      {
        userAgent: '*',
        disallow: [
          '/dashboard/',
          '/admin/',
          '/api/',
          '/tios?*',
          '/contrato/',
          '/fatura/',
          '/acompanhamento/',
          '/login',
          '/cadastro',
          '/cadastro-pai',
          '/cadastro-lojista',
          '/cadastro-sindicato',
          '/cadastro-associacao',
          '/cadastro-escola-parceira',
          '/esqueci-senha',
          '/redefinir-senha',
          '/lojista/',
          '/transporte-escolar/*/bairro/',
        ],
      },
      {
        userAgent: [
          'Bytespider',
          'CCBot',
          'GPTBot',
          'ChatGPT-User',
          'ClaudeBot',
          'anthropic-ai',
          'PerplexityBot',
          'Omgilibot',
          'FacebookBot',
          'AhrefsBot',
          'SemrushBot',
          'MJ12bot',
          'DotBot',
          'BLEXBot',
          'PetalBot',
          'Amazonbot',
          'DataForSeoBot',
          'YandexBot',
          'Baiduspider',
          'Sogou',
          'SeznamBot',
          'Barkrowler',
          'Meta-ExternalAgent',
          'Applebot-Extended',
          'Diffbot',
          'ImagesiftBot',
          'Scrapy',
          'TurnitinBot',
        ],
        disallow: ['/'],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
