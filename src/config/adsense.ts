export const ADSENSE_CONFIG = {
  clientId:
    import.meta.env.VITE_ADSENSE_CLIENT_ID?.trim() || 'ca-pub-6767781253209666',
  slots: {
    top: import.meta.env.VITE_ADSENSE_SLOT_TOP?.trim() || 'topo-hero-banner',
    sidebarTop:
      import.meta.env.VITE_ADSENSE_SLOT_SIDEBAR_TOP?.trim() ||
      'lateral-desktop-topo',
    sidebarVertical:
      import.meta.env.VITE_ADSENSE_SLOT_SIDEBAR_VERTICAL?.trim() ||
      'lateral-desktop-vertical',
    inContent:
      import.meta.env.VITE_ADSENSE_SLOT_IN_CONTENT?.trim() ||
      'entre-resultado-rodape',
  },
} as const;

export function isValidNumericSlotId(slotId: string): boolean {
  return /^\d+$/.test(slotId.trim());
}
