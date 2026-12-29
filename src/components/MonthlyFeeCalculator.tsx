'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from '@/components/AppLink';
import {
  DEFAULT_PRICING_INPUTS,
  calculateMonthlyFee,
  formatBrl,
  suggestRegionalMonthlyFee,
  type PricingInputs,
} from '@/lib/pricing-calculator';
import {
  api,
  ApiError,
  type MarketIncomeBairro,
  type MarketIncomeClassesPct,
  type MarketIncomeResponse,
} from '@/lib/api';
import { useCities, useStates } from '@/lib/swr';

type Props = {
  /** Versão compacta para a home; completa na página dedicada. */
  variant?: 'compact' | 'full';
};

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block h-full">
      <span className="text-sm font-semibold text-gray-800 leading-snug">{label}</span>
      <span
        className={`mt-0.5 block min-h-[1.25rem] text-xs leading-snug ${
          hint ? 'text-gray-500' : 'text-transparent'
        }`}
        aria-hidden={!hint}
      >
        {hint || 'Reservado para alinhar campos'}
      </span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}

const inputClass =
  'w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-gray-900 shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20';

const CLASSES_META: {
  key: keyof MarketIncomeClassesPct;
  label: string;
  barClass: string;
  dotClass: string;
}[] = [
  { key: 'A', label: 'Classe A', barClass: 'bg-indigo-600', dotClass: 'bg-indigo-600' },
  { key: 'B', label: 'Classe B', barClass: 'bg-blue-500', dotClass: 'bg-blue-500' },
  { key: 'C', label: 'Classe C', barClass: 'bg-emerald-500', dotClass: 'bg-emerald-500' },
  { key: 'D', label: 'Classe D', barClass: 'bg-amber-400', dotClass: 'bg-amber-400' },
  { key: 'E', label: 'Classe E', barClass: 'bg-rose-400', dotClass: 'bg-rose-400' },
];

function formatInt(val: number | null | undefined): string {
  if (val == null || !Number.isFinite(val)) return '—';
  return Math.round(val).toLocaleString('pt-BR');
}

function formatMoney(val: number | null | undefined): string {
  if (val == null || !Number.isFinite(val)) return '—';
  return formatBrl(val);
}

function formatPct(val: number | null | undefined): string {
  if (val == null || !Number.isFinite(val)) return '—';
  return `${val.toFixed(1).replace('.', ',')}%`;
}

function isValidDisplayBairro(b: MarketIncomeBairro): boolean {
  const trimmed = (b.nome ?? '').trim();
  if (trimmed.length < 2) return false;
  if (/^[0-9\s\-_./]+$/.test(trimmed)) return false;
  if (/^[A-Z]{1,3}$/.test(trimmed)) return false;
  if (/^[A-Z]{1,2}\s*[-./]?\s*\d{1,4}$/i.test(trimmed)) return false;
  if (/^\d{1,4}\s*[-./]?\s*[A-Z]{1,2}$/i.test(trimmed)) return false;
  const norm = trimmed
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/\s+/g, ' ');
  const blocked = new Set([
    'sem denominacao',
    'area sem denominacao',
    'nao informado',
    'ignorado',
    's/n',
    's/d',
    'zona rural',
    'area rural',
  ]);
  if (blocked.has(norm)) return false;
  if (/^(setor|quadra|lote|gleba|area|zona)\s+[a-z0-9\-./]{1,4}$/.test(norm)) {
    return false;
  }
  return b.rendaPerCapitaMedia != null || b.rendaDomiciliarMedia != null;
}

