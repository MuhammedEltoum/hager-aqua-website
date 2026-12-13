import React from 'react';
import { Building2, Factory, Globe2 } from 'lucide-react';
import { PARTNER_CATEGORIES, UI_COPY, type Language } from '../data/hagerData';

interface PartnersSectionProps {
  lang: Language;
}

export const PartnersSection: React.FC<PartnersSectionProps> = ({ lang }) => {
  const categoryIcons: Record<string, React.ReactNode> = {
    humanitarian: <Globe2 className="w-5 h-5 text-[#0077B6]" aria-hidden="true" />,
    government: <Building2 className="w-5 h-5 text-[#0077B6]" aria-hidden="true" />,
    industrial: <Factory className="w-5 h-5 text-[#0077B6]" aria-hidden="true" />,
  };

  return (
    <section id="partners" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-semibold tracking-wider text-[#0077B6]">
            {UI_COPY.partners.kicker[lang]}
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold text-[#0B3C5D] tracking-tight">
            {UI_COPY.partners.title[lang]}
          </h2>
          <p className="mt-2.5 text-base text-slate-600">
            {lang === 'en'
              ? 'Trusted for three decades by United Nations agencies, international humanitarian donors, state water corporations, and industrial leaders.'
              : 'شراكة ممتدة لثلاثة عقود مع وكالات الأمم المتحدة والمنظمات الإنسانية الدولية وهيئات المياه الحكومية وكبرى الشركات الصناعية.'}
          </p>
        </div>

        <div className="space-y-10">
          {PARTNER_CATEGORIES.map((category) => (
            <div
              key={category.id}
              className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-6 sm:p-8"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-6 border-b border-slate-200/80">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-lg bg-white border border-slate-200 shrink-0">
                    {categoryIcons[category.id]}
                  </div>
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#0B3C5D]">
                      {category.title[lang]}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 max-w-2xl">
                      {category.description[lang]}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs font-semibold text-[#0077B6] shrink-0">
                  {category.partners.length}{' '}
                  {lang === 'en' ? 'Verified Organizations' : 'جهات معتمدة'}
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {category.partners.map((partner) => (
                  <div
                    key={partner.name}
                    className="bg-white rounded-xl border border-slate-200/90 p-4 flex flex-col justify-between"
                  >
                    <div className="font-display text-sm sm:text-base font-bold text-[#0F172A]">
                      {partner.name}
                    </div>
                    {partner.sectorTag && (
                      <div className="mt-2 text-xs text-slate-500">
                        {partner.sectorTag}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
