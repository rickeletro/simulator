import type { ActivityType, CnaeItem, IvaReductionTier } from '../data/cnaes';
import { TAX_CONFIG_2027 } from './taxConstants';

export type BillingPeriod = 'monthly' | 'annual';
export type TaxRateScenario = 'transition_2027' | 'full_rate';
export type InssPlan = 'normal_20' | 'simplified_11';
export type RegimeId = 'cpf' | 'nanoempreendedor' | 'mei';

export interface CeilingAlert {
  readonly regime: 'nanoempreendedor' | 'mei';
  readonly severity: 'warning' | 'exceeded';
  readonly limitAnnual: number;
  readonly currentAnnual: number;
  readonly usagePercent: number;
  readonly message: string;
}

export interface TaxBreakdown {
  readonly irpfAnnual: number;
  readonly irpfMonthly: number;
  readonly inssAnnual: number;
  readonly inssMonthly: number;
  readonly cbsAnnual: number;
  readonly ibsAnnual: number;
  readonly ibsCbsAnnual: number;
  readonly ibsCbsMonthly: number;
  readonly dasAnnual: number;
  readonly dasMonthly: number;
  readonly totalAnnualTax: number;
  readonly totalMonthlyTax: number;
  readonly effectiveTaxRate: number;
  readonly netAnnualIncome: number;
  readonly netMonthlyIncome: number;
}

export interface ScenarioCalculation {
  readonly id: RegimeId;
  readonly name: string;
  readonly shortName: string;
  readonly eligible: boolean;
  readonly badges: readonly string[];
  readonly ineligibilityReasons: readonly string[];
  readonly notes: readonly string[];
  readonly breakdown: TaxBreakdown | null;
  readonly ibsCbsEffectiveRate: number;
  readonly ibsCbsReductionPercent: number;
  readonly isIrpfExempt: boolean;
  readonly isIbsCbsExempt: boolean;
}

export interface Recommendation {
  readonly bestRegime: RegimeId;
  readonly bestRegimeName: string;
  readonly annualSavingsVsCpf: number;
  readonly monthlySavingsVsCpf: number;
  readonly headline: string;
  readonly explanation: string;
}

export interface SimulationInput {
  readonly grossRevenue: number;
  readonly deductibleExpenses?: number;
  readonly billingPeriod: BillingPeriod;
  readonly cnae: CnaeItem;
  readonly rateScenario: TaxRateScenario;
  readonly inssPlan?: InssPlan;
}

export interface SimulationResult {
  readonly inputSummary: {
    readonly monthlyGrossRevenue: number;
    readonly annualGrossRevenue: number;
    readonly monthlyExpenses: number;
    readonly annualExpenses: number;
    readonly monthlyNetIncomeBeforeTax: number;
    readonly annualNetIncomeBeforeTax: number;
    readonly rateScenario: TaxRateScenario;
    readonly inssPlan: InssPlan;
    readonly cnae: CnaeItem;
  };
  readonly scenarios: {
    readonly cpf: ScenarioCalculation;
    readonly nanoempreendedor: ScenarioCalculation;
    readonly mei: ScenarioCalculation;
  };
  readonly recommendation: Recommendation;
  readonly ceilingAlerts: readonly CeilingAlert[];
  readonly specialAdvisory: string | null;
  readonly sanitizedInputWarning: string | null;
  readonly disclaimer: string;
}

export interface IrpfMonthlyResult {
  readonly irpfMonthly: number;
  readonly isExemptBy5kRule: boolean;
  readonly isTransitionRange: boolean;
  readonly reducerApplied: number;
  readonly calculationBase: number;
}

export interface IbsCbsResult {
  readonly cbsAnnual: number;
  readonly ibsAnnual: number;
  readonly totalAnnual: number;
  readonly effectiveRate: number;
  readonly standardRate: number;
  readonly reductionPercent: number;
}

export function roundCurrency(value: number): number {
  if (!Number.isFinite(value)) {
    return 0;
  }
  const rounded = Math.round((value + Number.EPSILON) * 100) / 100;
  return Object.is(rounded, -0) ? 0 : rounded;
}

