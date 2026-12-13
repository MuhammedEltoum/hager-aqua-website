import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import {
  CONTACT_CHANNELS,
  REGIONAL_OFFICES,
  UI_COPY,
  whatsappConfig,
  type Language,
} from '../data/hagerData';
import { validateRfqForm, type RfqPayload } from '../utils/estimator';
import {
  buildWhatsAppRfqUrl,
  checkBotSubmission,
  formatWhatsAppRfqMessage,
  isEmailRateLimited,
  pruneAndRecordEmail,
  readRateLimitStore,
  writeRateLimitStore,
} from '../utils/rfqWhatsApp';
import { HeadquartersMapCard } from './HeadquartersMapCard';

interface ContactSectionProps {
  lang: Language;
  prefilledScope: string;
  prefilledSector: string;
  prefillTrigger: number;
}

interface SubmittedWhatsAppState {
  record: RfqPayload;
  formattedMessage: string;
  whatsappUrl: string;
}

const SECTOR_OPTIONS = [
  {
    value: 'UN / NGO',
    en: 'UN / NGO',
    ar: 'الأمم المتحدة / المنظمات غير الحكومية',
  },
  {
    value: 'Government / Water Utility',
    en: 'Government / Water Utility',
    ar: 'جهة حكومية / هيئة مياه',
  },
  {
    value: 'Industrial / Factory',
    en: 'Industrial / Factory',
    ar: 'قطاع صناعي / مصانع',
  },
  {
    value: 'Commercial / Private',
    en: 'Commercial / Private',
    ar: 'تجاري / قطاع خاص',
  },
];

