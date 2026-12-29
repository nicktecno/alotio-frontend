export type PricingInputs = {
  monthlyKm: number;
  fuelConsumptionKmPerL: number;
  fuelPricePerL: number;
  maintenanceMonthly: number;
  insuranceMonthly: number;
  monitorSalary: number;
  otherFixedMonthly: number;
  occupiedSeats: number;
  profitMarginPercent: number;
};

export type PricingResult = {
  fuelMonthly: number;
  totalCost: number;
  breakEvenPerSeat: number;
  suggestedPerSeat: number;
  suggestedMonthlyRevenue: number;
  profitPerSeat: number;
};

export const DEFAULT_PRICING_INPUTS: PricingInputs = {
  monthlyKm: 1800,
  fuelConsumptionKmPerL: 8,
  fuelPricePerL: 6.2,
  maintenanceMonthly: 800,
  insuranceMonthly: 300,
  monitorSalary: 0,
  otherFixedMonthly: 200,
  occupiedSeats: 14,
  profitMarginPercent: 25,
};

export function calculateMonthlyFee(inputs: PricingInputs): PricingResult {
  const seats = Math.max(1, inputs.occupiedSeats);
  const consumption = Math.max(0.1, inputs.fuelConsumptionKmPerL);
  const fuelMonthly =
    (Math.max(0, inputs.monthlyKm) / consumption) *
    Math.max(0, inputs.fuelPricePerL);

  const totalCost =
    fuelMonthly +
    Math.max(0, inputs.maintenanceMonthly) +
    Math.max(0, inputs.insuranceMonthly) +
    Math.max(0, inputs.monitorSalary) +
    Math.max(0, inputs.otherFixedMonthly);

  const breakEvenPerSeat = totalCost / seats;
  const margin = Math.max(0, inputs.profitMarginPercent) / 100;
  const suggestedPerSeat = breakEvenPerSeat * (1 + margin);
  const profitPerSeat = suggestedPerSeat - breakEvenPerSeat;

  return {
    fuelMonthly,
    totalCost,
    breakEvenPerSeat,
    suggestedPerSeat,
    suggestedMonthlyRevenue: suggestedPerSeat * seats,
    profitPerSeat,
  };
}

export function formatBrl(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export type RegionalFeeSuggestion = {
  marketMin: number;
  marketIdeal: number;
  marketMax: number;
  recommendedPrice: number;
  impliedMarginPercent: number;
  status: 'below_market' | 'in_range' | 'above_market' | 'cost_too_high';
  headline: string;
  guidance: string;
};

function roundTo5(value: number): number {
  return Math.round(value / 5) * 5;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function suggestRegionalMonthlyFee(params: {
  rendaDomiciliarMedia: number | null;
  rendaPerCapitaMedia: number | null;
  breakEvenPerSeat: number;
  suggestedPerSeat: number;
}): RegionalFeeSuggestion | null {
  const { rendaDomiciliarMedia, rendaPerCapitaMedia, breakEvenPerSeat, suggestedPerSeat } = params;
  const domIncome =
    rendaDomiciliarMedia && rendaDomiciliarMedia > 0
      ? rendaDomiciliarMedia
      : rendaPerCapitaMedia && rendaPerCapitaMedia > 0
        ? rendaPerCapitaMedia * 2.8
        : null;

  if (domIncome == null) return null;

  const marketMin = roundTo5(clamp(domIncome * 0.04, 180, 750));
  const marketIdeal = roundTo5(clamp(domIncome * 0.055, 220, 950));
  const marketMax = roundTo5(clamp(domIncome * 0.075, 280, 1300));
  const minSafePrice = roundTo5(Math.max(0, breakEvenPerSeat) * 1.15);

  let status: RegionalFeeSuggestion['status'];
  let recommendedPrice: number;
  let headline: string;
  let guidance: string;

  if (minSafePrice > marketMax) {
    status = 'cost_too_high';
    recommendedPrice = Math.max(minSafePrice, roundTo5(breakEvenPerSeat));
    headline = 'Custo elevado para a média deste local';
    guidance =
      'Evite cobrar abaixo do ponto de equilíbrio. Otimize a rota, aumente os assentos ocupados ou priorize escolas/bairros com maior poder aquisitivo.';
  } else if (suggestedPerSeat < marketIdeal * 0.9) {
    status = 'below_market';
    recommendedPrice = Math.max(marketIdeal, minSafePrice);
    headline = 'Você pode cobrar mais nesta região';
    guidance = `Seu cálculo atual (${formatBrl(suggestedPerSeat)}) está abaixo da referência local de ${formatBrl(recommendedPrice)} — há espaço para aumentar sua margem sem perder competitividade.`;
  } else if (suggestedPerSeat > marketMax) {
    status = 'above_market';
    recommendedPrice = Math.max(marketMax, minSafePrice);
    headline = 'Acima do teto médio da região';
    guidance =
      'Para facilitar o fechamento com as famílias, tente aproximar do teto regional ou destaque diferenciais (monitor, ar-condicionado, contrato formal).';
  } else {
    status = 'in_range';
    recommendedPrice = Math.max(marketIdeal, minSafePrice);
    headline = 'Valor bem posicionado na região';
    guidance =
      'Sua mensalidade calculada está equilibrada entre os seus custos reais e o poder aquisitivo local.';
  }

  const impliedMarginPercent =
    breakEvenPerSeat > 0
      ? Math.max(0, Math.min(100, Math.round((recommendedPrice / breakEvenPerSeat - 1) * 100)))
      : 0;

  return {
    marketMin,
    marketIdeal,
    marketMax,
    recommendedPrice,
    impliedMarginPercent,
    status,
    headline,
    guidance,
  };
}
