import type { RfqPayload } from './estimator';

export const RFQ_RATE_LIMIT_KEY = 'hager_rfq_rate_limit';
export const RFQ_RATE_LIMIT_WINDOW_MS = 24 * 60 * 60 * 1000; // 86,400,000 ms (24 hours)
export const MIN_FORM_DWELL_MS = 3000;

export type RateLimitStore = Record<string, number>;

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function isEmailRateLimited(
  email: string,
  store: RateLimitStore,
  now: number = Date.now(),
): boolean {
  const normalized = normalizeEmail(email);
  if (!normalized) return false;
  const lastSubmittedAt = store[normalized];
  if (typeof lastSubmittedAt !== 'number' || !Number.isFinite(lastSubmittedAt)) {
    return false;
  }
  const elapsed = now - lastSubmittedAt;
  return elapsed >= 0 && elapsed < RFQ_RATE_LIMIT_WINDOW_MS;
}

export function pruneAndRecordEmail(
  email: string,
  store: RateLimitStore,
  now: number = Date.now(),
): RateLimitStore {
  const next: RateLimitStore = {};
  for (const [key, timestamp] of Object.entries(store)) {
    if (
      typeof timestamp === 'number' &&
      Number.isFinite(timestamp) &&
      now - timestamp >= 0 &&
      now - timestamp < RFQ_RATE_LIMIT_WINDOW_MS
    ) {
      next[key] = timestamp;
    }
  }
  const normalized = normalizeEmail(email);
  if (normalized) {
    next[normalized] = now;
  }
  return next;
}

export function readRateLimitStore(storage: Pick<Storage, 'getItem'> | undefined): RateLimitStore {
  if (!storage) return {};
  try {
    const raw = storage.getItem(RFQ_RATE_LIMIT_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return {};
    }
    const clean: RateLimitStore = {};
    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (typeof value === 'number' && Number.isFinite(value)) {
        clean[key] = value;
      }
    }
    return clean;
  } catch {
    return {};
  }
}

export function writeRateLimitStore(
  storage: Pick<Storage, 'setItem'> | undefined,
  store: RateLimitStore,
): void {
  if (!storage) return;
  try {
    storage.setItem(RFQ_RATE_LIMIT_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota or private-browsing errors cleanly
  }
}

export type BotBlockReason = 'honeypot' | 'too-fast' | null;

export function checkBotSubmission(
  honeypotValue: string,
  formLoadedAt: number,
  now: number = Date.now(),
): BotBlockReason {
  if (honeypotValue.trim().length > 0) {
    return 'honeypot';
  }
  if (!Number.isFinite(formLoadedAt) || now - formLoadedAt < MIN_FORM_DWELL_MS) {
    return 'too-fast';
  }
  return null;
}

export function formatWhatsAppRfqMessage(payload: RfqPayload): string {
  return [
    '*NEW RFQ / TECHNICAL INQUIRY — HAGER ENGINEERING*',
    '----------------------------------------',
    `*Organization:* ${payload.organization.trim()}`,
    `*Contact Person:* ${payload.contactName.trim()}`,
    `*Sector:* ${payload.sector.trim()}`,
    `*Email:* ${payload.email.trim()}`,
    `*Phone / WhatsApp:* ${payload.phone.trim()}`,
    '',
    '*Technical Scope & Specifications:*',
    payload.scope.trim(),
    '----------------------------------------',
    'Sent via hager-aqua.com',
  ].join('\n');
}

export function buildWhatsAppRfqUrl(phoneNumber: string, formattedMessage: string): string {
  const digitsOnly = phoneNumber.replace(/\D/g, '');
  return `https://wa.me/${digitsOnly}?text=${encodeURIComponent(formattedMessage)}`;
}
