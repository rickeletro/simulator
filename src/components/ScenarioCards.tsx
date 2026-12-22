import type { ScenarioCalculation, SimulationResult } from '../engine/taxEngine';
import { formatBRL, formatPercent } from '../utils/formatters';
import { BanIcon, CheckCircleIcon, TrophyIcon } from './Icons';

interface ScenarioCardsProps {
  readonly result: SimulationResult;
}

const REGIME_SUBTITLES: Record<ScenarioCalculation['id'], string> = {
  cpf: 'Tributação padrão na pessoa física',
  nanoempreendedor: 'PF isenta de IBS/CBS até R$ 55 mil/ano',
  mei: 'CNPJ com guia fixa até R$ 110 mil/ano',
};

export function ScenarioCards({ result }: ScenarioCardsProps) {
  const ordered: ScenarioCalculation[] = [
    result.scenarios.cpf,
    result.scenarios.nanoempreendedor,
    result.scenarios.mei,
  ];
  const bestId = result.recommendation.bestRegime;
  const hasRevenue = result.inputSummary.annualGrossRevenue > 0;

  return (
    <section aria-labelledby="comparativo-heading">
      <h2 id="comparativo-heading" className="section-title section-title--spaced">
        Comparativo lado a lado
      </h2>

      <div className="scenario-grid">
        {ordered.map((scenario) => {
          const isBest = hasRevenue && scenario.id === bestId && scenario.eligible;
          const b = scenario.breakdown;

          return (
            <article
              key={scenario.id}
              data-testid={`scenario-card-${scenario.id}`}
              className={`scenario-card ${isBest ? 'scenario-card--best' : ''} ${!scenario.eligible ? 'scenario-card--ineligible' : ''}`}
            >
              <header className="scenario-card__header">
                <div className="scenario-card__title-row">
                  <h3 className="scenario-card__title">{scenario.name}</h3>
                  <span className="scenario-card__subtitle">
                    {REGIME_SUBTITLES[scenario.id]}
                  </span>
                </div>

                <div className="scenario-card__badges">
                  {isBest && (
                    <span className="badge badge--winner">
                      <TrophyIcon />
                      Mais Econômico
                    </span>
                  )}
                  {scenario.badges.map((badge) => {
                    const isDanger =
                      badge.includes('Inelegível') || badge.includes('Acima');
                    const isInfo = badge.includes('Redução');
                    return (
                      <span
                        key={badge}
                        className={`badge ${
                          isDanger
                            ? 'badge--danger'
                            : isInfo
                              ? 'badge--info'
                              : 'badge--ok'
                        }`}
                      >
                        {isDanger ? <BanIcon /> : <CheckCircleIcon />}
                        {badge}
                      </span>
                    );
                  })}
                </div>
              </header>

              {scenario.eligible && b ? (
                <div className="scenario-card__body">
                  <div className="scenario-card__total">
                    <span className="scenario-card__total-label">
                      Total estimado de impostos
                    </span>
                    <strong className="scenario-card__total-annual">
                      {formatBRL(b.totalAnnualTax)}
                      <small>/ano</small>
                    </strong>
                    <span className="scenario-card__total-monthly">
                      {formatBRL(b.totalMonthlyTax)}/mês · Alíquota efetiva{' '}
                      <strong>{formatPercent(b.effectiveTaxRate)}</strong>
                    </span>
                  </div>

                  <dl className="breakdown-list">
                    <div className="breakdown-list__row">
                      <dt>IRPF (Renda)</dt>
                      <dd>{formatBRL(b.irpfAnnual)}/ano</dd>
                    </div>
                    <div className="breakdown-list__row">
                      <dt>
                        {scenario.id === 'mei' ? 'DAS Fixo (INSS + ISS/ICMS)' : 'INSS Autônomo'}
                      </dt>
                      <dd>
                        {formatBRL(scenario.id === 'mei' ? b.dasAnnual : b.inssAnnual)}/ano
                      </dd>
                    </div>
                    <div className="breakdown-list__row">
                      <dt>
                        IBS + CBS (Consumo)
                        {scenario.ibsCbsReductionPercent > 0 &&
                          scenario.ibsCbsReductionPercent < 100 && (
                            <span className="dt-sub">
                              alíquota {formatPercent(scenario.ibsCbsEffectiveRate)}
                            </span>
                          )}
                      </dt>
                      <dd>{formatBRL(b.ibsCbsAnnual)}/ano</dd>
                    </div>
                    <div className="breakdown-list__row breakdown-list__row--net">
                      <dt>Sobra líquida estimada</dt>
                      <dd>{formatBRL(b.netMonthlyIncome)}/mês</dd>
                    </div>
                  </dl>
                </div>
              ) : (
                <div className="scenario-card__body scenario-card__ineligible-body">
                  <p className="ineligible-title">Não elegível neste cenário</p>
                  <ul className="reasons-list">
                    {scenario.ineligibilityReasons.map((reason) => (
                      <li key={reason}>{reason}</li>
                    ))}
                  </ul>
                </div>
              )}

              <footer className="scenario-card__footer">
                {scenario.notes.map((note) => (
                  <p key={note} className="scenario-card__note">
                    {note}
                  </p>
                ))}
              </footer>
            </article>
          );
        })}
      </div>
    </section>
  );
}
