import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MIN_FORM_DWELL_MS,
  RFQ_RATE_LIMIT_WINDOW_MS,
  buildWhatsAppRfqUrl,
  checkBotSubmission,
  formatWhatsAppRfqMessage,
  isEmailRateLimited,
  normalizeEmail,
  pruneAndRecordEmail,
} from './rfqWhatsApp';

test('normalizeEmail trims whitespace and lowercases address', () => {
  assert.equal(normalizeEmail('  Procurement@UNICEF.org  '), 'procurement@unicef.org');
});

test('24-hour email rate limiter blocks duplicates within 86,400,000 ms and allows after expiry', () => {
  const t0 = 1_700_000_000_000;
  const store = pruneAndRecordEmail('  User@Agency.org ', {}, t0);

  assert.equal(isEmailRateLimited('user@agency.org', store, t0 + 1000), true);
  assert.equal(
    isEmailRateLimited('USER@AGENCY.ORG', store, t0 + RFQ_RATE_LIMIT_WINDOW_MS - 1),
    true,
  );
  assert.equal(
    isEmailRateLimited('user@agency.org', store, t0 + RFQ_RATE_LIMIT_WINDOW_MS),
    false,
  );
  assert.equal(isEmailRateLimited('other@agency.org', store, t0 + 1000), false);
});

test('bot protection detects filled honeypot and sub-3-second submissions', () => {
  const loadedAt = 10_000;
  assert.equal(checkBotSubmission('https://spam.example', loadedAt, loadedAt + 5000), 'honeypot');
  assert.equal(checkBotSubmission('', loadedAt, loadedAt + MIN_FORM_DWELL_MS - 1), 'too-fast');
  assert.equal(checkBotSubmission('', loadedAt, loadedAt + MIN_FORM_DWELL_MS), null);
});

test('formatWhatsAppRfqMessage and buildWhatsAppRfqUrl produce exact structured output', () => {
  const msg = formatWhatsAppRfqMessage({
    organization: 'Qatar Charity',
    contactName: 'Ahmed Ali',
    email: 'ahmed@qcharity.org',
    phone: '+974 5555 1234',
    sector: 'UN / NGO',
    scope: '3,000 m³/day compact WTP',
  });

  assert.ok(msg.startsWith('*NEW RFQ / TECHNICAL INQUIRY — HAGER ENGINEERING*'));
  assert.ok(msg.includes('*Organization:* Qatar Charity'));
  assert.ok(msg.includes('*Contact Person:* Ahmed Ali'));
  assert.ok(msg.includes('*Sector:* UN / NGO'));
  assert.ok(msg.includes('*Email:* ahmed@qcharity.org'));
  assert.ok(msg.includes('*Phone / WhatsApp:* +974 5555 1234'));
  assert.ok(msg.includes('*Technical Scope & Specifications:*\n3,000 m³/day compact WTP'));
  assert.ok(msg.endsWith('Sent via hager-aqua.com'));

  const url = buildWhatsAppRfqUrl('249919799831', msg);
  assert.ok(url.startsWith('https://wa.me/249919799831?text='));
  assert.equal(decodeURIComponent(url.split('?text=')[1]), msg);
});
