export interface ViaCepResult {
  cep: string;
  uf: string;
  localidade: string;
  bairro: string;
  logradouro: string;
}

export async function lookupCep(rawCep: string): Promise<ViaCepResult | null> {
  const digits = rawCep.replace(/\D/g, '');
  if (digits.length !== 8) return null;

  try {
    const res = await fetch(`https://viacep.com.br/ws/${digits}/json/`, {
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as Record<string, unknown>;
    if (!data || data.erro) return null;

    const uf = typeof data.uf === 'string' ? data.uf.trim().toUpperCase() : '';
    const localidade = typeof data.localidade === 'string' ? data.localidade.trim() : '';
    if (!uf || !localidade) return null;

    return {
      cep: typeof data.cep === 'string' ? data.cep.trim() : digits,
      uf,
      localidade,
      bairro: typeof data.bairro === 'string' ? data.bairro.trim() : '',
      logradouro: typeof data.logradouro === 'string' ? data.logradouro.trim() : '',
    };
  } catch {
    return null;
  }
}
