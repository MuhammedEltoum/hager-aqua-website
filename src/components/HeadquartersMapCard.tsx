import React from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
import { locationConfig, type Language } from '../data/hagerData';

interface HeadquartersMapCardProps {
  lang: Language;
}

export const HeadquartersMapCard: React.FC<HeadquartersMapCardProps> = ({ lang }) => {
  const formattedLat = `${locationConfig.lat.toFixed(4)}° N`;
  const formattedLng = `${locationConfig.lng.toFixed(4)}° E`;

  return (
    <div
      id="hq-location-map-card"
      className="rounded-xl bg-white border border-[#0B3C5D]/20 shadow-md overflow-hidden"
    >
      {/* Map Card Header Bar */}
      <div className="p-4 sm:p-5 bg-[#F8FAFC] border-b border-slate-200 space-y-3">
        <div className="flex items-start gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#0B3C5D] text-white flex items-center justify-center shrink-0 mt-0.5">
            <MapPin className="w-4 h-4 text-[#00A8E8]" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h4 className="font-display text-sm sm:text-base font-bold text-[#0B3C5D] leading-snug">
              {lang === 'en'
                ? 'Hager Engineering HQ — Khartoum, Amarat'
                : 'المقر الرئيسي لشركة هاجر الهندسية — الخرطوم، العمارات'}
            </h4>
            <p className="mt-0.5 text-xs text-slate-600">
              {lang === 'en'
                ? 'Sudan | Khartoum | Amarat | Street 33–35, Albaik Building, Apartment 4'
                : 'السودان | الخرطوم | العمارات | شارع 33–35، عمارة البيك، شقة رقم 4'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
          <span
            dir="ltr"
            className="inline-flex items-center px-2.5 py-1 rounded-md bg-white border border-slate-200 font-mono text-xs font-semibold text-[#0B3C5D]"
          >
            {formattedLat}, {formattedLng}
          </span>

          <a
            href={locationConfig.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B3C5D] hover:bg-[#0077B6] text-white text-xs font-semibold transition-colors"
          >
            <span>
              {lang === 'en' ? 'Open in Google Maps' : 'فتح في خرائط جوجل'}
            </span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Responsive Embedded Google Map */}
      <div className="p-2.5 bg-white">
        <iframe
          title={
            lang === 'en'
              ? 'Hager Engineering HQ Location Map — Khartoum, Amarat'
              : 'خريطة موقع المقر الرئيسي لشركة هاجر الهندسية — الخرطوم، العمارات'
          }
          src={locationConfig.embedUrl}
          width="100%"
          height="360px"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-[360px] rounded-xl border border-[#0B3C5D]/20 shadow-sm block bg-slate-100"
        />
      </div>
    </div>
  );
};
