import type { ActivityType, IvaReductionTier } from '../data/cnaes';

/**
 * Constantes tributárias Base 2027.
 * Fontes e data de verificação (22/12/2026) documentadas em `.agents/rules/tax-rules.md`.
 */
export const TAX_CONFIG_2027 = {
  referenceYear: 2027,
  lastVerifiedDate: '2026-12-22',

  irpf: {
    /** Lei nº 15.270/2025: isenção total até R$ 5.000,00/mês */
    exemptMonthlyThreshold: 5000.0,
    /** Faixa de transição termina em R$ 7.350,00/mês */
    transitionMaxMonthlyThreshold: 7350.0,
    /** Redutor fixo máximo para rendimentos <= R$ 5.000,00 */
    maxMonthlyReducer: 312.89,
    /** Fórmula de redução linear decrescente: 978,62 - (0,133145 * renda) */
    transitionReducerFixed: 978.62,
    transitionReducerSlope: 0.133145,
    /** Desconto simplificado mensal da Receita Federal */
    simplifiedMonthlyDiscount: 607.2,
    /** Tabela progressiva mensal (base de cálculo após deduções) */
    progressiveBrackets: [
      { maxBase: 2428.8, rate: 0.0, deduction: 0.0 },
      { maxBase: 2826.65, rate: 0.075, deduction: 182.16 },
      { maxBase: 3751.05, rate: 0.15, deduction: 394.16 },
      { maxBase: 4664.68, rate: 0.225, deduction: 675.49 },
      { maxBase: Number.POSITIVE_INFINITY, rate: 0.275, deduction: 908.73 },
    ],
  },

  ibsCbs: {
    /** Cenário Transição 2027 (Resolução SF nº 61/2026: CBS 10,5% - 0,1 p.p. + IBS 0,1%) */
    transition_2027: {
      cbs: 0.104,
      ibs: 0.001,
      total: 0.105,
      label: 'Transição 2027 (10,5%)',
    },
    /** Cenário Alíquota Cheia Estimada pós-transição (Ministério da Fazenda / projeções 2026) */
    full_rate: {
      cbs: 0.105,
      ibs: 0.175,
      total: 0.28,
      label: 'Alíquota Cheia Estimada (28%)',
    },
    /** Redutores setoriais LC 214/2025 aplicados sobre a alíquota de IBS e CBS */
    reductionFactors: {
      none: 1.0,
      intellectual_30: 0.7,
      health_education_60: 0.4,
    } satisfies Record<IvaReductionTier, number>,
    reductionPercents: {
      none: 0,
      intellectual_30: 30,
      health_education_60: 60,
    } satisfies Record<IvaReductionTier, number>,
  },

  nano: {
    /** LC 214/2025 + LC 238/2026: estritamente inferior a 50% do teto MEI 2027 (R$ 110.000) */
    annualCeiling: 55000.0,
    warningRatio: 0.8,
  },

  mei: {
    /** LC 238/2026: teto anual MEI para 2027 */
    annualCeiling: 110000.0,
    warningRatio: 0.8,
    /** 5% do salário mínimo projetado de R$ 1.743,00 (LOA 2027) */
    inssMonthly: 87.15,
    icmsMonthly: 1.0,
    issMonthly: 5.0,
    /** Parcela isenta sobre receita bruta anual (Lucro Presumido do MEI) */
    presumedProfitExemptRate: {
      commerce: 0.08,
      commerce_and_service: 0.08,
      passenger_transport: 0.16,
      service: 0.32,
    } satisfies Record<ActivityType, number>,
  },

  inss: {
    /** Salário mínimo projetado para 2027 (LOA 2027) */
    minimumWage: 1743.0,
    /** Teto previdenciário estimado para 2027 */
    ceiling: 8890.0,
    normalRate: 0.2,
    simplifiedRate: 0.11,
  },
} as const;
