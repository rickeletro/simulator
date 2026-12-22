import { useId, useRef, useState } from 'react';
import { type CnaeItem } from '../data/cnaes';
import type {
  BillingPeriod,
  InssPlan,
  SimulationInput,
  TaxRateScenario,
} from '../engine/taxEngine';
import { parseCurrencyInput } from '../utils/formatters';
import { CnaeSearchSelect } from './CnaeSearchSelect';
import { CalculatorIcon } from './Icons';

interface SimulatorFormProps {
  readonly defaultCnae: CnaeItem;
  readonly onSimulate: (input: SimulationInput) => void;
  readonly remainingFree: number;
  readonly isUnlocked: boolean;
}

interface FieldErrors {
  cnae?: string;
  revenue?: string;
  expenses?: string;
}

export function SimulatorForm({
  defaultCnae,
  onSimulate,
  remainingFree,
  isUnlocked,
}: SimulatorFormProps) {
  const formHeadingId = useId();
  const revenueId = useId();
  const revenueHintId = useId();
  const revenueErrorId = useId();
  const expensesId = useId();
  const expensesHintId = useId();
  const expensesErrorId = useId();

  const cnaeInputRef = useRef<HTMLInputElement | null>(null);
  const revenueInputRef = useRef<HTMLInputElement | null>(null);
  const expensesInputRef = useRef<HTMLInputElement | null>(null);

  const [selectedCnae, setSelectedCnae] = useState<CnaeItem>(defaultCnae);
  const [billingPeriod, setBillingPeriod] = useState<BillingPeriod>('monthly');
  const [revenueText, setRevenueText] = useState('4.500,00');
  const [expensesText, setExpensesText] = useState('0,00');
  const [rateScenario, setRateScenario] =
    useState<TaxRateScenario>('transition_2027');
  const [inssPlan, setInssPlan] = useState<InssPlan>('normal_20');
  const [errors, setErrors] = useState<FieldErrors>({});

  const validateRevenue = (raw: string): string | undefined => {
    const trimmed = raw.trim();
    if (!trimmed) {
      return 'Informe o faturamento bruto (use 0 se ainda não faturou).';
    }
    const parsed = parseCurrencyInput(trimmed);
    if (!Number.isFinite(parsed)) {
      return 'Digite um valor numérico válido (ex.: 4.500,00).';
    }
    if (parsed < 0) {
      return 'O faturamento não pode ser negativo.';
    }
    return undefined;
  };

  const validateExpenses = (raw: string): string | undefined => {
    const trimmed = raw.trim();
    if (!trimmed) {
      return undefined;
    }
    const parsed = parseCurrencyInput(trimmed);
    if (!Number.isFinite(parsed)) {
      return 'Digite um valor numérico válido para despesas (ex.: 500,00).';
    }
    if (parsed < 0) {
      return 'As despesas não podem ser negativas.';
    }
    return undefined;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: FieldErrors = {};
    if (!selectedCnae) {
      nextErrors.cnae = 'Selecione uma profissão ou CNAE.';
    }
    const revenueError = validateRevenue(revenueText);
    if (revenueError) {
      nextErrors.revenue = revenueError;
    }
    const expensesError = validateExpenses(expensesText);
    if (expensesError) {
      nextErrors.expenses = expensesError;
    }

    setErrors(nextErrors);

    if (nextErrors.cnae) {
      cnaeInputRef.current?.focus();
      return;
    }
    if (nextErrors.revenue) {
      revenueInputRef.current?.focus();
      return;
    }
    if (nextErrors.expenses) {
      expensesInputRef.current?.focus();
      return;
    }

    const grossRevenue = parseCurrencyInput(revenueText);
    const deductibleExpenses = expensesText.trim()
      ? parseCurrencyInput(expensesText)
      : 0;

    onSimulate({
      grossRevenue,
      deductibleExpenses,
      billingPeriod,
      cnae: selectedCnae,
      rateScenario,
      inssPlan,
    });
  };

  return (
    <section className="card form-card" aria-labelledby={formHeadingId}>
      <div className="form-card__header">
        <h2 id={formHeadingId} className="section-title">
          Dados da sua simulação
        </h2>
        <span className="quota-chip">
          {isUnlocked
            ? 'Simulações ilimitadas liberadas'
            : remainingFree > 0
              ? '1ª simulação 100% gratuita'
              : 'Próxima simulação libera com seu e-mail'}
        </span>
      </div>

      <form onSubmit={handleSubmit} noValidate aria-labelledby={formHeadingId}>
        <CnaeSearchSelect
          value={selectedCnae}
          onChange={(item) => {
            setSelectedCnae(item);
            if (errors.cnae) {
              setErrors((prev) => ({ ...prev, cnae: undefined }));
            }
          }}
          error={errors.cnae}
          inputRef={cnaeInputRef}
        />

        <fieldset className="fieldset">
          <legend className="field__label">Período dos valores informados</legend>
          <div className="segmented">
            <label className="segmented__option">
              <input
                type="radio"
                name="billingPeriod"
                value="monthly"
                checked={billingPeriod === 'monthly'}
                onChange={() => setBillingPeriod('monthly')}
              />
              <span>Mensal</span>
            </label>
            <label className="segmented__option">
              <input
                type="radio"
                name="billingPeriod"
                value="annual"
                checked={billingPeriod === 'annual'}
                onChange={() => setBillingPeriod('annual')}
              />
              <span>Anual</span>
            </label>
          </div>
        </fieldset>

        <div className="form-row">
          <div className="field">
            <label className="field__label" htmlFor={revenueId}>
              Faturamento bruto ({billingPeriod === 'monthly' ? 'por mês' : 'por ano'}){' '}
              <span aria-hidden="true" className="field__req">*</span>
            </label>
            <span id={revenueHintId} className="field__hint">
              Tudo que você vende ou fatura antes de descontar gastos.
            </span>
            <div className="input-prefix-wrap">
              <span className="input-prefix" aria-hidden="true">
                R$
              </span>
              <input
                ref={revenueInputRef}
                id={revenueId}
                name="grossRevenue"
                type="text"
                inputMode="decimal"
                enterKeyHint="next"
                required
                aria-describedby={
                  errors.revenue
                    ? `${revenueHintId} ${revenueErrorId}`
                    : revenueHintId
                }
                aria-invalid={errors.revenue ? 'true' : undefined}
                className={`input input--currency ${errors.revenue ? 'input--error' : ''}`}
                placeholder="4.500,00"
                value={revenueText}
                onChange={(event) => {
                  setRevenueText(event.target.value);
                  if (errors.revenue) {
                    setErrors((prev) => ({ ...prev, revenue: undefined }));
                  }
                }}
                onBlur={() => {
                  const err = validateRevenue(revenueText);
                  if (err) {
                    setErrors((prev) => ({ ...prev, revenue: err }));
                  }
                }}
              />
            </div>
            {errors.revenue && (
              <p id={revenueErrorId} className="field__error" role="alert">
                {errors.revenue}
              </p>
            )}
          </div>

          <div className="field">
            <label className="field__label" htmlFor={expensesId}>
              Despesas dedutíveis ({billingPeriod === 'monthly' ? 'por mês' : 'por ano'})
            </label>
            <span id={expensesHintId} className="field__hint">
              Opcional: livro-caixa, insumos ou custos comprovados.
            </span>
            <div className="input-prefix-wrap">
              <span className="input-prefix" aria-hidden="true">
                R$
              </span>
              <input
                ref={expensesInputRef}
                id={expensesId}
                name="deductibleExpenses"
                type="text"
                inputMode="decimal"
                enterKeyHint="done"
                aria-describedby={
                  errors.expenses
                    ? `${expensesHintId} ${expensesErrorId}`
                    : expensesHintId
                }
                aria-invalid={errors.expenses ? 'true' : undefined}
                className={`input input--currency ${errors.expenses ? 'input--error' : ''}`}
                placeholder="0,00"
                value={expensesText}
                onChange={(event) => {
                  setExpensesText(event.target.value);
                  if (errors.expenses) {
                    setErrors((prev) => ({ ...prev, expenses: undefined }));
                  }
                }}
                onBlur={() => {
                  const err = validateExpenses(expensesText);
                  if (err) {
                    setErrors((prev) => ({ ...prev, expenses: err }));
                  }
                }}
              />
            </div>
            {errors.expenses && (
              <p id={expensesErrorId} className="field__error" role="alert">
                {errors.expenses}
              </p>
            )}
          </div>
        </div>

        <fieldset className="fieldset">
          <legend className="field__label">
            Cenário de alíquota IBS + CBS
          </legend>
          <div className="rate-options">
            <label className="rate-option">
              <input
                type="radio"
                name="rateScenario"
                value="transition_2027"
                checked={rateScenario === 'transition_2027'}
                onChange={() => setRateScenario('transition_2027')}
              />
              <span className="rate-option__body">
                <strong>Transição 2027 (10,5%)</strong>
                <small>CBS 10,4% + IBS 0,1% (Resolução SF nº 61/2026)</small>
              </span>
            </label>

            <label className="rate-option">
              <input
                type="radio"
                name="rateScenario"
                value="full_rate"
                checked={rateScenario === 'full_rate'}
                onChange={() => setRateScenario('full_rate')}
              />
              <span className="rate-option__body">
                <strong>Alíquota Cheia Estimada (28%)</strong>
                <small>Projeção pós-transição (CBS 10,5% + IBS 17,5%)</small>
              </span>
            </label>
          </div>
        </fieldset>

        <details className="advanced-options">
          <summary className="advanced-options__summary">
            Opções avançadas de INSS (CPF e Nanoempreendedor)
          </summary>
          <fieldset className="fieldset fieldset--compact">
            <legend className="field__hint">
              Escolha o plano de contribuição individual para o INSS:
            </legend>
            <div className="rate-options">
              <label className="rate-option">
                <input
                  type="radio"
                  name="inssPlan"
                  value="normal_20"
                  checked={inssPlan === 'normal_20'}
                  onChange={() => setInssPlan('normal_20')}
                />
                <span className="rate-option__body">
                  <strong>Normal (20%)</strong>
                  <small>
                    Sobre renda (piso R$ 348,60 · teto R$ 1.778,00) · dedutível no IRPF
                  </small>
                </span>
              </label>

              <label className="rate-option">
                <input
                  type="radio"
                  name="inssPlan"
                  value="simplified_11"
                  checked={inssPlan === 'simplified_11'}
                  onChange={() => setInssPlan('simplified_11')}
                />
                <span className="rate-option__body">
                  <strong>Simplificado (11%)</strong>
                  <small>
                    Fixo sobre salário mínimo (R$ 191,73/mês) · não dedutível no IRPF
                  </small>
                </span>
              </label>
            </div>
          </fieldset>
        </details>

        <button type="submit" className="btn btn--primary btn--lg btn--full">
          <CalculatorIcon />
          <span>Simular e Comparar Regimes 2027</span>
        </button>
      </form>
    </section>
  );
}
