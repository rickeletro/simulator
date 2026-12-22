const brlFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const percentFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'percent',
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

export function formatBRL(value: number): string {
  return brlFormatter.format(Number.isFinite(value) ? value : 0);
}

export function formatPercent(rate: number): string {
  return percentFormatter.format(Number.isFinite(rate) ? rate : 0);
}

/**
 * Converte strings monetárias em PT-BR (ex.: "5.000,00", "R$ 4.500,50", "5000")
 * ou formato decimal simples ("5000.50") para número.
 * Retorna NaN quando não há nenhum dígito válido.
 */
export function parseCurrencyInput(raw: string): number {
  const cleaned = raw.replace(/[R$\s]/g, '').trim();
  if (!cleaned) {
    return Number.NaN;
  }

  const isNegative = cleaned.startsWith('-');
  const unsigned = cleaned.replace(/^-/, '');

  let normalized: string;
  if (unsigned.includes(',') && unsigned.includes('.')) {
    // Formato PT-BR completo: 12.345,67
    if (unsigned.lastIndexOf(',') > unsigned.lastIndexOf('.')) {
      normalized = unsigned.replace(/\./g, '').replace(',', '.');
    } else {
      // Formato EN: 12,345.67
      normalized = unsigned.replace(/,/g, '');
    }
  } else if (unsigned.includes(',')) {
    // 5000,50
    normalized = unsigned.replace(',', '.');
  } else if (/^\d{1,3}(\.\d{3})+$/.test(unsigned)) {
    // 5.000 ou 120.000
    normalized = unsigned.replace(/\./g, '');
  } else {
    normalized = unsigned;
  }

  const parsed = Number(normalized);
  if (!Number.isFinite(parsed)) {
    return Number.NaN;
  }
  return isNegative ? -parsed : parsed;
}
