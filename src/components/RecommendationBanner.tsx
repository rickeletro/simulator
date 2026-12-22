import type { SimulationResult } from '../engine/taxEngine';
import { formatBRL } from '../utils/formatters';
import { AlertTriangleIcon, BanIcon, InfoIcon, TrophyIcon } from './Icons';

interface RecommendationBannerProps {
  readonly result: SimulationResult;
}

export function RecommendationBanner({ result }: RecommendationBannerProps) {
  const { recommendation, ceilingAlerts, specialAdvisory, sanitizedInputWarning } =
    result;

  return (
    <section
      className="recommendation"
      aria-label="Recomendação inteligente de enquadramento"
    >
      <div className="recommendation__main">
        <div className="recommendation__icon-wrap">
          <TrophyIcon />
        </div>
        <div className="recommendation__content">
          <span className="recommendation__eyebrow">Recomendação Inteligente</span>
          <h2 className="recommendation__title">{recommendation.headline}</h2>
          <p className="recommendation__desc">{recommendation.explanation}</p>
        </div>
        {recommendation.annualSavingsVsCpf > 0 && (
          <div className="recommendation__savings">
            <span className="recommendation__savings-label">
              Economia estimada vs. CPF
            </span>
            <strong className="recommendation__savings-value">
              {formatBRL(recommendation.annualSavingsVsCpf)}/ano
            </strong>
            <span className="recommendation__savings-sub">
              {formatBRL(recommendation.monthlySavingsVsCpf)} por mês no seu bolso
            </span>
          </div>
        )}
      </div>

      {sanitizedInputWarning && (
        <div className="alert alert--info" role="status">
          <InfoIcon />
          <p>{sanitizedInputWarning}</p>
        </div>
      )}

      {ceilingAlerts.length > 0 && (
        <div className="alerts-stack">
          {ceilingAlerts.map((alert) => (
            <div
              key={alert.regime}
              className={`alert ${alert.severity === 'exceeded' ? 'alert--danger' : 'alert--warning'}`}
            >
              {alert.severity === 'exceeded' ? <BanIcon /> : <AlertTriangleIcon />}
              <div>
                <strong>
                  {alert.severity === 'exceeded'
                    ? `Limite atingido (${alert.usagePercent}% do teto)`
                    : `Atenção ao teto (${alert.usagePercent}% utilizado)`}
                </strong>
                <p>{alert.message}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {specialAdvisory && (
        <div className="alert alert--info">
          <InfoIcon />
          <p>{specialAdvisory}</p>
        </div>
      )}
    </section>
  );
}
