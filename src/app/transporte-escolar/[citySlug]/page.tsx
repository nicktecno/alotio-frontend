import type { Metadata } from 'next';
import Link from '@/components/AppLink';
import { notFound, redirect } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AdSlot from '@/components/AdSlot';
import { ADSENSE_SLOTS } from '@/lib/adsense';
import { JsonLd } from '@/components/seo/JsonLd';
import { TioPublicCard } from '@/components/seo/TioPublicCard';
import {
  fetchCityBySlug,
  fetchNeighborhoodsForCity,
  fetchTiosForGeo,
} from '@/lib/seo-transporte-api';
import { tiosSearchHref } from '@/lib/seo-search-url';
import { neighborhoodSlug } from '@/lib/slug';
import { cityStaticParams } from '@/lib/seo-static-params';
import { SEO_CORE_KEYWORDS } from '@/lib/seo-keywords';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://alotio.com.br';

type Props = { params: Promise<{ citySlug: string }> };

/** Páginas de cidade são pré-geradas em build time (SSG puro, 0 ISR). */
export const dynamic = 'force-static';
export const dynamicParams = false;

export async function generateStaticParams() {
  return cityStaticParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { citySlug } = await params;
  const city = await fetchCityBySlug(citySlug);
  if (!city) {
    return { title: 'Cidade' };
  }
  const { total } = await fetchTiosForGeo({
    cityId: city.id,
    stateId: city.stateId,
    limit: 1,
  });
  const cityLabel = `${city.name}/${city.state.uf}`;
  const title = `Transporte escolar em ${cityLabel} — condutor escolar e van escolar`;
  const countPhrase =
    total > 0
      ? `${total} condutor${total === 1 ? '' : 'es'} escolar${total === 1 ? '' : 'is'} cadastrado${total === 1 ? '' : 's'}. `
      : '';
  const description = `${countPhrase}Condutor escolar, van escolar e motorista de transporte escolar em ${city.name} (${city.state.uf}). Perua escolar, tio da van e transporte por bairro. Busca gratuita no Alô Tio.`;
  return {
    title,
    description,
    keywords: [
      ...SEO_CORE_KEYWORDS,
      `transporte escolar ${city.name}`,
      `van escolar ${city.name}`,
      `condutor escolar ${city.name}`,
      `motorista escolar ${city.name}`,
    ],
    alternates: { canonical: `${siteUrl}/transporte-escolar/${city.slug}` },
    robots: {
      index: total > 0,
      follow: true,
    },
    openGraph: {
      title,
      description,
      url: `${siteUrl}/transporte-escolar/${city.slug}`,
      locale: 'pt_BR',
      type: 'website',
    },
  };
}