export const ContactSection: React.FC<ContactSectionProps> = ({
  lang,
  prefilledScope,
  prefilledSector,
  prefillTrigger,
}) => {
  const [form, setForm] = useState<RfqPayload>({
    organization: '',
    contactName: '',
    email: '',
    phone: '',
    sector: 'UN / NGO',
    scope: '',
  });
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Partial<Record<keyof RfqPayload, string>>>({});
  const [rateLimitBlocked, setRateLimitBlocked] = useState(false);
  const [dwellWarning, setDwellWarning] = useState(false);
  const [isHighlighted, setIsHighlighted] = useState(false);
  const [specsLoadedNotice, setSpecsLoadedNotice] = useState(false);
  const [submittedState, setSubmittedState] = useState<SubmittedWhatsAppState | null>(null);
  const [copiedText, setCopiedText] = useState(false);

  const formLoadedAtRef = useRef<number>(Date.now());

  useEffect(() => {
    if (prefillTrigger > 0 && prefilledScope) {
      setForm((prev) => ({
        ...prev,
        scope: prefilledScope,
        sector: prefilledSector || prev.sector,
      }));
      setSubmittedState(null);
      setRateLimitBlocked(false);
      setDwellWarning(false);
      setErrors((prev) => ({ ...prev, scope: undefined }));
      setIsHighlighted(true);
      setSpecsLoadedNotice(true);

      const timer = window.setTimeout(() => {
        setIsHighlighted(false);
      }, 2400);

      return () => window.clearTimeout(timer);
    }
  }, [prefillTrigger, prefilledScope, prefilledSector]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Silent bot honeypot check
    if (honeypot.trim().length > 0) {
      return;
    }

    // 2. Standard field validation
    const validation = validateRfqForm(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      setRateLimitBlocked(false);
      setDwellWarning(false);
      return;
    }
    setErrors({});

    // 3. Enforce 1 request per email per 24 hours via localStorage
    const now = Date.now();
    const store = readRateLimitStore(typeof window !== 'undefined' ? window.localStorage : undefined);
    if (isEmailRateLimited(form.email, store, now)) {
      setRateLimitBlocked(true);
      setDwellWarning(false);
      return;
    }
    setRateLimitBlocked(false);

    // 4. Require at least 3 seconds between form load and submission
    const botCheck = checkBotSubmission(honeypot, formLoadedAtRef.current, now);
    if (botCheck === 'too-fast') {
      setDwellWarning(true);
      return;
    }
    setDwellWarning(false);

    // 5. Record timestamp, format WhatsApp message, and open WhatsApp
    const updatedStore = pruneAndRecordEmail(form.email, store, now);
    writeRateLimitStore(typeof window !== 'undefined' ? window.localStorage : undefined, updatedStore);

    const formattedMessage = formatWhatsAppRfqMessage(form);
    const whatsappUrl = buildWhatsAppRfqUrl(whatsappConfig.rfqPhoneNumber, formattedMessage);

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    setCopiedText(false);
    setSubmittedState({
      record: { ...form },
      formattedMessage,
      whatsappUrl,
    });
  };

  const handleCopyRfq = async () => {
    if (!submittedState) return;
    try {
      await navigator.clipboard.writeText(submittedState.formattedMessage);
      setCopiedText(true);
      window.setTimeout(() => setCopiedText(false), 2500);
    } catch {
      // Fallback copy via temporary textarea if clipboard permission is restricted
      const area = document.createElement('textarea');
      area.value = submittedState.formattedMessage;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
      setCopiedText(true);
      window.setTimeout(() => setCopiedText(false), 2500);
    }
  };

  const handleResetForm = () => {
    setSubmittedState(null);
    setRateLimitBlocked(false);
    setDwellWarning(false);
    setSpecsLoadedNotice(false);
    setCopiedText(false);
    formLoadedAtRef.current = Date.now();
  };

  const updateField = (field: keyof RfqPayload, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (field === 'email' && rateLimitBlocked) {
      setRateLimitBlocked(false);
    }
    if (dwellWarning) {
      setDwellWarning(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 bg-[#F8FAFC] border-t border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-semibold tracking-wider text-[#0077B6]">
            {UI_COPY.contact.kicker[lang]}
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold text-[#0B3C5D] tracking-tight">
            {UI_COPY.contact.title[lang]}
          </h2>
          <p className="mt-2.5 text-base text-slate-600">
            {lang === 'en'
              ? 'Submit project specifications, tender invitations, or engineering consultations directly to our Khartoum, Doha, and Kampala engineering desks.'
              : 'أرسل مواصفات المشروع أو دعوات المناقصات أو طلبات الاستشارات الهندسية مباشرة إلى مكاتبنا في الخرطوم والدوحة وكمبالا.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Regional Offices & Direct Contact Channels */}
          <div className="lg:col-span-5 space-y-6">
            {/* Direct Channels Card */}
            <div className="rounded-2xl bg-[#0B3C5D] text-white p-6 sm:p-7 space-y-5">
              <div>
                <div className="text-xs font-semibold tracking-wider text-[#00A8E8]">
                  {lang === 'en' ? 'DIRECT ENGINEERING DESK' : 'مكتب الهندسة المباشر'}
                </div>
                <h3 className="mt-1 font-display text-xl font-bold">
                  {lang === 'en' ? 'Official RFQ & Tender Channels' : 'قنوات التواصل الرسمية'}
                </h3>
              </div>

              <div className="space-y-3 text-sm">
                <a
                  href={`mailto:${CONTACT_CHANNELS.email}`}
                  className="flex items-center gap-3 p-3 rounded-lg bg-[#072B44] border border-white/10 hover:border-[#00A8E8] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#00A8E8] shrink-0" aria-hidden="true" />
                  <div>
                    <div className="text-[11px] text-slate-300">
                      {lang === 'en' ? 'Official Email' : 'البريد الإلكتروني الرسمي'}
                    </div>
                    <div className="font-mono font-semibold text-white">
                      {CONTACT_CHANNELS.email}
                    </div>
                  </div>
                </a>

                <div className="flex items-center gap-3 p-3 rounded-lg bg-[#072B44] border border-white/10">
                  <Globe className="w-4 h-4 text-[#00A8E8] shrink-0" aria-hidden="true" />
                  <div>
                    <div className="text-[11px] text-slate-300">
                      {lang === 'en' ? 'Corporate Portal' : 'الموقع الإلكتروني'}
                    </div>
                    <div className="font-mono font-semibold text-white">
                      {CONTACT_CHANNELS.website}
                    </div>
                  </div>
                </div>
              </div>

              {/* Phone & WhatsApp Quick-Chat Buttons */}
              <div className="pt-2 space-y-2.5">
                <div className="text-xs font-semibold text-slate-300">
                  {lang === 'en' ? 'Phone & WhatsApp Quick-Chat' : 'الاتصال المباشر وواتساب'}
                </div>
                {CONTACT_CHANNELS.phones.map((phone) => (
                  <div
                    key={phone.tel}
                    className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-lg bg-[#072B44] border border-white/10"
                  >
                    <a
                      href={`tel:${phone.tel}`}
                      className="inline-flex items-center gap-2 font-mono text-sm font-semibold text-white hover:text-[#00A8E8]"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#00A8E8]" aria-hidden="true" />
                      <span dir="ltr">{phone.display}</span>
                    </a>
                    <a
                      href={`https://wa.me/${phone.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0077B6] hover:bg-[#00A8E8] text-white text-xs font-semibold transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* 3 Regional Office Cards + Khartoum HQ Interactive Map */}
            <div className="space-y-3">
              {REGIONAL_OFFICES.map((office) => (
                <React.Fragment key={office.id}>
                  <div className="p-5 rounded-xl bg-white border border-slate-200">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 font-display font-bold text-[#0B3C5D]">
                        <MapPin className="w-4 h-4 text-[#0077B6] shrink-0" aria-hidden="true" />
                        <span>{office.country[lang]}</span>
                      </div>
                      <span className="text-xs font-semibold text-[#0077B6]">
                        {office.city[lang]}
                      </span>
                    </div>
                    <div className="mt-1 text-xs font-medium text-slate-500">
                      {office.role[lang]}
                    </div>
                    <p className="mt-2 text-sm text-slate-700">{office.address[lang]}</p>
                  </div>
                  {office.id === 'sudan' && <HeadquartersMapCard lang={lang} />}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive RFQ / Tender Submission Form (WhatsApp Delivery) */}
          <div
            id="rfq-form-card"
            data-highlighted={isHighlighted ? 'true' : 'false'}
            className={`lg:col-span-7 lg:sticky lg:top-24 bg-white rounded-2xl border p-6 sm:p-8 scroll-mt-24 transition-all duration-300 ${
              isHighlighted
                ? 'border-[#00A8E8] ring-2 ring-[#00A8E8]/35 rfq-highlight-pulse'
                : 'border-slate-200'
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0B3C5D]">
                  {lang === 'en'
                    ? 'Request for Quotation (RFQ) & Tender Form'
                    : 'نموذج طلب عرض سعر وتقديم المناقصات'}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  {lang === 'en'
                    ? `Specifications are formatted and sent directly via WhatsApp to ${whatsappConfig.recipientLabel}.`
                    : 'تُجهَّز المواصفات وتُرسل مباشرة عبر واتساب إلى مكتب طلبات عروض الأسعار.'}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-md">
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{lang === 'en' ? 'WhatsApp Direct' : 'إرسال عبر واتساب'}</span>
              </span>
            </div>

            {specsLoadedNotice && !submittedState && (
              <div
                role="status"
                className="mt-4 flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-[#00A8E8]/10 border border-[#00A8E8]/30 text-xs font-medium text-[#0B3C5D]"
              >
                <CheckCircle2 className="w-4 h-4 text-[#0077B6] shrink-0" aria-hidden="true" />
                <span>
                  {lang === 'en'
                    ? 'System specifications loaded below. Complete your contact details and send via WhatsApp.'
                    : 'تم تحميل المواصفات الفنية أدناه. أكمل بيانات التواصل واضغط لإرسال الطلب عبر واتساب.'}
                </span>
              </div>
            )}

            {submittedState ? (
              <div
                role="status"
                className="mt-6 p-6 rounded-xl bg-emerald-50 border border-emerald-200 space-y-4"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h4 className="font-display text-lg font-bold text-emerald-950">
                      {lang === 'en'
                        ? 'WhatsApp Quotation Request Ready'
                        : 'طلب عرض السعر جاهز في واتساب'}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-emerald-900">
                      Your quotation request has been prepared and opened in WhatsApp. Please press Send in WhatsApp to complete delivery. / تم تجهيز طلب عرض السعر وفتحه في واتساب. يرجى الضغط على إرسال لإتمام الطلب.
                    </p>
                  </div>
                </div>

                <pre className="p-4 rounded-lg bg-white border border-emerald-200/80 text-xs text-slate-700 whitespace-pre-wrap font-mono leading-relaxed overflow-x-auto" dir="ltr">
                  {submittedState.formattedMessage}
                </pre>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={submittedState.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {lang === 'en' ? 'Open WhatsApp Again' : 'فتح واتساب مرة أخرى'}
                    </span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyRfq}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0B3C5D] hover:bg-[#0077B6] text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    {copiedText ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-300" aria-hidden="true" />
                        <span>{lang === 'en' ? 'Copied RFQ Text' : 'تم نسخ النص'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>
                          {lang === 'en' ? 'Copy Formatted RFQ Text' : 'نسخ نص الطلب المنسق'}
                        </span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="px-4 py-2.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:text-[#0B3C5D] cursor-pointer"
                  >
                    {lang === 'en' ? 'Submit Another Inquiry' : 'إرسال طلب جديد'}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5 relative">
                {/* Hidden CSS Honeypot Field for Bot Prevention (RTL-safe) */}
                <div
                  aria-hidden="true"
                  className="sr-only pointer-events-none"
                >
                  <label htmlFor="company_website_url">Company Website URL</label>
                  <input
                    id="company_website_url"
                    name="company_website_url"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                {rateLimitBlocked && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 p-4 rounded-xl bg-amber-50 border border-amber-300 text-amber-950"
                  >
                    <AlertTriangle
                      className="w-5 h-5 text-amber-600 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="space-y-1 text-xs sm:text-sm leading-relaxed">
                      <p className="font-semibold">
                        Security Notice: Only one quotation request per email address is permitted every 24 hours. Please try again after 24 hours.
                      </p>
                      <p className="font-medium text-amber-900" dir="rtl">
                        تنبيه أمني: يُسمح بطلب عرض سعر واحد فقط لكل بريد إلكتروني كل 24 ساعة. يرجى المحاولة مرة أخرى بعد مرور 24 ساعة.
                      </p>
                    </div>
                  </div>
                )}

                {dwellWarning && !rateLimitBlocked && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 p-3.5 rounded-lg bg-amber-50 border border-amber-300 text-xs text-amber-950"
                  >
                    <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      {lang === 'en'
                        ? 'Please wait a couple of seconds and review your specification before sending.'
                        : 'يرجى الانتظار بضع ثوانٍ ومراجعة المواصفات قبل الإرسال.'}
                    </span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="rfq-organization"
                      className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                    >
                      {lang === 'en' ? 'Organization / Company Name *' : 'اسم المنظمة / الشركة *'}
                    </label>
                    <input
                      id="rfq-organization"
                      type="text"
                      value={form.organization}
                      onChange={(e) => updateField('organization', e.target.value)}
                      placeholder={lang === 'en' ? 'e.g., UNICEF / Water Corp' : 'مثال: اليونيسف / هيئة المياه'}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8FAFC] border border-slate-200 text-sm text-[#0F172A] focus:outline-none focus:border-[#0077B6]"
                    />
                    {errors.organization && (
                      <p role="alert" className="mt-1 text-xs text-red-600">
                        {errors.organization}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="rfq-contact-name"
                      className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                    >
                      {lang === 'en' ? 'Contact Person *' : 'اسم المسؤول *'}
                    </label>
                    <input
                      id="rfq-contact-name"
                      type="text"
                      value={form.contactName}
                      onChange={(e) => updateField('contactName', e.target.value)}
                      placeholder={lang === 'en' ? 'Full name & title' : 'الاسم الكامل والمسمى الوظيفي'}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8FAFC] border border-slate-200 text-sm text-[#0F172A] focus:outline-none focus:border-[#0077B6]"
                    />
                    {errors.contactName && (
                      <p role="alert" className="mt-1 text-xs text-red-600">
                        {errors.contactName}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="rfq-email"
                      className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                    >
                      {lang === 'en' ? 'Email Address *' : 'البريد الإلكتروني *'}
                    </label>
                    <input
                      id="rfq-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="name@organization.org"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8FAFC] border border-slate-200 text-sm text-[#0F172A] focus:outline-none focus:border-[#0077B6]"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1 text-xs text-red-600">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="rfq-phone"
                      className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                    >
                      {lang === 'en' ? 'Phone / WhatsApp Number *' : 'رقم الهاتف / واتساب *'}
                    </label>
                    <input
                      id="rfq-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      placeholder="+249 ..."
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8FAFC] border border-slate-200 text-sm text-[#0F172A] focus:outline-none focus:border-[#0077B6]"
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1 text-xs text-red-600">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="rfq-sector"
                    className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                  >
                    {lang === 'en' ? 'Sector' : 'القطاع'}
                  </label>
                  <select
                    id="rfq-sector"
                    value={form.sector}
                    onChange={(e) => updateField('sector', e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8FAFC] border border-slate-200 text-sm text-[#0F172A] focus:outline-none focus:border-[#0077B6]"
                  >
                    {SECTOR_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {lang === 'en' ? opt.en : opt.ar}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="rfq-scope"
                    className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                  >
                    {lang === 'en'
                      ? 'Project Scope / Technical Specification *'
                      : 'نطاق المشروع / المواصفات الفنية *'}
                  </label>
                  <textarea
                    id="rfq-scope"
                    rows={5}
                    value={form.scope}
                    onChange={(e) => updateField('scope', e.target.value)}
                    placeholder={
                      lang === 'en'
                        ? 'Specify required daily capacity (m³/day), water source, location, or attach Estimator configuration...'
                        : 'حدد السعة اليومية المطلوبة (م³/يوم)، مصدر المياه، والموقع...'
                    }
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8FAFC] border border-slate-200 text-sm text-[#0F172A] focus:outline-none focus:border-[#0077B6]"
                  />
                  {errors.scope && (
                    <p role="alert" className="mt-1 text-xs text-red-600">
                      {errors.scope}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#0077B6]" aria-hidden="true" />
                    <span>
                      {lang === 'en'
                        ? 'Protected: 1 RFQ per email / 24h · Sent via WhatsApp'
                        : 'محمي: طلب واحد لكل بريد كل 24 ساعة · إرسال عبر واتساب'}
                    </span>
                  </span>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0B3C5D] hover:bg-[#0077B6] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {lang === 'en' ? 'Send RFQ via WhatsApp' : 'إرسال طلب العرض عبر واتساب'}
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
