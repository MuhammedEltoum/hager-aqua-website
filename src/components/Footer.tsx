import React from 'react';
import { Download, Globe } from 'lucide-react';
import { HagerLogo } from './HagerLogo';
import { CONTACT_CHANNELS, HAGER_MEDIA, UI_COPY, type Language } from '../data/hagerData';

interface FooterProps {
  lang: Language;
  onToggleLang: () => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onToggleLang }) => {
  return (
    <footer className="bg-[#0B3C5D] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/15">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <HagerLogo variant="light" showSubtext />
            <p className="text-sm leading-relaxed text-slate-300 max-w-md">
              {lang === 'en'
                ? 'Delivering integrated engineering solutions in drinking water treatment (AQUA SUDAN), wastewater management, solar pumping, and civil water infrastructure since 1995.'
                : 'تقديم الحلول الهندسية المتكاملة في معالجة مياه الشرب (أكوا السودان) والصرف الصحي والطاقة الشمسية والبنية التحتية منذ عام 1995.'}
            </p>
            <div className="text-xs text-slate-300 font-mono">
              {CONTACT_CHANNELS.email} · {CONTACT_CHANNELS.website}
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold tracking-wider text-[#00A8E8]">
              {lang === 'en' ? 'CORPORATE NAVIGATION' : 'روابط الشركة'}
            </h4>
            <ul className="space-y-2 text-sm text-slate-200">
              <li>
                <a href="#about" className="hover:text-[#00A8E8] transition-colors">
                  {UI_COPY.nav.about[lang]}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#00A8E8] transition-colors">
                  {UI_COPY.nav.services[lang]}
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-[#00A8E8] transition-colors">
                  {UI_COPY.nav.projects[lang]}
                </a>
              </li>
              <li>
                <a href="#partners" className="hover:text-[#00A8E8] transition-colors">
                  {UI_COPY.nav.partners[lang]}
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#00A8E8] transition-colors">
                  {UI_COPY.nav.contact[lang]}
                </a>
              </li>
            </ul>
          </div>

          {/* AQUA SUDAN Systems & Downloads */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-semibold tracking-wider text-[#00A8E8]">
              {lang === 'en' ? 'AQUA SUDAN SYSTEMS & DOSSIER' : 'أنظمة أكوا السودان والملف التعريفي'}
            </h4>
            <ul className="space-y-2 text-sm text-slate-200">
              <li>
                <a href="#services" className="hover:text-[#00A8E8] transition-colors">
                  {lang === 'en'
                    ? 'AQUA SUDAN Compact WTPs (300 – 30,000 m³/day)'
                    : 'محطات أكوا السودان المدمجة (300 – 30,000 م³/يوم)'}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#00A8E8] transition-colors">
                  {lang === 'en'
                    ? 'Solar PV Off-Grid Pumping Systems'
                    : 'أنظمة الضخ بالطاقة الشمسية'}
                </a>
              </li>
              <li>
                <a href="#estimator" className="hover:text-[#00A8E8] transition-colors">
                  {lang === 'en'
                    ? 'Quick Project & Capacity Estimator'
                    : 'مُقدِّر المشاريع والسعات'}
                </a>
              </li>
            </ul>

            <div className="pt-3 flex flex-wrap items-center gap-3">
              <a
                href={HAGER_MEDIA.companyProfilePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0077B6] hover:bg-[#00A8E8] text-white text-xs font-semibold transition-colors"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{UI_COPY.hero.profileLink[lang]}</span>
              </a>

              <button
                type="button"
                onClick={onToggleLang}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-white/20 hover:bg-white/10 text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5 text-[#00A8E8]" aria-hidden="true" />
                <span>{lang === 'en' ? 'EN / العربية' : 'العربية / EN'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Legal Line */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-300">
          <p>
            © 2026 Hager Engineering Co. Ltd. (AQUA SUDAN).{' '}
            {lang === 'en' ? 'All Rights Reserved.' : 'جميع الحقوق محفوظة.'}
          </p>
          <p className="text-slate-400">
            {lang === 'en'
              ? 'Khartoum · Doha · Kampala'
              : 'الخرطوم · الدوحة · كمبالا'}
          </p>
        </div>
      </div>
    </footer>
  );
};
