import { TAX_CONFIG_2027 } from '../engine/taxConstants';
import { InfoIcon } from './Icons';

interface LegalDisclaimerProps {
  readonly text: string;
}

export function LegalDisclaimer({ text }: LegalDisclaimerProps) {
  return (
    <section className="disclaimer" aria-label="Aviso legal e premissas">
      <div className="disclaimer__head">
        <InfoIcon />
        <strong>Aviso Legal e Premissas (Base {TAX_CONFIG_2027.referenceYear})</strong>
      </div>
      <p>{text}</p>
      <p className="disclaimer__sources">
        Referências consultadas em 22/12/2026: Lei nº 15.270/2025 (IRPF), LC nº
        214/2025 (IBS/CBS e Nanoempreendedor), LC nº 238/2026 (Teto MEI 2027),
        Resolução SF nº 61/2026 (CBS 2027) e LOA 2027 (Salário Mínimo projetado
        R$ 1.743,00).
      </p>
    </section>
  );
}
