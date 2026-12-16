'use client';

import Link from '@/components/AppLink';
import { useAuth } from '@/lib/auth';
import { useEffect, useRef, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';

type DropdownKey = 'ferramentas' | 'parceiros';

interface DropdownItem {
  href: string;
  icon: string;
  title: string;
  description: string;
}

const FERRAMENTAS_ITEMS: DropdownItem[] = [
  {
    href: '/ferramentas/calculadora-mensalidade',
    icon: '🧮',
    title: 'Calculadora de Custos',
    description: 'Calcule a mensalidade ideal da van',
  },
  {
    href: '/ferramentas/cartao-digital',
    icon: '🪪',
    title: 'Cartão Digital',
    description: 'Gere seu cartão de divulgação',
  },
];

const PARCEIROS_ITEMS: DropdownItem[] = [
  {
    href: '/sindicatos',
    icon: '🏛️',
    title: 'Sindicatos & Associações',
    description: 'Entidades de transporte escolar',
  },
  {
    href: '/lojas',
    icon: '🏪',
    title: 'Lojas de Vans & Peças',
    description: 'Veículos, peças e acessórios',
  },
  {
    href: '/escolas-parceiras',
    icon: '🏫',
    title: 'Escolas Parceiras',
    description: 'Instituições e benefícios',
  },
];

function NavDropdown({
  label,
  dropdownKey,
  items,
  isActive,
  isOpen,
  onOpen,
  onClose,
  onToggle,
}: {
  label: string;
  dropdownKey: DropdownKey;
  items: DropdownItem[];
  isActive: boolean;
  isOpen: boolean;
  onOpen: (key: DropdownKey) => void;
  onClose: () => void;
  onToggle: (key: DropdownKey) => void;
}) {
  return (
    <div
      className="relative"
      onMouseEnter={() => onOpen(dropdownKey)}
      onMouseLeave={onClose}
    >
      <button
        type="button"
        onClick={() => onToggle(dropdownKey)}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm whitespace-nowrap shrink-0 transition cursor-pointer ${
          isActive || isOpen
            ? 'bg-primary-800/80 text-white font-semibold'
            : 'text-primary-100 hover:text-white hover:bg-primary-600/50 font-medium'
        }`}
      >
        <span>{label}</span>
        <svg
          className={`w-3.5 h-3.5 transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute left-0 top-full pt-2 z-50">
          <div
            role="menu"
            className="bg-white text-gray-800 rounded-xl shadow-xl border border-gray-100 py-2 w-64"
          >
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                role="menuitem"
                onClick={onClose}
                className="flex items-start gap-3 px-4 py-2.5 text-sm text-gray-800 hover:bg-primary-50 hover:text-primary-700 transition group"
              >
                <span className="text-lg leading-none mt-0.5 shrink-0">{item.icon}</span>
                <span className="min-w-0">
                  <span className="block font-semibold leading-snug">{item.title}</span>
                  <span className="block text-xs text-gray-500 group-hover:text-primary-600/80 leading-snug mt-0.5">
                    {item.description}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function Header() {
  const { user, logout, checkAuth, isLoading } = useAuth();
  const [loaded, setLoaded] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    checkAuth().then(() => setLoaded(true));
  }, [checkAuth]);

  // Fecha o menu mobile e dropdowns quando a rota mudar
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  // Fecha dropdown ao clicar fora ou pressionar Escape
  useEffect(() => {
    if (!openDropdown) return;

    const handleMouseDown = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [openDropdown]);

  const handleLogout = async () => {
    setIsMobileMenuOpen(false);
    await logout();
    router.push('/');
  };

  const toggleDropdown = (key: DropdownKey) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  const panelHref =
    user?.role === 'ADMIN'
      ? '/admin'
      : user?.role === 'LOJISTA'
        ? '/lojista'
        : '/dashboard';

  const isTiosActive = pathname === '/tios' || pathname.startsWith('/tios/');
  const isGuiasActive = pathname === '/guias' || pathname.startsWith('/guias/');
  const isFerramentasActive = pathname.startsWith('/ferramentas');
  const isParceirosActive =
    pathname === '/sindicatos' ||
    pathname.startsWith('/sindicatos/') ||
    pathname === '/lojas' ||
    pathname.startsWith('/lojas/') ||
    pathname === '/escolas-parceiras' ||
    pathname.startsWith('/escolas-parceiras/');

  return (
    <header className="bg-primary-700 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <img
              src="/logoAloTioVector.svg"
              alt="Alô Tio"
              className="h-9 w-auto max-h-10 object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            ref={navRef}
            aria-label="Navegação principal"
            className="hidden lg:flex items-center gap-1 xl:gap-1.5"
          >
            <Link
              href="/tios"
              className={`px-3 py-1.5 rounded-lg text-sm whitespace-nowrap shrink-0 transition ${
                isTiosActive
                  ? 'bg-primary-800/80 text-white font-semibold'
                  : 'text-primary-100 hover:text-white hover:bg-primary-600/50 font-medium'
              }`}
            >
              Encontrar Transporte
            </Link>

            <Link
              href="/guias"
              className={`px-3 py-1.5 rounded-lg text-sm whitespace-nowrap shrink-0 transition ${
                isGuiasActive
                  ? 'bg-primary-800/80 text-white font-semibold'
                  : 'text-primary-100 hover:text-white hover:bg-primary-600/50 font-medium'
              }`}
            >
              Guias & Dicas
            </Link>

            <NavDropdown
              label="Ferramentas"
              dropdownKey="ferramentas"
              items={FERRAMENTAS_ITEMS}
              isActive={isFerramentasActive}
              isOpen={openDropdown === 'ferramentas'}
              onOpen={setOpenDropdown}
              onClose={() => setOpenDropdown(null)}
              onToggle={toggleDropdown}
            />

            <NavDropdown
              label="Parceiros"
              dropdownKey="parceiros"
              items={PARCEIROS_ITEMS}
              isActive={isParceirosActive}
              isOpen={openDropdown === 'parceiros'}
              onOpen={setOpenDropdown}
              onClose={() => setOpenDropdown(null)}
              onToggle={toggleDropdown}
            />

            <Link
              href="/seguro"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 border transition ${
                pathname === '/seguro'
                  ? 'bg-amber-400/25 border-amber-300/50 text-amber-200 font-bold'
                  : 'bg-amber-400/15 border-amber-300/30 text-amber-300 hover:bg-amber-400/25 hover:text-amber-200'
              }`}
            >
              <span aria-hidden="true">🛡️</span>
              <span>Proteção Veicular</span>
            </Link>
          </nav>

          {/* Desktop Auth Controls */}
          <div className="hidden lg:flex items-center gap-2 shrink-0 min-w-[140px] justify-end">
            {loaded && !isLoading ? (
              user ? (
                <>
                  <Link
                    href={panelHref}
                    className="px-3.5 py-1.5 rounded-lg text-sm font-semibold bg-primary-800/90 text-white hover:bg-primary-900 whitespace-nowrap shrink-0 transition"
                  >
                    {user.role === 'ADMIN' ? 'Painel Admin' : 'Meu Painel'}
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="text-primary-200 hover:text-red-300 transition font-medium cursor-pointer text-sm px-2.5 py-1.5 rounded-lg hover:bg-primary-600/40 whitespace-nowrap shrink-0"
                  >
                    Sair
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="text-primary-100 hover:text-white hover:bg-primary-600/50 px-3 py-1.5 rounded-lg transition font-medium text-sm whitespace-nowrap shrink-0"
                  >
                    Entrar
                  </Link>
                  <Link
                    href="/cadastro"
                    className="bg-secondary hover:bg-secondary-600 text-white px-3.5 py-1.5 rounded-xl transition font-bold text-sm shadow-sm whitespace-nowrap shrink-0"
                  >
                    Cadastrar
                  </Link>
                </>
              )
            ) : (
              <div className="h-8 w-[140px]" aria-hidden="true" />
            )}
          </div>

          {/* Mobile Actions: Botão de ação rápida + Botão Sanduíche */}
          <div className="flex items-center gap-2 lg:hidden shrink-0">
            <Link
              href={user ? panelHref : '/login'}
              className="bg-secondary hover:bg-secondary-600 text-white px-3 py-1.5 rounded-lg transition text-xs font-semibold whitespace-nowrap"
            >
              {user ? 'Painel' : 'Entrar'}
            </Link>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label={isMobileMenuOpen ? 'Fechar menu' : 'Abrir menu de navegação'}
              aria-expanded={isMobileMenuOpen}
              className="text-primary-100 hover:text-white p-2 rounded-lg hover:bg-primary-600 focus:outline-none focus:ring-2 focus:ring-white/20 transition cursor-pointer"
            >
              {isMobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-primary-600/80 bg-primary-800 px-4 py-4 space-y-4 shadow-2xl">
          <div>
            <p className="px-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-primary-300">
              Navegação
            </p>
            <div className="space-y-1">
              <Link
                href="/tios"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-primary-100 hover:text-white hover:bg-primary-700 font-medium transition"
              >
                <span className="text-lg">🚐</span>
                <span>Encontrar transporte escolar</span>
              </Link>
              <Link
                href="/seguro"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-amber-300 hover:text-amber-200 hover:bg-primary-700 font-semibold transition"
              >
                <span className="text-lg">🛡️</span>
                <span>Proteção Veicular</span>
              </Link>
            </div>
          </div>

          <div>
            <p className="px-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-primary-300">
              Ferramentas & Conteúdo
            </p>
            <div className="space-y-1">
              <Link
                href="/guias"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-primary-100 hover:text-white hover:bg-primary-700 font-medium transition"
              >
                <span className="text-lg">📚</span>
                <span>Guias & Dicas</span>
              </Link>
              {FERRAMENTAS_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-primary-100 hover:text-white hover:bg-primary-700 font-medium transition"
                >
                  <span className="text-lg">{item.icon}</span>
                  <span>{item.title}</span>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="px-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-primary-300">
              Rede & Parceiros
            </p>
            <div className="space-y-1">
              {PARCEIROS_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-primary-100 hover:text-white hover:bg-primary-700 font-medium transition"
                >
                  <span className="text-lg">{item.icon}</span>
                  <span>{item.title}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Seção de Autenticação no Mobile */}
          <div className="pt-4 border-t border-primary-600/60">
            {loaded && !isLoading && (
              <>
                {user ? (
                  <div className="space-y-2">
                    <Link
                      href={panelHref}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center justify-center w-full bg-primary-600 hover:bg-primary-500 text-white py-2.5 rounded-lg font-semibold transition text-sm"
                    >
                      {user.role === 'ADMIN' ? 'Acessar Painel Admin' : 'Acessar Meu Painel'}
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="flex items-center justify-center w-full text-red-300 hover:text-red-200 py-2 font-medium transition text-sm cursor-pointer"
                    >
                      Sair da conta
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <Link
                      href="/login"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center justify-center border border-primary-500 text-primary-100 hover:text-white py-2.5 rounded-lg font-medium transition text-sm hover:bg-primary-700"
                    >
                      Entrar
                    </Link>
                    <Link
                      href="/cadastro"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center justify-center bg-secondary hover:bg-secondary-600 text-white py-2.5 rounded-lg font-semibold transition text-sm shadow"
                    >
                      Cadastrar
                    </Link>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
