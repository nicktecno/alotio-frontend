'use client';

import { useCallback, useEffect, useState } from 'react';
import { FaWhatsapp, FaCopy } from 'react-icons/fa';
import toast from 'react-hot-toast';
import Loading from '@/components/Loading';
import { api, type DailyRouteResponse } from '@/lib/api';
import { useMyProfile, useMySubscription } from '@/lib/swr';
import { MeuTransportePremiumGate } from '../_components/premium-gate';

const BOARDING_OPTIONS = [
  { value: 'AGUARDANDO', label: 'Aguardando', color: 'bg-gray-100 text-gray-700 border-gray-300' },
  { value: 'EMBARCOU', label: 'Embarcou', color: 'bg-blue-600 text-white border-blue-600' },
  { value: 'NA_ESCOLA', label: 'Na escola', color: 'bg-primary text-white border-primary' },
  { value: 'ENTREGUE', label: 'Entregue', color: 'bg-emerald-600 text-white border-emerald-600' },
] as const;

const ABSENCE_LABELS: Record<string, string> = {
  IDA: 'Não vai na IDA',
  VOLTA: 'Não vai na VOLTA',
  AMBOS: 'Não vai o dia todo',
};

function todayIsoLocal(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export default function MeuTransporteRotaPage() {
  const { data: profile, isLoading: profileLoading } = useMyProfile();
  const { data: subData, isLoading: loadingSub } = useMySubscription();
  const isPremium = subData?.isPremium ?? false;

  const [date, setDate] = useState(todayIsoLocal());
  const [data, setData] = useState<DailyRouteResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!profile || !isPremium) return;
    setLoading(true);
    try {
      const res = await api.dailyRouteGet(date);
      setData(res);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Erro ao carregar rota do dia');
    } finally {
      setLoading(false);
    }
  }, [profile, isPremium, date]);

  useEffect(() => {
    if (loadingSub) return;
    if (!profile) {
      if (!profileLoading) setLoading(false);
      return;
    }
    if (!isPremium) {
      setLoading(false);
      return;
    }
    void load();
  }, [profile, profileLoading, isPremium, loadingSub, load]);

  const setBoarding = async (parentId: string, boardingStatus: string) => {
    setUpdatingId(parentId);
    try {
      await api.dailyRouteUpdateBoarding(parentId, { date, boardingStatus });
      setData((prev) =>
        prev
          ? {
              ...prev,
              items: prev.items.map((item) =>
                item.parent.id === parentId
                  ? {
                      ...item,
                      status: {
                        absenceType: item.status?.absenceType ?? null,
                        absenceNote: item.status?.absenceNote ?? null,
                        absenceReportedAt: item.status?.absenceReportedAt ?? null,
                        boardingStatus,
                        boardingUpdatedAt: new Date().toISOString(),
                      },
                    }
                  : item,
              ),
            }
          : prev,
      );
      toast.success('Status atualizado!');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Erro ao atualizar status');
    } finally {
      setUpdatingId(null);
    }
  };

  const copyPortalLink = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      toast.success('Link de acompanhamento copiado!');
    } catch {
      toast.error('Não foi possível copiar o link.');
    }
  };

  const absencesCount =
    data?.items.filter((i) => Boolean(i.status?.absenceType)).length ?? 0;

  return (
    <MeuTransportePremiumGate title="Rota de hoje e ausências">
      <div className="max-w-5xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-primary-800">Rota de hoje e ausências</h1>
            <p className="text-sm text-gray-600 mt-1">
              Veja quem avisou ausência, registre embarque/desembarque e envie o link de
              acompanhamento aos pais — tudo sem precisar de app pago.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
            />
            <button
              type="button"
              onClick={() => void load()}
              className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Atualizar
            </button>
          </div>
        </div>

        {!loading && absencesCount > 0 && (
          <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-950">
            ⚠️ <strong>{absencesCount}</strong>{' '}
            {absencesCount === 1
              ? 'família avisou ausência'
              : 'famílias avisaram ausência'}{' '}
            para esta data. Confira os alertas abaixo antes de sair com a van.
          </div>
        )}

        {loading ? (
          <Loading />
        ) : !data?.items.length ? (
          <div className="rounded-xl border border-gray-200 bg-white p-8 text-center text-sm text-gray-500">
            Nenhum responsável cadastrado ainda. Cadastre em{' '}
            <strong>Responsáveis e recibos</strong> para acompanhar sua rota diária.
          </div>
        ) : (
          <div className="space-y-4">
            {data.items.map(({ parent, portalUrl, status }) => {
              const phoneDigits = parent.whatsappPhone.replace(/\D/g, '');
              const currentBoarding = status?.boardingStatus || 'AGUARDANDO';
              const studentLabel = parent.studentName || `filho(a) de ${parent.fullName}`;
              const hasAbsence = Boolean(status?.absenceType);

              const statusMsg =
                currentBoarding === 'EMBARCOU'
                  ? `Olá, ${parent.fullName}! ${studentLabel} acabou de embarcar na van escolar.`
                  : currentBoarding === 'NA_ESCOLA'
                    ? `Olá, ${parent.fullName}! ${studentLabel} chegou com segurança na escola.`
                    : currentBoarding === 'ENTREGUE'
                      ? `Olá, ${parent.fullName}! ${studentLabel} foi entregue em casa com segurança.`
                      : `Olá, ${parent.fullName}! Passando para avisar sobre o transporte de ${studentLabel}.`;

              const delayMsg = `Olá, ${parent.fullName}! Estamos com um pequeno atraso de cerca de 10 minutos no trânsito hoje, mas já estamos a caminho para buscar ${studentLabel}.`;
              const portalMsg = `Olá, ${parent.fullName}! Por este link você acompanha o status do transporte escolar e pode avisar ausências com 1 toque (salve nos favoritos do celular): ${portalUrl}`;

              return (
                <div
                  key={parent.id}
                  className={`rounded-xl border bg-white p-5 shadow-sm space-y-4 ${
                    hasAbsence ? 'border-amber-300 bg-amber-50/30' : 'border-gray-200'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="font-semibold text-gray-900">
                          {parent.studentName ? `${parent.studentName} ` : ''}
                          <span className={parent.studentName ? 'text-gray-500 font-normal text-sm' : ''}>
                            {parent.studentName ? `(${parent.fullName})` : parent.fullName}
                          </span>
                        </h2>
                        {parent.shift && (
                          <span className="rounded-full bg-primary-50 px-2.5 py-0.5 text-[11px] font-bold text-primary-700">
                            {parent.shift}
                          </span>
                        )}
                        {hasAbsence && status?.absenceType && (
                          <span className="rounded-full bg-amber-200 px-2.5 py-0.5 text-xs font-bold text-amber-950">
                            ⚠️ {ABSENCE_LABELS[status.absenceType] ?? status.absenceType}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        📍 {parent.street}, {parent.streetNumber} — {parent.neighborhood.name},{' '}
                        {parent.city.name}
                      </p>
                      {hasAbsence && status?.absenceNote && (
                        <p className="text-xs text-amber-900 mt-1.5 rounded-lg bg-amber-100/80 px-3 py-1.5 inline-block">
                          Recado do pai: &ldquo;{status.absenceNote}&rdquo;
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => void copyPortalLink(portalUrl)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-50"
                      >
                        <FaCopy /> Copiar link do pai
                      </button>
                      <a
                        href={`https://wa.me/55${phoneDigits}?text=${encodeURIComponent(portalMsg)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
                      >
                        <FaWhatsapp /> Enviar link
                      </a>
                    </div>
                  </div>

                  {/* Check-in rápido */}
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-100">
                    {BOARDING_OPTIONS.map((opt) => {
                      const active = currentBoarding === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          disabled={updatingId === parent.id}
                          onClick={() => void setBoarding(parent.id, opt.value)}
                          className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition disabled:opacity-50 ${
                            active
                              ? opt.color
                              : 'border-gray-200 bg-white text-gray-600 hover:border-primary hover:text-primary'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}

                    <div className="flex flex-wrap gap-2 ml-auto">
                      <a
                        href={`https://wa.me/55${phoneDigits}?text=${encodeURIComponent(statusMsg)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 px-3 py-1.5 text-xs font-bold text-white transition"
                      >
                        <FaWhatsapp /> Avisar status
                      </a>
                      <a
                        href={`https://wa.me/55${phoneDigits}?text=${encodeURIComponent(delayMsg)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 hover:bg-amber-100 px-3 py-1.5 text-xs font-bold text-amber-900 transition"
                      >
                        ⏱️ Aviso atraso
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </MeuTransportePremiumGate>
  );
}
