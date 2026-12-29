'use client';

import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import Loading from '@/components/Loading';
import { api, type CashflowResponse, type ExpenseCategory } from '@/lib/api';
import { useMyProfile, useMySubscription } from '@/lib/swr';
import { formatCentsToBRL, parseMoneyDigitsToCents } from '@/lib/br-input';
import { MeuTransportePremiumGate } from '../_components/premium-gate';
import { RECEIPT_MONTHS_PT, receiptYearOptions } from '../_components/shared';

const CATEGORY_LABELS: Record<ExpenseCategory, { label: string; color: string; icon: string }> = {
  FUEL: { label: 'Combustível', color: 'bg-amber-500', icon: '⛽' },
  MAINTENANCE: { label: 'Manutenção', color: 'bg-blue-500', icon: '🔧' },
  INSURANCE: { label: 'Seguro / Proteção', color: 'bg-indigo-500', icon: '🛡️' },
  MONITOR: { label: 'Monitor(a)', color: 'bg-purple-500', icon: '👀' },
  TOLL_TAX: { label: 'Impostos / Pedágio', color: 'bg-rose-500', icon: '🧾' },
  OTHER: { label: 'Outros', color: 'bg-gray-500', icon: '📦' },
};

function todayIsoLocal(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export default function MeuTransporteFinanceiroPage() {
  const { data: profile, isLoading: profileLoading } = useMyProfile();
  const { data: subData, isLoading: loadingSub } = useMySubscription();
  const isPremium = subData?.isPremium ?? false;

  const now = new Date();
  const [month, setMonth] = useState(now.getMonth() + 1);
  const [year, setYear] = useState(now.getFullYear());
  const [data, setData] = useState<CashflowResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [category, setCategory] = useState<ExpenseCategory>('FUEL');
  const [description, setDescription] = useState('');
  const [amountDigits, setAmountDigits] = useState('');
  const [expenseDate, setExpenseDate] = useState(todayIsoLocal());

  const load = useCallback(async () => {
    if (!profile || !isPremium) return;
    setLoading(true);
    try {
      const res = await api.expensesList(month, year);
      setData(res);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Erro ao carregar financeiro');
    } finally {
      setLoading(false);
    }
  }, [profile, isPremium, month, year]);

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
    const amountCents = parseMoneyDigitsToCents(amountDigits);
    if (!description.trim()) {
      toast.error('Informe a descrição da despesa.');
      return;
    }
    if (amountCents <= 0) {
      toast.error('Informe um valor maior que zero.');
      return;
    }
    setSaving(true);
    try {
      await api.expensesCreate({
        category,
        description: description.trim(),
        amountCents,
        expenseDate,
      });
      toast.success('Despesa registrada!');
      setDescription('');
      setAmountDigits('');
      const [yStr, mStr] = expenseDate.split('-');
      const expY = Number(yStr);
      const expM = Number(mStr);
      if (expY === year && expM === month) {
        await load();
      } else {
        setYear(expY);
        setMonth(expM);
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Erro ao salvar despesa');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await api.expensesDelete(id);
      toast.success('Despesa removida.');
      await load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Erro ao remover despesa');
    }
  };

  const summary = data?.summary;
  const maxCatCents = Math.max(1, ...(data?.byCategory.map((c) => c.totalCents) ?? [1]));

  return (
    <MeuTransportePremiumGate title="Financeiro e despesas">
      <div className="max-w-5xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-primary-800">Financeiro e despesas</h1>
            <p className="text-sm text-gray-600 mt-1">
              Controle combustível, manutenção e custos da van para enxergar seu lucro líquido real
              no mês.
            </p>
          </div>
          <div className="flex gap-2">
            <select
              value={month}
              onChange={(e) => setMonth(Number(e.target.value))}
              className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
            >
              {RECEIPT_MONTHS_PT.map((m) => (
                <option key={m.value} value={m.value}>
                  {m.label}
                </option>
              ))}
            </select>
            <select
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
              className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
            >
              {receiptYearOptions().map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>
        </div>

        {loading ? (
          <Loading />
        ) : (
          <>
            {/* KPIs */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                  Recebido ({summary?.paidCount ?? 0})
                </p>
                <p className="text-2xl font-bold text-emerald-900 mt-1">
                  {formatCentsToBRL(summary?.receivedCents ?? 0)}
                </p>
              </div>
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">
                  A receber ({summary?.pendingCount ?? 0})
                </p>
                <p className="text-2xl font-bold text-amber-900 mt-1">
                  {formatCentsToBRL(summary?.pendingCents ?? 0)}
                </p>
              </div>
              <div className="rounded-xl border border-rose-200 bg-rose-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-rose-700">
                  Despesas
                </p>
                <p className="text-2xl font-bold text-rose-900 mt-1">
                  {formatCentsToBRL(summary?.expensesCents ?? 0)}
                </p>
              </div>
              <div
                className={`rounded-xl border p-4 ${
                  (summary?.netProfitCents ?? 0) >= 0
                    ? 'border-primary-200 bg-primary-50'
                    : 'border-red-300 bg-red-50'
                }`}
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-700">
                  Lucro líquido
                </p>
                <p
                  className={`text-2xl font-bold mt-1 ${
                    (summary?.netProfitCents ?? 0) >= 0 ? 'text-primary-900' : 'text-red-800'
                  }`}
                >
                  {formatCentsToBRL(summary?.netProfitCents ?? 0)}
                </p>
              </div>
            </div>

            {/* Nova despesa */}
            <form
              onSubmit={handleSubmit}
              className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm space-y-4"
            >
              <h2 className="font-semibold text-gray-900">Lançar nova despesa</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Categoria</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as ExpenseCategory)}
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
                  >
                    {(Object.keys(CATEGORY_LABELS) as ExpenseCategory[]).map((cat) => (
                      <option key={cat} value={cat}>
                        {CATEGORY_LABELS[cat].icon} {CATEGORY_LABELS[cat].label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Descrição</label>
                  <input
                    type="text"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Ex.: Diesel Posto Shell"
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Valor (R$)</label>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={amountDigits ? formatCentsToBRL(parseMoneyDigitsToCents(amountDigits)) : ''}
                    onChange={(e) => setAmountDigits(e.target.value.replace(/\D/g, ''))}
                    placeholder="R$ 0,00"
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Data</label>
                  <input
                    type="date"
                    value={expenseDate}
                    onChange={(e) => setExpenseDate(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={saving}
                className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-600 disabled:opacity-50 transition"
              >
                {saving ? 'Salvando…' : '+ Adicionar despesa'}
              </button>
            </form>

            {/* Despesas por categoria */}
            {data && data.byCategory.length > 0 && (
              <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm space-y-3">
                <h2 className="font-semibold text-gray-900">Despesas por categoria</h2>
                <div className="space-y-2.5">
                  {data.byCategory.map((item) => {
                    const meta = CATEGORY_LABELS[item.category] ?? CATEGORY_LABELS.OTHER;
                    const widthPct = Math.max(4, Math.round((item.totalCents / maxCatCents) * 100));
                    return (
                      <div key={item.category} className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span className="font-medium text-gray-800">
                            {meta.icon} {meta.label}
                          </span>
                          <span className="font-semibold text-gray-900">
                            {formatCentsToBRL(item.totalCents)}
                          </span>
                        </div>
                        <div className="h-2.5 w-full rounded-full bg-gray-100 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${meta.color}`}
                            style={{ width: `${widthPct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Lista de despesas */}
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="font-semibold text-gray-900 mb-3">Lançamentos do mês</h2>
              {!data?.expenses.length ? (
                <p className="text-sm text-gray-500">Nenhuma despesa lançada neste mês.</p>
              ) : (
                <ul className="divide-y divide-gray-100 text-sm">
                  {data.expenses.map((exp) => {
                    const meta = CATEGORY_LABELS[exp.category] ?? CATEGORY_LABELS.OTHER;
                    const [y, m, d] = exp.expenseDate.split('-');
                    return (
                      <li
                        key={exp.id}
                        className="py-3 flex flex-wrap items-center justify-between gap-3"
                      >
                        <div>
                          <p className="font-medium text-gray-900">
                            {meta.icon} {exp.description}
                          </p>
                          <p className="text-xs text-gray-500">
                            {meta.label} · {d}/{m}/{y}
                          </p>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="font-bold text-rose-700">
                            - {formatCentsToBRL(exp.amountCents)}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleDelete(exp.id)}
                            className="text-xs text-red-600 hover:underline font-medium"
                          >
                            Excluir
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </>
        )}
      </div>
    </MeuTransportePremiumGate>
  );
}
