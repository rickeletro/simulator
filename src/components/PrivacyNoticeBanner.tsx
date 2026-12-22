import { useState } from 'react';
import { ROUTE_PATHS, type RouteId } from '../hooks/useHashRoute';

export const COOKIE_NOTICE_STORAGE_KEY = 'sim2027_cookie_notice_ack';

interface PrivacyNoticeBannerProps {
  readonly onNavigate: (route: RouteId) => void;
}

function isAcknowledged(): boolean {
  try {
    return window.localStorage.getItem(COOKIE_NOTICE_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function PrivacyNoticeBanner({ onNavigate }: PrivacyNoticeBannerProps) {
  const [visible, setVisible] = useState<boolean>(() => !isAcknowledged());

  if (!visible) {
    return null;
  }

  const handleAccept = () => {
    try {
      window.localStorage.setItem(COOKIE_NOTICE_STORAGE_KEY, 'true');
    } catch {
      // Ignora caso localStorage esteja indisponível
    }
    setVisible(false);
  };

  return (
    <aside
      className="privacy-banner"
      aria-label="Aviso sobre cookies e privacidade"
    >
      <div className="container privacy-banner__inner">
        <p>
          Utilizamos armazenamento local (<code>localStorage</code>) para
          lembrar suas preferências e podemos exibir anúncios via Google AdSense
          (que usa cookies para relevância). Saiba mais na nossa{' '}
          <a
            href={ROUTE_PATHS.privacidade}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('privacidade');
            }}
          >
            Política de Privacidade
          </a>
          .
        </p>
        <button
          type="button"
          className="btn btn--primary privacy-banner__btn"
          onClick={handleAccept}
        >
          Entendi
        </button>
      </div>
    </aside>
  );
}