export default async function TransporteEscolarCidadePage({ params }: Props) {
  const { citySlug } = await params;
  const city = await fetchCityBySlug(citySlug);
  if (!city) notFound();
  if (city.slug !== citySlug.trim().toLowerCase()) {
    redirect(`/transporte-escolar/${city.slug}`);
  }

  const [neighborhoods, tiosResult] = await Promise.all([
    fetchNeighborhoodsForCity(city.id),
    fetchTiosForGeo({
      cityId: city.id,
      stateId: city.stateId,
      limit: 12,
    }),
  ]);
  const shown = neighborhoods.slice(0, 72);
  const searchHref = tiosSearchHref({
    uf: city.state.uf,
    cidade: city.slug,
  });

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: siteUrl },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Transporte escolar',
        item: `${siteUrl}/transporte-escolar`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: city.name,
        item: `${siteUrl}/transporte-escolar/${city.slug}`,
      },
    ],
  };

  const webPageLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: `Transporte escolar em ${city.name}`,
    description: `Condutor escolar e van escolar em ${city.name}, ${city.state.uf}.`,
    url: `${siteUrl}/transporte-escolar/${city.slug}`,
    about: {
      '@type': 'City',
      name: city.name,
      containedInPlace: {
        '@type': 'AdministrativeArea',
        name: city.state.name,
      },
    },
  };

  const itemListLd =
    tiosResult.data.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: `Condutores escolares em ${city.name}`,
          numberOfItems: tiosResult.total,
          itemListElement: tiosResult.data.map((t, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            url: `${siteUrl}/tios/${t.id}`,
            name: t.displayName,
          })),
        }
      : null;

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <JsonLd data={breadcrumbLd} />
      <JsonLd data={webPageLd} />
      {itemListLd && <JsonLd data={itemListLd} />}
      <Header />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <nav className="mb-6 text-sm text-gray-500">
          <Link href="/" className="hover:text-primary">
            Início
          </Link>
          <span className="mx-2">/</span>
          <Link href="/transporte-escolar" className="hover:text-primary">
            Transporte escolar
          </Link>
          <span className="mx-2">/</span>
          <span className="text-gray-800">{city.name}</span>
        </nav>

        <h1 className="font-heading mb-4 text-3xl font-bold text-primary-900 sm:text-4xl">
          Transporte escolar em {city.name} ({city.state.uf})
        </h1>
        <p className="mb-6 max-w-3xl text-lg leading-relaxed text-gray-600">
          Procurando <strong>condutor escolar</strong>, <strong>van escolar</strong> ou{' '}
          <strong>motorista de transporte escolar</strong> em {city.name}? No Alô Tio você
          encontra profissionais verificados — também chamados de <em>tio da van</em> ou{' '}
          <em>perua escolar</em>, conforme a região.
          {tiosResult.total > 0 && (
            <>
              {' '}
              Há <strong>{tiosResult.total}</strong> transportador
              {tiosResult.total === 1 ? '' : 'es'} cadastrado
              {tiosResult.total === 1 ? '' : 's'} nesta cidade.
            </>
          )}
        </p>

        <div className="mb-10 flex flex-wrap gap-3">
          <Link
            href={searchHref}
            className="inline-block rounded-lg bg-primary px-6 py-3 font-semibold text-white transition hover:bg-primary-600"
          >
            Buscar por escola em {city.name}
          </Link>
          <Link
            href="/transporte-escolar"
            className="inline-block rounded-lg border border-gray-300 px-6 py-3 font-medium text-gray-800 transition hover:bg-white"
          >
            Outras cidades
          </Link>
        </div>

        <AdSlot
          slot={ADSENSE_SLOTS.listingTop}
          format="auto"
          containerClassName="w-full"
          className="mb-10"
        />

        {tiosResult.data.length > 0 && (
          <section className="mb-12" aria-labelledby="tios-cidade-heading">
            <h2
              id="tios-cidade-heading"
              className="font-heading mb-2 text-xl font-semibold text-gray-900"
            >
              Condutores escolares em {city.name}
            </h2>
            <p className="mb-5 max-w-3xl text-sm text-gray-600">
              Perfis verificados que atendem escolas na região. Escolha a escola na busca
              para refinar por bairro e horário.
            </p>
            <ul className="grid gap-4 sm:grid-cols-2">
              {tiosResult.data.map((tio) => (
                <li key={tio.id}>
                  <TioPublicCard tio={tio} heading="h3" />
                </li>
              ))}
            </ul>
            {tiosResult.totalPages > 1 && (
              <p className="mt-6 text-sm text-gray-600">
                Mostrando {tiosResult.data.length} de {tiosResult.total} transportadores.{' '}
                <Link href={searchHref} className="font-medium text-primary hover:underline">
                  Ver todos e filtrar por escola
                </Link>
              </p>
            )}
          </section>
        )}

        {shown.length > 0 && (
          <>
            <h2 className="font-heading mb-3 text-xl font-semibold text-gray-900">
              Transporte escolar por bairro em {city.name}
            </h2>
            <p className="mb-4 max-w-3xl text-sm text-gray-600">
              Páginas com foco em <strong>transporte escolar no bairro</strong> e sinónimos
              (condutor escolar, van escolar).
            </p>
            <ul className="mb-6 flex flex-wrap gap-2">
              {shown.map((n) => {
                const slug = neighborhoodSlug(n.name);
                return (
                  <li key={n.id}>
                    <Link
                      href={tiosSearchHref({
                        uf: city.state.uf,
                        cidade: city.slug,
                        bairro: slug,
                      })}
                      className="inline-block rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-800 transition hover:border-primary hover:text-primary"
                    >
                      {n.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
            {neighborhoods.length > shown.length && (
              <p className="mb-8 text-sm text-gray-500">
                E mais {neighborhoods.length - shown.length} bairros cadastrados.
              </p>
            )}
          </>
        )}

        {neighborhoods.length === 0 && tiosResult.data.length === 0 && (
          <p className="mb-8 text-gray-600">
            Ainda não há transportadores ou bairros cadastrados para esta cidade.{' '}
            <Link href={searchHref} className="font-medium text-primary hover:underline">
              Tente a busca
            </Link>
            .
          </p>
        )}

        <AdSlot
          slot={ADSENSE_SLOTS.listingBottom}
          format="auto"
          containerClassName="w-full"
          className="my-8"
        />

        {/* Guia Editorial de Regulamentação e Contratação na Cidade */}
        <section className="mt-12 space-y-8 border-t border-gray-200 pt-10">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 shadow-sm space-y-5">
            <h2 className="font-heading text-2xl font-bold text-primary-900">
              Como contratar transporte escolar seguro em {city.name} ({city.state.uf})
            </h2>
            <p className="text-gray-700 leading-relaxed">
              A contratação de uma <strong>van escolar</strong> ou <strong>condutor escolar</strong> em{' '}
              <strong>{city.name}</strong> exige atenção às normas de segurança estabelecidas pelo Código de
              Trânsito Brasileiro (Arts. 136 a 139 do CTB), pelo CONTRAN e pelo órgão municipal de trânsito
              de {city.name} e do DETRAN-{city.state.uf}. Todo veículo destinado à condução coletiva de escolares
              precisa passar por inspeções semestrais obrigatórias para verificação de itens mecânicos, elétricos
              e equipamentos de segurança.
            </p>

            <div className="grid gap-5 sm:grid-cols-2 pt-2">
              <div className="rounded-xl bg-blue-50/60 border border-blue-100 p-5">
                <h3 className="font-heading font-bold text-primary-900 mb-2">
                  📋 Checklist obrigatório do veículo (Art. 136 CTB)
                </h3>
                <ul className="list-disc list-inside space-y-1.5 text-sm text-gray-700">
                  <li>Registro como veículo de passageiros e autorização municipal (alvará/prefixo visível).</li>
                  <li>Pintura de faixa horizontal amarela de 40 cm de largura com o dístico <strong>ESCOLAR</strong>.</li>
                  <li>Cintos de segurança em número igual à lotação oficial aprovada na vistoria.</li>
                  <li>Equipamento registrador instantâneo inalterável de velocidade e tempo (tacógrafo).</li>
                  <li>Lanternas de luz branca, fosca ou amarela nas extremidades superiores dianteiras e vermelhas na traseira.</li>
                </ul>
              </div>

              <div className="rounded-xl bg-emerald-50/60 border border-emerald-100 p-5">
                <h3 className="font-heading font-bold text-emerald-950 mb-2">
                  👨‍✈️ Requisitos legais do condutor (Art. 138 CTB)
                </h3>
                <ul className="list-disc list-inside space-y-1.5 text-sm text-gray-700">
                  <li>Idade superior a 21 (vinte e um) anos completos.</li>
                  <li>Carteira Nacional de Habilitação (CNH) na categoria <strong>D</strong> ou <strong>E</strong> com EAR.</li>
                  <li>Aprovação em curso especializado para transporte de escolares homologado pelo DETRAN-{city.state.uf}.</li>
                  <li>Não ter cometido mais de uma infração gravíssima nos últimos 12 meses.</li>
                  <li>Apresentação de certidões negativas de antecedentes criminais atualizadas.</li>
                </ul>
              </div>
            </div>

            <div className="pt-2 space-y-3">
              <h3 className="font-heading text-lg font-bold text-gray-900">
                Perguntas Frequentes sobre Van Escolar em {city.name}
              </h3>
              <div className="space-y-3 text-sm text-gray-700">
                <div className="rounded-xl border border-gray-200 p-4">
                  <p className="font-bold text-gray-900 mb-1">
                    1. Como verificar se uma van escolar é credenciada em {city.name}?
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    Solicite ao transportador o número do seu <strong>prefixo municipal</strong> (informado no perfil
                    de cada motorista aqui no Alô Tio) e confira o selo de vistoria semestral fixado no para-brisa do
                    veículo, além da credencial de condutor emitida pela prefeitura de {city.name} ou DETRAN-{city.state.uf}.
                  </p>
                </div>
                <div className="rounded-xl border border-gray-200 p-4">
                  <p className="font-bold text-gray-900 mb-1">
                    2. Como funciona o pagamento das mensalidades e meses de férias?
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    O transporte escolar privado funciona sob regime de reserva anual ou semestral de vaga. Na maioria
                    dos contratos em {city.name}, o valor anual do serviço é dividido em 12 parcelas mensais iguais
                    (incluindo janeiro, julho e dezembro). Certifique-se de registrar todas as condições em um{' '}
                    <Link href="/guias/contrato-transporte-escolar-cuidados" className="text-primary font-semibold hover:underline">
                      contrato de transporte escolar escrito
                    </Link>
                    .
                  </p>
                </div>
                <div className="rounded-xl border border-gray-200 p-4">
                  <p className="font-bold text-gray-900 mb-1">
                    3. Crianças pequenas precisam de cadeirinha ou monitor na van escolar?
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    A presença de monitor(a) acompanhante e dispositivos de retenção adequados à faixa etária trazem
                    segurança essencial no embarque e desembarque em {city.name}. Nos perfis do Alô Tio você pode
                    verificar quais veículos contam com monitor de crianças, ar-condicionado e TV.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-100">
              <Link
                href="/guias/como-escolher-transporte-escolar-seguro"
                className="text-sm font-semibold text-primary hover:underline"
              >
                📖 Guia: Como escolher transporte escolar seguro →
              </Link>
              <Link
                href="/guias/legislacao-transporte-escolar-ctb"
                className="text-sm font-semibold text-primary hover:underline"
              >
                ⚖️ Exigências do CTB para Vans Escolares →
              </Link>
              <Link
                href="/sindicatos"
                className="text-sm font-semibold text-primary hover:underline"
              >
                🏛️ Sindicatos e Associações em {city.state.uf} →
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
