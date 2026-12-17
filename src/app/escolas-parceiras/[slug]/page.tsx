import { cache } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PartnerSchoolDetailClient from './PartnerSchoolDetailClient';

const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://alotio.com.br';
const SLUG_REGEX = /^[a-z0-9-]{2,120}$/i;

export const dynamic = 'force-dynamic';

type PartnerSchoolServerResult =
  | {
      status: 'ok';
      school: {
        displayName: string;
        type: string;
        bio?: string | null;
        city?: { name?: string };
        logoUrl?: string | null;
      };
    }
  | { status: 'not_found' }
  | { status: 'error' };

const fetchPartnerSchoolServer = cache(async function fetchPartnerSchoolServer(
  slug: string,
): Promise<PartnerSchoolServerResult> {
  if (!SLUG_REGEX.test(slug)) {
    return { status: 'not_found' };
  }
  try {
    const response = await fetch(
      `${apiUrl}/marketplace/stores/${encodeURIComponent(slug)}`,
      { cache: 'no-store' },
    );
    if (response.status === 404) return { status: 'not_found' };
    if (!response.ok) return { status: 'error' };
    const school = await response.json();
    if (school.type !== 'ESCOLA') return { status: 'not_found' };
    return { status: 'ok', school };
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
  const result = await fetchPartnerSchoolServer(slug);

  if (result.status === 'not_found') {
    return {
      title: 'Escola parceira não encontrada | Alô Tio',
      robots: { index: false, follow: true },
    };
  }

  if (result.status === 'error') {
    return { title: 'Escola parceira | Alô Tio' };
  }

  const { school } = result;
  const city = school.city?.name ? ` em ${school.city.name}` : '';
  const title = `${school.displayName}${city} | Escola parceira Alô Tio`;
  const description = school.bio || `Conheça benefícios e promoções de ${school.displayName}${city}.`;
  return {
    title,
    description,
    alternates: { canonical: `${siteUrl}/escolas-parceiras/${slug}` },
    openGraph: { title, description, images: school.logoUrl ? [{ url: school.logoUrl }] : undefined },
  };
}

export default async function PartnerSchoolDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const result = await fetchPartnerSchoolServer(slug);

  if (result.status === 'not_found') {
    notFound();
  }

  return <PartnerSchoolDetailClient />;
}