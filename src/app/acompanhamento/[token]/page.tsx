'use client';

import Link from '@/components/AppLink';
import { useParams } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { FaWhatsapp, FaShieldAlt, FaCheckCircle, FaFileInvoiceDollar } from 'react-icons/fa';
import toast from 'react-hot-toast';
import { api, assetUrl, type PublicParentPortalResponse } from '@/lib/api';
import { formatCentsToBRL } from '@/lib/br-input';
import { RECEIPT_MONTHS_PT } from '@/app/dashboard/meu-transporte/_components/shared';

function isoOffset(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

const BOARDING_INFO: Record<string, { label: string; desc: string; className: string }> = {
  AGUARDANDO: {
    label: 'Aguardando início da rota',
    desc: 'O transportador ainda não marcou o embarque para esta data.',
    className: 'bg-gray-50 border-gray-200 text-gray-800',
  },
  EMBARCOU: {
    label: 'Embarcou na van',
    desc: 'A criança já embarcou e está a caminho.',
    className: 'bg-blue-50 border-blue-200 text-blue-900',
  },
  NA_ESCOLA: {
    label: 'Chegou na escola',
    desc: 'O transportador confirmou a chegada na escola.',
    className: 'bg-primary-50 border-primary-200 text-primary-900',
  },
  ENTREGUE: {
    label: 'Entregue em casa',
    desc: 'Transporte concluído com segurança.',
    className: 'bg-emerald-50 border-emerald-200 text-emerald-900',
  },
};

const ABSENCE_OPTIONS = [
  { value: 'IDA', label: 'Não vai na IDA' },
  { value: 'VOLTA', label: 'Não vai na VOLTA' },
  { value: 'AMBOS', label: 'Não vai o dia todo' },
] as const;

export default function ParentPortalPage() {
  const params = useParams<{ token: string }>();
  const token = params?.token;

  const today = isoOffset(0);
  const tomorrow = isoOffset(1);
  const [selectedDate, setSelectedDate] = useState(today);
  const [data, setData] = useState<PublicParentPortalResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [absenceType, setAbsenceType] = useState<string | null>(null);
  const [absenceNote, setAbsenceNote] = useState('');
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    try {
      const res = await api.publicParentPortal(token, selectedDate);
      setData(res);
      setAbsenceType(res.status?.absenceType ?? null);
      setAbsenceNote(res.status?.absenceNote ?? '');
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Link inválido ou expirado.');
    } finally {
      setLoading(false);
    }
  }, [token, selectedDate]);

  useEffect(() => {
    void load();
  }, [load]);

  const handleSaveAbsence = async (nextType: string | null) => {
    if (!token) return;
    setSaving(true);
    try {
      await api.publicParentReportAbsence(token, {
        date: selectedDate,
        absenceType: nextType,
        absenceNote: nextType ? absenceNote.trim() : '',
      });
      setAbsenceType(nextType);
      if (!nextType) setAbsenceNote('');
      toast.success(
        nextType
          ? 'Ausência informada ao transportador!'
          : 'Aviso de ausência cancelado.',
      );
      await load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Erro ao salvar aviso');
    } finally {
      setSaving(false);
    }
  };

  if (loading && !data) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <div className="text-center space-y-2">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto" />
          <p className="text-sm text-gray-600">Carregando acompanhamento…</p>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white rounded-2xl border border-gray-200 p-6 text-center space-y-4 shadow-sm">
          <p className="text-lg font-semibold text-gray-900">Link indisponível</p>
          <p className="text-sm text-gray-600">{error || 'Peça um novo link ao seu transportador.'}</p>
          <Link href="/" className="inline-block px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium">
            Ir para o Alô Tio
          </Link>
        </div>
      </div>
    );
  }

  const avatar = assetUrl(data.transportador.avatarUrl);
  const phoneDigits = data.transportador.phone?.replace(/\D/g, '') || '';
  const boardingKey = data.status?.boardingStatus || 'AGUARDANDO';
  const boardingMeta = BOARDING_INFO[boardingKey] ?? BOARDING_INFO.AGUARDANDO;
  const studentLabel = data.parent.studentName || `filho(a) de ${data.parent.fullName}`;

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary-900 via-primary-800 to-gray-100 py-8 px-4 sm:px-6">
      <div className="max-w-lg mx-auto space-y-5">
        <div className="flex items-center justify-between text-white px-1">
          <Link href="/" className="font-heading text-xl font-bold tracking-tight">
            Alô Tio
          </Link>
          <span className="inline-flex items-center gap-1.5 text-xs bg-white/15 px-3 py-1 rounded-full font-medium">
            <FaShieldAlt className="text-secondary" />
            Área da Família
          </span>
        </div>

        {/* Transportador header */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-5 space-y-4">
          <div className="flex items-center gap-4">
            {avatar ? (
              <img
                src={avatar}
                alt={data.transportador.displayName}
                className="h-14 w-14 rounded-full object-cover border-2 border-primary-100 shrink-0"
              />
            ) : (
              <div className="h-14 w-14 rounded-full bg-primary-100 text-primary-800 flex items-center justify-center font-bold text-xl shrink-0">
                {data.transportador.displayName.charAt(0).toUpperCase()}
              </div>
            )}
            <div className="min-w-0 flex-1">
              <h1 className="text-lg font-bold text-gray-900 truncate">
                {data.transportador.displayName}
              </h1>
              <p className="text-xs text-gray-500">
                Prefixo {data.transportador.prefixo} · {data.transportador.cityName}/
                {data.transportador.stateUf}
              </p>
              <p className="text-xs text-primary-700 font-medium mt-0.5">
                Aluno(a): {studentLabel}
              </p>
            </div>
          </div>

          {phoneDigits && (
            <a
              href={`https://wa.me/55${phoneDigits}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm flex items-center justify-center gap-2 transition"
            >
              <FaWhatsapp className="text-lg" />
              Falar com o Tio no WhatsApp
            </a>
          )}
        </div>

        {/* Seletor de data */}
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setSelectedDate(today)}
            className={`flex-1 rounded-xl py-2.5 text-sm font-bold transition shadow-sm ${
              selectedDate === today
                ? 'bg-white text-primary-900 ring-2 ring-secondary'
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            Hoje
          </button>
          <button
            type="button"
            onClick={() => setSelectedDate(tomorrow)}
            className={`flex-1 rounded-xl py-2.5 text-sm font-bold transition shadow-sm ${
              selectedDate === tomorrow
                ? 'bg-white text-primary-900 ring-2 ring-secondary'
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            Amanhã
          </button>
        </div>

        {/* Status do dia */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-gray-900">Status do transporte</h2>
            <button
              type="button"
              onClick={() => void load()}
              className="text-xs font-semibold text-primary hover:underline"
            >
              Atualizar
            </button>
          </div>
          <div className={`rounded-xl border p-4 ${boardingMeta.className}`}>
            <p className="font-bold text-base flex items-center gap-2">
              <FaCheckCircle />
              {boardingMeta.label}
            </p>
            <p className="text-xs mt-1 opacity-90">{boardingMeta.desc}</p>
            {data.status?.boardingUpdatedAt && (
              <p className="text-[11px] mt-2 opacity-75">
                Atualizado às{' '}
                {new Date(data.status.boardingUpdatedAt).toLocaleTimeString('pt-BR', {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            )}
          </div>
        </div>

        {/* Avisar ausência */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-5 space-y-4">
          <div>
            <h2 className="font-semibold text-gray-900">Avisar ausência</h2>
            <p className="text-xs text-gray-500 mt-0.5">
              Se a criança não for usar a van na data selecionada, avise aqui com 1 toque.
            </p>
          </div>

          <div className="grid gap-2">
            {ABSENCE_OPTIONS.map((opt) => {
              const active = absenceType === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setAbsenceType(opt.value)}
                  className={`rounded-xl border-2 px-4 py-3 text-sm font-bold text-left transition ${
                    active
                      ? 'border-amber-500 bg-amber-50 text-amber-950'
                      : 'border-gray-200 bg-white text-gray-700 hover:border-amber-300'
                  }`}
                >
                  {active ? '⚠️ ' : ''}{opt.label}
                </button>
              );
            })}
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Observação (opcional)
            </label>
            <input
              type="text"
              maxLength={300}
              value={absenceNote}
              onChange={(e) => setAbsenceNote(e.target.value)}
              placeholder="Ex.: Consulta médica pela manhã"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={saving || !absenceType}
              onClick={() => void handleSaveAbsence(absenceType)}
              className="flex-1 rounded-xl bg-amber-500 hover:bg-amber-600 text-white py-3 text-sm font-bold disabled:opacity-50 transition"
            >
              {saving ? 'Enviando…' : 'Confirmar ausência'}
            </button>
            {data.status?.absenceType && (
              <button
                type="button"
                disabled={saving}
                onClick={() => void handleSaveAbsence(null)}
                className="rounded-xl border border-gray-300 px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50"
              >
                Cancelar aviso
              </button>
            )}
          </div>
        </div>

        {/* Mensalidades pendentes */}
        {data.pendingTuitions.length > 0 && (
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-5 space-y-3">
            <h2 className="font-semibold text-gray-900 flex items-center gap-2">
              <FaFileInvoiceDollar className="text-primary" />
              Mensalidades em aberto
            </h2>
            <ul className="space-y-2">
              {data.pendingTuitions.map((t) => {
                const mName =
                  RECEIPT_MONTHS_PT.find((m) => m.value === t.month)?.label ?? String(t.month);
                return (
                  <li
                    key={t.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-gray-200 p-3 text-sm"
                  >
                    <div>
                      <p className="font-semibold text-gray-900">
                        {mName}/{t.year}
                      </p>
                      <p className="text-xs text-gray-500">
                        Venc. dia {t.dueDay} · {formatCentsToBRL(t.amountCents)}
                      </p>
                    </div>
                    <Link
                      href={`/fatura/${t.publicToken}`}
                      className="rounded-lg bg-emerald-600 hover:bg-emerald-700 px-3 py-2 text-xs font-bold text-white"
                    >
                      Pagar PIX
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        <p className="text-center text-xs text-gray-500">
          Dica: salve esta página nos favoritos do celular para acessar todos os dias.
        </p>
      </div>
    </div>
  );
}
