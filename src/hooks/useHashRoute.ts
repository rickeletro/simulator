import { useCallback, useEffect, useState } from 'react';

export type RouteId =
  | 'home'
  | 'guia'
  | 'sobre'
  | 'contato'
  | 'privacidade'
  | 'termos';

export const ROUTE_PATHS: Record<RouteId, string> = {
  home: '#/',
  guia: '#/guia-reforma-2027',
  sobre: '#/sobre',
  contato: '#/contato',
  privacidade: '#/politica-de-privacidade',
  termos: '#/termos-de-uso',
};

export const ROUTE_META: Record<
  RouteId,
  { readonly title: string; readonly description: string }
> = {
  home: {
    title: 'Simulador Tributário 2027 — CPF vs. Nanoempreendedor vs. MEI',
    description:
      'Compare impostos em 2027 entre CPF Autônomo, Nanoempreendedor e MEI. Simulação com isenção de IRPF até R$ 5.000, IBS, CBS (LC 214/2025) e novo teto do MEI.',
  },
  guia: {
    title: 'Guia da Reforma Tributária 2027 | Simulador Tributário 2027',
    description:
      'Entenda as alíquotas de IBS e CBS em 2027, a isenção de IRPF até R$ 5.000, o Nanoempreendedor, o novo teto do MEI e exemplos numéricos reais.',
  },
  sobre: {
    title: 'Sobre o Projeto | Simulador Tributário 2027',
    description:
      'Conheça a missão, a metodologia de cálculo, as fontes oficiais e o compromisso editorial do Simulador Tributário 2027.',
  },
  contato: {
    title: 'Contato | Simulador Tributário 2027',
    description:
      'Envie dúvidas sobre cálculos, sugestões de novos CNAEs, correções ou solicitações de privacidade (LGPD).',
  },
  privacidade: {
    title: 'Política de Privacidade | Simulador Tributário 2027',
    description:
      'Saiba como tratamos dados locais, cookies de publicidade do Google AdSense e seus direitos segundo a LGPD (Lei nº 13.709/2018).',
  },
  termos: {
    title: 'Termos de Uso | Simulador Tributário 2027',
    description:
      'Leia os termos de uso, limitações estimativas e responsabilidades aplicáveis ao Simulador Tributário 2027.',
  },
};

function parseHashRoute(hash: string): RouteId {
  const normalized = hash.replace(/^#/, '').replace(/\/+$/, '') || '/';
  switch (normalized) {
    case '/guia-reforma-2027':
      return 'guia';
    case '/sobre':
      return 'sobre';
    case '/contato':
      return 'contato';
    case '/politica-de-privacidade':
      return 'privacidade';
    case '/termos-de-uso':
      return 'termos';
    default:
      return 'home';
  }
}

export function useHashRoute() {
  const [route, setRoute] = useState<RouteId>(() =>
    typeof window !== 'undefined' ? parseHashRoute(window.location.hash) : 'home',
  );

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHashRoute(window.location.hash));
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const meta = ROUTE_META[route];
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
  }, [route]);

  const navigate = useCallback((target: RouteId) => {
    const nextHash = ROUTE_PATHS[target];
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRoute(target);
    }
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
