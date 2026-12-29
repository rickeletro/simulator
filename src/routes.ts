export type RouteId =
  | 'home'
  | 'guia'
  | 'artigo-nano'
  | 'artigo-irpf'
  | 'artigo-mei'
  | 'sobre'
  | 'contato'
  | 'privacidade'
  | 'termos';

export const ALL_ROUTES: readonly RouteId[] = [
  'home',
  'guia',
  'artigo-nano',
  'artigo-irpf',
  'artigo-mei',
  'sobre',
  'contato',
  'privacidade',
  'termos',
];

export const ROUTE_PATHS: Record<RouteId, string> = {
  home: '/',
  guia: '/guia-reforma-2027/',
  'artigo-nano': '/artigos/nanoempreendedor-2027/',
  'artigo-irpf': '/artigos/irpf-isencao-5000-ibs-cbs/',
  'artigo-mei': '/artigos/mei-110-mil-2027-e-profissoes-vedadas/',
  sobre: '/sobre/',
  contato: '/contato/',
  privacidade: '/politica-de-privacidade/',
  termos: '/termos-de-uso/',
};

export interface RouteMeta {
  readonly title: string;
  readonly description: string;
  readonly priority: string;
  readonly changefreq: 'weekly' | 'monthly' | 'yearly';
}

export const ROUTE_META: Record<RouteId, RouteMeta> = {
  home: {
    title: 'Simulador Tributário 2027 — CPF vs. Nanoempreendedor vs. MEI',
    description:
      'Compare impostos em 2027 entre CPF Autônomo, Nanoempreendedor e MEI. Simulação com isenção de IRPF até R$ 5.000, IBS, CBS (LC 214/2025) e novo teto do MEI.',
    priority: '1.0',
    changefreq: 'weekly',
  },
  guia: {
    title: 'Guia da Reforma Tributária 2027 | Simulador Tributário 2027',
    description:
      'Entenda as alíquotas de IBS e CBS em 2027, a isenção de IRPF até R$ 5.000, o Nanoempreendedor, o novo teto do MEI e exemplos numéricos reais.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  'artigo-nano': {
    title: 'Nanoempreendedor em 2027: regras, limite de R$ 55 mil e quem tem direito',
    description:
      'Guia completo sobre o Nanoempreendedor na LC 214/2025 e LC 238/2026: teto anual estrito abaixo de R$ 55.000, trava de CNAE do MEI, INSS e comparação prática.',
    priority: '0.8',
    changefreq: 'monthly',
  },
  'artigo-irpf': {
    title: 'Isenção de IRPF até R$ 5.000 vs. IBS e CBS em 2027: entenda a diferença',
    description:
      'Descubra por que zerar o IRPF até R$ 5.000/mês não isenta todo autônomo de impostos em 2027. Tabelas completas com a transição até R$ 7.350 e impacto do IBS/CBS.',
    priority: '0.8',
    changefreq: 'monthly',
  },
  'artigo-mei': {
    title: 'MEI em 2027: novo teto de R$ 110 mil, DAS estimado e profissões vedadas',
    description:
      'Veja a evolução do limite do MEI (R$ 81 mil para R$ 110 mil), valores do DAS 2027, lucro isento no IRPF e alternativas para TI, saúde e profissões intelectuais.',
    priority: '0.8',
    changefreq: 'monthly',
  },
  sobre: {
    title: 'Sobre o Projeto | Simulador Tributário 2027',
    description:
      'Conheça a missão, a metodologia de cálculo, as fontes oficiais e o compromisso editorial do Simulador Tributário 2027.',
    priority: '0.6',
    changefreq: 'monthly',
  },
  contato: {
    title: 'Contato | Simulador Tributário 2027',
    description:
      'Envie dúvidas sobre cálculos, sugestões de novos CNAEs, correções ou solicitações de privacidade (LGPD) para o Simulador Tributário 2027.',
    priority: '0.5',
    changefreq: 'monthly',
  },
  privacidade: {
    title: 'Política de Privacidade | Simulador Tributário 2027',
    description:
      'Saiba como tratamos dados locais, cookies de publicidade do Google AdSense e seus direitos segundo a LGPD (Lei nº 13.709/2018).',
    priority: '0.4',
    changefreq: 'yearly',
  },
  termos: {
    title: 'Termos de Uso | Simulador Tributário 2027',
    description:
      'Leia os termos de uso, limitações estimativas e responsabilidades aplicáveis ao Simulador Tributário 2027.',
    priority: '0.4',
    changefreq: 'yearly',
  },
};

function normalizePath(raw: string): string {
  const withoutQuery = raw.split('?')[0]?.split('#')[0] ?? '/';
  const collapsed = withoutQuery.replace(/\/+/g, '/');
  if (collapsed === '' || collapsed === '/') {
    return '/';
  }
  return collapsed.endsWith('/') ? collapsed : `${collapsed}/`;
}

export function parseLocation(pathname: string, hash: string): RouteId {
  // Suporte retrocompatível a links antigos com hash (#/sobre etc.)
  if (hash && hash.startsWith('#/')) {
    const hashPath = normalizePath(hash.slice(1));
    const fromHash = ALL_ROUTES.find((id) => ROUTE_PATHS[id] === hashPath);
    if (fromHash) {
      return fromHash;
    }
  }

  const normalized = normalizePath(pathname);
  const matched = ALL_ROUTES.find((id) => ROUTE_PATHS[id] === normalized);
  return matched ?? 'home';
}
