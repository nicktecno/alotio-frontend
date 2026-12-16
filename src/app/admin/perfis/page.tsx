'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from '@/components/AppLink';
import { api, assetUrl } from '@/lib/api';
import toast from 'react-hot-toast';
import { ADMIN_LIST_PAGE_SIZE, type Profile } from '@/types';
import Loading from '@/components/Loading';

export default function AdminPerfisPage() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [filter, setFilter] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const lastDebouncedSearch = useRef<string | undefined>(undefined);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => {
      const next = searchInput.trim();
      if (
        lastDebouncedSearch.current !== undefined &&
        lastDebouncedSearch.current !== next
      ) {
        setPage(1);
      }
      lastDebouncedSearch.current = next;
      setSearch(next);
    }, 400);
    return () => clearTimeout(t);
  }, [searchInput]);

  const loadProfiles = useCallback(async () => {
    setLoading(true);
    try {
      const params: Record<string, string> = {
        page: String(page),
        limit: String(ADMIN_LIST_PAGE_SIZE),
      };
      if (filter) params.status = filter;
      if (search) params.search = search;
      const res = await api.adminGetProfiles(params);
      if (res.totalPages >= 1 && page > res.totalPages) {
        setPage(res.totalPages);
        return;
      }
      setProfiles(res.data);
      setTotalPages(res.totalPages);
      setTotal(res.total);
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Erro ao carregar perfis');
    } finally {
      setLoading(false);
    }
  }, [filter, page, search]);

  useEffect(() => {
    void loadProfiles();
  }, [loadProfiles]);

  const handleApprove = async (id: string) => {
    try {
      await api.adminApproveProfile(id);
      toast.success('Perfil aprovado!');
      loadProfiles();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Erro');
    }
  };

  const handleReject = async (id: string) => {
    const reason = prompt('Motivo da rejeição:');
    if (!reason) return;
    try {
      await api.adminRejectProfile(id, reason);
      toast.success('Perfil rejeitado');
      loadProfiles();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Erro');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Deletar este perfil?')) return;
    try {
      await api.adminDeleteProfile(id);
      toast.success('Perfil deletado');
      loadProfiles();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Erro');
    }
  };

  const statusColors: Record<string, string> = {
    PENDING: 'bg-primary-100 text-primary-700',
    APPROVED: 'bg-green-100 text-green-800',
    REJECTED: 'bg-red-100 text-red-800',
    PAUSED: 'bg-amber-100 text-amber-800',
  };

  const statusLabels: Record<string, string> = {
    PENDING: 'Pendente',
    APPROVED: 'Aprovado',
    REJECTED: 'Rejeitado',
    PAUSED: 'Pausado',
  };

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Perfis</h1>
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center w-full sm:w-auto sm:max-w-2xl">
          <input
            type="search"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Nome ou prefixo…"
            className="w-full sm:min-w-[200px] px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary focus:border-primary outline-none"
            aria-label="Filtrar por nome ou prefixo"
          />
          <select
            value={filter}
            onChange={(e) => {
              setFilter(e.target.value);
              setPage(1);
            }}
            className="w-full sm:w-auto px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary focus:border-primary outline-none"
          >
            <option value="">Todos</option>
            <option value="PENDING">Pendentes</option>
            <option value="APPROVED">Aprovados</option>
            <option value="REJECTED">Rejeitados</option>
            <option value="PAUSED">Pausados</option>
          </select>
        </div>
      </div>

      {loading ? (
        <Loading />
      ) : profiles.length === 0 ? (
        <p className="text-gray-500">Nenhum perfil encontrado.</p>
      ) : (
        <div className="space-y-4">
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="text-left px-4 py-3 font-medium text-gray-600">Nome</th>
                <th className="text-left px-4 py-3 font-medium text-gray-600">Prefixo</th>
                <th className="text-left px-4 py-3 font-medium text-gray-600">Cidade</th>
                <th className="text-left px-4 py-3 font-medium text-gray-600">Status</th>
                <th className="text-left px-4 py-3 font-medium text-gray-600">Documento</th>
                <th className="text-right px-4 py-3 font-medium text-gray-600">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {profiles.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-900">{p.displayName}</td>
                  <td className="px-4 py-3 text-gray-600">{p.prefixo}</td>
                  <td className="px-4 py-3 text-gray-600">
                    <span className="block">{p.city?.name}</span>
                    {p.isIntermunicipal && (
                      <span className="block text-xs text-amber-700 font-medium mt-0.5">Intermunicipal</span>
                    )}
                    {p.isIntermunicipal && p.secondaryCity && (
                      <span className="block text-xs text-gray-500">e {p.secondaryCity.name}</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[p.status]}`}>
                      {statusLabels[p.status] || p.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {p.documents?.[0] && (
                      <a
                        href={assetUrl(p.documents[0].fileUrl) || p.documents[0].fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline text-xs"
                      >
                        Ver documento
                      </a>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right space-x-2">
                    <Link
                      href={`/admin/perfis/${p.id}`}
                      className="text-primary hover:text-primary-600 text-xs font-medium"
                    >
                      Ver / Editar
                    </Link>
                    {p.status === 'PENDING' && (
                      <>
                        <button
                          onClick={() => handleApprove(p.id)}
                          className="text-green-600 hover:text-green-700 text-xs font-medium"
                        >
                          Aprovar
                        </button>
                        <button
                          onClick={() => handleReject(p.id)}
                          className="text-red-600 hover:text-red-700 text-xs font-medium"
                        >
                          Rejeitar
                        </button>
                      </>
                    )}
                    <button
                      onClick={() => handleDelete(p.id)}
                      className="text-gray-400 hover:text-red-600 text-xs font-medium"
                    >
                      Deletar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {!loading && total > 0 && (
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-sm text-gray-600">
            <p>
              {total} perfil{total === 1 ? '' : 'is'}
              {totalPages > 1 && (
                <>
                  {' '}
                  · página {page} de {totalPages} ({ADMIN_LIST_PAGE_SIZE} por página)
                </>
              )}
            </p>
            {totalPages > 1 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page <= 1}
                  className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition"
                >
                  Anterior
                </button>
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page >= totalPages}
                  className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition"
                >
                  Próxima
                </button>
              </div>
            )}
          </div>
        )}
        </div>
      )}
    </div>
  );
}