function sanitizeAmount(value: number | undefined): { value: number; wasInvalid: boolean } {
  if (value === undefined) {
    return { value: 0, wasInvalid: false };
  }
  if (!Number.isFinite(value) || value < 0) {
    return { value: 0, wasInvalid: true };
  }
  return { value, wasInvalid: false };
}

function getMeiMonthlyDas(activityType: ActivityType): number {
  const { inssMonthly, icmsMonthly, issMonthly } = TAX_CONFIG_2027.mei;
  switch (activityType) {
    case 'commerce':
      return roundCurrency(inssMonthly + icmsMonthly);
    case 'service':
    case 'passenger_transport':
      return roundCurrency(inssMonthly + issMonthly);
    case 'commerce_and_service':
      return roundCurrency(inssMonthly + icmsMonthly + issMonthly);
  }
}

export function calculateMonthlyInss(monthlyIncomeBase: number, plan: InssPlan): number {
  if (!Number.isFinite(monthlyIncomeBase) || monthlyIncomeBase <= 0) {
    return 0;
  }

  const { minimumWage, ceiling, normalRate, simplifiedRate } = TAX_CONFIG_2027.inss;
  if (plan === 'simplified_11') {
    return roundCurrency(minimumWage * simplifiedRate);
  }

  const clampedBase = Math.min(Math.max(monthlyIncomeBase, minimumWage), ceiling);
  return roundCurrency(clampedBase * normalRate);
}

export function calculateMonthlyIrpf(
  monthlyTaxableIncome: number,
  monthlyDeductibleInss: number,
): IrpfMonthlyResult {
  if (!Number.isFinite(monthlyTaxableIncome) || monthlyTaxableIncome <= 0) {
    return {
      irpfMonthly: 0,
      isExemptBy5kRule: true,
      isTransitionRange: false,
      reducerApplied: 0,
      calculationBase: 0,
    };
  }

  const {
    exemptMonthlyThreshold,
    transitionMaxMonthlyThreshold,
    transitionReducerFixed,
    transitionReducerSlope,
    simplifiedMonthlyDiscount,
    progressiveBrackets,
  } = TAX_CONFIG_2027.irpf;

  const deduction = Math.max(Math.max(0, monthlyDeductibleInss), simplifiedMonthlyDiscount);
  const calculationBase = Math.max(0, monthlyTaxableIncome - deduction);

  const bracket =
    progressiveBrackets.find((item) => calculationBase <= item.maxBase) ??
    progressiveBrackets[progressiveBrackets.length - 1]!;

  const progressiveTax = Math.max(0, calculationBase * bracket.rate - bracket.deduction);

  if (monthlyTaxableIncome <= exemptMonthlyThreshold) {
    return {
      irpfMonthly: 0,
      isExemptBy5kRule: true,
      isTransitionRange: false,
      reducerApplied: roundCurrency(progressiveTax),
      calculationBase: roundCurrency(calculationBase),
    };
  }

  if (monthlyTaxableIncome <= transitionMaxMonthlyThreshold) {
    const rawReducer = Math.max(
      0,
      transitionReducerFixed - transitionReducerSlope * monthlyTaxableIncome,
    );
    const reducerApplied = Math.min(progressiveTax, rawReducer);
    return {
      irpfMonthly: roundCurrency(Math.max(0, progressiveTax - reducerApplied)),
      isExemptBy5kRule: false,
      isTransitionRange: true,
      reducerApplied: roundCurrency(reducerApplied),
      calculationBase: roundCurrency(calculationBase),
    };
  }

  return {
    irpfMonthly: roundCurrency(progressiveTax),
    isExemptBy5kRule: false,
    isTransitionRange: false,
    reducerApplied: 0,
    calculationBase: roundCurrency(calculationBase),
  };
}

