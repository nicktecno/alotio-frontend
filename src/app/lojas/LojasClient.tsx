'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from '@/components/AppLink';
import { useSearchParams } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { api, assetUrl } from '@/lib/api';
import type { City, State, Store, StoreType } from '@/types';

function regionsLabel(store: Store): string {
  const names = (store.serviceCities ?? []).map(
    (sc) => `${sc.city.name}${sc.city.state?.uf ? `/${sc.city.state.uf}` : ''}`,
  );
  if (names.length === 0) return store.city ? store.city.name : '';
  if (names.length <= 2) return names.join(', ');
  return `${names.slice(0, 2).join(', ')} +${names.length - 2}`;
}

function StoreCard({ store }: { store: Store }) {
  const premium = store.plan === 'PREMIUM';
  const regions = regionsLabel(store);
  return (
    <Link
      href={`/lojas/${store.slug}`}
      className={`block rounded-xl p-5 border transition hover:shadow-md ${
        premium
          ? 'border-secondary-300 bg-secondary-50 ring-1 ring-secondary-200'
          : 'border-gray-200 bg-white'
      }`}
    >
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-lg bg-gray-100 overflow-hidden flex items-center justify-center shrink-0">
          {store.logoUrl ? (
            <img
              src={assetUrl(store.logoUrl) ?? ''}
              alt={store.displayName}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-2xl">{store.type === 'VAN' ? '🚐' : '🔧'}</span>
          )}
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-semibold text-primary-900 truncate">
              {store.displayName}
            </h3>
            {premium && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-secondary text-white">
                DESTAQUE
              </span>
            )}
          </div>
          <p className="text-sm text-gray-500">
            {store.type === 'VAN' ? 'Vans e veículos' : 'Peças e acessórios'}
            {regions ? ` · ${regions}` : ''}
          </p>
          {typeof store._count?.products === 'number' && (
            <p className="text-xs text-gray-400 mt-0.5">
              {store._count.products} anúncio(s)
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}

export default function LojasClient() {
  const searchParams = useSearchParams();
  const initialType =
    searchParams.get('type') === 'VAN' || searchParams.get('type') === 'PECAS'
      ? (searchParams.get('type') as StoreType)
      : '';
  const [stores, setStores] = useState<Store[]>([]);
  const [featured, setFeatured] = useState<Store[]>([]);
  const [loading, setLoading] = useState(true);
  const [type, setType] = useState<StoreType | ''>(initialType);
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const [states, setStates] = useState<State[]>([]);
  const [cities, setCities] = useState<City[]>([]);
  const [stateId, setStateId] = useState('');
  const [cityId, setCityId] = useState('');

  useEffect(() => {
    api
      .marketplaceFeatured(6, { excludeTypes: 'ESCOLA,SINDICATO' })
      .then(setFeatured)
      .catch(() => setFeatured([]));
    (api.getStates(true) as Promise<State[]>)
      .then(setStates)
      .catch(() => setStates([]));
  }, []);

  useEffect(() => {
    setCityId('');
    if (!stateId) {
      setCities([]);
      return;
    }
    api
      .getCities(stateId, true)
      .then((c) => setCities(c as City[]))
      .catch(() => setCities([]));
  }, [stateId]);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const params: Record<string, string> = { limit: '24', excludeTypes: 'ESCOLA,SINDICATO' };
      if (type) params.type = type;
      if (search) params.search = search;
      if (cityId) params.cityId = cityId;
      else if (stateId) params.stateId = stateId;
      const res = await api.marketplaceListStores(params);
      setStores(res.data);
    } catch {
      setStores([]);
    } finally {
      setLoading(false);
    }
  }, [type, search, stateId, cityId]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    const t = setTimeout(() => setSearch(searchInput.trim()), 400);
    return () => clearTimeout(t);
  }, [searchInput]);

  const hasFilter = !!(search || type || stateId || cityId);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-gray-50">
        <section className="bg-primary py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-white">
              Lojas de vans e peças
            </h1>
            <p className="text-primary-100 mt-2">
              Anúncios de vans escolares e peças. Fale direto com o vendedor.
            </p>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {featured.length > 0 && !hasFilter && (
            <section className="mb-10">
              <h2 className="text-xl font-bold text-primary-900 mb-4">
                ⭐ Lojas em destaque
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {featured.map((s) => (
                  <StoreCard key={s.id} store={s} />
                ))}
              </div>
            </section>
          )}

          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <input
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Buscar loja pelo nome…"
              className="flex-1 bg-white border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-primary outline-none"
            />
            <select
              value={type}
              onChange={(e) => setType(e.target.value as StoreType | '')}
              className="bg-white border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-primary outline-none"
            >
              <option value="">Todos os tipos</option>
              <option value="VAN">Vans / veículos</option>
              <option value="PECAS">Peças e acessórios</option>
            </select>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <select
              value={stateId}
              onChange={(e) => setStateId(e.target.value)}
              className="flex-1 bg-white border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-primary outline-none"
            >
              <option value="">Todos os estados</option>
              {states.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
            <select
              value={cityId}
              onChange={(e) => setCityId(e.target.value)}
              disabled={!stateId}
              className="flex-1 bg-white border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-primary outline-none disabled:opacity-60"
            >
              <option value="">Todas as cidades</option>
              {cities.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {loading ? (
            <p className="text-gray-500">Carregando…</p>
          ) : stores.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-200 p-8 text-center space-y-3">
              <p className="text-gray-800 font-semibold text-lg">
                Nenhuma loja encontrada para os filtros selecionados.
              </p>
              <p className="text-sm text-gray-500 max-w-xl mx-auto">
                Experimente limpar o filtro de estado/cidade ou confira abaixo nosso guia técnico para compra, adaptação e manutenção preventiva de vans escolares.
              </p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {stores.map((s) => (
                <StoreCard key={s.id} store={s} />
              ))}
            </div>
          )}

          {/* Guia Editorial de Compra, Adaptação e Manutenção de Vans Escolares */}
          <section className="mt-12 bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="font-heading text-2xl font-bold text-primary-900 mb-3">
                Guia para Transportadores: Como Comprar, Adaptar e Manter sua Van Escolar
              </h2>
              <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                A aquisição ou renovação de uma <strong>van escolar</strong> (como Renault Master, Mercedes-Benz
                Sprinter, Fiat Ducato, Peugeot Boxer, Citroën Jumper ou Ford Transit) é o principal investimento do
                condutor escolar autônomo. Além do estado mecânico do motor e câmbio, é fundamental observar a
                homologação da transformação para transporte de passageiros e a idade máxima de frota permitida pela
                prefeitura do seu município.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-5">
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-5">
                <h3 className="font-heading font-bold text-primary-900 mb-2">
                  🚐 1. Homologação e Capacidade (CAT/CSV)
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  Ao adquirir uma van transformada para escolar (15 a 21 lugares), verifique se a modificação consta no
                  CRLV-e com Certificado de Segurança Veicular (CSV) do INMETRO e se a distribuição das bancadas atende
                  às normas de espaçamento e cintos individuais do CONTRAN.
                </p>
              </div>
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-5">
                <h3 className="font-heading font-bold text-primary-900 mb-2">
                  🔧 2. Itens Obrigatórios para Vistoria
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  Antes da inspeção semestral, revise o cronotacógrafo aferido pelo INMETRO, limitadores de abertura nos
                  vidros corrediços (máximo de 10 cm), faixa lateral amarela refletiva ou pintada, pneus sem reformas
                  proibidas e sistema de iluminação de posição superior.
                </p>
              </div>
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-5">
                <h3 className="font-heading font-bold text-primary-900 mb-2">
                  📊 3. Planejamento de Custos e Depreciação
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  Inclua sempre a depreciação anual do veículo, troca preventiva de kit de embreagem, pastilhas de
                  freio, óleo e filtros no cálculo da mensalidade cobrada das famílias para manter sua operação
                  saudável e lucrativa.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-3 border-t border-gray-100 text-xs sm:text-sm font-semibold">
              <Link href="/guias/checklist-vistoria-van-escolar-equipamentos-obrigatorios" className="text-primary hover:underline">
                🔧 Guia Completo de Manutenção Preventiva para Vistoria →
              </Link>
              <Link href="/guias/legislacao-transporte-escolar-ctb" className="text-primary hover:underline">
                ⚖️ Exigências Legais do CTB para Vans Escolares →
              </Link>
              <Link href="/ferramentas/calculadora-mensalidade" className="text-primary hover:underline">
                🧮 Calculadora de Custos e Mensalidade da Van →
              </Link>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
