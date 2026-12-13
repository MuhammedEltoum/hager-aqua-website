import React from 'react';
import { HAGER_KPIS, UI_COPY, type Language } from '../data/hagerData';

interface KpiStripProps {
  lang: Language;
}

export const KpiStrip: React.FC<KpiStripProps> = ({ lang }) => {
  return (
    <section
      aria-labelledby="kpi-heading"
      className="bg-[#F8FAFC] border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h2
              id="kpi-heading"
              className="font-display text-xl sm:text-2xl font-bold text-[#0B3C5D]"
            >
              {UI_COPY.kpi.title[lang]}
            </h2>
            <p className="mt-1 text-sm text-slate-600 max-w-2xl">
              {UI_COPY.kpi.subtitle[lang]}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HAGER_KPIS.map((kpi) => {
            const isSolar = kpi.id === 'solar';
            return (
              <div
                key={kpi.id}
                className="bg-white border border-slate-200/90 rounded-xl p-6 flex flex-col justify-between"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span
                    dir="ltr"
                    className={`font-display font-mono tabular-nums text-3xl sm:text-4xl font-bold tracking-tight ${
                      isSolar ? 'text-[#D97706]' : 'text-[#0077B6]'
                    }`}
                  >
                    {kpi.value}
                  </span>
                  {isSolar && (
                    <span className="text-[11px] font-semibold text-[#B45309] bg-[#F59E0B]/15 px-2 py-0.5 rounded">
                      {lang === 'en' ? 'Solar Energy' : 'طاقة شمسية'}
                    </span>
                  )}
                </div>
                <div className="mt-3">
                  <div className="text-sm font-semibold text-[#0F172A]">
                    {kpi.label[lang]}
                  </div>
                  <div className="mt-1 text-xs text-slate-500">
                    {kpi.detail[lang]}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
