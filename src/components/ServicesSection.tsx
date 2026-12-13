import React, { useState } from 'react';
import { Check, ShieldCheck, Sun } from 'lucide-react';
import {
  EXECUTION_PHASES,
  SERVICES,
  UI_COPY,
  WARRANTY_GUARANTEES,
  type Language,
} from '../data/hagerData';
import { SafeImage } from './SafeImage';

interface ServicesSectionProps {
  lang: Language;
  onRequestServiceQuote: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  lang,
  onRequestServiceQuote,
}) => {
  const [activeServiceId, setActiveServiceId] = useState<string>(SERVICES[0].id);

  const activeService =
    SERVICES.find((service) => service.id === activeServiceId) ?? SERVICES[0];

  return (
    <section id="services" className="py-16 sm:py-24 bg-[#F8FAFC] border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wider text-[#0077B6]">
            {UI_COPY.services.kicker[lang]}
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold text-[#0B3C5D] tracking-tight text-balance">
            {UI_COPY.services.title[lang]}
          </h2>
        </div>

        {/* Interactive Tabbed Engineering Services */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Tab Selector List */}
          <div
            role="tablist"
            aria-label={UI_COPY.services.title[lang]}
            className="lg:col-span-5 flex flex-col gap-2.5"
          >
            {SERVICES.map((service) => {
              const isActive = service.id === activeService.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveServiceId(service.id)}
                  className={`text-start p-4 sm:p-5 rounded-xl border transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#0B3C5D] text-white border-[#0B3C5D]'
                      : 'bg-white text-[#0F172A] border-slate-200 hover:border-[#0077B6]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-mono">
                    <span className={isActive ? 'text-[#00A8E8]' : 'text-[#0077B6]'}>
                      {service.number}
                    </span>
                    {service.isSolar && (
                      <span
                        className={`inline-flex items-center gap-1 font-sans text-[11px] font-semibold px-2 py-0.5 rounded ${
                          isActive
                            ? 'bg-[#F59E0B] text-[#0F172A]'
                            : 'bg-[#F59E0B]/15 text-[#B45309]'
                        }`}
                      >
                        <Sun className="w-3 h-3" aria-hidden="true" />
                        <span>{lang === 'en' ? 'Solar Energy' : 'طاقة شمسية'}</span>
                      </span>
                    )}
                  </div>
                  <div className="mt-1.5 font-display text-base font-bold leading-snug">
                    {service.title[lang]}
                  </div>
                  <div
                    className={`mt-1 text-xs ${
                      isActive ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {service.subtitle[lang]}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Active Service Technical Detail Card */}
          <div
            role="tabpanel"
            className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 overflow-hidden"
          >
            <div className="relative aspect-[16/9] w-full bg-slate-900">
              <SafeImage
                src={activeService.image}
                alt={activeService.imageAlt}
                fallbackTitle={activeService.title[lang]}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061C2C]/85 via-transparent to-transparent" />
              <div className="absolute bottom-4 inset-x-5 flex flex-wrap items-center justify-between gap-2 text-white">
                <span className="font-mono text-xs text-[#00A8E8] bg-[#061C2C]/80 px-2.5 py-1 rounded">
                  {activeService.capacityTag?.[lang]}
                </span>
                <span className="text-xs text-slate-200 font-medium">
                  AQUA SUDAN Engineering Spec · {activeService.number}
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0B3C5D]">
                  {activeService.title[lang]}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-600">
                  {activeService.summary[lang]}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-slate-100">
                <div>
                  <h4 className="text-xs font-semibold tracking-wider text-[#0077B6] mb-3">
                    {lang === 'en' ? 'TECHNICAL PROCESSES' : 'العمليات التقنية'}
                  </h4>
                  <ul className="space-y-2.5">
                    {activeService.technicalHighlights[lang].map((point) => (
                      <li key={point} className="flex items-start gap-2 text-sm text-slate-700">
                        <Check
                          className="w-4 h-4 text-[#0077B6] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold tracking-wider text-[#0B3C5D] mb-3">
                    {lang === 'en' ? 'KEY DELIVERABLES' : 'مخرجات التنفيذ'}
                  </h4>
                  <ul className="space-y-2.5">
                    {activeService.deliverables[lang].map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                        <Check
                          className="w-4 h-4 text-[#00A8E8] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-slate-500">
                  {lang === 'en'
                    ? 'Available for humanitarian, municipal & industrial tenders'
                    : 'متاح للمناقصات الإنسانية والحكومية والصناعية'}
                </span>
                <button
                  type="button"
                  onClick={() => onRequestServiceQuote(activeService.title.en)}
                  className="px-4 py-2.5 rounded-lg bg-[#0B3C5D] hover:bg-[#0077B6] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  {lang === 'en' ? 'Scope This Service in RFQ' : 'اطلب تسعيراً لهذه الخدمة'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Phase Project Execution Strip */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0B3C5D]">
              {UI_COPY.services.phasesTitle[lang]}
            </h3>
            <span className="text-xs font-medium text-slate-500">
              {lang === 'en'
                ? 'Managing Client-Based Elucidations & Turnkey QA'
                : 'إدارة المشاريع وضمان الجودة من التقييم حتى التسليم'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {EXECUTION_PHASES.map((phase) => (
              <div
                key={phase.step}
                className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="font-mono text-sm font-bold text-[#0077B6]">
                    {phase.step}.
                  </div>
                  <h4 className="mt-1.5 font-display text-lg font-bold text-[#0B3C5D]">
                    {phase.title[lang]}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {phase.summary[lang]}
                  </p>
                </div>
                <ul className="mt-4 pt-4 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                  {phase.points[lang].map((pt) => (
                    <li key={pt} className="leading-relaxed">
                      • {pt}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Quality & Warranty Guarantees */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
          <div className="flex items-center gap-2.5 mb-6">
            <ShieldCheck className="w-5 h-5 text-[#0077B6]" aria-hidden="true" />
            <h3 className="font-display text-lg sm:text-xl font-bold text-[#0B3C5D]">
              {UI_COPY.services.warrantyTitle[lang]}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WARRANTY_GUARANTEES.map((warranty) => (
              <div
                key={warranty.en}
                className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200/80"
              >
                <div className="text-sm font-bold text-[#0F172A]">
                  {warranty[lang]}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {warranty.detail[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
