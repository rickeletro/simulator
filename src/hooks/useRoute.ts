import { useCallback, useEffect, useState } from 'react';
import { SITE_CONFIG } from '../config/site';
import {
  parseLocation,
  ROUTE_META,
  ROUTE_PATHS,
  type RouteId,
} from '../routes';

export function useRoute(initialRoute?: RouteId) {
  const [route, setRoute] = useState<RouteId>(() => {
    if (initialRoute) {
      return initialRoute;
    }
    if (typeof window !== 'undefined') {
      return parseLocation(window.location.pathname, window.location.hash);
    }
    return 'home';
  });

  useEffect(() => {
    // Redireciona URLs antigas com #/... para a URL limpa equivalente
    if (window.location.hash.startsWith('#/')) {
      const legacyRoute = parseLocation('/', window.location.hash);
      const targetPath = ROUTE_PATHS[legacyRoute];
      window.history.replaceState({}, '', targetPath);
      setRoute(legacyRoute);
    }

    const handleLocationChange = () => {
      setRoute(parseLocation(window.location.pathname, window.location.hash));
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  useEffect(() => {
    const meta = ROUTE_META[route];
    document.title = meta.title;

    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }

    const canonicalUrl = `${SITE_CONFIG.url}${ROUTE_PATHS[route]}`;
    const canonicalTag = document.querySelector('link[rel="canonical"]');
    if (canonicalTag) {
      canonicalTag.setAttribute('href', canonicalUrl);
    }
    const ogUrlTag = document.querySelector('meta[property="og:url"]');
    if (ogUrlTag) {
      ogUrlTag.setAttribute('content', canonicalUrl);
    }
  }, [route]);

  const navigate = useCallback((target: RouteId) => {
    const targetPath = ROUTE_PATHS[target];
    if (window.location.pathname !== targetPath || window.location.hash) {
      window.history.pushState({}, '', targetPath);
    }
    setRoute(target);

    if (typeof window.scrollTo === 'function') {
      try {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch {
        // Fallback para ambientes de teste (JSDOM)
      }
    }
  }, []);

  return { route, navigate };
}
