export const LOCAL_CONTACTS_STORAGE_KEY = 'sim2027_contact_messages_local';

export interface ContactPayload {
  readonly name: string;
  readonly email: string;
  readonly subject: string;
  readonly message: string;
}

export interface ContactSubmissionResult {
  readonly ok: boolean;
  readonly mode: 'webhook' | 'local';
}

function saveContactLocally(record: ContactPayload & { timestamp: string }): void {
  try {
    const raw = window.localStorage.getItem(LOCAL_CONTACTS_STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    const list = Array.isArray(parsed) ? parsed : [];
    list.push(record);
    window.localStorage.setItem(LOCAL_CONTACTS_STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Silencia erro caso localStorage esteja indisponível
  }
}

export async function submitContactMessage(
  payload: ContactPayload,
): Promise<ContactSubmissionResult> {
  const webhookUrl =
    import.meta.env.VITE_CONTACT_WEBHOOK_URL?.trim() ||
    import.meta.env.VITE_LEAD_WEBHOOK_URL?.trim();

  const record = {
    name: payload.name.trim(),
    email: payload.email.trim().toLowerCase(),
    subject: payload.subject,
    message: payload.message.trim(),
    timestamp: new Date().toISOString(),
  };

  if (!webhookUrl) {
    saveContactLocally(record);
    if (import.meta.env.DEV) {
      console.info(
        '[contactService] Webhook não configurado; mensagem salva localmente.',
        record,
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
        type: 'contact',
        source: 'simulador-tributario-2027',
        ...record,
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    saveContactLocally(record);
    return { ok: true, mode: 'webhook' };
  } catch (error) {
    saveContactLocally(record);
    if (import.meta.env.DEV) {
      console.warn(
        '[contactService] Falha ao enviar contato; mensagem salva localmente.',
        error,
      );
    }
    return { ok: true, mode: 'local' };
  }
}
