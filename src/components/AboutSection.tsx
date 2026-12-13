import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import {
  Building2,
  CheckCircle2,
  Download,
  Loader2,
  Mail,
  MapPin,
  Quote,
  Send,
  User,
  X,
} from 'lucide-react';
import {
  EMAILJS_CONFIG,
  FOUNDER_MESSAGE,
  HAGER_MEDIA,
  REGIONAL_OFFICES,
  TEAM_MEMBERS,
  UI_COPY,
  type Language,
  type TeamMember,
} from '../data/hagerData';
import { isValidEmail } from '../utils/estimator';
import { SafeImage } from './SafeImage';

interface AboutSectionProps {
  lang: Language;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ lang }) => {
  const [profileEmail, setProfileEmail] = useState('');
  const [profileEmailError, setProfileEmailError] = useState('');
  const [isSendingProfile, setIsSendingProfile] = useState(false);
  const [profileSentSuccess, setProfileSentSuccess] = useState(false);
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  const handleDispatchProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = profileEmail.trim();

    if (!isValidEmail(trimmedEmail)) {
      setProfileSentSuccess(false);
      setProfileEmailError(
        lang === 'en'
          ? 'Please enter a valid organization or work email address.'
          : 'يرجى إدخال بريد إلكتروني صحيح.',
      );
      return;
    }

    setProfileEmailError('');
    setProfileSentSuccess(false);
    setIsSendingProfile(true);

    try {
      await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        {
          to_email: trimmedEmail,
          pdf_link: HAGER_MEDIA.companyProfilePdf,
        },
        EMAILJS_CONFIG.publicKey,
      );
      setProfileEmail('');
      setProfileSentSuccess(true);
    } catch {
      setProfileEmailError(
        lang === 'en'
          ? 'Unable to send the email right now. Please try again or use the direct Download 2026 Profile (PDF) button above.'
          : 'تعذر إرسال البريد الإلكتروني حالياً. يرجى المحاولة مرة أخرى أو استخدام زر تحميل الملف أعلاه مباشرة.',
      );
    } finally {
      setIsSendingProfile(false);
    }
  };

  return (
    <section id="about" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
        {/* Top Row: Heritage, 2030 Vision & 2026 Profile Dispatch Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Heritage & 2030 Vision */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#0077B6]">
                {UI_COPY.about.kicker[lang]}
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold text-[#0B3C5D] tracking-tight text-balance">
                {UI_COPY.about.title[lang]}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {lang === 'en'
                  ? 'Founded in 1995, Hager Engineering Co. Ltd. (AQUA SUDAN) designs, fabricates, and commissions compact modular steel and full civil water treatment systems (300 m³/day to 30,000 m³/day), WHO-compliant wastewater facilities, and off-grid solar water pumping infrastructure across Africa and the Gulf.'
                  : 'منذ تأسيسها عام 1995، تتخصص شركة هاجر للأعمال الهندسية المحدودة (أكوا السودان) في تصميم وتصنيع وتركيب محطات معالجة المياه المدمجة والمدنية (من 300 إلى 30,000 م³/يوم)، ومحطات معالجة الصرف الصحي، وأنظمة الضخ بالطاقة الشمسية خارج الشبكة.'}
              </p>
            </div>

            {/* Regional Offices Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {REGIONAL_OFFICES.map((office) => (
                <div
                  key={office.id}
                  className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200/80"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#0077B6]">
                    <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{office.city[lang]}</span>
                  </div>
                  <div className="mt-1.5 text-sm font-semibold text-[#0F172A]">
                    {office.country[lang]}
                  </div>
                  <div className="mt-1 text-xs text-slate-500">
                    {office.role[lang]}
                  </div>
                </div>
              ))}
            </div>

            {/* 2030 Strategic Vision */}
            <div className="p-6 sm:p-8 rounded-xl bg-[#F8FAFC] border border-slate-200 blueprint-grid">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#0B3C5D]">
                  {UI_COPY.about.visionTitle[lang]}
                </h3>
                <span className="font-mono text-xs font-semibold text-[#0077B6]">
                  {lang === 'en' ? 'Target: 10M Residents by 2030' : 'الهدف: 10 ملايين نسمة بحلول 2030'}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-slate-600">
                <div className="bg-white p-4 rounded-lg border border-slate-200/80">
                  <div className="font-semibold text-[#0F172A] mb-1">
                    {lang === 'en' ? 'Potable Water Scale' : 'توسيع المياه النقية'}
                  </div>
                  <p className="text-xs leading-relaxed">
                    {lang === 'en'
                      ? 'Expanding municipal & rural compact plants toward serving 10 million residents sustainably.'
                      : 'توسيع خطوط التصنيع والمحطات المدمجة لتغطية احتياجات 10 ملايين مواطن.'}
                  </p>
                </div>
                <div className="bg-white p-4 rounded-lg border border-slate-200/80">
                  <div className="font-semibold text-[#0F172A] mb-1">
                    {lang === 'en' ? 'Saline Desalination' : 'تحلية المياه المالحة'}
                  </div>
                  <p className="text-xs leading-relaxed">
                    {lang === 'en'
                      ? 'Deploying advanced brackish and seawater desalination technologies to counter water scarcity.'
                      : 'تبني تقنيات تحلية المياه لمواجهة ندرة المياه وضمان الأمن المائي.'}
                  </p>
                </div>
                <div className="bg-white p-4 rounded-lg border border-slate-200/80">
                  <div className="font-semibold text-[#0F172A] mb-1">
                    {lang === 'en' ? 'Renewable Integration' : 'التحول للطاقة المتجددة'}
                  </div>
                  <p className="text-xs leading-relaxed">
                    {lang === 'en'
                      ? 'Shifting water treatment & pumping to primary solar energy for zero-emission resilience.'
                      : 'الاعتماد على الطاقة الشمسية كمصدر أساسي لحماية البيئة وخفض التكاليف.'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: 2026 Company Profile Download & Email Dispatch Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#0B3C5D] text-white p-6 sm:p-8 border border-[#0B3C5D]">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-semibold tracking-wider text-[#00A8E8]">
                  {lang === 'en' ? 'INSTITUTIONAL DOSSIER' : 'الملف التعريفي المؤسسي'}
                </span>
                <span className="font-mono text-xs text-slate-300">PDF · 2026 Edition</span>
              </div>

              <h3 className="mt-3 font-display text-2xl font-bold text-white">
                {UI_COPY.about.profileTitle[lang]}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
                {lang === 'en'
                  ? 'Download the full 30-page Hager Engineering technical portfolio covering AQUA SUDAN specifications, wastewater processes, solar systems, and project annexes.'
                  : 'حمّل الملف التعريفي الكامل لشركة هاجر (30 صفحة) شامل مواصفات محطات أكوا السودان ومعالجة الصرف الصحي والطاقة الشمسية وسجل المشاريع.'}
              </p>

              <div className="mt-6">
                <a
                  href={HAGER_MEDIA.companyProfilePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#00A8E8] hover:bg-[#0092CA] text-white text-sm font-semibold transition-colors"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>{UI_COPY.hero.profileLink[lang]}</span>
                </a>
              </div>

              <div className="my-6 border-t border-white/15" />

              {/* Email Dispatch Form */}
              <form onSubmit={handleDispatchProfile} noValidate className="space-y-3">
                <label
                  htmlFor="profile-dispatch-email"
                  className="block text-xs font-semibold text-slate-200"
                >
                  {lang === 'en'
                    ? 'Or receive a direct download link in your inbox:'
                    : 'أو أرسل نسخة الملف إلى بريدك الإلكتروني:'}
                </label>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <div className="relative flex-1">
                    <Mail
                      className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="profile-dispatch-email"
                      type="email"
                      value={profileEmail}
                      disabled={isSendingProfile}
                      onChange={(e) => {
                        setProfileEmail(e.target.value);
                        if (profileEmailError) setProfileEmailError('');
                        if (profileSentSuccess) setProfileSentSuccess(false);
                      }}
                      placeholder={lang === 'en' ? 'name@organization.org' : 'name@organization.org'}
                      className="w-full ps-9 pe-3 py-2.5 rounded-lg bg-[#072B44] border border-white/20 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#00A8E8] disabled:opacity-60"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSendingProfile}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-white text-[#0B3C5D] hover:bg-slate-100 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSendingProfile ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                        <span>{lang === 'en' ? 'Sending...' : 'جاري الإرسال...'}</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>
                          {lang === 'en' ? 'Send 2026 Profile to My Email' : 'إرسال لبريدي'}
                        </span>
                      </>
                    )}
                  </button>
                </div>

                {profileEmailError && (
                  <p role="alert" className="text-xs text-amber-300 font-medium">
                    {profileEmailError}
                  </p>
                )}

                {profileSentSuccess && !profileEmailError && (
                  <div
                    role="status"
                    className="flex items-start gap-2 p-3 rounded-lg bg-emerald-500/15 border border-emerald-400/30 text-xs text-emerald-100"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      تم إرسال ملف الشركة إلى بريدك الإلكتروني بنجاح / The 2026 Company Profile has been sent to your email.
                    </span>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>

        {/* Founder / Chairman's Message */}
        <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0077B6]">
                <Quote className="w-4 h-4" aria-hidden="true" />
                <span>{UI_COPY.about.founderTitle[lang]}</span>
              </div>
              <blockquote className="font-display text-xl sm:text-2xl font-bold text-[#0B3C5D] leading-snug">
                {FOUNDER_MESSAGE.motto[lang]}
              </blockquote>
              <div className="pt-2 flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-slate-200 bg-white shrink-0">
                  <SafeImage
                    src={HAGER_MEDIA.alhadiPortrait}
                    alt={FOUNDER_MESSAGE.author[lang]}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#0F172A]">
                    {FOUNDER_MESSAGE.author[lang]}
                  </div>
                  <div className="text-xs text-slate-600">
                    {FOUNDER_MESSAGE.title[lang]}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8">
              <p className="text-base leading-relaxed text-slate-700">
                {FOUNDER_MESSAGE.body[lang]}
              </p>
            </div>
          </div>
        </div>

        {/* Leadership & Team Directory */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0B3C5D]">
                {UI_COPY.about.teamTitle[lang]}
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                {UI_COPY.about.teamSubtitle[lang]}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TEAM_MEMBERS.map((member) => (
              <button
                key={member.id}
                type="button"
                onClick={() => setSelectedMember(member)}
                className={`group text-start rounded-xl border p-5 transition-colors cursor-pointer flex flex-col justify-between ${
                  member.isFeatured
                    ? 'bg-[#F8FAFC] border-[#0077B6]/40 hover:border-[#0077B6]'
                    : 'bg-white border-slate-200 hover:border-[#0077B6]'
                }`}
              >
                <div>
                  <div className="aspect-[4/3] w-full rounded-lg overflow-hidden bg-slate-100 border border-slate-200/70 mb-4 flex items-center justify-center">
                    {member.photoUrl ? (
                      <SafeImage
                        src={member.photoUrl}
                        alt={`${member.name.en} — ${member.role.en}`}
                        className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-slate-400 p-4">
                        <div className="w-16 h-16 rounded-full bg-slate-200/80 flex items-center justify-center mb-2">
                          <User className="w-8 h-8 text-slate-400" aria-hidden="true" />
                        </div>
                        <span className="text-[11px] font-medium text-slate-400">
                          {lang === 'en' ? 'Portrait slot ready' : 'مساحة الصورة'}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="text-xs font-medium text-[#0077B6]">
                    {member.department[lang]}
                  </div>
                  <h4 className="mt-1 font-display text-lg font-bold text-[#0F172A] group-hover:text-[#0077B6] transition-colors">
                    {member.name[lang]}
                  </h4>
                  <p className="text-sm font-medium text-slate-600">
                    {member.role[lang]}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span>
                    {member.bio
                      ? lang === 'en'
                        ? 'Executive profile'
                        : 'الملف التنفيذي'
                      : lang === 'en'
                      ? 'Bio coming soon'
                      : 'السيرة الذاتية قريباً'}
                  </span>
                  <span className="font-semibold text-[#0B3C5D] group-hover:text-[#0077B6]">
                    {lang === 'en' ? 'Open profile →' : 'عرض الملف ←'}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Individual Team Member Profile Modal / Drawer */}
      {selectedMember && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#061C2C]/70 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="team-modal-title"
          onClick={() => setSelectedMember(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 bg-[#0B3C5D] text-white">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#00A8E8]">
                <Building2 className="w-4 h-4" aria-hidden="true" />
                <span>{selectedMember.department[lang]}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedMember(null)}
                className="p-1.5 rounded-lg text-slate-200 hover:text-white hover:bg-white/10 cursor-pointer"
                aria-label="Close team profile"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-center">
                <div className="w-24 h-24 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 shrink-0 flex items-center justify-center">
                  {selectedMember.photoUrl ? (
                    <SafeImage
                      src={selectedMember.photoUrl}
                      alt={selectedMember.name[lang]}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <User className="w-10 h-10 text-slate-400" aria-hidden="true" />
                  )}
                </div>
                <div>
                  <h4
                    id="team-modal-title"
                    className="font-display text-2xl font-bold text-[#0B3C5D]"
                  >
                    {selectedMember.name[lang]}
                  </h4>
                  <p className="text-base font-medium text-[#0077B6]">
                    {selectedMember.role[lang]}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {selectedMember.office[lang]}
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-xl bg-[#F8FAFC] border border-slate-200">
                {selectedMember.bio ? (
                  <p className="text-sm leading-relaxed text-slate-700">
                    {selectedMember.bio[lang]}
                  </p>
                ) : (
                  <div className="space-y-2 text-sm text-slate-500">
                    <p className="font-semibold text-[#0F172A]">
                      {lang === 'en'
                        ? 'Profile Record Ready for Biography'
                        : 'صفحة الملف الشخصي جاهزة للإضافة'}
                    </p>
                    <p className="text-xs leading-relaxed">
                      {lang === 'en'
                        ? `Bio coming soon. This dedicated profile slot for ${selectedMember.name.en} (${selectedMember.role.en}) is configured in src/data/hagerData.ts to display their portrait and bilingual EN/AR biography.`
                        : `السيرة الذاتية قريباً. تم تجهيز هذا الملف الشخصي لإضافة الصورة والسيرة الذاتية المعتمدة باللغتين العربية والإنجليزية.`}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedMember(null)}
                  className="px-4 py-2 rounded-lg bg-[#0B3C5D] hover:bg-[#0077B6] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  {lang === 'en' ? 'Close' : 'إغلاق'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
