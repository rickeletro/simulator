import type { ScenarioCalculation, SimulationResult } from '../engine/taxEngine';
import { formatBRL, formatPercent } from '../utils/formatters';

interface TaxComparisonChartProps {
  readonly result: SimulationResult;
}

export function TaxComparisonChart({ result }: TaxComparisonChartProps) {
  const scenarios: ScenarioCalculation[] = [
    result.scenarios.cpf,
    result.scenarios.nanoempreendedor,
    result.scenarios.mei,
  ];

  const eligibleWithTax = scenarios.filter((s) => s.eligible && s.breakdown !== null);
  const maxAnnualTax = Math.max(
    1,
    ...eligibleWithTax.map((s) => s.breakdown!.totalAnnualTax),
  );

  return (
    <section className="card chart-card" aria-labelledby="grafico-heading">
      <h2 id="grafico-heading" className="section-title">
        Carga tributária anual comparada
      </h2>

      <figure className="chart-figure">
        <div className="bar-chart" aria-hidden="true">
          {scenarios.map((scenario) => {
            if (!scenario.eligible || !scenario.breakdown) {
              return (
                <div key={scenario.id} className="bar-chart__row bar-chart__row--disabled">
                  <div className="bar-chart__label">
                    <strong>{scenario.name}</strong>
                    <span className="bar-chart__meta">Inelegível</span>
                  </div>
                  <div className="bar-chart__track">
                    <span className="bar-chart__na">Não disponível para este cenário</span>
                  </div>
                </div>
              );
            }

            const b = scenario.breakdown;
            const totalWidth = Math.max(
              b.totalAnnualTax > 0 ? 4 : 0,
              (b.totalAnnualTax / maxAnnualTax) * 100,
            );
            const isBest =
              result.inputSummary.annualGrossRevenue > 0 &&
              result.recommendation.bestRegime === scenario.id;

            const irpfPct =
              b.totalAnnualTax > 0 ? (b.irpfAnnual / b.totalAnnualTax) * 100 : 0;
            const socialPct =
              b.totalAnnualTax > 0
                ? ((scenario.id === 'mei' ? b.dasAnnual : b.inssAnnual) /
                    b.totalAnnualTax) *
                  100
                : 0;
            const ivaPct =
              b.totalAnnualTax > 0 ? (b.ibsCbsAnnual / b.totalAnnualTax) * 100 : 0;

            return (
              <div key={scenario.id} className="bar-chart__row">
                <div className="bar-chart__label">
                  <strong>
                    {scenario.name}
                    {isBest ? ' ★' : ''}
                  </strong>
                  <span className="bar-chart__meta">
                    {formatBRL(b.totalAnnualTax)}/ano ({formatPercent(b.effectiveTaxRate)})
                  </span>
                </div>
                <div className="bar-chart__track">
                  <div
                    className={`bar-chart__bar ${isBest ? 'bar-chart__bar--best' : ''}`}
                    style={{ inlineSize: `${totalWidth}%` }}
                  >
                    {irpfPct > 0 && (
                      <span
                        className="bar-seg bar-seg--irpf"
                        style={{ inlineSize: `${irpfPct}%` }}
                      />
                    )}
                    {socialPct > 0 && (
                      <span
                        className="bar-seg bar-seg--social"
                        style={{ inlineSize: `${socialPct}%` }}
                      />
                    )}
                    {ivaPct > 0 && (
                      <span
                        className="bar-seg bar-seg--iva"
                        style={{ inlineSize: `${ivaPct}%` }}
                      />
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <ul className="chart-legend" aria-label="Legenda das barras">
          <li>
            <span className="legend-swatch bar-seg--irpf" aria-hidden="true" />
            IRPF (Renda)
          </li>
          <li>
            <span className="legend-swatch bar-seg--social" aria-hidden="true" />
            INSS / DAS Fixo
          </li>
          <li>
            <span className="legend-swatch bar-seg--iva" aria-hidden="true" />
            IBS + CBS (Consumo)
          </li>
        </ul>

        <figcaption className="chart-caption">
          Comparação visual proporcional do imposto anual estimado. A tabela abaixo detalha todos os valores.
        </figcaption>
      </figure>

      <div className="table-wrap">
        <table className="data-table">
          <caption>Resumo comparativo anual por regime tributário</caption>
          <thead>
            <tr>
              <th scope="col">Regime</th>
              <th scope="col">Status</th>
              <th scope="col">IRPF/ano</th>
              <th scope="col">INSS ou DAS/ano</th>
              <th scope="col">IBS + CBS/ano</th>
              <th scope="col">Total/ano</th>
              <th scope="col">Alíquota Efetiva</th>
            </tr>
          </thead>
          <tbody>
            {scenarios.map((scenario) => {
              const b = scenario.breakdown;
              return (
                <tr key={scenario.id}>
                  <th scope="row">{scenario.name}</th>
                  <td>{scenario.eligible ? 'Elegível' : 'Inelegível'}</td>
                  <td>{b ? formatBRL(b.irpfAnnual) : '—'}</td>
                  <td>
                    {b
                      ? formatBRL(scenario.id === 'mei' ? b.dasAnnual : b.inssAnnual)
                      : '—'}
                  </td>
                  <td>{b ? formatBRL(b.ibsCbsAnnual) : '—'}</td>
                  <td className="data-table__strong">
                    {b ? formatBRL(b.totalAnnualTax) : '—'}
                  </td>
                  <td>{b ? formatPercent(b.effectiveTaxRate) : '—'}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
