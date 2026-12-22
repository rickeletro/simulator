import { useEffect, useRef } from 'react';
import { ADSENSE_CONFIG, isValidNumericSlotId } from '../config/adsense';

export type AdFormat = 'horizontal' | 'rectangle' | 'vertical';

interface AdSlotProps {
  readonly slotId: string;
  readonly format: AdFormat;
  readonly label?: string;
  readonly className?: string;
}

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

const FORMAT_DIMENSIONS: Record<AdFormat, string> = {
  horizontal: '728 × 90 (Responsivo)',
  rectangle: '300 × 250 (Display)',
  vertical: '300 × 600 (Skyscraper)',
};

const ADSENSE_SCRIPT_ID = 'google-adsense-script';

function ensureAdSenseScript(clientId: string): void {
  if (
    document.getElementById(ADSENSE_SCRIPT_ID) ||
    document.querySelector('script[src*="adsbygoogle.js"]')
  ) {
    return;
  }
  const script = document.createElement('script');
  script.id = ADSENSE_SCRIPT_ID;
  script.async = true;
  script.crossOrigin = 'anonymous';
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(clientId)}`;
  document.head.appendChild(script);
}

export function AdSlot({
  slotId,
  format,
  label = 'Publicidade',
  className = '',
}: AdSlotProps) {
  const clientId = ADSENSE_CONFIG.clientId;
  const hasValidSlot = isValidNumericSlotId(slotId);
  const isProd = import.meta.env.PROD;
  const isLive = Boolean(isProd && clientId && hasValidSlot);
  const pushedRef = useRef(false);

  useEffect(() => {
    if (!isLive || !clientId || pushedRef.current) {
      return;
    }

    ensureAdSenseScript(clientId);
    try {
      window.adsbygoogle = window.adsbygoogle ?? [];
      window.adsbygoogle.push({});
      pushedRef.current = true;
    } catch {
      // Silencia caso bloqueador de anúncios impeça o carregamento
    }
  }, [clientId, isLive]);

  // Em produção sem AdSense configurado ou sem ID numérico do bloco,
  // não exibe caixas vazias ou placeholders falsos (Auto Ads seguem via <head>).
  if (isProd && !isLive) {
    return null;
  }

  return (
    <div
      className={`ad-slot ad-slot--${format} ${className}`.trim()}
      data-ad-slot={slotId}
      aria-label={label}
    >
      <span className="ad-slot__label">{label}</span>
      {isLive && clientId ? (
        <ins
          className="adsbygoogle ad-slot__unit"
          style={{ display: 'block' }}
          data-ad-client={clientId}
          data-ad-slot={slotId}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      ) : (
        <div className="ad-slot__placeholder">
          <span className="ad-slot__badge">Google AdSense</span>
          <span className="ad-slot__meta">
            Slot <code>{slotId}</code> · {FORMAT_DIMENSIONS[format]}
          </span>
        </div>
      )}
    </div>
  );
}
