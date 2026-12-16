import type { Metadata } from 'next';
import Link from '@/components/AppLink';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Página não encontrada',
  description: 'A página ou perfil que você procurou não está mais disponível no Alô Tio.',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Header />
      <main className="flex-1 flex items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
        <div className="w-full max-w-xl rounded-2xl border border-gray-200 bg-white p-8 sm:p-10 text-center shadow-sm">
          <span className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-50 text-3xl mb-4" aria-hidden="true">
            🚐
          </span>
          <p className="text-xs font-bold uppercase tracking-widest text-primary-600 mb-2">
            Erro 404
          </p>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
            Página não encontrada
          </h1>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-8">
            O endereço que você acessou pode ter mudado de lugar, sido atualizado ou o perfil não
            está mais disponível. Use os atalhos abaixo para continuar navegando no Alô Tio.
          </p>

          <div className="grid sm:grid-cols-2 gap-3">
            <Link
              href="/tios"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-secondary hover:bg-secondary-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition"
            >
              🔍 Buscar transporte escolar
            </Link>
            <Link
              href="/guias"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary hover:bg-primary-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition"
            >
              📚 Ler Guias &amp; Dicas
            </Link>
            <Link
              href="/transporte-escolar"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white hover:bg-gray-50 px-5 py-3 text-sm font-semibold text-gray-800 transition"
            >
              🗺️ Cidades atendidas
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white hover:bg-gray-50 px-5 py-3 text-sm font-semibold text-gray-800 transition"
            >
              🏠 Voltar ao início
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
