'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { MdClose, MdMyLocation, MdRefresh, MdSend } from 'react-icons/md';
import Link from '@/components/AppLink';
import { api, ApiError, assetUrl } from '@/lib/api';
import { tiosSearchHref } from '@/lib/seo-search-url';
import { neighborhoodSlug } from '@/lib/slug';
import type {
  City,
  Neighborhood,
  PaginatedResponse,
  School,
  State,
  TioPublicView,
} from '@/types';

const HIDDEN_PREFIXES = [
  '/admin',
  '/dashboard',
  '/lojista',
  '/login',
  '/cadastro',
  '/esqueci-senha',
  '/redefinir-senha',
  '/contrato',
  '/fatura',
];

const HINT_STORAGE_KEY = 'alotio-assistant-hint-dismissed';
const RESULTS_LIMIT = 6;

type Step =
  | 'state'
  | 'city'
  | 'school'
  | 'results'
  | 'filter_neighborhood'
  | 'filter_name';

type ChatMessage = {
  id: string;
  sender: 'bot' | 'user';
  text?: string;
  tios?: TioPublicView[];
  searchMeta?: {
    total: number;
    page: number;
    totalPages: number;
    hasMore: boolean;
  };
};

function norm(value: string): string {
  return value
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .trim();
}

function makeId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function shouldHideOnPath(pathname: string | null): boolean {
  if (!pathname) return true;
  return HIDDEN_PREFIXES.some(
    (prefix) =>
      pathname === prefix ||
      pathname.startsWith(`${prefix}/`) ||
      pathname.startsWith(`${prefix}-`),
  );
}

function AssistantAvatar({ size = 40 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="32" fill="#6842c2" />
      <circle cx="32" cy="32" r="27" fill="#8257e5" />
      {/* Mini van escolar */}
      <rect x="13" y="23" width="38" height="20" rx="6" fill="#FFFFFF" />
      <rect x="13" y="34" width="38" height="4" fill="#FCC434" />
      {/* Janelas */}
      <rect x="17" y="27" width="8" height="5.5" rx="1.5" fill="#C4A0F5" />
      <rect x="27" y="27" width="8" height="5.5" rx="1.5" fill="#C4A0F5" />
      <path d="M37 27H45C46.6 27 47.8 28.1 48 29.7V32.5H37V27Z" fill="#9871F5" />
      {/* Farol */}
      <circle cx="48.5" cy="38.5" r="1.7" fill="#04D361" />
      {/* Rodas */}
      <circle cx="22" cy="43" r="4.5" fill="#1F1833" />
      <circle cx="22" cy="43" r="2" fill="#E6E6F0" />
      <circle cx="42" cy="43" r="4.5" fill="#1F1833" />
      <circle cx="42" cy="43" r="2" fill="#E6E6F0" />
      {/* Sorriso / balão de chat sutil */}
      <circle cx="49" cy="17" r="7" fill="#04D361" stroke="#FFFFFF" strokeWidth="2" />
      <circle cx="46.5" cy="17" r="1.1" fill="#FFFFFF" />
      <circle cx="49" cy="17" r="1.1" fill="#FFFFFF" />
      <circle cx="51.5" cy="17" r="1.1" fill="#FFFFFF" />
    </svg>
  );
}

