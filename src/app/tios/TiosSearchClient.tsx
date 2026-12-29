'use client';

import { useEffect, useState, useCallback, useRef, type ReactNode } from 'react';
import Link from '@/components/AppLink';
import { useSearchParams } from 'next/navigation';
import { MdMyLocation } from 'react-icons/md';
import toast from 'react-hot-toast';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AdSlot from '@/components/AdSlot';
import { ADSENSE_SLOTS } from '@/lib/adsense';
import { api, assetUrl, ApiError } from '@/lib/api';
import { useStates, useCities, useSchools, useNeighborhoods } from '@/lib/swr';
import type { TioPublicView, PaginatedResponse } from '@/types';
import Loading from '@/components/Loading';
import BreadcrumbJsonLd from '@/components/BreadcrumbJsonLd';
import { syncTiosSearchUrl } from '@/lib/seo-search-url';
import { neighborhoodSlug } from '@/lib/slug';
import { lookupCep } from '@/lib/viacep';

function normMatch(s: string): string {
  return s
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .trim();
}

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://alotio.com.br';

export type TiosSearchInitialFilters = {
  stateId?: string;
  cityId?: string;
  neighborhoodId?: string;
  schoolId?: string;
  page?: number;
};

export default function TiosSearchClient({
  initialFilters,
  geoPreview,
}: {
  initialFilters?: TiosSearchInitialFilters;
  /** HTML indexável (SSR) quando a URL traz uf/cidade — oculto após busca por escola. */
  geoPreview?: ReactNode;
}) {
  const searchParams = useSearchParams();
  const spState = searchParams?.get('stateId') || '';
  const spUf = searchParams?.get('uf') || '';
  const spCity = searchParams?.get('cityId') || '';
  const spCidade = searchParams?.get('cidade') || '';
  const spSchool = searchParams?.get('schoolId') || searchParams?.get('escola') || '';
  const spNeighborhood = searchParams?.get('neighborhoodId') || searchParams?.get('bairro') || '';
  const spPageRaw = searchParams?.get('page');
  const spPage = spPageRaw ? parseInt(spPageRaw, 10) : 1;

  const init = initialFilters ?? {};
  const [selectedState, setSelectedState] = useState(init.stateId || spState);
  const [selectedCity, setSelectedCity] = useState(init.cityId || spCity);
  const [selectedSchool, setSelectedSchool] = useState(init.schoolId || spSchool);
  const [selectedNeighborhood, setSelectedNeighborhood] = useState(
    init.neighborhoodId || spNeighborhood,
  );
  const [searchName, setSearchName] = useState('');
  const [tios, setTios] = useState<TioPublicView[]>([]);
  const [totalPages, setTotalPages] = useState(0);
  const [page, setPage] = useState(Math.max(1, init.page || spPage || 1));
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [locatingGeo, setLocatingGeo] = useState(false);
  const [cepInput, setCepInput] = useState('');
  const [loadingCep, setLoadingCep] = useState(false);
  const [pendingCityName, setPendingCityName] = useState<string | null>(null);
  const [pendingCepBairroLabel, setPendingCepBairroLabel] = useState<string | null>(null);
  const [pendingCityId, setPendingCityId] = useState<string | null>(null);
  const pendingCityIdRef = useRef<string | null>(null);
  pendingCityIdRef.current = pendingCityId;
  const hydratedStateRef = useRef(false);
  const hydratedCityRef = useRef(false);
  const hydratedNeighborhoodRef = useRef(false);
  const searchSeqRef = useRef(0);

  const { data: states = [], isLoading: loadingStates } = useStates(true);
  const { data: cities = [], isLoading: loadingCities } = useCities(selectedState || undefined, true);
  const { data: schools = [], isLoading: loadingSchoolsData } = useSchools(
    selectedCity || undefined,
    undefined,
    true,
  );
  const { data: neighborhoods = [], isLoading: loadingNeighborhoods } = useNeighborhoods(
    selectedCity || undefined,
  );
  const loadingSchools = loadingSchoolsData || loadingNeighborhoods;

  const handleStateChange = (value: string) => {
    hydratedStateRef.current = true;
    hydratedCityRef.current = true;
    hydratedNeighborhoodRef.current = true;
    searchSeqRef.current += 1;
    setLoading(false);
    setPendingCityId(null);
    setPendingCepBairroLabel(null);
    setSelectedState(value);
    setSelectedCity('');
    setSelectedSchool('');
    setSelectedNeighborhood('');
    setTios([]);
    setHasSearched(false);
    setPage(1);
  };

  const handleCityChange = (value: string) => {
    hydratedCityRef.current = true;
    hydratedNeighborhoodRef.current = true;
    searchSeqRef.current += 1;
    setLoading(false);
    setPendingCityId(null);
    setPendingCepBairroLabel(null);
    setSelectedCity(value);
    setSelectedSchool('');
    setSelectedNeighborhood('');
    setTios([]);
    setHasSearched(false);
    setPage(1);
  };

  const handleSchoolChange = (value: string) => {
    hydratedStateRef.current = true;
    hydratedCityRef.current = true;
    hydratedNeighborhoodRef.current = true;
    setSelectedSchool(value);
    setSelectedNeighborhood('');
    setPage(1);
    if (!value) {
      searchSeqRef.current += 1;
      setLoading(false);
      setTios([]);
      setHasSearched(false);
    }
  };

  const search = useCallback(async () => {
    if (!selectedSchool) return;
    const seq = ++searchSeqRef.current;
    setLoading(true);
    setHasSearched(true);
    const params: Record<string, string> = { page: String(page), limit: '12' };
    if (selectedState) params.stateId = selectedState;
    if (selectedCity) params.cityId = selectedCity;
    params.schoolId = selectedSchool;
    if (selectedNeighborhood) params.neighborhoodId = selectedNeighborhood;
    if (searchName.trim()) params.name = searchName.trim();

    try {
      const res = (await api.searchTios(params)) as PaginatedResponse<TioPublicView>;
      if (seq !== searchSeqRef.current) return;
      setTios(res.data);
      setTotalPages(res.totalPages);
    } finally {
      if (seq === searchSeqRef.current) {
        setLoading(false);
      }
    }
  }, [page, selectedState, selectedCity, selectedSchool, selectedNeighborhood, searchName]);

  useEffect(() => {
    if (selectedSchool) {
      search();
    }
  }, [selectedSchool, selectedNeighborhood, page, search]);

  /** Após escolher o estado, aplica cidade vinda da geolocalização quando a lista SWR carregar. */
  useEffect(() => {
    const pending = pendingCityIdRef.current;
    if (!pending || !selectedState) return;
    if (loadingCities) return;
    const found = cities.find((c) => c.id === pending);
    if (found) {
      setSelectedCity(pending);
      setSelectedSchool('');
      setSelectedNeighborhood('');
      setTios([]);
      setHasSearched(false);
      setPage(1);
      setPendingCityId(null);
      toast.success(`${found.name} — escolha a escola abaixo.`);
      return;
    }
    if (cities.length > 0) {
      setPendingCityId(null);
      toast.error(
        'Não encontramos uma cidade com transportadores cadastrados que corresponda exatamente à sua posição. Escolha a cidade manualmente.',
      );
      return;
    }
    setPendingCityId(null);
    toast.error(
      'Nenhuma cidade com transportadores neste estado para combinar com o GPS. Escolha a cidade manualmente.',
    );
  }, [pendingCityId, selectedState, cities, loadingCities]);

  /** Filtros vindos de páginas GEO (?uf=&cidade=&bairro=). */
  useEffect(() => {
    if (!init.neighborhoodId || !selectedCity || loadingNeighborhoods) return;
    if (neighborhoods.some((n) => n.id === init.neighborhoodId)) {
      setSelectedNeighborhood(init.neighborhoodId);
    }
  }, [
    init.neighborhoodId,
    selectedCity,
    neighborhoods,
    loadingNeighborhoods,
  ]);

  /** Resolve ?uf=SP (ou sufixo -uf de ?cidade=sorocaba-sp) para stateId */
  useEffect(() => {
    if (hydratedStateRef.current) return;
    if (selectedState) {
      hydratedStateRef.current = true;
      return;
    }
    const effectiveUf = spUf || (spCidade.match(/-([a-z]{2})$/i)?.[1] ?? '');
    if (loadingStates || !effectiveUf || states.length === 0) return;
    const match = states.find(
      (s) => s.uf.toLowerCase() === effectiveUf.toLowerCase(),
    );
    if (match) {
      hydratedStateRef.current = true;
      setSelectedState(match.id);
    }
  }, [states, loadingStates, spUf, spCidade, selectedState]);

  /** Resolve ?cidade=slug para cityId */
  useEffect(() => {
    if (hydratedCityRef.current) return;
    if (selectedCity) {
      hydratedCityRef.current = true;
      return;
    }
    if (loadingCities || !spCidade || cities.length === 0) return;
    const norm = spCidade.toLowerCase();
    const match = cities.find(
      (c) => c.slug === norm || c.slug.startsWith(`${norm}-`),
    );
    if (match) {
      hydratedCityRef.current = true;
      setSelectedCity(match.id);
    }
  }, [cities, loadingCities, spCidade, selectedCity]);

  /** Resolve ?bairro=slug para neighborhoodId */
  useEffect(() => {
    if (hydratedNeighborhoodRef.current) return;
    if (selectedNeighborhood) {
      hydratedNeighborhoodRef.current = true;
      return;
    }
    if (loadingNeighborhoods || !spNeighborhood || neighborhoods.length === 0) return;
    const norm = spNeighborhood.toLowerCase();
    const match = neighborhoods.find(
      (n) => neighborhoodSlug(n.name) === norm,
    );
    if (match) {
      hydratedNeighborhoodRef.current = true;
      setSelectedNeighborhood(match.id);
    }
  }, [neighborhoods, loadingNeighborhoods, spNeighborhood, selectedNeighborhood]);

  /** URL compartilhável — replaceState (sem round-trip ao server / Vercel). */
  useEffect(() => {
    if (selectedState && loadingStates) return;
    if (selectedCity && loadingCities) return;
    if (selectedNeighborhood && loadingNeighborhoods) return;

    const state = states.find((s) => s.id === selectedState);
    const city = cities.find((c) => c.id === selectedCity);
    const neighborhood = neighborhoods.find((n) => n.id === selectedNeighborhood);

    syncTiosSearchUrl({
      uf: state?.uf,
      cidade: city?.slug,
      bairro: neighborhood ? neighborhoodSlug(neighborhood.name) : undefined,
      escola: selectedSchool || undefined,
      page: selectedSchool ? page : undefined,
    });
  }, [
    selectedState,
    selectedCity,
    selectedNeighborhood,
    selectedSchool,
    page,
    states,
    cities,
    neighborhoods,
    loadingStates,
    loadingCities,
    loadingNeighborhoods,
  ]);

  const useMyLocation = useCallback(() => {
    if (!navigator.geolocation) {
      toast.error('Seu navegador não suporta localização.');
      return;
    }
    setLocatingGeo(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const res = await api.resolveCityFromLocation(
            pos.coords.latitude,
            pos.coords.longitude,
            true,
          );
          hydratedStateRef.current = true;
          hydratedCityRef.current = true;
          hydratedNeighborhoodRef.current = true;
          searchSeqRef.current += 1;
          setLoading(false);
          setPendingCityId(null);
          setPendingCepBairroLabel(null);
          setSelectedState(res.stateId);
          setSelectedCity('');
          setSelectedSchool('');
          setSelectedNeighborhood('');
          setTios([]);
          setHasSearched(false);
          setPage(1);
          if (res.cityId) {
            setPendingCityId(res.cityId);
          } else {
            toast(
              `${res.stateName}: não há cidade com transportadores cadastrados que corresponda à sua posição. Selecione a cidade na lista.`,
              { icon: '📍', duration: 5000 },
            );
          }
        } catch (e) {
          const msg =
            e instanceof ApiError
              ? e.message
              : 'Não foi possível usar a localização.';
          toast.error(msg);
        } finally {
          setLocatingGeo(false);
        }
      },
      (err: GeolocationPositionError) => {
        setLocatingGeo(false);
        if (err.code === 1) {
          toast.error('Permissão de localização negada.');
        } else if (err.code === 2) {
          toast.error('Posição indisponível. Tente de novo ou escolha manualmente.');
        } else if (err.code === 3) {
          toast.error('Tempo esgotado ao obter a localização.');
        } else {
          toast.error('Não foi possível obter a localização.');
        }
      },
      { enableHighAccuracy: true, timeout: 18_000, maximumAge: 120_000 },
    );
  }, []);

  /** Resolve cidade vinda do CEP quando as cidades do estado carregarem. */
  useEffect(() => {
    if (!pendingCityName || !selectedState || loadingCities) return;
    const target = normMatch(pendingCityName);
    const found =
      cities.find((c) => normMatch(c.name) === target) ??
      cities.find((c) => normMatch(c.name).includes(target));
    const bairroLabel = pendingCepBairroLabel;
    setPendingCityName(null);
    setPendingCepBairroLabel(null);
    if (found) {
      setSelectedCity(found.id);
      setSelectedSchool('');
      setSelectedNeighborhood('');
      setTios([]);
      setHasSearched(false);
      setPage(1);
      toast.success(
        `${found.name}${bairroLabel ? ` (bairro ${bairroLabel})` : ''} encontrada pelo CEP — escolha a escola abaixo.`,
      );
    } else {
      toast.error(
        `Não há transportadores cadastrados em "${pendingCityName}". Escolha outra cidade na lista.`,
      );
    }
  }, [pendingCityName, pendingCepBairroLabel, selectedState, cities, loadingCities]);

  const handleCepSearch = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      const digits = cepInput.replace(/\D/g, '');
      if (digits.length !== 8) {
        toast.error('Digite um CEP válido com 8 números.');
        return;
      }
      setLoadingCep(true);
      try {
        const via = await lookupCep(digits);
        if (!via) {
          toast.error('CEP não encontrado.');
          return;
        }
        const matchedState = states.find(
          (s) => s.uf.toUpperCase() === via.uf.toUpperCase(),
        );
        if (!matchedState) {
          toast(`Ainda não há transportadores cadastrados em ${via.uf}.`, { icon: '📍' });
          return;
        }
        hydratedStateRef.current = true;
        hydratedCityRef.current = true;
        hydratedNeighborhoodRef.current = true;
        searchSeqRef.current += 1;
        setLoading(false);
        setPendingCityId(null);
        setSelectedState(matchedState.id);
        setSelectedCity('');
        setSelectedSchool('');
        setSelectedNeighborhood('');
        setTios([]);
        setHasSearched(false);
        setPage(1);
        setPendingCityName(via.localidade);
        setPendingCepBairroLabel(via.bairro || null);
      } finally {
        setLoadingCep(false);
      }
    },
    [cepInput, states],
  );

  return (
    <div className="flex flex-col min-h-screen">
      <BreadcrumbJsonLd
        items={[
          { name: 'Início', url: siteUrl },
          { name: 'Encontrar transporte escolar', url: `${siteUrl}/tios` },
        ]}
      />
      <Header />
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="font-heading text-3xl font-bold text-gray-900 mb-2">
          Encontrar transporte escolar
        </h1>
        <p className="text-gray-600 mb-8 max-w-2xl leading-relaxed">
          Busque <strong>condutor escolar</strong>, van escolar e motoristas por escola, cidade e
          bairro. Perfis verificados do Alô Tio (tio da van) na sua região.
        </p>

        {!hasSearched && geoPreview}

        {/* Filters */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-5 pb-5 border-b border-gray-100">
            <p className="text-sm text-gray-600 max-w-xl leading-relaxed">
              Digite seu CEP ou use sua localização para preencher estado e cidade
              automaticamente. Depois escolha a escola.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
              <form onSubmit={handleCepSearch} className="flex items-center gap-2">
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={9}
                  value={cepInput}
                  onChange={(e) => {
                    const digits = e.target.value.replace(/\D/g, '').slice(0, 8);
                    setCepInput(
                      digits.length > 5
                        ? `${digits.slice(0, 5)}-${digits.slice(5)}`
                        : digits,
                    );
                  }}
                  placeholder="Buscar por CEP (ex: 11045-001)"
                  aria-label="Buscar por CEP"
                  className="w-full sm:w-52 px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                />
                <button
                  type="submit"
                  disabled={loadingCep || loadingStates}
                  className="shrink-0 rounded-lg border border-primary bg-primary-50 px-3.5 py-2.5 text-sm font-semibold text-primary hover:bg-primary hover:text-white transition disabled:opacity-50"
                >
                  {loadingCep ? 'Buscando…' : 'Buscar CEP'}
                </button>
              </form>
              <button
                type="button"
                onClick={useMyLocation}
                disabled={locatingGeo || loadingStates}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {locatingGeo ? (
                  <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <MdMyLocation className="text-lg" aria-hidden />
                )}
                {locatingGeo ? 'Obtendo localização…' : 'Usar minha localização'}
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Estado</label>
              <div className="relative">
                <select
                  value={selectedState}
                  onChange={(e) => handleStateChange(e.target.value)}
                  disabled={loadingStates}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none disabled:opacity-50 disabled:cursor-wait"
                >
                  <option value="">{loadingStates ? 'Carregando estados...' : 'Selecione o estado'}</option>
                  {states.map((s) => (
                    <option key={s.id} value={s.id}>{s.name} ({s.uf})</option>
                  ))}
                </select>
                {loadingStates && (
                  <div className="absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none">
                    <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                  </div>
                )}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Cidade</label>
              <div className="relative">
                <select
                  value={selectedCity}
                  onChange={(e) => handleCityChange(e.target.value)}
                  disabled={!selectedState || loadingCities}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none disabled:opacity-50 disabled:cursor-wait"
                >
                  <option value="">{loadingCities ? 'Carregando cidades...' : 'Selecione a cidade'}</option>
                  {cities.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
                {loadingCities && (
                  <div className="absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none">
                    <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                  </div>
                )}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Escola</label>
              <div className="relative">
                <select
                  value={selectedSchool}
                  onChange={(e) => handleSchoolChange(e.target.value)}
                  disabled={!selectedCity || loadingSchools}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none disabled:opacity-50 disabled:cursor-wait"
                >
                  <option value="">{loadingSchools ? 'Carregando escolas...' : 'Selecione a escola'}</option>
                  {schools.map((s) => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
                {loadingSchools && (
                  <div className="absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none">
                    <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                  </div>
                )}
              </div>
            </div>
          </div>

          {selectedSchool && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Bairro (opcional)</label>
                <select
                  value={selectedNeighborhood}
                  onChange={(e) => { setSelectedNeighborhood(e.target.value); setPage(1); }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                >
                  <option value="">Todos os bairros</option>
                  {neighborhoods.map((n) => (
                    <option key={n.id} value={n.id}>{n.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nome (opcional)</label>
                <input
                  type="text"
                  value={searchName}
                  onChange={(e) => setSearchName(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') { setPage(1); search(); } }}
                  placeholder="Filtrar por nome..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                />
              </div>
            </div>
          )}

          {!selectedSchool && selectedCity && schools.length === 0 && !loadingSchools && (
            <p className="text-sm text-gray-500 mt-4">
              Nenhuma escola com transportadores cadastrados nesta cidade.
            </p>
          )}
        </div>

        <AdSlot
          slot={ADSENSE_SLOTS.listingTop}
          format="auto"
          containerClassName="w-full"
          className="mb-8"
        />

        {/* Prompt */}
        {!hasSearched && !loading && (
          <div className="space-y-10">
            <div className="text-center py-10 bg-white rounded-2xl border border-gray-200 px-4">
              <div className="text-5xl mb-3">🏫</div>
              <p className="text-gray-800 font-semibold text-lg">
                Selecione uma escola acima para encontrar os transportadores da sua região
              </p>
              <p className="text-gray-500 text-sm mt-1 max-w-xl mx-auto">
                Escolha o estado, a cidade e a escola do seu filho(a) ou utilize o botão &ldquo;Usar minha localização&rdquo; para preencher automaticamente sua cidade.
              </p>
            </div>

            {/* Conteúdo Editorial Indexável sobre Busca e Contratação de Transporte Escolar */}
            <section className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="font-heading text-2xl font-bold text-primary-900 mb-3">
                  Como funciona a busca de transporte escolar no Alô Tio
                </h2>
                <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                  O <strong>Alô Tio</strong> é o portal brasileiro dedicado a conectar pais e responsáveis a
                  condutores de <strong>transporte escolar</strong> (conhecidos como <em>tios e tias da van escolar</em>)
                  que atuam de forma regularizada em suas cidades. Ao contrário de listas telefônicas genéricas, nossa
                  busca é estruturada diretamente pelas <strong>escolas atendidas</strong> e pelos{' '}
                  <strong>bairros de embarque</strong>, permitindo identificar rapidamente quais profissionais fazem o
                  trajeto exato da sua residência até o colégio do seu filho.
                </p>
              </div>

              <div className="grid sm:grid-cols-3 gap-5">
                <div className="bg-blue-50/50 border border-blue-100 rounded-xl p-5">
                  <h3 className="font-heading font-bold text-primary-900 mb-2">
                    1. Verifique o Prefixo Municipal
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    Todo veículo de transporte escolar legalizado possui um número de registro ou alvará municipal
                    (prefixo) emitido pela prefeitura ou órgão de trânsito local (como DTP, BHTrans, URBS, EPTC ou
                    DETRAN estadual), além de passar por vistoria mecânica e de segurança a cada 6 meses.
                  </p>
                </div>
                <div className="bg-emerald-50/50 border border-emerald-100 rounded-xl p-5">
                  <h3 className="font-heading font-bold text-emerald-950 mb-2">
                    2. Avalie Estrutura e Monitoria
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    Nos perfis cadastrados você confere fotos reais da van, quantidade de vagas disponíveis por turno
                    (manhã, tarde ou noite) e diferenciais importantes como presença de monitor(a) de crianças,
                    ar-condicionado, TV e avaliações verificadas de outras famílias.
                  </p>
                </div>
                <div className="bg-amber-50/50 border border-amber-100 rounded-xl p-5">
                  <h3 className="font-heading font-bold text-amber-950 mb-2">
                    3. Exija Contrato Escrito
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    Antes de iniciar o transporte, formalize um contrato escrito com o transportador definindo valor
                    da mensalidade, regras para os meses de férias escolares, horários de embarque, protocolo de
                    entrega na portaria da escola e canais de emergência.
                  </p>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-5 flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="font-heading font-bold text-gray-900 text-base">
                    Precisa de ajuda para escolher ou calcular custos?
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600">
                    Consulte nossos guias gratuitos sobre legislação do CTB, segurança infantil e contratos escolares.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/guias"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-primary-50 px-4 py-2 text-xs sm:text-sm font-semibold text-primary hover:bg-primary-100 transition"
                  >
                    📚 Ler Guias & Legislação
                  </Link>
                  <Link
                    href="/transporte-escolar"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-4 py-2 text-xs sm:text-sm font-semibold text-gray-700 hover:bg-gray-50 transition"
                  >
                    🗺️ Ver Cidades Atendidas
                  </Link>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Results */}
        {loading ? (
          <Loading />
        ) : hasSearched && tios.length === 0 ? (
          <div className="text-center py-16 space-y-4">
            <p className="text-gray-500 text-lg">
              {selectedNeighborhood || searchName.trim()
                ? 'Nenhum transportador encontrado para esta escola com os filtros de bairro/nome atuais.'
                : 'Nenhum transportador encontrado para esta escola.'}
            </p>
            {(selectedNeighborhood || searchName.trim()) && (
              <button
                type="button"
                onClick={() => {
                  hydratedNeighborhoodRef.current = true;
                  setSelectedNeighborhood('');
                  setSearchName('');
                  setPage(1);
                }}
                className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:opacity-95 transition"
              >
                Ver todos os transportadores desta escola
              </button>
            )}
          </div>
        ) : tios.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {tios.map((tio) => (
                <Link
                  key={tio.id}
                  href={`/tios/${tio.id}`}
                  prefetch={false}
                  className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition group"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 rounded-full bg-primary-50 flex items-center justify-center shrink-0">
                      {tio.avatarUrl ? (
                        <img
                          src={assetUrl(tio.avatarUrl)!}
                          alt={tio.displayName}
                          className="w-14 h-14 rounded-full object-cover"
                        />
                      ) : (
                        <span className="text-2xl text-primary font-bold">
                          {tio.displayName.charAt(0)}
                        </span>
                      )}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-semibold text-gray-900 group-hover:text-primary transition truncate">
                        {tio.displayName}
                      </h3>
                      <p className="text-sm text-gray-500">Prefixo {tio.prefixo}</p>
                      {tio.isIntermunicipal && tio.secondaryCity ? (
                        <div className="text-sm text-gray-600 mt-1 space-y-0.5">
                          <div>{tio.city.name}/{tio.city.state.uf}</div>
                          <div className="text-gray-500">e {tio.secondaryCity.name}/{tio.secondaryCity.state.uf}</div>
                        </div>
                      ) : (
                        <p className="text-sm text-gray-600 mt-1">
                          {tio.city.name}/{tio.city.state.uf}
                        </p>
                      )}
                    </div>
                    <div className="ml-auto flex flex-col items-end gap-1 shrink-0">
                      {tio.isPremium && (
                        <span className="bg-primary-50 text-primary text-xs font-semibold px-2 py-1 rounded-full">
                          Premium
                        </span>
                      )}
                      {tio.isIntermunicipal && (
                        <span className="bg-amber-50 text-amber-700 text-xs font-semibold px-2 py-1 rounded-full">
                          Intermunicipal
                        </span>
                      )}
                    </div>
                  </div>

                  {tio.vacancyTotal != null && tio.vacancyTotal > 0 && (
                    <p className="text-sm font-semibold text-secondary mb-2">
                      {tio.vacancyTotal} {tio.vacancyTotal === 1 ? 'vaga disponível' : 'vagas disponíveis'}
                    </p>
                  )}

                  {(tio.reviewsApprovedCount ?? 0) > 0 && tio.reviewAvgOverall != null && (
                    <p className="text-sm text-amber-800 mb-2 flex items-center gap-1.5 flex-wrap">
                      <span className="text-amber-500 text-base leading-none">★</span>
                      <span className="font-bold">{tio.reviewAvgOverall.toFixed(1)}</span>
                      <span className="text-gray-500 font-normal">
                        ({tio.reviewsApprovedCount}{' '}
                        {tio.reviewsApprovedCount === 1 ? 'avaliação' : 'avaliações'})
                      </span>
                    </p>
                  )}

                  {tio.bio && (
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">{tio.bio}</p>
                  )}

                  {(tio.hasTV || tio.hasAC || tio.hasMonitor) && (
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {tio.hasTV && (
                        <span className="bg-purple-50 text-purple-700 text-xs px-2 py-0.5 rounded-full">📺 TV</span>
                      )}
                      {tio.hasAC && (
                        <span className="bg-blue-50 text-blue-700 text-xs px-2 py-0.5 rounded-full">❄️ AC</span>
                      )}
                      {tio.hasMonitor && (
                        <span className="bg-green-50 text-green-700 text-xs px-2 py-0.5 rounded-full">👀 Monitor</span>
                      )}
                    </div>
                  )}

                  <div className="flex flex-wrap gap-1.5">
                    {tio.schools.slice(0, 3).map((s) => (
                      <span
                        key={s.id}
                        className="bg-blue-50 text-blue-700 text-xs px-2 py-0.5 rounded-full"
                      >
                        {s.name}
                      </span>
                    ))}
                    {tio.schools.length > 3 && (
                      <span className="text-xs text-gray-400">
                        +{tio.schools.length - 3} escolas
                      </span>
                    )}
                  </div>

                  {tio.neighborhoods.length > 0 && (() => {
                    const grouped = tio.neighborhoods.reduce<Record<string, typeof tio.neighborhoods>>((acc, n) => {
                      const key = n.cityName || tio.city.name;
                      if (!acc[key]) acc[key] = [];
                      acc[key].push(n);
                      return acc;
                    }, {});
                    const entries = Object.entries(grouped);
                    return (
                      <div className="mt-2 space-y-1">
                        {entries.map(([cityName, nbs]) => (
                          <div key={cityName} className="flex flex-wrap gap-1.5 items-center">
                            {entries.length > 1 && (
                              <span className="text-xs text-gray-400 font-medium">{cityName}:</span>
                            )}
                            {nbs.slice(0, 3).map((n) => (
                              <span key={n.id} className="bg-green-50 text-green-700 text-xs px-2 py-0.5 rounded-full">
                                {n.name}
                              </span>
                            ))}
                            {nbs.length > 3 && (
                              <span className="text-xs text-gray-400">+{nbs.length - 3}</span>
                            )}
                          </div>
                        ))}
                      </div>
                    );
                  })()}
                </Link>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-8">
                <button
                  onClick={() => setPage(Math.max(1, page - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 hover:bg-gray-50 transition"
                >
                  Anterior
                </button>
                <span className="px-4 py-2 text-gray-600">
                  {page} de {totalPages}
                </span>
                <button
                  onClick={() => setPage(Math.min(totalPages, page + 1))}
                  disabled={page === totalPages}
                  className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 hover:bg-gray-50 transition"
                >
                  Próxima
                </button>
              </div>
            )}
          </>
        ) : null}

        <AdSlot
          slot={ADSENSE_SLOTS.listingBottom}
          format="auto"
          containerClassName="w-full"
          className="mt-10"
        />
      </main>
      <Footer />
    </div>
  );
}