function RegionalIncomePanel({
  suggestedPerSeat,
  breakEvenPerSeat,
  onApplyMargin,
}: {
  suggestedPerSeat: number;
  breakEvenPerSeat: number;
  onApplyMargin: (marginPercent: number) => void;
}) {
  const { data: states = [], isLoading: loadingStates } = useStates(false);
  const [selectedStateId, setSelectedStateId] = useState('');
  const [selectedCityId, setSelectedCityId] = useState('');
  const [manualMode, setManualMode] = useState(false);
  const [manualCityName, setManualCityName] = useState('');
  const [selectedBairroId, setSelectedBairroId] = useState('');
  const [bairroFilter, setBairroFilter] = useState('');

  const [incomeData, setIncomeData] = useState<MarketIncomeResponse | null>(null);
  const [loadingIncome, setLoadingIncome] = useState(false);
  const [incomeError, setIncomeError] = useState<string | null>(null);

  const { data: cities = [], isLoading: loadingCities } = useCities(
    !manualMode && selectedStateId ? selectedStateId : undefined,
    false,
  );

  const selectedState = useMemo(
    () => states.find((s) => s.id === selectedStateId) ?? null,
    [states, selectedStateId],
  );

  const loadIncome = async (params: { cityId?: string; municipio?: string; uf?: string }) => {
    setLoadingIncome(true);
    setIncomeError(null);
    setSelectedBairroId('');
    setBairroFilter('');
    try {
      const data = await api.getMarketIncome(params);
      setIncomeData(data);
    } catch (err) {
      setIncomeData(null);
      const msg =
        err instanceof ApiError
          ? err.message
          : 'Não foi possível carregar os dados de renda do IBGE.';
      setIncomeError(msg);
    } finally {
      setLoadingIncome(false);
    }
  };

  useEffect(() => {
    if (manualMode) return;
    if (!selectedCityId) {
      setIncomeData(null);
      setIncomeError(null);
      setSelectedBairroId('');
      setBairroFilter('');
      return;
    }
    loadIncome({ cityId: selectedCityId });
  }, [selectedCityId, manualMode]);

  const handleStateChange = (stateId: string) => {
    setSelectedStateId(stateId);
    setSelectedCityId('');
    setIncomeData(null);
    setIncomeError(null);
    setSelectedBairroId('');
    setBairroFilter('');
  };

  const handleManualSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const cityName = manualCityName.trim();
    if (!selectedState) {
      setIncomeError('Selecione primeiro o estado (UF).');
      return;
    }
    if (cityName.length < 2) {
      setIncomeError('Digite pelo menos 2 letras do nome da cidade.');
      return;
    }
    loadIncome({ municipio: cityName, uf: selectedState.uf });
  };

  const validBairros = useMemo(() => {
    if (!incomeData?.bairros?.length) return [];
    return incomeData.bairros.filter(isValidDisplayBairro);
  }, [incomeData]);

  const filteredBairros = useMemo(() => {
    if (!validBairros.length) return [];
    const term = bairroFilter
      .normalize('NFD')
      .replace(/\p{M}/gu, '')
      .toLowerCase()
      .trim();
    if (!term) return validBairros;
    return validBairros.filter((b) =>
      b.nome
        .normalize('NFD')
        .replace(/\p{M}/gu, '')
        .toLowerCase()
        .includes(term),
    );
  }, [validBairros, bairroFilter]);

  const selectedBairro: MarketIncomeBairro | null = useMemo(() => {
    if (!selectedBairroId) return null;
    return validBairros.find((b) => b.id === selectedBairroId) ?? null;
  }, [selectedBairroId, validBairros]);

  const top5Bairros = useMemo(() => {
    if (!validBairros.length) return [];
    return [...validBairros]
      .filter((b) => b.rendaPerCapitaMedia != null && b.rendaPerCapitaMedia > 0)
      .sort((a, b) => (b.rendaPerCapitaMedia ?? 0) - (a.rendaPerCapitaMedia ?? 0))
      .slice(0, 5);
  }, [validBairros]);

  const activeClasses: MarketIncomeClassesPct | null =
    selectedBairro?.classesPct ?? incomeData?.city.classesPct ?? null;

  const activeLabel = selectedBairro
    ? `${selectedBairro.nome} (${selectedBairro.tipo === 'distrito' ? 'distrito' : 'bairro'})`
    : incomeData
      ? `${incomeData.city.nome}/${incomeData.city.uf}`
      : '';

  const activeDomIncome =
    selectedBairro?.rendaDomiciliarMedia ?? incomeData?.city.rendaDomiciliarMedia ?? null;
  const activePerCapita =
    selectedBairro?.rendaPerCapitaMedia ?? incomeData?.city.rendaPerCapitaMedia ?? null;

  const pctOfDom =
    activeDomIncome && activeDomIncome > 0 && suggestedPerSeat > 0
      ? (suggestedPerSeat / activeDomIncome) * 100
      : null;
  const pctOfPerCapita =
    activePerCapita && activePerCapita > 0 && suggestedPerSeat > 0
      ? (suggestedPerSeat / activePerCapita) * 100
      : null;

  const bairroDiffPct = useMemo(() => {
    const cityVal = incomeData?.city.rendaPerCapitaMedia;
    const bVal = selectedBairro?.rendaPerCapitaMedia;
    if (!cityVal || !bVal || cityVal <= 0) return null;
    return ((bVal - cityVal) / cityVal) * 100;
  }, [incomeData, selectedBairro]);

  const regionalSuggestion = useMemo(() => {
    if (!incomeData) return null;
    return suggestRegionalMonthlyFee({
      rendaDomiciliarMedia: activeDomIncome,
      rendaPerCapitaMedia: activePerCapita,
      breakEvenPerSeat,
      suggestedPerSeat,
    });
  }, [incomeData, activeDomIncome, activePerCapita, breakEvenPerSeat, suggestedPerSeat]);

  const thermometer = useMemo(() => {
    if (pctOfDom == null) return null;
    if (pctOfDom <= 6) {
      return {
        label: 'Faixa confortável para a região',
        desc: 'A mensalidade sugerida compromete uma parcela equilibrada da renda domiciliar média local.',
        badgeClass: 'bg-emerald-100 text-emerald-900 border-emerald-200',
        barClass: 'bg-emerald-500',
      };
    }
    if (pctOfDom <= 10) {
      return {
        label: 'Atenção — faixa intermediária',
        desc: 'Boa aderência para escolas particulares e famílias de renda média, mas exige valor percebido (monitor, ar-condicionado, segurança).',
        badgeClass: 'bg-amber-100 text-amber-900 border-amber-200',
        barClass: 'bg-amber-500',
      };
    }
    return {
      label: 'Valor pesado para a renda média local',
      desc: 'Avalie otimizar a rota, aumentar assentos ocupados ou focar em bairros/escolas de maior poder aquisitivo.',
      badgeClass: 'bg-red-100 text-red-900 border-red-200',
      barClass: 'bg-red-500',
    };
  }, [pctOfDom]);

  const subUnitLabel = incomeData?.granularidade === 'distrito' ? 'Distrito' : 'Bairro';

  return (
    <section className="border-t border-gray-200 bg-gradient-to-b from-primary-50/40 to-white p-6 sm:p-7 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-100 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-primary-800">
            📊 Análise de Mercado • IBGE Censo 2022
          </span>
          <h4 className="font-heading text-xl sm:text-2xl font-bold text-primary-900 mt-2">
            Renda per capita da cidade e do bairro
          </h4>
          <p className="text-sm text-gray-600 mt-1 max-w-2xl">
            Compare sua mensalidade calculada com o poder aquisitivo real da sua cidade e de cada
            bairro para precificar com mais segurança.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setManualMode((prev) => !prev);
            setSelectedCityId('');
            setIncomeData(null);
            setIncomeError(null);
            setSelectedBairroId('');
            setBairroFilter('');
          }}
          className="self-start text-xs font-semibold text-primary hover:underline whitespace-nowrap"
        >
          {manualMode ? '← Voltar para lista de cidades' : 'Digitar outra cidade'}
        </button>
      </div>

      {/* Seletores */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 items-end">
        <Field label="Estado (UF)">
          <select
            className={inputClass}
            value={selectedStateId}
            disabled={loadingStates}
            onChange={(e) => handleStateChange(e.target.value)}
          >
            <option value="">{loadingStates ? 'Carregando estados...' : 'Selecione o estado'}</option>
            {states.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} ({s.uf})
              </option>
            ))}
          </select>
        </Field>

        {!manualMode ? (
          <Field label="Cidade">
            <select
              className={inputClass}
              value={selectedCityId}
              disabled={!selectedStateId || loadingCities}
              onChange={(e) => setSelectedCityId(e.target.value)}
            >
              <option value="">
                {!selectedStateId
                  ? 'Escolha um estado primeiro'
                  : loadingCities
                    ? 'Carregando cidades...'
                    : 'Selecione a cidade'}
              </option>
              {cities.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </Field>
        ) : (
          <form onSubmit={handleManualSearch} className="sm:col-span-1">
            <Field label="Nome da cidade" hint="Ex.: Campinas, Sorocaba, Santos">
              <div className="flex gap-2">
                <input
                  type="text"
                  className={inputClass}
                  placeholder="Digite o município..."
                  value={manualCityName}
                  onChange={(e) => setManualCityName(e.target.value)}
                />
                <button
                  type="submit"
                  disabled={loadingIncome || !selectedStateId}
                  className="shrink-0 rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-white hover:bg-primary-600 disabled:opacity-50 transition"
                >
                  Buscar
                </button>
              </div>
            </Field>
          </form>
        )}

        <Field
          label={`${subUnitLabel} (opcional)`}
          hint={
            incomeData?.bairros.length
              ? `${incomeData.bairros.length} ${subUnitLabel.toLowerCase()}s disponíveis`
              : 'Selecione a cidade para listar'
          }
        >
          <select
            className={inputClass}
            value={selectedBairroId}
            disabled={!incomeData || incomeData.bairros.length === 0}
            onChange={(e) => setSelectedBairroId(e.target.value)}
          >
            <option value="">Toda a cidade</option>
            {filteredBairros.map((b) => (
              <option key={b.id} value={b.id}>
                {b.nome}
                {b.rendaPerCapitaMedia ? ` — ${formatMoney(b.rendaPerCapitaMedia)}/pessoa` : ''}
              </option>
            ))}
          </select>
        </Field>
      </div>

      {/* Filtro rápido de bairro quando houver muitos */}
      {incomeData && incomeData.bairros.length > 10 && (
        <div className="max-w-sm">
          <input
            type="text"
            className="w-full rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-800 placeholder:text-gray-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            placeholder={`Filtrar ${subUnitLabel.toLowerCase()} por nome...`}
            value={bairroFilter}
            onChange={(e) => setBairroFilter(e.target.value)}
          />
        </div>
      )}

      {/* Estado de loading */}
      {loadingIncome && (
        <div className="rounded-xl border border-primary-100 bg-white p-6 text-center text-sm text-gray-600">
          <div className="mx-auto mb-2 h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          Consultando dados do Censo 2022 (IBGE) para a cidade e seus bairros...
        </div>
      )}

      {/* Erro */}
      {incomeError && !loadingIncome && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          {incomeError}
        </div>
      )}

      {/* Resultados */}
      {incomeData && !loadingIncome && (
        <div className="space-y-5">
          {incomeData.aviso && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs sm:text-sm text-amber-900">
              ℹ️ {incomeData.aviso}
            </div>
          )}

          {/* Cards Cidade & Bairro */}
          <div className={`grid gap-4 ${selectedBairro ? 'md:grid-cols-2' : 'md:grid-cols-1'}`}>
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between gap-2 mb-3">
                <h5 className="font-heading text-lg font-bold text-primary-900">
                  🏙️ {incomeData.city.nome}/{incomeData.city.uf}
                </h5>
                {incomeData.city.criancasAdolescentesPct != null && (
                  <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-800">
                    {formatPct(incomeData.city.criancasAdolescentesPct)} têm 0–17 anos
                  </span>
                )}
              </div>
              <dl
                className={`grid gap-3 text-sm ${
                  selectedBairro ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-4'
                }`}
              >
                <div className="rounded-lg bg-gray-50 p-3 min-w-0">
                  <dt className="text-[11px] font-medium text-gray-500 uppercase tracking-wide">
                    Renda per capita média
                  </dt>
                  <dd className="mt-1 font-heading text-lg font-bold text-primary-900 tabular-nums">
                    {formatMoney(incomeData.city.rendaPerCapitaMedia)}
                  </dd>
                </div>
                <div className="rounded-lg bg-gray-50 p-3 min-w-0">
                  <dt className="text-[11px] font-medium text-gray-500 uppercase tracking-wide">
                    Renda per capita mediana
                  </dt>
                  <dd className="mt-1 font-heading text-lg font-bold text-gray-800 tabular-nums">
                    {formatMoney(incomeData.city.rendaPerCapitaMediana)}
                  </dd>
                </div>
                <div className="rounded-lg bg-gray-50 p-3 min-w-0">
                  <dt className="text-[11px] font-medium text-gray-500 uppercase tracking-wide">
                    Renda domiciliar média
                  </dt>
                  <dd className="mt-1 font-heading text-lg font-bold text-secondary-700 tabular-nums">
                    {formatMoney(incomeData.city.rendaDomiciliarMedia)}
                  </dd>
                </div>
                <div className="rounded-lg bg-gray-50 p-3 min-w-0">
                  <dt className="text-[11px] font-medium text-gray-500 uppercase tracking-wide">
                    População
                  </dt>
                  <dd className="mt-1 font-heading text-lg font-bold text-gray-800 tabular-nums">
                    {formatInt(incomeData.city.populacao)}
                  </dd>
                </div>
              </dl>
            </div>

            {selectedBairro && (
              <div className="rounded-xl border-2 border-primary/30 bg-white p-5 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <h5 className="font-heading text-lg font-bold text-primary-900">
                    📍 {selectedBairro.nome}
                  </h5>
                  {bairroDiffPct != null && (
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        bairroDiffPct >= 5
                          ? 'bg-emerald-100 text-emerald-800'
                          : bairroDiffPct <= -5
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {bairroDiffPct > 0 ? `+${bairroDiffPct.toFixed(1)}% acima` : `${bairroDiffPct.toFixed(1)}% abaixo`} da cidade
                    </span>
                  )}
                </div>
                <dl className="grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-lg bg-primary-50/70 p-3 min-w-0">
                    <dt className="text-[11px] font-medium text-gray-500 uppercase tracking-wide">
                      Renda per capita média
                    </dt>
                    <dd className="mt-1 font-heading text-lg font-bold text-primary-900 tabular-nums">
                      {formatMoney(selectedBairro.rendaPerCapitaMedia)}
                    </dd>
                  </div>
                  <div className="rounded-lg bg-gray-50 p-3 min-w-0">
                    <dt className="text-[11px] font-medium text-gray-500 uppercase tracking-wide">
                      Renda per capita mediana
                    </dt>
                    <dd className="mt-1 font-heading text-lg font-bold text-gray-800 tabular-nums">
                      {formatMoney(selectedBairro.rendaPerCapitaMediana)}
                    </dd>
                  </div>
                  <div className="rounded-lg bg-gray-50 p-3 min-w-0">
                    <dt className="text-[11px] font-medium text-gray-500 uppercase tracking-wide">
                      Renda domiciliar média
                    </dt>
                    <dd className="mt-1 font-heading text-lg font-bold text-secondary-700 tabular-nums">
                      {formatMoney(selectedBairro.rendaDomiciliarMedia)}
                    </dd>
                  </div>
                  <div className="rounded-lg bg-gray-50 p-3 min-w-0">
                    <dt className="text-[11px] font-medium text-gray-500 uppercase tracking-wide">
                      Moradores / Domicílios
                    </dt>
                    <dd className="mt-1 text-sm font-bold text-gray-800 tabular-nums">
                      {formatInt(selectedBairro.moradores)} / {formatInt(selectedBairro.domicilios)}
                    </dd>
                  </div>
                </dl>
              </div>
            )}
          </div>

          {/* Sugestão de mensalidade regional */}
          {regionalSuggestion && (
            <div className="rounded-2xl border-2 border-primary/25 bg-gradient-to-br from-primary-50 via-white to-secondary/5 p-5 sm:p-6 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-primary-700">
                    💡 Sugestão de mensalidade para {activeLabel}
                  </p>
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="font-heading text-3xl sm:text-4xl font-extrabold text-primary-900">
                      {formatBrl(regionalSuggestion.recommendedPrice)}
                    </span>
                    <span className="text-sm font-medium text-gray-500">/assento por mês</span>
                  </div>
                  <p className="text-sm font-bold text-gray-900">{regionalSuggestion.headline}</p>
                  <p className="text-xs text-gray-600 leading-relaxed max-w-2xl">
                    {regionalSuggestion.guidance}
                  </p>
                </div>

                {Math.abs(regionalSuggestion.recommendedPrice - suggestedPerSeat) >= 5 &&
                  breakEvenPerSeat > 0 && (
                    <button
                      type="button"
                      onClick={() => onApplyMargin(regionalSuggestion.impliedMarginPercent)}
                      className="shrink-0 self-start sm:self-center rounded-xl bg-primary hover:bg-primary-600 text-white px-4 py-2.5 text-sm font-bold shadow-sm transition whitespace-nowrap"
                    >
                      Aplicar {formatBrl(regionalSuggestion.recommendedPrice)} na calculadora
                    </button>
                  )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                <div className="rounded-xl border border-gray-200 bg-white px-3.5 py-2.5">
                  <p className="text-[11px] font-medium uppercase tracking-wide text-gray-500">
                    Piso competitivo
                  </p>
                  <p className="font-heading text-lg font-bold text-gray-800 mt-0.5">
                    {formatBrl(regionalSuggestion.marketMin)}
                  </p>
                </div>
                <div className="rounded-xl border border-secondary/35 bg-secondary/5 px-3.5 py-2.5">
                  <p className="text-[11px] font-medium uppercase tracking-wide text-secondary-700">
                    Referência regional
                  </p>
                  <p className="font-heading text-lg font-bold text-secondary-700 mt-0.5">
                    {formatBrl(regionalSuggestion.marketIdeal)}
                  </p>
                </div>
                <div className="rounded-xl border border-primary/25 bg-primary-50/60 px-3.5 py-2.5">
                  <p className="text-[11px] font-medium uppercase tracking-wide text-primary-700">
                    Teto com diferenciais
                  </p>
                  <p className="font-heading text-lg font-bold text-primary-900 mt-0.5">
                    {formatBrl(regionalSuggestion.marketMax)}
                  </p>
                </div>
              </div>

              <p className="text-[11px] text-gray-500">
                Estimativa baseada na renda domiciliar do Censo 2022 cruzada com o seu custo por
                assento.
              </p>
            </div>
          )}

          {/* Termômetro da mensalidade */}
          {thermometer && (
            <div className={`rounded-xl border p-4 sm:p-5 ${thermometer.badgeClass}`}>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider opacity-80">
                    Termômetro da mensalidade em {activeLabel}
                  </p>
                  <p className="font-heading text-lg sm:text-xl font-bold mt-0.5">
                    {thermometer.label}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 text-sm font-semibold">
                  <span className="rounded-lg bg-white/75 px-3 py-1.5 border border-black/5">
                    {formatPct(pctOfDom)} da renda domiciliar
                  </span>
                  {pctOfPerCapita != null && (
                    <span className="rounded-lg bg-white/75 px-3 py-1.5 border border-black/5">
                      {formatPct(pctOfPerCapita)} da per capita
                    </span>
                  )}
                </div>
              </div>
              <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-white/70">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${thermometer.barClass}`}
                  style={{ width: `${Math.min(100, (pctOfDom ?? 0) * 6.5)}%` }}
                />
              </div>
              <p className="mt-2 text-xs leading-relaxed opacity-90">{thermometer.desc}</p>
            </div>
          )}

          {/* Distribuição de classes sociais */}
          {activeClasses && (
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <h5 className="text-sm font-bold text-gray-900">
                  Distribuição por classe social — {activeLabel}
                </h5>
                <span className="text-[11px] text-gray-400">Estimativa por faixa de renda</span>
              </div>
              <div className="flex h-4 w-full overflow-hidden rounded-full bg-gray-100">
                {CLASSES_META.map((c) => {
                  const pct = activeClasses[c.key] || 0;
                  if (pct <= 0) return null;
                  return (
                    <div
                      key={c.key}
                      className={`${c.barClass} transition-all duration-300`}
                      style={{ width: `${pct}%` }}
                      title={`${c.label}: ${formatPct(pct)}`}
                    />
                  );
                })}
              </div>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-gray-700">
                {CLASSES_META.map((c) => (
                  <div key={c.key} className="inline-flex items-center gap-1.5">
                    <span className={`h-2.5 w-2.5 rounded-full ${c.dotClass}`} />
                    <span className="font-semibold">{c.label}:</span>
                    <span>{formatPct(activeClasses[c.key])}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Top 5 bairros/distritos */}
          {top5Bairros.length > 0 && (
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                Top {top5Bairros.length} {subUnitLabel.toLowerCase()}s por renda per capita em{' '}
                {incomeData.city.nome}
              </p>
              <div className="flex flex-wrap gap-2">
                {top5Bairros.map((b) => {
                  const isActive = selectedBairroId === b.id;
                  return (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setSelectedBairroId(isActive ? '' : b.id)}
                      className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                        isActive
                          ? 'border-primary bg-primary text-white shadow-sm'
                          : 'border-gray-200 bg-white text-gray-700 hover:border-primary hover:text-primary'
                      }`}
                    >
                      {b.nome} · {formatMoney(b.rendaPerCapitaMedia)}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <p className="text-[11px] text-gray-400">
            Fonte: {incomeData.fonte}. Os valores de bairro usam a média domiciliar dividida pela
            média de moradores por domicílio quando disponível.
          </p>
        </div>
      )}
    </section>
  );
}

export default function MonthlyFeeCalculator({ variant = 'full' }: Props) {
  const [inputs, setInputs] = useState<PricingInputs>(DEFAULT_PRICING_INPUTS);

  const result = useMemo(() => calculateMonthlyFee(inputs), [inputs]);

  const setNum = (key: keyof PricingInputs, raw: string) => {
    const n = parseFloat(raw.replace(',', '.'));
    setInputs((prev) => ({ ...prev, [key]: Number.isFinite(n) ? n : 0 }));
  };

  const compact = variant === 'compact';

  return (
    <div
      className={
        compact
          ? 'h-full flex flex-col rounded-2xl border border-secondary/30 bg-white shadow-xl overflow-hidden'
          : 'rounded-2xl border border-gray-200 bg-white shadow-lg overflow-hidden'
      }
    >
      <div
        className={
          compact
            ? 'bg-gradient-to-r from-secondary to-secondary-600 px-5 py-4 sm:px-6'
            : 'bg-primary px-6 py-5'
        }
      >
        <p className="text-xs font-bold uppercase tracking-widest text-white/80">
          Ferramenta gratuita
        </p>
        <h3 className="font-heading text-xl sm:text-2xl font-bold text-white mt-1">
          Calculadora de mensalidade
        </h3>
        <p className="text-sm text-white/90 mt-1 max-w-xl">
          Descubra quanto cobrar por assento com base nos seus custos reais de van escolar.
        </p>
      </div>

      <div className={`grid lg:grid-cols-12 gap-0 ${compact ? 'flex-1' : ''}`}>
        <div className="lg:col-span-7 p-6 sm:p-7 space-y-4 border-b lg:border-b-0 lg:border-r border-gray-100 flex flex-col justify-between">
          <div className="grid sm:grid-cols-2 gap-4 items-start">
            <Field label="Km rodados por mês" hint="Ida + volta × dias úteis">
              <input
                type="number"
                min={0}
                className={inputClass}
                value={inputs.monthlyKm}
                onChange={(e) => setNum('monthlyKm', e.target.value)}
              />
            </Field>
            <Field label="Consumo (km/L)">
              <input
                type="number"
                min={0.1}
                step={0.1}
                className={inputClass}
                value={inputs.fuelConsumptionKmPerL}
                onChange={(e) => setNum('fuelConsumptionKmPerL', e.target.value)}
              />
            </Field>
            <Field label="Combustível (R$/L)">
              <input
                type="number"
                min={0}
                step={0.01}
                className={inputClass}
                value={inputs.fuelPricePerL}
                onChange={(e) => setNum('fuelPricePerL', e.target.value)}
              />
            </Field>
            <Field label="Assentos ocupados">
              <input
                type="number"
                min={1}
                className={inputClass}
                value={inputs.occupiedSeats}
                onChange={(e) => setNum('occupiedSeats', e.target.value)}
              />
            </Field>
            {!compact && (
              <>
                <Field label="Manutenção mensal (R$)">
                  <input
                    type="number"
                    min={0}
                    className={inputClass}
                    value={inputs.maintenanceMonthly}
                    onChange={(e) => setNum('maintenanceMonthly', e.target.value)}
                  />
                </Field>
                <Field label="Seguro / proteção (R$)">
                  <input
                    type="number"
                    min={0}
                    className={inputClass}
                    value={inputs.insuranceMonthly}
                    onChange={(e) => setNum('insuranceMonthly', e.target.value)}
                  />
                </Field>
                <Field label="Monitor(a) (R$)">
                  <input
                    type="number"
                    min={0}
                    className={inputClass}
                    value={inputs.monitorSalary}
                    onChange={(e) => setNum('monitorSalary', e.target.value)}
                  />
                </Field>
                <Field label="Outros custos fixos (R$)">
                  <input
                    type="number"
                    min={0}
                    className={inputClass}
                    value={inputs.otherFixedMonthly}
                    onChange={(e) => setNum('otherFixedMonthly', e.target.value)}
                  />
                </Field>
              </>
            )}
          </div>

          <Field
            label={`Margem de lucro desejada (${inputs.profitMarginPercent}%)`}
            hint="Quanto você quer ganhar acima do custo"
          >
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              className="w-full accent-secondary"
              value={inputs.profitMarginPercent}
              onChange={(e) => setNum('profitMarginPercent', e.target.value)}
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>0%</span>
              <span>50%</span>
              <span>100%</span>
            </div>
          </Field>

          {compact && (
            <p className="text-xs text-gray-500">
              <Link
                href="/ferramentas/calculadora-mensalidade"
                className="text-primary font-semibold hover:underline"
              >
                Abrir calculadora completa
              </Link>
              {' '}
              com manutenção, seguro e renda per capita por bairro.
            </p>
          )}
        </div>

        <div className="lg:col-span-5 p-6 sm:p-7 bg-gray-50 flex flex-col justify-center">
          <div className="text-center lg:text-left">
            <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
              Mensalidade sugerida por assento
            </p>
            <p className="font-heading text-4xl sm:text-5xl font-extrabold text-secondary mt-2">
              {formatBrl(result.suggestedPerSeat)}
            </p>
            <p className="text-sm text-gray-600 mt-2">
              Ponto de equilíbrio:{' '}
              <strong className="text-gray-800">{formatBrl(result.breakEvenPerSeat)}</strong>
              /assento
            </p>
          </div>

          <dl className="mt-6 space-y-2 text-sm">
            <div className="flex justify-between gap-4 border-b border-gray-200 pb-2">
              <dt className="text-gray-600">Combustível/mês</dt>
              <dd className="font-semibold text-gray-900">{formatBrl(result.fuelMonthly)}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-gray-200 pb-2">
              <dt className="text-gray-600">Custo total/mês</dt>
              <dd className="font-semibold text-gray-900">{formatBrl(result.totalCost)}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-gray-200 pb-2">
              <dt className="text-gray-600">Receita sugerida/mês</dt>
              <dd className="font-semibold text-primary">{formatBrl(result.suggestedMonthlyRevenue)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-gray-600">Lucro estimado/assento</dt>
              <dd className="font-semibold text-secondary">{formatBrl(result.profitPerSeat)}</dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <Link
              href="/cadastro"
              className="flex-1 flex items-center justify-center text-center bg-primary hover:bg-primary-600 text-white font-bold py-3 px-4 rounded-lg transition text-sm shadow-sm"
            >
              Cadastrar e salvar simulação
            </Link>
            {!compact && (
              <Link
                href="/seguro"
                className="flex-1 flex items-center justify-center text-center border border-orange-300 bg-orange-50 text-orange-900 hover:bg-orange-100 font-bold py-3 px-4 rounded-lg transition text-sm shadow-sm"
              >
                Ver proteção veicular
              </Link>
            )}
          </div>
        </div>
      </div>

      {!compact && (
        <RegionalIncomePanel
          suggestedPerSeat={result.suggestedPerSeat}
          breakEvenPerSeat={result.breakEvenPerSeat}
          onApplyMargin={(marginPercent) =>
            setInputs((prev) => ({ ...prev, profitMarginPercent: marginPercent }))
          }
        />
      )}
    </div>
  );
}