export default function TioSearchAssistant() {
  const pathname = usePathname();
  const hidden = shouldHideOnPath(pathname);

  const [open, setOpen] = useState(false);
  const [hintDismissed, setHintDismissed] = useState(true);
  const [step, setStep] = useState<Step>('state');
  const [inputValue, setInputValue] = useState('');
  const [busy, setBusy] = useState(false);
  const [locatingGeo, setLocatingGeo] = useState(false);

  const [states, setStates] = useState<State[]>([]);
  const [cities, setCities] = useState<City[]>([]);
  const [schools, setSchools] = useState<School[]>([]);
  const [neighborhoods, setNeighborhoods] = useState<Neighborhood[]>([]);

  const [selectedState, setSelectedState] = useState<State | null>(null);
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [selectedSchool, setSelectedSchool] = useState<School | null>(null);
  const [selectedNeighborhood, setSelectedNeighborhood] = useState<Neighborhood | null>(null);
  const [searchName, setSearchName] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const initializedRef = useRef(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    setHintDismissed(window.sessionStorage.getItem(HINT_STORAGE_KEY) === '1');
  }, []);

  useEffect(() => {
    if (!open) return;
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open, busy]);

  const appendMessage = useCallback((msg: Omit<ChatMessage, 'id'>) => {
    setMessages((prev) => [...prev, { ...msg, id: makeId() }]);
  }, []);

  const ensureStatesLoaded = useCallback(async () => {
    if (states.length > 0) return states;
    const list = (await api.getStates(true)) as State[];
    setStates(list);
    return list;
  }, [states]);

  const startConversation = useCallback(async () => {
    setStep('state');
    setInputValue('');
    setSelectedState(null);
    setSelectedCity(null);
    setSelectedSchool(null);
    setSelectedNeighborhood(null);
    setSearchName('');
    setCities([]);
    setSchools([]);
    setNeighborhoods([]);
    setCurrentPage(1);
    setTotalPages(0);
    setMessages([
      {
        id: makeId(),
        sender: 'bot',
        text: 'Olá! 👋 Sou o assistente do Alô Tio. Posso encontrar o transporte escolar ideal para você! Em qual estado você está?',
      },
    ]);

    setBusy(true);
    try {
      await ensureStatesLoaded();
    } catch {
      appendMessage({
        sender: 'bot',
        text: 'Não consegui carregar a lista de estados agora. Tente novamente em instantes.',
      });
    } finally {
      setBusy(false);
    }
  }, [appendMessage, ensureStatesLoaded]);

  useEffect(() => {
    if (open && !initializedRef.current) {
      initializedRef.current = true;
      void startConversation();
    }
  }, [open, startConversation]);

  const dismissHint = () => {
    setHintDismissed(true);
    if (typeof window !== 'undefined') {
      window.sessionStorage.setItem(HINT_STORAGE_KEY, '1');
    }
  };

  const handleOpen = () => {
    dismissHint();
    setOpen(true);
    setTimeout(() => inputRef.current?.focus(), 120);
  };

  const runSearch = useCallback(
    async (opts: {
      state: State;
      city: City;
      school: School;
      neighborhood: Neighborhood | null;
      name: string;
      page: number;
      append?: boolean;
    }) => {
      setBusy(true);
      setStep('results');
      try {
        const params: Record<string, string> = {
          page: String(opts.page),
          limit: String(RESULTS_LIMIT),
          stateId: opts.state.id,
          cityId: opts.city.id,
          schoolId: opts.school.id,
        };
        if (opts.neighborhood) params.neighborhoodId = opts.neighborhood.id;
        if (opts.name.trim()) params.name = opts.name.trim();

        const res = (await api.searchTios(params)) as PaginatedResponse<TioPublicView>;
        setCurrentPage(opts.page);
        setTotalPages(res.totalPages);

        if (res.data.length === 0) {
          const filtersLabel = [
            opts.neighborhood ? `no bairro ${opts.neighborhood.name}` : '',
            opts.name.trim() ? `com o nome "${opts.name.trim()}"` : '',
          ]
            .filter(Boolean)
            .join(' ');
          appendMessage({
            sender: 'bot',
            text: filtersLabel
              ? `Não encontrei transportadores ${filtersLabel} para ${opts.school.name}. Você pode limpar os filtros ou escolher outra escola.`
              : `Ainda não há transportadores cadastrados para ${opts.school.name} em ${opts.city.name}/${opts.state.uf}.`,
          });
          return;
        }

        const headerText = opts.append
          ? `Mostrando mais ${res.data.length} transportador${res.data.length === 1 ? '' : 'es'} (página ${opts.page} de ${res.totalPages}):`
          : `Encontrei ${res.total} transportador${res.total === 1 ? '' : 'es'} para ${opts.school.name}${opts.neighborhood ? ` • ${opts.neighborhood.name}` : ''}${opts.name.trim() ? ` • "${opts.name.trim()}"` : ''}:`;

        appendMessage({
          sender: 'bot',
          text: headerText,
          tios: res.data,
          searchMeta: {
            total: res.total,
            page: opts.page,
            totalPages: res.totalPages,
            hasMore: opts.page < res.totalPages,
          },
        });
      } catch {
        appendMessage({
          sender: 'bot',
          text: 'Ops! Deu um erro ao buscar os transportadores. Tente novamente.',
        });
      } finally {
        setBusy(false);
      }
    },
    [appendMessage],
  );

  const loadSchoolsForCity = useCallback(
    async (city: City, state: State) => {
      setBusy(true);
      try {
        const [schoolList, nbList] = await Promise.all([
          api.getSchools(city.id, undefined, true) as Promise<School[]>,
          api.getNeighborhoods(city.id) as Promise<Neighborhood[]>,
        ]);
        setSchools(schoolList);
        setNeighborhoods(nbList);

        if (schoolList.length === 0) {
          appendMessage({
            sender: 'bot',
            text: `Ainda não há escolas com transportadores cadastrados em ${city.name}/${state.uf}. Escolha outra cidade ou comece uma nova busca.`,
          });
          setStep('city');
          return;
        }

        setStep('school');
        appendMessage({
          sender: 'bot',
          text: `Perfeito, ${city.name}/${state.uf}! Agora digite parte do nome da escola ou escolha uma opção abaixo (${schoolList.length} disponíveis):`,
        });
      } catch {
        appendMessage({
          sender: 'bot',
          text: `Não consegui carregar as escolas de ${city.name}. Tente novamente.`,
        });
      } finally {
        setBusy(false);
      }
    },
    [appendMessage],
  );

  const handleSelectState = useCallback(
    async (state: State) => {
      appendMessage({ sender: 'user', text: `${state.name} (${state.uf})` });
      setSelectedState(state);
      setSelectedCity(null);
      setSelectedSchool(null);
      setSelectedNeighborhood(null);
      setSearchName('');
      setSchools([]);
      setNeighborhoods([]);
      setInputValue('');
      setStep('city');
      setBusy(true);
      try {
        const list = (await api.getCities(state.id, true)) as City[];
        setCities(list);
        if (list.length === 0) {
          appendMessage({
            sender: 'bot',
            text: `Ainda não temos cidades com transportadores em ${state.uf}. Escolha outro estado:`,
          });
          setStep('state');
          return;
        }
        appendMessage({
          sender: 'bot',
          text: `Ótimo! Em qual cidade de ${state.uf} você precisa de transporte escolar?`,
        });
      } catch {
        appendMessage({
          sender: 'bot',
          text: 'Não consegui carregar as cidades agora. Tente novamente.',
        });
        setStep('state');
      } finally {
        setBusy(false);
      }
    },
    [appendMessage],
  );

  const handleSelectCity = useCallback(
    async (city: City, stateOverride?: State) => {
      const state = stateOverride ?? selectedState;
      if (!state) return;
      appendMessage({ sender: 'user', text: city.name });
      setSelectedCity(city);
      setSelectedSchool(null);
      setSelectedNeighborhood(null);
      setSearchName('');
      setInputValue('');
      await loadSchoolsForCity(city, state);
    },
    [appendMessage, loadSchoolsForCity, selectedState],
  );

  const handleSelectSchool = useCallback(
    async (school: School) => {
      if (!selectedState || !selectedCity) return;
      appendMessage({ sender: 'user', text: school.name });
      setSelectedSchool(school);
      setSelectedNeighborhood(null);
      setSearchName('');
      setInputValue('');
      await runSearch({
        state: selectedState,
        city: selectedCity,
        school,
        neighborhood: null,
        name: '',
        page: 1,
      });
    },
    [appendMessage, runSearch, selectedCity, selectedState],
  );

  const handleSelectNeighborhood = useCallback(
    async (nb: Neighborhood | null) => {
      if (!selectedState || !selectedCity || !selectedSchool) return;
      appendMessage({
        sender: 'user',
        text: nb ? `Bairro: ${nb.name}` : 'Todos os bairros',
      });
      setSelectedNeighborhood(nb);
      setInputValue('');
      await runSearch({
        state: selectedState,
        city: selectedCity,
        school: selectedSchool,
        neighborhood: nb,
        name: searchName,
        page: 1,
      });
    },
    [appendMessage, runSearch, searchName, selectedCity, selectedSchool, selectedState],
  );

  const handleUseLocation = useCallback(() => {
    if (!navigator.geolocation) {
      appendMessage({
        sender: 'bot',
        text: 'Seu navegador não suporta geolocalização. Selecione o estado abaixo:',
      });
      return;
    }

    setLocatingGeo(true);
    appendMessage({ sender: 'user', text: '📍 Usar minha localização' });
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const [res, stateList] = await Promise.all([
            api.resolveCityFromLocation(pos.coords.latitude, pos.coords.longitude, true),
            ensureStatesLoaded(),
          ]);

          const matchedState =
            stateList.find((s) => s.id === res.stateId) ??
            stateList.find((s) => s.uf.toUpperCase() === res.stateUf.toUpperCase());

          if (!matchedState) {
            appendMessage({
              sender: 'bot',
              text: `Identifiquei ${res.stateName}, mas ainda não há transportadores cadastrados lá. Escolha outro estado abaixo.`,
            });
            setStep('state');
            return;
          }

          setSelectedState(matchedState);
          const cityList = (await api.getCities(matchedState.id, true)) as City[];
          setCities(cityList);

          const matchedCity = res.cityId
            ? cityList.find((c) => c.id === res.cityId)
            : undefined;

          if (!matchedCity) {
            setStep('city');
            appendMessage({
              sender: 'bot',
              text: `Encontrei seu estado (${matchedState.name}), mas não localizei sua cidade exatamente. Escolha uma cidade abaixo:`,
            });
            return;
          }

          setSelectedCity(matchedCity);
          await loadSchoolsForCity(matchedCity, matchedState);
        } catch (err) {
          const msg =
            err instanceof ApiError
              ? err.message
              : 'Não foi possível identificar sua localização.';
          appendMessage({ sender: 'bot', text: msg });
        } finally {
          setLocatingGeo(false);
        }
      },
      (err: GeolocationPositionError) => {
        setLocatingGeo(false);
        const msg =
          err.code === 1
            ? 'Permissão de localização negada. Selecione o estado abaixo:'
            : 'Não consegui obter sua posição agora. Escolha o estado abaixo:';
        appendMessage({ sender: 'bot', text: msg });
      },
      { enableHighAccuracy: true, timeout: 15_000, maximumAge: 120_000 },
    );
  }, [appendMessage, ensureStatesLoaded, loadSchoolsForCity]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const raw = inputValue.trim();
    if (!raw || busy || locatingGeo) return;

    const n = norm(raw);
    if (
      n === 'nova busca' ||
      n === 'recomecar' ||
      n === 'reiniciar' ||
      n === 'resetar' ||
      n === 'inicio'
    ) {
      await startConversation();
      return;
    }

    if (step === 'state') {
      const exact = states.find((s) => norm(s.uf) === n || norm(s.name) === n);
      const partial = exact ?? states.find((s) => norm(s.name).includes(n));
      if (partial) {
        await handleSelectState(partial);
      } else {
        appendMessage({ sender: 'user', text: raw });
        appendMessage({
          sender: 'bot',
          text: 'Não encontrei esse estado com transportadores cadastrados. Escolha uma sigla abaixo:',
        });
        setInputValue('');
      }
      return;
    }

    if (step === 'city') {
      const exact = cities.find((c) => norm(c.name) === n || norm(c.slug) === n);
      const partial = exact ?? cities.find((c) => norm(c.name).includes(n));
      if (partial) {
        await handleSelectCity(partial);
      } else {
        appendMessage({ sender: 'user', text: raw });
        appendMessage({
          sender: 'bot',
          text: `Não encontrei "${raw}" em ${selectedState?.uf ?? ''}. Tente outro nome ou clique em uma cidade abaixo:`,
        });
        setInputValue('');
      }
      return;
    }

    if (step === 'school') {
      const matches = schools.filter((s) => norm(s.name).includes(n));
      if (matches.length === 1) {
        await handleSelectSchool(matches[0]);
        return;
      }
      appendMessage({ sender: 'user', text: raw });
      if (matches.length === 0) {
        appendMessage({
          sender: 'bot',
          text: `Não encontrei nenhuma escola com "${raw}" em ${selectedCity?.name ?? ''}. Tente outro termo:`,
        });
        setInputValue('');
      } else {
        appendMessage({
          sender: 'bot',
          text: `Encontrei ${matches.length} escolas com "${raw}". Clique na desejada abaixo:`,
        });
      }
      return;
    }

    if (step === 'filter_neighborhood') {
      const matches = neighborhoods.filter((nb) => norm(nb.name).includes(n));
      if (matches.length >= 1) {
        await handleSelectNeighborhood(matches[0]);
      } else {
        appendMessage({ sender: 'user', text: raw });
        appendMessage({
          sender: 'bot',
          text: `Não encontrei o bairro "${raw}". Escolha um dos bairros abaixo:`,
        });
        setInputValue('');
      }
      return;
    }

    if (step === 'filter_name' || step === 'results') {
      if (!selectedState || !selectedCity || !selectedSchool) return;
      appendMessage({ sender: 'user', text: `Buscar por nome: ${raw}` });
      setSearchName(raw);
      setInputValue('');
      await runSearch({
        state: selectedState,
        city: selectedCity,
        school: selectedSchool,
        neighborhood: selectedNeighborhood,
        name: raw,
        page: 1,
      });
    }
  };

  const filteredCities = useMemo(() => {
    const q = norm(inputValue);
    const list =
      step === 'city' && q
        ? cities.filter((c) => norm(c.name).includes(q))
        : cities;
    return list.slice(0, 10);
  }, [cities, inputValue, step]);

  const filteredSchools = useMemo(() => {
    const q = norm(inputValue);
    const list =
      step === 'school' && q
        ? schools.filter((s) => norm(s.name).includes(q))
        : schools;
    return list.slice(0, 8);
  }, [schools, inputValue, step]);

  const filteredNeighborhoods = useMemo(() => {
    const q = norm(inputValue);
    const list =
      step === 'filter_neighborhood' && q
        ? neighborhoods.filter((nb) => norm(nb.name).includes(q))
        : neighborhoods;
    return list.slice(0, 10);
  }, [neighborhoods, inputValue, step]);

  const placeholder =
    step === 'state'
      ? 'Digite a sigla ou nome do estado...'
      : step === 'city'
        ? 'Digite o nome da cidade...'
        : step === 'school'
          ? 'Digite parte do nome da escola...'
          : step === 'filter_neighborhood'
            ? 'Digite o nome do bairro...'
            : 'Filtrar por nome do tio...';

  const fullSearchUrl = tiosSearchHref({
    uf: selectedState?.uf,
    cidade: selectedCity?.slug,
    escola: selectedSchool?.id,
    bairro: selectedNeighborhood ? neighborhoodSlug(selectedNeighborhood.name) : undefined,
  });

  if (hidden) return null;

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {/* Janela de Chat */}
      {open && (
        <section
          aria-label="Assistente de busca de transporte escolar"
          className="w-[calc(100vw-2rem)] sm:w-[390px] h-[min(78vh,580px)] rounded-2xl border border-primary/20 bg-white shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Header */}
          <header className="bg-gradient-to-r from-primary-700 to-primary px-4 py-3 text-white flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="relative shrink-0">
                <AssistantAvatar size={38} />
                <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-secondary border-2 border-primary-700" />
              </div>
              <div className="min-w-0">
                <h2 className="font-heading text-base font-bold leading-tight truncate">
                  Assistente Alô Tio
                </h2>
                <p className="text-[11px] text-primary-100 leading-tight">
                  Online • Busca por escola e bairro
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => void startConversation()}
                title="Nova busca"
                className="rounded-lg p-1.5 text-primary-100 hover:bg-white/15 hover:text-white transition"
              >
                <MdRefresh className="text-lg" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                title="Fechar chat"
                className="rounded-lg p-1.5 text-primary-100 hover:bg-white/15 hover:text-white transition"
              >
                <MdClose className="text-lg" />
              </button>
            </div>
          </header>

          {/* Mensagens */}
          <div className="flex-1 overflow-y-auto bg-gray-50 px-3.5 py-4 space-y-3">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                {msg.text && (
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed shadow-sm ${
                      msg.sender === 'user'
                        ? 'bg-primary text-white rounded-br-sm'
                        : 'bg-white text-gray-800 border border-gray-200 rounded-bl-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                )}

                {/* Cards de Tios */}
                {msg.tios && msg.tios.length > 0 && (
                  <div className="mt-2 w-full space-y-2">
                    {msg.tios.map((tio) => (
                      <Link
                        key={tio.id}
                        href={`/tios/${tio.id}`}
                        onClick={() => setOpen(false)}
                        className="block rounded-xl border border-gray-200 bg-white p-3 hover:border-primary hover:shadow-md transition"
                      >
                        <div className="flex items-center gap-3">
                          <div className="h-11 w-11 rounded-full bg-primary-50 flex items-center justify-center shrink-0 overflow-hidden">
                            {tio.avatarUrl ? (
                              <img
                                src={assetUrl(tio.avatarUrl)!}
                                alt={tio.displayName}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <span className="text-base font-bold text-primary">
                                {tio.displayName.charAt(0)}
                              </span>
                            )}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <p className="text-sm font-bold text-gray-900 truncate">
                                {tio.displayName}
                              </p>
                              {tio.isPremium && (
                                <span className="shrink-0 rounded-full bg-primary-50 px-2 py-0.5 text-[10px] font-bold text-primary">
                                  Premium
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-gray-500 truncate">
                              Prefixo {tio.prefixo} • {tio.city.name}/{tio.city.state.uf}
                              {tio.isIntermunicipal && tio.secondaryCity
                                ? ` + ${tio.secondaryCity.name}`
                                : ''}
                            </p>
                          </div>
                        </div>

                        <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[10px]">
                          {tio.vacancyTotal != null && tio.vacancyTotal > 0 && (
                            <span className="rounded-full bg-secondary/10 px-2 py-0.5 font-bold text-secondary-700">
                              {tio.vacancyTotal}{' '}
                              {tio.vacancyTotal === 1 ? 'vaga' : 'vagas'}
                            </span>
                          )}
                          {(tio.reviewsApprovedCount ?? 0) > 0 &&
                            tio.reviewAvgOverall != null && (
                              <span className="rounded-full bg-amber-50 px-2 py-0.5 font-bold text-amber-800">
                                ★ {tio.reviewAvgOverall.toFixed(1)}
                              </span>
                            )}
                          {tio.hasTV && (
                            <span className="rounded-full bg-purple-50 px-2 py-0.5 font-semibold text-purple-700">
                              📺 TV
                            </span>
                          )}
                          {tio.hasAC && (
                            <span className="rounded-full bg-blue-50 px-2 py-0.5 font-semibold text-blue-700">
                              ❄️ AC
                            </span>
                          )}
                          {tio.hasMonitor && (
                            <span className="rounded-full bg-green-50 px-2 py-0.5 font-semibold text-green-700">
                              👀 Monitor
                            </span>
                          )}
                        </div>

                        {tio.neighborhoods.length > 0 && (
                          <div className="mt-1.5 flex flex-wrap gap-1">
                            {tio.neighborhoods.slice(0, 3).map((nb) => (
                              <span
                                key={nb.id}
                                className="rounded bg-gray-100 px-1.5 py-0.5 text-[10px] text-gray-600"
                              >
                                {nb.name}
                              </span>
                            ))}
                            {tio.neighborhoods.length > 3 && (
                              <span className="text-[10px] text-gray-400">
                                +{tio.neighborhoods.length - 3}
                              </span>
                            )}
                          </div>
                        )}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Indicador digitando */}
            {(busy || locatingGeo) && (
              <div className="flex items-start">
                <div className="rounded-2xl rounded-bl-sm border border-gray-200 bg-white px-3.5 py-2.5 text-xs text-gray-500 flex items-center gap-2 shadow-sm">
                  <span className="h-3.5 w-3.5 rounded-full border-2 border-primary border-t-transparent animate-spin" />
                  {locatingGeo ? 'Obtendo sua localização...' : 'Pesquisando...'}
                </div>
              </div>
            )}

            {/* Chips interativos por etapa */}
            {!busy && !locatingGeo && (
              <div className="pt-1 space-y-2">
                {step === 'state' && (
                  <>
                    <button
                      type="button"
                      onClick={handleUseLocation}
                      className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3.5 py-2 text-xs font-bold text-white shadow-sm hover:bg-secondary-600 transition"
                    >
                      <MdMyLocation className="text-sm" />
                      Usar minha localização
                    </button>
                    {states.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {states.map((st) => (
                          <button
                            key={st.id}
                            type="button"
                            onClick={() => void handleSelectState(st)}
                            className="rounded-full border border-primary/25 bg-white px-3 py-1.5 text-xs font-semibold text-primary-900 hover:bg-primary hover:text-white transition"
                            title={st.name}
                          >
                            {st.uf}
                          </button>
                        ))}
                      </div>
                    )}
                  </>
                )}

                {step === 'city' && filteredCities.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {filteredCities.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => void handleSelectCity(c)}
                        className="rounded-full border border-primary/25 bg-white px-3 py-1.5 text-xs font-semibold text-primary-900 hover:bg-primary hover:text-white transition"
                      >
                        {c.name}
                      </button>
                    ))}
                  </div>
                )}

                {step === 'school' && filteredSchools.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {filteredSchools.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => void handleSelectSchool(s)}
                        className="rounded-xl border border-primary/25 bg-white px-3 py-1.5 text-left text-xs font-semibold text-primary-900 hover:bg-primary hover:text-white transition"
                      >
                        {s.name}
                      </button>
                    ))}
                  </div>
                )}

                {step === 'filter_neighborhood' && (
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => void handleSelectNeighborhood(null)}
                      className="rounded-full border border-gray-300 bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-200 transition"
                    >
                      Todos os bairros
                    </button>
                    {filteredNeighborhoods.map((nb) => (
                      <button
                        key={nb.id}
                        type="button"
                        onClick={() => void handleSelectNeighborhood(nb)}
                        className="rounded-full border border-primary/25 bg-white px-3 py-1.5 text-xs font-semibold text-primary-900 hover:bg-primary hover:text-white transition"
                      >
                        {nb.name}
                      </button>
                    ))}
                  </div>
                )}

                {step === 'results' && selectedState && selectedCity && selectedSchool && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {neighborhoods.length > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          setStep('filter_neighborhood');
                          setInputValue('');
                          appendMessage({
                            sender: 'bot',
                            text: 'Qual bairro você prefere? Digite ou escolha abaixo:',
                          });
                        }}
                        className="rounded-full border border-primary/25 bg-white px-3 py-1.5 text-xs font-semibold text-primary-900 hover:bg-primary-50 transition"
                      >
                        🏘️ Filtrar por bairro
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setStep('filter_name');
                        setInputValue('');
                        appendMessage({
                          sender: 'bot',
                          text: 'Digite o nome do transportador que você procura:',
                        });
                        setTimeout(() => inputRef.current?.focus(), 80);
                      }}
                      className="rounded-full border border-primary/25 bg-white px-3 py-1.5 text-xs font-semibold text-primary-900 hover:bg-primary-50 transition"
                    >
                      🔎 Filtrar por nome
                    </button>
                    {currentPage < totalPages && (
                      <button
                        type="button"
                        onClick={() =>
                          void runSearch({
                            state: selectedState,
                            city: selectedCity,
                            school: selectedSchool,
                            neighborhood: selectedNeighborhood,
                            name: searchName,
                            page: currentPage + 1,
                            append: true,
                          })
                        }
                        className="rounded-full bg-secondary px-3 py-1.5 text-xs font-bold text-white hover:bg-secondary-600 transition"
                      >
                        ➕ Carregar mais
                      </button>
                    )}
                    <Link
                      href={fullSearchUrl}
                      onClick={() => setOpen(false)}
                      className="rounded-full border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-100 transition"
                    >
                      🔗 Abrir na busca completa
                    </Link>
                    <button
                      type="button"
                      onClick={() => void startConversation()}
                      className="rounded-full border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-100 transition"
                    >
                      🔄 Nova busca
                    </button>
                  </div>
                )}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="border-t border-gray-200 bg-white p-2.5 flex items-center gap-2 shrink-0"
          >
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={placeholder}
              disabled={busy || locatingGeo}
              className="flex-1 rounded-full border border-gray-300 bg-gray-50 px-3.5 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={!inputValue.trim() || busy || locatingGeo}
              aria-label="Enviar"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white hover:bg-primary-600 disabled:opacity-40 transition shrink-0"
            >
              <MdSend className="text-lg" />
            </button>
          </form>
        </section>
      )}

      {/* Balão de convite sutil + Avatar Flutuante */}
      <div className="flex items-center gap-2.5">
        {!open && !hintDismissed && (
          <div className="hidden sm:flex items-center gap-2 rounded-2xl rounded-br-sm border border-primary/20 bg-white px-3.5 py-2 shadow-lg max-w-[235px]">
            <button
              type="button"
              onClick={handleOpen}
              className="text-left text-xs font-semibold text-primary-900 leading-snug hover:text-primary transition"
            >
              Precisa de transporte escolar? Posso buscar pra você!
            </button>
            <button
              type="button"
              onClick={dismissHint}
              aria-label="Fechar aviso"
              className="text-gray-400 hover:text-gray-600 shrink-0"
            >
              <MdClose className="text-sm" />
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={() => (open ? setOpen(false) : handleOpen())}
          aria-label={open ? 'Fechar assistente de busca' : 'Abrir assistente de busca'}
          className="relative group flex h-14 w-14 items-center justify-center rounded-full shadow-xl ring-4 ring-white hover:scale-105 active:scale-95 transition-transform focus:outline-none focus:ring-primary/40"
        >
          {open ? (
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-700 text-white">
              <MdClose className="text-2xl" />
            </span>
          ) : (
            <>
              <AssistantAvatar size={56} />
              <span className="absolute top-0 right-0 flex h-3.5 w-3.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75" />
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-secondary border-2 border-white" />
              </span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
