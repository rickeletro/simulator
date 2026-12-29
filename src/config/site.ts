export const SITE_CONFIG = {
  name: 'Simulador Tributário 2027',
  domain: 'simulador2027.site',
  url: 'https://simulador2027.site',
  contactEmail:
    import.meta.env.VITE_SITE_CONTACT_EMAIL?.trim() ||
    'ricardo.souza.net@hotmail.com',
  lastUpdated: '2026-12-28',
  lastUpdatedDisplay: '28/12/2026',
} as const;
