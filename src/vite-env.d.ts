/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_ADSENSE_CLIENT_ID?: string;
  readonly VITE_ADSENSE_SLOT_TOP?: string;
  readonly VITE_ADSENSE_SLOT_SIDEBAR_TOP?: string;
  readonly VITE_ADSENSE_SLOT_SIDEBAR_VERTICAL?: string;
  readonly VITE_ADSENSE_SLOT_IN_CONTENT?: string;
  readonly VITE_LEAD_WEBHOOK_URL?: string;
  readonly VITE_CONTACT_WEBHOOK_URL?: string;
  readonly VITE_CUSTOM_DOMAIN?: string;
  readonly VITE_SITE_CONTACT_EMAIL?: string;
  readonly VITE_BASE_PATH?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
