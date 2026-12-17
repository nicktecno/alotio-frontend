import { cache } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import LojaDetailClient from './LojaDetailClient';

const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://alotio.com.br';
const SLUG_REGEX = /^[a-z0-9-]{2,120}$/i;

export const dynamic = 'force-dynamic';

type LojaServerResult =
  | {
      status: 'ok';
      store: {
        displayName: string;
        type: string;
        city?: { name?: string };
        logoUrl?: string | null;
      };
    }
  | { status: 'not_found' }
  | { status: 'error' };

const fetchLojaServer = cache(async function fetchLojaServer(
  slug: string,
): Promise<LojaServerResult> {
  if (!SLUG_REGEX.test(slug)) {
    return { status: 'not_found' };
  }
  try {
    const res = await fetch(
      `${apiUrl}/marketplace/stores/${encodeURIComponent(slug)}`,
      { cache: 'no-store' },
    );
    if (res.status === 404) return { status: 'not_found' };
    if (!res.ok) return { status: 'error' };
    const store = await res.json();
    return { status: 'ok', store };
  } catch {
    return { status: 'error' };
  }
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const result = await fetchLojaServer(slug);

  if (result.status === 'not_found') {
    return {
      title: 'Loja não encontrada | Alô Tio',
      description: 'Anúncios de vans e peças para transporte escolar no Alô Tio.',
      robots: { index: false, follow: true },
    };
  }

  if (result.status === 'error') {
    return {
      title: 'Loja | Alô Tio',
      description: 'Anúncios de vans e peças para transporte escolar no Alô Tio.',
    };
  }

  const { store } = result;
  const typeLabel = store.type === 'VAN' ? 'vans e veículos' : 'peças e acessórios';
  const cityName = store.city?.name ? ` em ${store.city.name}` : '';
  const title = `${store.displayName} - ${store.type === 'VAN' ? 'Vans' : 'Peças'}${cityName} | Alô Tio`;
  const description = `${store.displayName} anuncia ${typeLabel}${cityName} no Alô Tio.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `${siteUrl}/lojas/${slug}`,
      images: store.logoUrl
        ? [
            {
              url: store.logoUrl.startsWith('http')
                ? store.logoUrl
                : `${apiUrl.replace(/\/api$/, '')}${store.logoUrl}`,
              alt: store.displayName,
            },
          ]
        : [{ url: '/bannerAlotio.png', alt: 'Alô Tio' }],
    },
    alternates: { canonical: `${siteUrl}/lojas/${slug}` },
  };
}

export default async function LojaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const result = await fetchLojaServer(slug);

  if (result.status === 'not_found') {
    notFound();
  }

  return <LojaDetailClient />;
}
