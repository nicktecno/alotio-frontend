'use client';

import { useEffect, useState } from 'react';
import Link from '@/components/AppLink';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { api, assetUrl } from '@/lib/api';
import type { Store } from '@/types';

export default function PartnerSchoolsClient() {
  const [schools, setSchools] = useState<Store[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .marketplaceListStores({ type: 'ESCOLA', limit: '48' })
      .then((response) => setSchools(response.data))
      .catch(() => setSchools([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-[#fffdf7]">
        <section className="bg-primary py-12 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-bold uppercase tracking-widest text-secondary mb-2">Conteúdo patrocinado</p>
            <h1 className="text-3xl sm:text-4xl font-bold">Escolas parceiras</h1>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
              <p className="text-primary-100 mt-2 max-w-2xl">Conheça propostas, benefícios e campanhas divulgadas pelas próprias instituições.</p>
              <Link href="/cadastro-escola-parceira" className="shrink-0 bg-secondary hover:bg-secondary-600 text-white px-5 py-3 rounded-lg font-bold transition">Anunciar minha escola</Link>
            </div>
          </div>
        </section>
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {loading ? (
            <p className="text-gray-500">Carregando…</p>
          ) : schools.length === 0 ? (
            <div className="py-10 px-6 bg-white rounded-2xl border border-amber-200 text-center space-y-3">
              <h2 className="text-xl font-bold text-primary-900">Espaço para Instituições de Ensino Parceiras</h2>
              <p className="text-sm text-gray-600 max-w-2xl mx-auto leading-relaxed">
                O programa de Escolas Parceiras do Alô Tio conecta colégios particulares e instituições de educação
                infantil, ensino fundamental e médio às famílias e aos transportadores escolares credenciados que
                atendem sua portaria diariamente.
              </p>
              <div className="flex flex-wrap justify-center gap-4 pt-2">
                <Link href="/cadastro-escola-parceira" className="inline-block bg-primary text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-primary-600 transition">
                  Cadastrar minha escola →
                </Link>
                <Link href="/tios" className="inline-block border border-gray-300 bg-white text-gray-800 px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-gray-50 transition">
                  Buscar transporte por escola →
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {schools.map((school) => (
                <Link key={school.id} href={`/escolas-parceiras/${school.slug}`} className="bg-white border border-amber-200 rounded-lg p-5 hover:shadow-md transition">
                  <div className="flex gap-4 items-center">
                    <div className="w-20 h-20 rounded-lg bg-amber-50 overflow-hidden flex items-center justify-center shrink-0">
                      {school.logoUrl ? <img src={assetUrl(school.logoUrl) ?? ''} alt={school.displayName} className="w-full h-full object-cover" /> : <span className="text-4xl">🏫</span>}
                    </div>
                    <div className="min-w-0">
                      <h2 className="font-bold text-lg text-primary-900 truncate">{school.displayName}</h2>
                      <p className="text-sm text-gray-500">{school.city?.name ?? 'Escola parceira'}</p>
                      <p className="text-sm text-primary font-semibold mt-2">{school._count?.products ?? 0} promoção(ões)</p>
                    </div>
                  </div>
                  {school.bio && <p className="text-sm text-gray-600 mt-4 line-clamp-2">{school.bio}</p>}
                  <span className="inline-block mt-4 text-[10px] uppercase font-bold tracking-wider text-amber-800">Patrocinado</span>
                </Link>
              ))}
            </div>
          )}

          {/* Guia Editorial de Integração Escola, Família e Transporte Escolar */}
          <div className="mt-12 bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="font-heading text-2xl font-bold text-primary-900 mb-3">
                Como Escolas, Famílias e Transportadores Trabalham Juntos pela Segurança dos Alunos
              </h2>
              <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                A rotina de chegada e saída na portaria escolar é um dos momentos mais sensíveis do dia letivo. Uma
                parceria bem estruturada entre a coordenação da escola, os condutores de vans escolares credenciados e
                os pais reduz filas duplas no entorno do colégio, previne atrasos e garante que cada aluno seja
                entregue apenas a profissionais identificados e autorizados pela família.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-5">
              <div className="bg-amber-50/50 border border-amber-100 rounded-xl p-5">
                <h3 className="font-heading font-bold text-primary-900 mb-2">
                  🏫 1. Cadastro de Transportadores na Portaria
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  Escolas organizadas mantêm uma lista atualizada dos condutores e monitores que atendem cada aluno,
                  incluindo número do prefixo municipal, telefone de contato direto e autorização assinada pelos pais.
                </p>
              </div>
              <div className="bg-amber-50/50 border border-amber-100 rounded-xl p-5">
                <h3 className="font-heading font-bold text-primary-900 mb-2">
                  🚸 2. Protocolo de Embarque e Desembarque
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  Para alunos da Educação Infantil e Ensino Fundamental I, a entrega deve ser feita dentro do portão da
                  escola, com conferência nominal pela equipe escolar ou pelo monitor(a) da van escolar.
                </p>
              </div>
              <div className="bg-amber-50/50 border border-amber-100 rounded-xl p-5">
                <h3 className="font-heading font-bold text-primary-900 mb-2">
                  📲 3. Comunicação de Contraturnos e Eventos
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  Mudanças no calendário escolar, semanas de provas, passeios ou saídas antecipadas devem ser
                  comunicadas com antecedência pela família ao transportador escolar para ajuste seguro da rota.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-3 border-t border-gray-100 text-xs sm:text-sm font-semibold">
              <Link href="/guias/adaptacao-escolar-e-primeira-viagem-de-van" className="text-primary hover:underline">
                👶 Guia: Adaptação da criança na van escolar →
              </Link>
              <Link href="/guias/direitos-dos-pais-no-transporte-escolar" className="text-primary hover:underline">
                📋 Direitos e deveres dos pais no transporte escolar →
              </Link>
              <Link href="/tios" className="text-primary hover:underline">
                🚐 Buscar condutores por escola →
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}