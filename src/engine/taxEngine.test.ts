import { describe, expect, it } from 'vitest';
import { CNAE_CATALOG, searchCnaes, type CnaeItem } from '../data/cnaes';
import {
  calculateIbsCbs,
  calculateMonthlyIrpf,
  simulateTaxScenarios,
} from './taxEngine';
import { parseCurrencyInput } from '../utils/formatters';

function getCnae(code: string): CnaeItem {
  const found = CNAE_CATALOG.find((item) => item.code === code);
  if (!found) {
    throw new Error(`CNAE ${code} não encontrado no catálogo`);
  }
  return found;
}

describe('taxEngine — Simulador Tributário 2027', () => {
  const eletricista = getCnae('4321-5/00'); // MEI permitido, service, sem redução
  const comerciante = getCnae('4781-4/00'); // MEI permitido, commerce, sem redução
  const programador = getCnae('6201-5/01'); // Vedado ao MEI, sem redução
  const advogado = getCnae('6911-7/01'); // Vedado ao MEI, redução 30%
  const medico = getCnae('8630-5/03'); // Vedado ao MEI, redução 60%

  it('profissão permitida no MEI abaixo de R$ 55.000/ano é elegível a Nanoempreendedor e isenta de IBS/CBS', () => {
    const result = simulateTaxScenarios({
      grossRevenue: 4000, // R$ 48.000/ano
      billingPeriod: 'monthly',
      cnae: eletricista,
      rateScenario: 'transition_2027',
    });

    expect(result.inputSummary.annualGrossRevenue).toBe(48000);
    expect(result.scenarios.nanoempreendedor.eligible).toBe(true);
    expect(result.scenarios.nanoempreendedor.isIbsCbsExempt).toBe(true);
    expect(result.scenarios.nanoempreendedor.breakdown?.ibsCbsAnnual).toBe(0);
    expect(result.scenarios.nanoempreendedor.breakdown?.irpfAnnual).toBe(0);

    // CPF cobra IBS/CBS sobre os R$ 48.000 (10,5% = R$ 5.040,00) mesmo isento de IRPF
    expect(result.scenarios.cpf.breakdown?.irpfAnnual).toBe(0);
    expect(result.scenarios.cpf.breakdown?.ibsCbsAnnual).toBeCloseTo(5040, 2);

    // MEI também é elegível e tem menor custo total (DAS fixo de serviços R$ 92,15/mês)
    expect(result.scenarios.mei.eligible).toBe(true);
    expect(result.scenarios.mei.breakdown?.dasMonthly).toBeCloseTo(92.15, 2);
    expect(result.scenarios.mei.breakdown?.ibsCbsAnnual).toBe(0);
    expect(result.recommendation.bestRegime).toBe('mei');
    expect(result.recommendation.annualSavingsVsCpf).toBeGreaterThan(0);
  });

  it('profissão permitida no MEI acima de R$ 55.000/ano perde isenção de Nanoempreendedor mas mantém MEI', () => {
    const result = simulateTaxScenarios({
      grossRevenue: 72000,
      billingPeriod: 'annual',
      cnae: comerciante,
      rateScenario: 'transition_2027',
    });

    expect(result.scenarios.nanoempreendedor.eligible).toBe(false);
    expect(result.scenarios.nanoempreendedor.breakdown).toBeNull();
    expect(result.scenarios.nanoempreendedor.ineligibilityReasons.join(' ')).toContain(
      '55.000,00',
    );

    expect(result.scenarios.mei.eligible).toBe(true);
    expect(result.scenarios.mei.breakdown?.dasMonthly).toBeCloseTo(88.15, 2);
    expect(result.recommendation.bestRegime).toBe('mei');
    expect(
      result.ceilingAlerts.some(
        (a) => a.regime === 'nanoempreendedor' && a.severity === 'exceeded',
      ),
    ).toBe(true);
  });

  it('profissão vedada ao MEI abaixo de R$ 5.000/mês é isenta de IRPF, mas paga IBS/CBS no CPF', () => {
    const result = simulateTaxScenarios({
      grossRevenue: 4500, // R$ 54.000/ano
      billingPeriod: 'monthly',
      cnae: programador,
      rateScenario: 'transition_2027',
    });

    expect(result.scenarios.cpf.eligible).toBe(true);
    expect(result.scenarios.cpf.isIrpfExempt).toBe(true);
    expect(result.scenarios.cpf.breakdown?.irpfAnnual).toBe(0);
    expect(result.scenarios.cpf.breakdown?.ibsCbsAnnual).toBeCloseTo(5670, 2); // 54.000 * 10,5%
    expect(result.scenarios.nanoempreendedor.eligible).toBe(false);
    expect(result.scenarios.mei.eligible).toBe(false);
    expect(result.recommendation.bestRegime).toBe('cpf');
    expect(result.specialAdvisory).toBeTruthy();
  });

  it('profissão vedada ao MEI acima de R$ 5.000/mês paga IRPF, INSS e IBS/CBS', () => {
    const transitionResult = simulateTaxScenarios({
      grossRevenue: 6000,
      billingPeriod: 'monthly',
      cnae: programador,
      rateScenario: 'transition_2027',
    });

    expect(transitionResult.scenarios.cpf.isIrpfExempt).toBe(false);
    expect(transitionResult.scenarios.cpf.breakdown?.irpfMonthly).toBeGreaterThan(0);
    expect(transitionResult.scenarios.cpf.breakdown?.inssMonthly).toBeCloseTo(1200, 2);
    expect(transitionResult.scenarios.cpf.breakdown?.ibsCbsAnnual).toBeCloseTo(7560, 2);

    const fullIncomeResult = simulateTaxScenarios({
      grossRevenue: 10000,
      billingPeriod: 'monthly',
      cnae: programador,
      rateScenario: 'transition_2027',
    });

    // Teto INSS projetado 2027: R$ 8.890 * 20% = R$ 1.778,00
    expect(fullIncomeResult.scenarios.cpf.breakdown?.inssMonthly).toBeCloseTo(1778, 2);
    expect(fullIncomeResult.scenarios.cpf.breakdown?.irpfMonthly).toBeGreaterThan(
      transitionResult.scenarios.cpf.breakdown!.irpfMonthly,
    );
  });

  it('respeita bordas exatas de Nanoempreendedor (54.999,99 vs 55.000,00) e MEI (110.000 vs 110.000,01)', () => {
    const nanoJustBelow = simulateTaxScenarios({
      grossRevenue: 54999.99,
      billingPeriod: 'annual',
      cnae: eletricista,
      rateScenario: 'transition_2027',
    });
    expect(nanoJustBelow.scenarios.nanoempreendedor.eligible).toBe(true);
    expect(
      nanoJustBelow.ceilingAlerts.some(
        (a) => a.regime === 'nanoempreendedor' && a.severity === 'warning',
      ),
    ).toBe(true);

    const nanoExactCeiling = simulateTaxScenarios({
      grossRevenue: 55000,
      billingPeriod: 'annual',
      cnae: eletricista,
      rateScenario: 'transition_2027',
    });
    expect(nanoExactCeiling.scenarios.nanoempreendedor.eligible).toBe(false);

    const meiExactCeiling = simulateTaxScenarios({
      grossRevenue: 110000,
      billingPeriod: 'annual',
      cnae: eletricista,
      rateScenario: 'transition_2027',
    });
    expect(meiExactCeiling.scenarios.mei.eligible).toBe(true);
    expect(
      meiExactCeiling.ceilingAlerts.some(
        (a) => a.regime === 'mei' && a.severity === 'warning',
      ),
    ).toBe(true);

    const meiJustAbove = simulateTaxScenarios({
      grossRevenue: 110000.01,
      billingPeriod: 'annual',
      cnae: eletricista,
      rateScenario: 'transition_2027',
    });
    expect(meiJustAbove.scenarios.mei.eligible).toBe(false);
    expect(
      meiJustAbove.ceilingAlerts.some(
        (a) => a.regime === 'mei' && a.severity === 'exceeded',
      ),
    ).toBe(true);
  });

  it('respeita bordas exatas do IRPF (5.000,00 isento, 5.000,01 transição, 7.350,00 sem redutor)', () => {
    const exact5k = calculateMonthlyIrpf(5000, 0);
    expect(exact5k.irpfMonthly).toBe(0);
    expect(exact5k.isExemptBy5kRule).toBe(true);

    const justAbove5k = calculateMonthlyIrpf(5000.01, 0);
    expect(justAbove5k.isExemptBy5kRule).toBe(false);
    expect(justAbove5k.isTransitionRange).toBe(true);
    expect(justAbove5k.reducerApplied).toBeGreaterThan(0);

    const exact7350 = calculateMonthlyIrpf(7350, 0);
    expect(exact7350.isTransitionRange).toBe(true);
    expect(exact7350.reducerApplied).toBeCloseTo(0, 1);
  });

  it('trata corretamente valores zero e negativos', () => {
    const zeroResult = simulateTaxScenarios({
      grossRevenue: 0,
      billingPeriod: 'monthly',
      cnae: eletricista,
      rateScenario: 'transition_2027',
    });
    expect(zeroResult.scenarios.cpf.breakdown?.totalAnnualTax).toBe(0);
    expect(zeroResult.scenarios.cpf.breakdown?.effectiveTaxRate).toBe(0);
    expect(zeroResult.scenarios.mei.breakdown?.totalAnnualTax).toBe(0);
    expect(zeroResult.sanitizedInputWarning).toBeNull();

    const negativeResult = simulateTaxScenarios({
      grossRevenue: -5000,
      deductibleExpenses: -200,
      billingPeriod: 'monthly',
      cnae: eletricista,
      rateScenario: 'transition_2027',
    });
    expect(negativeResult.inputSummary.annualGrossRevenue).toBe(0);
    expect(negativeResult.inputSummary.annualExpenses).toBe(0);
    expect(negativeResult.sanitizedInputWarning).toBeTruthy();
  });

  it('aplica corretamente redutores LC 214/2025 (30% intelectuais, 60% saúde) e alternância 10,5% vs 28%', () => {
    const standard2027 = calculateIbsCbs(100000, 'transition_2027', 'none');
    const intellectual2027 = calculateIbsCbs(
      100000,
      'transition_2027',
      advogado.ivaReductionTier,
    );
    const health2027 = calculateIbsCbs(
      100000,
      'transition_2027',
      medico.ivaReductionTier,
    );

    expect(standard2027.totalAnnual).toBeCloseTo(10500, 2);
    expect(intellectual2027.totalAnnual).toBeCloseTo(7350, 2); // 70% de 10.500
    expect(health2027.totalAnnual).toBeCloseTo(4200, 2); // 40% de 10.500

    const standardFull = calculateIbsCbs(100000, 'full_rate', 'none');
    const healthFull = calculateIbsCbs(100000, 'full_rate', 'health_education_60');
    expect(standardFull.totalAnnual).toBeCloseTo(28000, 2);
    expect(healthFull.totalAnnual).toBeCloseTo(11200, 2); // 40% de 28.000
  });

  it('busca CNAEs ignorando acentos e filtrando por categoria, além de parsear moeda PT-BR', () => {
    expect(searchCnaes('medico').some((c) => c.code === '8630-5/03')).toBe(true);
    expect(searchCnaes('eletricista').some((c) => c.code === '4321-5/00')).toBe(true);
    expect(searchCnaes('', 'Saúde').every((c) => c.category === 'Saúde')).toBe(true);

    expect(parseCurrencyInput('5.000,00')).toBe(5000);
    expect(parseCurrencyInput('R$ 4.500,50')).toBe(4500.5);
    expect(parseCurrencyInput('12000')).toBe(12000);
    expect(parseCurrencyInput('abc')).toBeNaN();
  });
});