export function calculateIbsCbs(
  annualGrossRevenue: number,
  rateScenario: TaxRateScenario,
  reductionTier: IvaReductionTier,
): IbsCbsResult {
  const scenarioConfig = TAX_CONFIG_2027.ibsCbs[rateScenario];
  const factor = TAX_CONFIG_2027.ibsCbs.reductionFactors[reductionTier];
  const reductionPercent = TAX_CONFIG_2027.ibsCbs.reductionPercents[reductionTier];
  const effectiveRate = scenarioConfig.total * factor;

  if (!Number.isFinite(annualGrossRevenue) || annualGrossRevenue <= 0) {
    return {
      cbsAnnual: 0,
      ibsAnnual: 0,
      totalAnnual: 0,
      effectiveRate,
      standardRate: scenarioConfig.total,
      reductionPercent,
    };
  }

  const cbsAnnual = roundCurrency(annualGrossRevenue * scenarioConfig.cbs * factor);
  const ibsAnnual = roundCurrency(annualGrossRevenue * scenarioConfig.ibs * factor);
  const totalAnnual = roundCurrency(cbsAnnual + ibsAnnual);

  return {
    cbsAnnual,
    ibsAnnual,
    totalAnnual,
    effectiveRate,
    standardRate: scenarioConfig.total,
    reductionPercent,
  };
}

function buildBreakdown(params: {
  annualGrossRevenue: number;
  annualExpenses: number;
  irpfMonthly: number;
  inssMonthly: number;
  cbsAnnual: number;
  ibsAnnual: number;
  dasMonthly: number;
}): TaxBreakdown {
  const irpfAnnual = roundCurrency(params.irpfMonthly * 12);
  const inssAnnual = roundCurrency(params.inssMonthly * 12);
  const ibsCbsAnnual = roundCurrency(params.cbsAnnual + params.ibsAnnual);
  const dasAnnual = roundCurrency(params.dasMonthly * 12);
  const totalAnnualTax = roundCurrency(irpfAnnual + inssAnnual + ibsCbsAnnual + dasAnnual);
  const totalMonthlyTax = roundCurrency(totalAnnualTax / 12);
  const effectiveTaxRate =
    params.annualGrossRevenue > 0
      ? totalAnnualTax / params.annualGrossRevenue
      : 0;
  const annualNetBeforeTax = Math.max(0, params.annualGrossRevenue - params.annualExpenses);
  const netAnnualIncome = roundCurrency(annualNetBeforeTax - totalAnnualTax);
  const netMonthlyIncome = roundCurrency(netAnnualIncome / 12);

  return {
    irpfAnnual,
    irpfMonthly: roundCurrency(params.irpfMonthly),
    inssAnnual,
    inssMonthly: roundCurrency(params.inssMonthly),
    cbsAnnual: roundCurrency(params.cbsAnnual),
    ibsAnnual: roundCurrency(params.ibsAnnual),
    ibsCbsAnnual,
    ibsCbsMonthly: roundCurrency(ibsCbsAnnual / 12),
    dasAnnual,
    dasMonthly: roundCurrency(params.dasMonthly),
    totalAnnualTax,
    totalMonthlyTax,
    effectiveTaxRate,
    netAnnualIncome,
    netMonthlyIncome,
  };
}

