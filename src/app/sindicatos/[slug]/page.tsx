import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SindicatoDetailClient from './SindicatoDetailClient';
import { findSindicatoByIdOrSlug } from '@/data/sindicatos-list';
import { JsonLd } from '@/components/seo/JsonLd';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://alotio.com.br';
const SLUG_REGEX = /^[a-z0-9-]{2,140}$/i;

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const localItem = findSindicatoByIdOrSlug(slug);

  let title = 'Sindicato ou Associação de Transporte Escolar | Alô Tio';
  let description =
    'Informações de contato, diretoria, vistorias e serviços para condutores de transporte escolar.';
  const ogImage = `${siteUrl}/bannerAlotio.png`;

  if (localItem) {
    const siglaOrName = localItem.sigla || localItem.nome;
    const location = localItem.cidade
      ? ` em ${localItem.cidade} (${localItem.uf})`
      : localItem.uf
        ? ` (${localItem.uf})`
        : '';
    const tipoLabel =
      localItem.tipo === 'associacao'
        ? 'Associação de Transporte Escolar'
        : localItem.tipo === 'cooperativa'
          ? 'Cooperativa de Transporte Escolar'
          : 'Sindicato de Transporte Escolar';

    title = `${siglaOrName} - ${tipoLabel}${location} | Alô Tio`;
    description =
      localItem.observacoes ||
      `Conheça a atuação, telefones, WhatsApp, diretoria e serviços da ${siglaOrName}${location}. Entidade representativa de condutores de vans escolares legalizados.`;
  }

  return {
    title,
    description,
    alternates: { canonical: `${siteUrl}/sindicatos/${slug}` },
    robots: {
      index: Boolean(localItem),
      follow: true,
    },
    openGraph: {
      title,
      description,
      url: `${siteUrl}/sindicatos/${slug}`,
      images: [{ url: ogImage, alt: title }],
    },
  };
}

export default async function SindicatoDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const localItem = findSindicatoByIdOrSlug(slug);

  if (!localItem && !SLUG_REGEX.test(slug)) {
    notFound();
  }

  const jsonLdData = localItem
    ? {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: localItem.nome,
        alternateName: localItem.sigla,
        description: localItem.observacoes || `Entidade representativa de condutores de transporte escolar.`,
        address: {
          '@type': 'PostalAddress',
          addressLocality: localItem.cidade,
          addressRegion: localItem.uf,
          addressCountry: 'BR',
        },
        telephone: localItem.telefone || localItem.telefoneFixo,
        email: localItem.email,
        url: localItem.website || `${siteUrl}/sindicatos/${slug}`,
      }
    : null;

  return (
    <>
      {jsonLdData && <JsonLd data={jsonLdData} />}
      <SindicatoDetailClient />
    </>
  );
}
