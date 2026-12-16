/**
 * Params pré-renderizados no build das rotas de SEO.
 *
 * Sem isto cada URL do sitemap ainda não visitada vira render on-demand, que
 * bate na API e acorda o compute do Neon — o rastreamento contínuo dos
 * buscadores mantém o banco ativo 24/7. Pré-renderizando, o trabalho de banco
 * fica concentrado numa única janela de build.
 */
import {
  fetchAllApprovedTioIds,
  fetchAllCitiesWithTios,
} from '@/lib/seo-transporte-api';

function cap(raw: string | undefined, fallback: number): number {
  const n = Number(raw);
  return Number.isFinite(n) && n >= 0 ? n : fallback;
}

const MAX_CITY_PATHS = cap(process.env.SEO_PRERENDER_MAX_CITIES, 2_000);
const MAX_TIO_PATHS = cap(process.env.SEO_PRERENDER_MAX_TIOS, 0);

export async function cityStaticParams(): Promise<{ citySlug: string }[]> {
  const cities = await fetchAllCitiesWithTios();
  return cities
    .slice(0, MAX_CITY_PATHS)
    .map((c) => ({ citySlug: c.slug }));
}

export async function tioStaticParams(): Promise<{ id: string }[]> {
  if (MAX_TIO_PATHS <= 0) return [];
  const ids = await fetchAllApprovedTioIds();
  return ids.slice(0, MAX_TIO_PATHS).map((id) => ({ id }));
}