export function simulateTaxScenarios(input: SimulationInput): SimulationResult {
  const sanitizedGross = sanitizeAmount(input.grossRevenue);
  const sanitizedExpenses = sanitizeAmount(input.deductibleExpenses);
  const sanitizedInputWarning =
    sanitizedGross.wasInvalid || sanitizedExpenses.wasInvalid
      ? 'Valores negativos ou inválidos foram ajustados para R$ 0,00.'
      : null;

  const inssPlan: InssPlan = input.inssPlan ?? 'normal_20';
  const monthlyGrossRevenue = roundCurrency(
    input.billingPeriod === 'monthly'
      ? sanitizedGross.value
      : sanitizedGross.value / 12,
  );
  const annualGrossRevenue = roundCurrency(
    input.billingPeriod === 'annual'
      ? sanitizedGross.value
      : sanitizedGross.value * 12,
  );
  const monthlyExpenses = roundCurrency(
    input.billingPeriod === 'monthly'
      ? sanitizedExpenses.value
      : sanitizedExpenses.value / 12,
  );
  const annualExpenses = roundCurrency(
    input.billingPeriod === 'annual'
      ? sanitizedExpenses.value
      : sanitizedExpenses.value * 12,
  );

  const monthlyNetIncomeBeforeTax = roundCurrency(
    Math.max(0, monthlyGrossRevenue - monthlyExpenses),
  );
  const annualNetIncomeBeforeTax = roundCurrency(
    Math.max(0, annualGrossRevenue - annualExpenses),
  );

  // 1. Cenário CPF Autônomo (sempre elegível)
  const cpfInssMonthly =
    annualGrossRevenue > 0
      ? calculateMonthlyInss(monthlyNetIncomeBeforeTax > 0 ? monthlyNetIncomeBeforeTax : monthlyGrossRevenue, inssPlan)
      : 0;
  const cpfDeductibleInss = inssPlan === 'normal_20' ? cpfInssMonthly : 0;
  const cpfIrpf = calculateMonthlyIrpf(monthlyNetIncomeBeforeTax, cpfDeductibleInss);
  const cpfIbsCbs = calculateIbsCbs(
    annualGrossRevenue,
    input.rateScenario,
    input.cnae.ivaReductionTier,
  );
  const cpfBreakdown = buildBreakdown({
    annualGrossRevenue,
    annualExpenses,
    irpfMonthly: cpfIrpf.irpfMonthly,
    inssMonthly: cpfInssMonthly,
    cbsAnnual: cpfIbsCbs.cbsAnnual,
    ibsAnnual: cpfIbsCbs.ibsAnnual,
    dasMonthly: 0,
  });

  const cpfNotes: string[] = [];
  if (annualGrossRevenue === 0) {
    cpfNotes.push('Sem faturamento informado, não há tributos apurados no período.');
  } else {
    if (cpfIrpf.isExemptBy5kRule && cpfIbsCbs.totalAnnual > 0) {
      cpfNotes.push(
        'Isento de IRPF pela faixa de até R$ 5.000,00/mês, mas ainda paga IBS/CBS sobre a receita bruta.',
      );
    } else if (cpfIrpf.isTransitionRange) {
      cpfNotes.push(
        'Renda na faixa de transição do IRPF (R$ 5.000,01 a R$ 7.350,00/mês) com redutor parcial da Lei nº 15.270/2025.',
      );
    }
    if (cpfIbsCbs.reductionPercent > 0) {
      cpfNotes.push(
        `Aplica redutor setorial de ${cpfIbsCbs.reductionPercent}% sobre IBS/CBS previsto na LC nº 214/2025.`,
      );
    }
    if (!input.cnae.isMeiAllowed) {
      cpfNotes.push(
        'Por exercer atividade vedada ao MEI, o autônomo no CPF não se enquadra como Nanoempreendedor e fica sujeito a IBS/CBS.',
      );
    }
  }

  const cpfBadges: string[] = [];
  if (cpfIrpf.isExemptBy5kRule && annualGrossRevenue > 0) {
    cpfBadges.push('Isento de IRPF');
  }
  if (cpfIbsCbs.reductionPercent > 0) {
    cpfBadges.push(`Redução ${cpfIbsCbs.reductionPercent}% IBS/CBS`);
  }

  const cpfScenario: ScenarioCalculation = {
    id: 'cpf',
    name: 'CPF Autônomo',
    shortName: 'CPF',
    eligible: true,
    badges: cpfBadges,
    ineligibilityReasons: [],
    notes: cpfNotes,
    breakdown: cpfBreakdown,
    ibsCbsEffectiveRate: cpfIbsCbs.effectiveRate,
    ibsCbsReductionPercent: cpfIbsCbs.reductionPercent,
    isIrpfExempt: cpfIrpf.isExemptBy5kRule,
    isIbsCbsExempt: false,
  };

  // 2. Cenário Nanoempreendedor (CNAE permitido no MEI + receita < R$ 55.000/ano)
  const nanoReasons: string[] = [];
  if (!input.cnae.isMeiAllowed) {
    nanoReasons.push('Atividade/CNAE não permitida no MEI (requisito obrigatório do Nanoempreendedor).');
  }
  if (annualGrossRevenue >= TAX_CONFIG_2027.nano.annualCeiling) {
    nanoReasons.push(
      'Faturamento anual igual ou superior ao limite de R$ 55.000,00/ano (50% do teto MEI 2027).',
    );
  }
  const isNanoEligible = nanoReasons.length === 0;
  const nanoBreakdown = isNanoEligible
    ? buildBreakdown({
        annualGrossRevenue,
        annualExpenses,
        irpfMonthly: cpfIrpf.irpfMonthly,
        inssMonthly: cpfInssMonthly,
        cbsAnnual: 0,
        ibsAnnual: 0,
        dasMonthly: 0,
      })
    : null;

  const nanoBadges: string[] = [];
  if (isNanoEligible) {
    nanoBadges.push('Isento de IBS/CBS');
    if (cpfIrpf.isExemptBy5kRule && annualGrossRevenue > 0) {
      nanoBadges.push('Isento de IRPF');
    }
  } else if (!input.cnae.isMeiAllowed) {
    nanoBadges.push('Inelegível (CNAE)');
  } else {
    nanoBadges.push('Acima do Teto');
  }

  const nanoNotes: string[] = isNanoEligible
    ? [
        'Não contribuinte de IBS e CBS (LC nº 214/2025) enquanto faturar abaixo de R$ 55.000,00/ano.',
        'Mantém recolhimento de INSS como contribuinte individual e segue a regra de isenção do IRPF até R$ 5.000,00/mês.',
      ]
    : ['Não é possível optar pelo regime de Nanoempreendedor com os parâmetros atuais.'];

  if (isNanoEligible && input.cnae.legalNote) {
    nanoNotes.push(input.cnae.legalNote);
  }

  const nanoScenario: ScenarioCalculation = {
    id: 'nanoempreendedor',
    name: 'Nanoempreendedor',
    shortName: 'Nano',
    eligible: isNanoEligible,
    badges: nanoBadges,
    ineligibilityReasons: nanoReasons,
    notes: nanoNotes,
    breakdown: nanoBreakdown,
    ibsCbsEffectiveRate: 0,
    ibsCbsReductionPercent: 100,
    isIrpfExempt: cpfIrpf.isExemptBy5kRule,
    isIbsCbsExempt: isNanoEligible,
  };

  // 3. Cenário MEI (CNAE permitido + receita <= R$ 110.000/ano)
  const meiReasons: string[] = [];
  if (!input.cnae.isMeiAllowed) {
    meiReasons.push('Atividade/CNAE vedada ao enquadramento no MEI (Resolução CGSN nº 140).');
  }
  if (annualGrossRevenue > TAX_CONFIG_2027.mei.annualCeiling) {
    meiReasons.push(
      'Faturamento anual acima do teto do MEI de R$ 110.000,00/ano previsto para 2027 (LC nº 238/2026).',
    );
  }
  const isMeiEligible = meiReasons.length === 0;
  const meiDasMonthly =
    isMeiEligible && annualGrossRevenue > 0
      ? getMeiMonthlyDas(input.cnae.activityType)
      : 0;

  const presumedExemptRate =
    TAX_CONFIG_2027.mei.presumedProfitExemptRate[input.cnae.activityType];
  const meiAnnualExemptProfit = roundCurrency(annualGrossRevenue * presumedExemptRate);
  const meiAnnualTaxableProfit = Math.max(0, annualNetIncomeBeforeTax - meiAnnualExemptProfit);
  const meiIrpf = isMeiEligible
    ? calculateMonthlyIrpf(meiAnnualTaxableProfit / 12, 0)
    : calculateMonthlyIrpf(0, 0);

  const meiBreakdown = isMeiEligible
    ? buildBreakdown({
        annualGrossRevenue,
        annualExpenses,
        irpfMonthly: meiIrpf.irpfMonthly,
        inssMonthly: 0,
        cbsAnnual: 0,
        ibsAnnual: 0,
        dasMonthly: meiDasMonthly,
      })
    : null;

  const meiBadges: string[] = [];
  if (isMeiEligible) {
    meiBadges.push('Isento de IBS/CBS');
    if (meiIrpf.irpfMonthly === 0 && annualGrossRevenue > 0) {
      meiBadges.push('Isento de IRPF');
    }
  } else if (!input.cnae.isMeiAllowed) {
    meiBadges.push('Inelegível para MEI');
  } else {
    meiBadges.push('Acima do Teto');
  }

  const meiNotes: string[] = [];
  if (isMeiEligible) {
    if (annualGrossRevenue === 0) {
      const referenceDas = getMeiMonthlyDas(input.cnae.activityType);
      meiNotes.push(
        `Com faturamento zero simulado, nenhum imposto proporcional incide. Atenção: um CNPJ MEI ativo continua devendo o DAS fixo mensal estimado (R$ ${referenceDas.toFixed(2).replace('.', ',')}).`,
      );
    } else {
      meiNotes.push(
        `DAS fixo mensal estimado para 2027 já contempla INSS (5% do SM projetado de R$ 1.743,00) e ICMS/ISS.`,
      );
      meiNotes.push(
        `Parcela isenta de IRPF (lucro presumido): ${Math.round(presumedExemptRate * 100)}% da receita bruta anual.`,
      );
      meiNotes.push(
        'Atenção: o INSS de 5% no DAS garante aposentadoria por idade no salário mínimo (sem tempo de contribuição).',
      );
    }
  } else {
    meiNotes.push('Considere avaliar abertura de ME (Simples Nacional ou Lucro Presumido) com contador.');
  }

  const meiScenario: ScenarioCalculation = {
    id: 'mei',
    name: 'MEI',
    shortName: 'MEI',
    eligible: isMeiEligible,
    badges: meiBadges,
    ineligibilityReasons: meiReasons,
    notes: meiNotes,
    breakdown: meiBreakdown,
    ibsCbsEffectiveRate: 0,
    ibsCbsReductionPercent: 100,
    isIrpfExempt: meiIrpf.irpfMonthly === 0,
    isIbsCbsExempt: isMeiEligible,
  };

  // Alertas de proximidade de teto
  const ceilingAlerts: CeilingAlert[] = [];
  if (input.cnae.isMeiAllowed && annualGrossRevenue > 0) {
    const nanoLimit = TAX_CONFIG_2027.nano.annualCeiling;
    const nanoUsage = annualGrossRevenue / nanoLimit;
    if (annualGrossRevenue >= nanoLimit) {
      ceilingAlerts.push({
        regime: 'nanoempreendedor',
        severity: 'exceeded',
        limitAnnual: nanoLimit,
        currentAnnual: annualGrossRevenue,
        usagePercent: Math.round(nanoUsage * 100),
        message:
          'Seu faturamento atingiu ou ultrapassou o teto de R$ 55.000,00/ano do Nanoempreendedor. A isenção de IBS/CBS na PF foi perdida.',
      });
    } else if (nanoUsage >= TAX_CONFIG_2027.nano.warningRatio) {
      ceilingAlerts.push({
        regime: 'nanoempreendedor',
        severity: 'warning',
        limitAnnual: nanoLimit,
        currentAnnual: annualGrossRevenue,
        usagePercent: Math.round(nanoUsage * 100),
        message: `Você está usando ${Math.round(nanoUsage * 100)}% do teto de R$ 55.000,00/ano do Nanoempreendedor. Fique atento para não perder a isenção de IBS/CBS.`,
      });
    }

    const meiLimit = TAX_CONFIG_2027.mei.annualCeiling;
    const meiUsage = annualGrossRevenue / meiLimit;
    if (annualGrossRevenue > meiLimit) {
      ceilingAlerts.push({
        regime: 'mei',
        severity: 'exceeded',
        limitAnnual: meiLimit,
        currentAnnual: annualGrossRevenue,
        usagePercent: Math.round(meiUsage * 100),
        message:
          'Seu faturamento ultrapassou o teto de R$ 110.000,00/ano do MEI (2027). É necessário avaliar desenquadramento para ME.',
      });
    } else if (meiUsage >= TAX_CONFIG_2027.mei.warningRatio) {
      ceilingAlerts.push({
        regime: 'mei',
        severity: 'warning',
        limitAnnual: meiLimit,
        currentAnnual: annualGrossRevenue,
        usagePercent: Math.round(meiUsage * 100),
        message: `Você está usando ${Math.round(meiUsage * 100)}% do teto anual do MEI (R$ 110.000,00). Planeje a transição para ME caso espere crescer.`,
      });
    }
  }

  // Recomendação inteligente
  const eligibleScenarios = [cpfScenario, nanoScenario, meiScenario].filter(
    (scenario): scenario is ScenarioCalculation & { breakdown: TaxBreakdown } =>
      scenario.eligible && scenario.breakdown !== null,
  );

  const priorityOrder: Record<RegimeId, number> =
    annualGrossRevenue === 0
      ? { nanoempreendedor: 0, cpf: 1, mei: 2 }
      : { mei: 0, nanoempreendedor: 1, cpf: 2 };

  const bestScenario = [...eligibleScenarios].sort((a, b) => {
    const diff = a.breakdown.totalAnnualTax - b.breakdown.totalAnnualTax;
    if (Math.abs(diff) > 0.01) {
      return diff;
    }
    return priorityOrder[a.id] - priorityOrder[b.id];
  })[0]!;

  const annualSavingsVsCpf = roundCurrency(
    Math.max(0, cpfBreakdown.totalAnnualTax - bestScenario.breakdown.totalAnnualTax),
  );
  const monthlySavingsVsCpf = roundCurrency(annualSavingsVsCpf / 12);

  let headline = '';
  let explanation = '';
  if (annualGrossRevenue === 0) {
    headline = 'Informe um faturamento maior que zero para comparar os tributos.';
    explanation =
      'Com faturamento zero não há tributo proporcional em nenhum cenário. Lembre-se de que um CNPJ MEI aberto continua gerando DAS fixo mensal.';
  } else if (bestScenario.id === 'mei') {
    headline = `MEI é a opção mais econômica nesta simulação.`;
    explanation = `Com guia fixa mensal e isenção de IBS/CBS por fora, o MEI gera economia estimada em relação ao CPF Autônomo.`;
  } else if (bestScenario.id === 'nanoempreendedor') {
    headline = `Nanoempreendedor é a opção mais econômica nesta simulação.`;
    explanation = `Por atuar em atividade permitida no MEI e faturar abaixo de R$ 55.000/ano, você fica isento de IBS/CBS na pessoa física.`;
  } else {
    headline = `Entre os 3 regimes comparados, apenas o CPF Autônomo está elegível.`;
    explanation = !input.cnae.isMeiAllowed
      ? 'Como sua profissão é vedada ao MEI e ao Nanoempreendedor, vale comparar o CPF com abertura de ME (Simples Nacional ou Lucro Presumido).'
      : 'Seu faturamento superou os limites do Nanoempreendedor e do MEI. Avalie migrar para ME com apoio de um contador.';
  }

  const specialAdvisory =
    !input.cnae.isMeiAllowed || annualGrossRevenue > TAX_CONFIG_2027.mei.annualCeiling
      ? 'Recomendação contábil: como MEI e Nanoempreendedor não estão disponíveis para este cenário, consulte um contador registrado no CRC para simular uma Microempresa (ME) no Simples Nacional (incluindo Fator R) ou Lucro Presumido — geralmente a carga tributária é menor do que atuar no CPF.'
      : null;

  return {
    inputSummary: {
      monthlyGrossRevenue,
      annualGrossRevenue,
      monthlyExpenses,
      annualExpenses,
      monthlyNetIncomeBeforeTax,
      annualNetIncomeBeforeTax,
      rateScenario: input.rateScenario,
      inssPlan,
      cnae: input.cnae,
    },
    scenarios: {
      cpf: cpfScenario,
      nanoempreendedor: nanoScenario,
      mei: meiScenario,
    },
    recommendation: {
      bestRegime: bestScenario.id,
      bestRegimeName: bestScenario.name,
      annualSavingsVsCpf,
      monthlySavingsVsCpf,
      headline,
      explanation,
    },
    ceilingAlerts,
    specialAdvisory,
    sanitizedInputWarning,
    disclaimer:
      'Simulação estimativa e educacional baseada nas regras conhecidas até dezembro de 2026 (Lei nº 15.270/2025, LC nº 214/2025, LC nº 238/2026 e Resolução SF nº 61/2026). Valores do salário mínimo e teto do INSS de 2027 usam projeções orçamentárias (LOA 2027) e não substituem orientação de um contador registrado no CRC.',
  };
}
