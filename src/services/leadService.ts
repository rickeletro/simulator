export const LOCAL_LEADS_STORAGE_KEY = 'sim2027_leads_local';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email.trim());
}

export interface LeadSubmissionResult {
  readonly ok: boolean;
  readonly mode: 'webhook' | 'local';
}

interface StoredLead {
  readonly email: string;
  readonly source: string;
  readonly timestamp: string;
  readonly metadata?: Record<string, unknown>;
}

function saveLeadLocally(lead: StoredLead): void {
  try {
    const existingRaw = window.localStorage.getItem(LOCAL_LEADS_STORAGE_KEY);
    const parsed: unknown = existingRaw ? JSON.parse(existingRaw) : [];
    const list = Array.isArray(parsed) ? (parsed as StoredLead[]) : [];
    list.push(lead);
    window.localStorage.setItem(LOCAL_LEADS_STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Silencia erro caso localStorage esteja indisponível (modo privado estrito)
  }
}

export async function submitLead(
  email: string,
  metadata?: Record<string, unknown>,
): Promise<LeadSubmissionResult> {
  const normalizedEmail = email.trim().toLowerCase();
  const payload: StoredLead = {
    email: normalizedEmail,
    source: 'simulador-tributario-2027',
    timestamp: new Date().toISOString(),
    ...(metadata ? { metadata } : {}),
  };

  const webhookUrl = import.meta.env.VITE_LEAD_WEBHOOK_URL?.trim();

  if (!webhookUrl) {
    saveLeadLocally(payload);
    if (import.meta.env.DEV) {
      console.info(
        '[leadService] VITE_LEAD_WEBHOOK_URL não configurada; lead salvo localmente no localStorage.',
        payload,
      );
    }
    return { ok: true, mode: 'local' };
  }

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        email: payload.email,
        source: payload.source,
        timestamp: payload.timestamp,
        ...metadata,
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    saveLeadLocally(payload);
    return { ok: true, mode: 'webhook' };
  } catch (error) {
    saveLeadLocally(payload);
    if (import.meta.env.DEV) {
      console.warn(
        '[leadService] Falha ao enviar para webhook; lead salvo como fallback no localStorage.',
        error,
      );
    }
    return { ok: true, mode: 'local' };
  }
}
