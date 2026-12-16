import type { Metadata } from 'next';
import Link from '@/components/AppLink';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AdSlot from '@/components/AdSlot';
import { ADSENSE_SLOTS } from '@/lib/adsense';
import { JsonLd } from '@/components/seo/JsonLd';
import { fetchAllCitiesWithTios } from '@/lib/seo-transporte-api';
import { SEO_CORE_KEYWORDS } from '@/lib/seo-keywords';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://alotio.com.br';

const PAGE_DESCRIPTION =
  'Encontre e busque transporte escolar, condutor escolar e van escolar por cidade e bairro. Motoristas verificados e perua escolar na sua região. Busca gratuita no Alô Tio.';

export const metadata: Metadata = {
  title: 'Encontrar transporte escolar por cidade e bairro — condutor escolar',
  description: PAGE_DESCRIPTION,
  keywords: [
    ...SEO_CORE_KEYWORDS,
    'transporte escolar por bairro',
    'condutor escolar perto de mim',
    'van escolar por cidade',
  ],
  alternates: { canonical: `${siteUrl}/transporte-escolar` },
  openGraph: {
    title: 'Encontrar transporte escolar por cidade e bairro | Alô Tio',
    description:
      'Encontre condutor escolar, van escolar e transporte escolar verificados por região.',
    url: `${siteUrl}/transporte-escolar`,
    locale: 'pt_BR',
    type: 'website',
  },
};

/** Página estática gerada no build (SSG puro, 0 ISR). */
export const dynamic = 'force-static';

export default async function TransporteEscolarHubPage() {
  const cities = await fetchAllCitiesWithTios();
  const byUf = cities.reduce<Record<string, typeof cities>>((acc, c) => {
    const uf = c.state?.uf ?? 'BR';
    if (!acc[uf]) acc[uf] = [];
    acc[uf].push(c);
    return acc;
  }, {});
  const ufs = Object.keys(byUf).sort((a, b) => a.localeCompare(b, 'pt-BR'));

  const webPageLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Transporte escolar por cidade e bairro',
    description: PAGE_DESCRIPTION,
    url: `${siteUrl}/transporte-escolar`,
    isPartOf: { '@type': 'WebSite', name: 'Alô Tio', url: siteUrl },
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <JsonLd data={webPageLd} />
      <Header />
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">
        <nav className="text-sm text-gray-500 mb-6">
          <Link href="/" className="hover:text-primary">
            Início
          </Link>
          <span className="mx-2">/</span>
          <span className="text-gray-800">Transporte escolar</span>
        </nav>

        <h1 className="font-heading text-3xl sm:text-4xl font-bold text-primary-900 mb-4">
          Transporte escolar por cidade e bairro
        </h1>
        <p className="text-lg text-gray-600 mb-8 max-w-3xl leading-relaxed">
          O Alô Tio reúne <strong>condutores escolares</strong>, <strong>motoristas de van escolar</strong> e{' '}
          <strong>transporte escolar</strong> verificado. Escolha sua região abaixo para ver páginas com bairros e
          palavras-chave como <em>van escolar</em>, <em>perua escolar</em> e <em>tio da van</em> na sua cidade — depois
          use a busca para filtrar por escola.
        </p>

        <Link
          href="/tios"
          className="inline-block mb-10 bg-primary hover:bg-primary-600 text-white font-semibold px-6 py-3 rounded-lg transition"
        >
          Ir para a busca de tios
        </Link>

        <AdSlot
          slot={ADSENSE_SLOTS.listingTop}
          format="auto"
          containerClassName="w-full"
          className="mb-10"
        />

        <h2 className="font-heading text-xl font-semibold text-gray-900 mb-4">Cidades com transportadores</h2>
        <div className="space-y-8">
          {ufs.map((uf) => (
            <section key={uf}>
              <h3 className="text-sm font-bold text-primary-700 uppercase tracking-wide mb-3">{uf}</h3>
              <ul className="flex flex-wrap gap-2">
                {byUf[uf]
                  .sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'))
                  .map((c) => (
                    <li key={c.id}>
                      <Link
                        href={`/transporte-escolar/${c.slug}`}
                        className="inline-block px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-gray-800 text-sm hover:border-primary hover:text-primary transition"
                      >
                        {c.name}
                      </Link>
                    </li>
                  ))}
              </ul>
            </section>
          ))}
        </div>

        {cities.length === 0 && (
          <p className="text-gray-500">Não foi possível carregar as cidades agora. Tente a busca em /tios.</p>
        )}

        <AdSlot
          slot={ADSENSE_SLOTS.listingBottom}
          format="auto"
          containerClassName="w-full"
          className="my-8"
        />

        {/* Guia Editorial Completo no Hub de Transporte Escolar */}
        <section className="mt-14 space-y-6 border-t border-gray-200 pt-10">
          <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-sm space-y-5">
            <h2 className="font-heading text-2xl font-bold text-primary-900">
              Guia Nacional de Transporte Escolar: Segurança, Legislação e Direitos das Famílias
            </h2>
            <p className="text-gray-700 leading-relaxed">
              O transporte escolar no Brasil é uma atividade rigorosamente regulamentada pelos Artigos 136 a 139 do
              Código de Trânsito Brasileiro (Lei nº 9.503/1997), pelas Resoluções do CONTRAN e pelas secretarias
              municipais de mobilidade urbana. O objetivo do <strong>Alô Tio</strong> é conectar pais, mães e
              responsáveis a transportadores autônomos e empresas de transporte escolar regularizados, oferecendo
              transparência sobre o prefixo do veículo, escolas atendidas, bairros cobertos e avaliações de outras famílias.
            </p>
            <div className="grid sm:grid-cols-3 gap-5 pt-2">
              <div className="bg-gray-50 p-5 rounded-xl border border-gray-200">
                <h3 className="font-heading font-bold text-primary-900 mb-2">1. Busca por Escola e Bairro</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Ao selecionar sua cidade acima ou acessar a busca principal, você filtra diretamente os motoristas
                  que fazem a rota entre o seu bairro e o portão da escola do seu filho nos turnos da manhã, tarde ou noite.
                </p>
              </div>
              <div className="bg-gray-50 p-5 rounded-xl border border-gray-200">
                <h3 className="font-heading font-bold text-primary-900 mb-2">2. Conferência de Credenciais</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Todo condutor cadastrado no Alô Tio informa seu número de registro ou prefixo municipal. Recomendamos
                  sempre conferir o selo de vistoria semestral no para-brisa e realizar uma visita presencial à van.
                </p>
              </div>
              <div className="bg-gray-50 p-5 rounded-xl border border-gray-200">
                <h3 className="font-heading font-bold text-primary-900 mb-2">3. Contrato e Contato Direto</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  A negociação é feita diretamente com o transportador pelo WhatsApp, sem taxas ou comissões para os
                  pais. Utilize nossos guias jurídicos para assinar um contrato de transporte escolar claro e seguro.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-4 pt-3 text-sm font-semibold">
              <Link href="/guias" className="text-primary hover:underline">
                📚 Acessar Central de Guias e Legislação →
              </Link>
              <Link href="/ferramentas/calculadora-mensalidade" className="text-primary hover:underline">
                🧮 Calculadora de Custos para Transportadores →
              </Link>
              <Link href="/sindicatos" className="text-primary hover:underline">
                🏛️ Diretório Nacional de Sindicatos e Associações →
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
