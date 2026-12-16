import { cache } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import TioDetailClient from './TioDetailClient';
import { seoFetchInit } from '@/lib/seo-revalidate';
import { tioStaticParams } from '@/lib/seo-static-params';
import type { TioPublicView } from '@/types';

const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://alotio.com.br';
const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** ISR 30 dias (literal estático exigido pelo Next.js). */
export const revalidate = 2_592_000;

type TioServerResult =
  | { status: 'ok'; tio: TioPublicView }
  | { status: 'not_found' }
  | { status: 'error' };

const fetchTioServer = cache(async function fetchTioServer(id: string): Promise<TioServerResult> {
  if (!UUID_REGEX.test(id)) {
    return { status: 'not_found' };
  }
  try {
    const res = await fetch(`${apiUrl}/tios/${encodeURIComponent(id)}`, seoFetchInit());
    if (res.status === 404) return { status: 'not_found' };
    if (!res.ok) return { status: 'error' };
    const tio = (await res.json()) as TioPublicView;
    return { status: 'ok', tio };
  } catch {
    return { status: 'error' };
  }
});

export async function generateStaticParams() {
  return tioStaticParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const result = await fetchTioServer(id);

  if (result.status === 'not_found') {
    return {
      title: 'Transportador Escolar Não Encontrado',
      description: 'Encontre transporte escolar seguro e verificado no Alô Tio.',
      robots: { index: false, follow: true },
    };
  }

  if (result.status === 'error') {
    return {
      title: 'Transportador Escolar',
      description: 'Encontre transporte escolar seguro e verificado no Alô Tio.',
    };
  }

  const { tio } = result;

  const cityName = tio.city?.name || '';
  const stateName = tio.city?.state?.uf || 'SP';
  const schoolNames = (tio.schools || []).slice(0, 3).map((s: { name: string }) => s.name).join(', ');

  const title = `${tio.displayName} - Transporte Escolar em ${cityName}/${stateName}`;
  const description = `${tio.displayName} oferece transporte escolar em ${cityName}/${stateName}. ${
    schoolNames ? `Atende: ${schoolNames}.` : ''
  } Prefixo ${tio.prefixo}. Encontre van escolar segura no Alô Tio.`;

  return {
    title,
    description,
    keywords: [
      `transporte escolar ${cityName}`,
      `van escolar ${cityName}`,
      `tio da van ${cityName}`,
      tio.displayName,
      ...((tio.schools || []) as { name: string }[]).map((s: { name: string }) => `transporte escolar ${s.name}`),
    ],
    openGraph: {
      title,
      description,
      url: `${siteUrl}/tios/${id}`,
      type: 'profile',
      images: tio.avatarUrl
        ? [{ url: tio.avatarUrl.startsWith('http') ? tio.avatarUrl : `${apiUrl.replace(/\/api$/, '')}${tio.avatarUrl}`, alt: tio.displayName }]
        : [{ url: '/bannerAlotio.png', alt: 'Alô Tio' }],
    },
    twitter: {
      card: 'summary',
      title,
      description,
    },
    alternates: {
      canonical: `${siteUrl}/tios/${id}`,
    },
  };
}

export default async function TioDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const result = await fetchTioServer(id);

  if (result.status === 'not_found') {
    notFound();
  }

  return <TioDetailClient initialTio={result.status === 'ok' ? result.tio : null} />;
}
