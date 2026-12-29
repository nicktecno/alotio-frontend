'use client';

import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import Loading from '@/components/Loading';
import { api, type DocumentAlertRow, type TransportDocType } from '@/lib/api';
import { useMyProfile, useMySubscription } from '@/lib/swr';
import { MeuTransportePremiumGate } from '../_components/premium-gate';

const DOC_TEMPLATES: { type: TransportDocType; label: string; icon: string }[] = [
  { type: 'CNH', label: 'CNH (Categoria D/E)', icon: '🪪' },
  { type: 'VISTORIA', label: 'Vistoria Semestral', icon: '🔍' },
  { type: 'ALVARA', label: 'Alvará Municipal / Prefixo', icon: '📄' },
  { type: 'SEGURO', label: 'Seguro / Proteção Veicular', icon: '🛡️' },
  { type: 'TACOGRAFO', label: 'Aferição do Tacógrafo', icon: '⏱️' },
  { type: 'EXTINTOR', label: 'Extintor de Incêndio', icon: '🧯' },
  { type: 'CURSO_ESCOLAR', label: 'Curso Condutor Escolar', icon: '🎓' },
];

export default function MeuTransporteDocumentosPage() {
  const { data: profile, isLoading: profileLoading } = useMyProfile();
  const { data: subData, isLoading: loadingSub } = useMySubscription();
  const isPremium = subData?.isPremium ?? false;

  const [items, setItems] = useState<DocumentAlertRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [type, setType] = useState<TransportDocType>('VISTORIA');
  const [label, setLabel] = useState('Vistoria Semestral');
  const [expiresAt, setExpiresAt] = useState('');
  const [notifyDaysBefore, setNotifyDaysBefore] = useState(30);
  const [notes, setNotes] = useState('');

  const load = useCallback(async () => {
    if (!profile || !isPremium) return;
    setLoading(true);
    try {
      const res = await api.documentAlertsList();
      setItems(Array.isArray(res) ? res : []);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Erro ao carregar documentos');
    } finally {
      setLoading(false);
    }
  }, [profile, isPremium]);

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!label.trim() || !expiresAt) {
      toast.error('Informe o nome do documento e a data de validade.');
      return;
    }
    setSaving(true);
    try {
      await api.documentAlertsCreate({
        type,
        label: label.trim(),
        expiresAt,
        notifyDaysBefore,
        notes: notes.trim() || undefined,
      });
      toast.success('Alerta cadastrado! Você receberá aviso por e-mail antes do vencimento.');
      setExpiresAt('');
      setNotes('');
      await load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Erro ao salvar alerta');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await api.documentAlertsDelete(id);
      toast.success('Alerta removido.');
      await load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Erro ao remover alerta');
    }
  };

  return (
    <MeuTransportePremiumGate title="Documentos da van">
      <div className="max-w-5xl space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-primary-800">
            Documentos da van e alertas
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Cadastre as validades de CNH, vistoria semestral, alvará, seguro e tacógrafo. Enviamos
            um aviso gratuito por e-mail antes do vencimento.
          </p>
        </div>

        {/* Templates rápidos */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm space-y-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">
              Atalhos rápidos
            </p>
            <div className="flex flex-wrap gap-2">
              {DOC_TEMPLATES.map((tpl) => (
                <button
                  key={tpl.type}
                  type="button"
                  onClick={() => {
                    setType(tpl.type);
                    setLabel(tpl.label);
                  }}
                  className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                    type === tpl.type
                      ? 'border-primary bg-primary text-white'
                      : 'border-gray-200 bg-gray-50 text-gray-700 hover:border-primary'
                  }`}
                >
                  {tpl.icon} {tpl.label}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Nome do documento
              </label>
              <input
                type="text"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                placeholder="Ex.: Vistoria Semestral DTP"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Validade</label>
              <input
                type="date"
                value={expiresAt}
                onChange={(e) => setExpiresAt(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Avisar com quantos dias?
              </label>
              <input
                type="number"
                min={1}
                max={180}
                value={notifyDaysBefore}
                onChange={(e) => setNotifyDaysBefore(Math.max(1, Number(e.target.value) || 30))}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-3">
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Observação (opcional)
              </label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ex.: Agendar no pátio municipal 15 dias antes"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                disabled={saving}
                className="w-full rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-600 disabled:opacity-50 transition"
              >
                {saving ? 'Salvando…' : '+ Salvar alerta'}
              </button>
            </div>
          </form>
        </div>

        {/* Lista */}
        {loading ? (
          <Loading />
        ) : items.length === 0 ? (
          <div className="rounded-xl border border-gray-200 bg-white p-8 text-center text-sm text-gray-500">
            Nenhum documento cadastrado ainda. Use os atalhos acima para receber alertas por e-mail.
          </div>
        ) : (
          <ul className="space-y-3">
            {items.map((doc) => {
              const isExpired = doc.daysRemaining < 0;
              const isSoon = !isExpired && doc.daysRemaining <= doc.notifyDaysBefore;
              const [y, m, d] = doc.expiresAt.split('-');
              const badgeClass = isExpired
                ? 'bg-red-100 text-red-800 border-red-200'
                : isSoon
                  ? 'bg-amber-100 text-amber-900 border-amber-200'
                  : 'bg-emerald-100 text-emerald-800 border-emerald-200';
              const badgeText = isExpired
                ? `Vencido há ${Math.abs(doc.daysRemaining)} dia(s)`
                : doc.daysRemaining === 0
                  ? 'Vence hoje!'
                  : isSoon
                    ? `Vence em ${doc.daysRemaining} dia(s)`
                    : `Em dia (${doc.daysRemaining} dias)`;

              return (
                <li
                  key={doc.id}
                  className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm flex flex-wrap items-center justify-between gap-3"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-gray-900">{doc.label}</span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${badgeClass}`}
                      >
                        {badgeText}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      Validade: <strong>{d}/{m}/{y}</strong> · Aviso por e-mail:{' '}
                      {doc.notifyDaysBefore} dias antes
                    </p>
                    {doc.notes && (
                      <p className="text-xs text-gray-600 mt-1">{doc.notes}</p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDelete(doc.id)}
                    className="text-xs text-red-600 hover:underline font-medium"
                  >
                    Excluir
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </MeuTransportePremiumGate>
  );
}
