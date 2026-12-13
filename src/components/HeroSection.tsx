import React from 'react';
import { ArrowRight, Download, Maximize2, Minimize2, Play, X } from 'lucide-react';
import { HAGER_MEDIA, UI_COPY, type Language } from '../data/hagerData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  lang: Language;
  isVideoPlaying: boolean;
  isTheaterMode: boolean;
  onPlayVideo: () => void;
  onToggleTheater: () => void;
  onCloseVideo: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  isVideoPlaying,
  isTheaterMode,
  onPlayVideo,
  onToggleTheater,
  onCloseVideo,
}) => {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#0B3C5D] text-white"
    >
      {/* Dramatic High-Resolution Plant & Solar Background with Deep Navy Scrim */}
      <div className="absolute inset-0">
        <SafeImage
          src={HAGER_MEDIA.heroImage}
          alt="Hager Engineering industrial water treatment plant and solar PV array"
          className="w-full h-full object-cover object-center opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B3C5D]/95 via-[#0B3C5D]/88 to-[#072940]/95" />
        <div className="absolute inset-0 blueprint-grid-dark opacity-70" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div
          className={`grid gap-8 lg:gap-12 items-stretch ${
            isTheaterMode ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12'
          }`}
        >
          {/* Left Column: Executive Headline & Action CTAs */}
          <div
            className={`${
              isTheaterMode ? 'order-2 max-w-4xl' : 'lg:col-span-6 flex flex-col justify-center'
            }`}
          >
            <p className="text-xs sm:text-sm font-semibold tracking-wider text-[#00A8E8] mb-3">
              {UI_COPY.hero.eyebrow[lang]}
            </p>

            <h1
              className={`font-display text-3xl sm:text-4xl lg:text-[3.1rem] font-extrabold tracking-tight text-white text-balance max-w-2xl ${
                lang === 'ar' ? 'leading-[1.28]' : 'leading-[1.12]'
              }`}
            >
              {UI_COPY.hero.headline[lang]}
            </h1>

            <p className="mt-5 text-base sm:text-[17px] leading-relaxed text-slate-200 max-w-xl">
              {UI_COPY.hero.subheadline[lang]}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#0B3C5D] bg-white hover:bg-[#00A8E8] hover:text-white rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>{UI_COPY.hero.primaryCta[lang]}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onPlayVideo}
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-[#0077B6] hover:bg-[#00A8E8] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>{UI_COPY.hero.videoCta[lang]}</span>
              </button>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-300">
              <a
                href={HAGER_MEDIA.companyProfilePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white underline underline-offset-4 decoration-[#00A8E8]/60 hover:decoration-[#00A8E8] transition-colors"
              >
                <Download className="w-4 h-4 text-[#00A8E8]" aria-hidden="true" />
                <span>{UI_COPY.hero.profileLink[lang]}</span>
              </a>
              <span aria-hidden="true" className="hidden sm:inline text-slate-500">·</span>
              <span className="text-xs sm:text-sm text-slate-300">
                {lang === 'en'
                  ? 'Khartoum · Doha · Kampala · Since 1995'
                  : 'الخرطوم · الدوحة · كمبالا · منذ 1995'}
              </span>
            </div>
          </div>

          {/* Right Column: Prominent Above-the-Fold Company Film Cinema Player */}
          <div
            className={`${
              isTheaterMode ? 'order-1 w-full' : 'lg:col-span-6 flex flex-col justify-center'
            }`}
          >
            <div className="rounded-xl overflow-hidden border border-white/20 bg-[#062236] shadow-2xl">
              {/* Cinema Frame Top Bar */}
              <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-[#082C46] border-b border-white/10">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-xs font-semibold text-slate-200 truncate">
                    {UI_COPY.hero.videoBadge[lang]}
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={HAGER_MEDIA.youtubeWatchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden sm:inline-flex items-center px-2 py-1 text-[11px] font-medium text-[#00A8E8] hover:text-white hover:bg-white/10 rounded transition-colors"
                  >
                    YouTube ↗
                  </a>
                  <button
                    type="button"
                    onClick={onToggleTheater}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-200 hover:text-white hover:bg-white/10 rounded transition-colors cursor-pointer"
                    aria-label={isTheaterMode ? UI_COPY.hero.theaterExit[lang] : UI_COPY.hero.theaterEnter[lang]}
                  >
                    {isTheaterMode ? (
                      <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span className="hidden sm:inline">
                      {isTheaterMode ? UI_COPY.hero.theaterExit[lang] : UI_COPY.hero.theaterEnter[lang]}
                    </span>
                  </button>
                  {isVideoPlaying && (
                    <button
                      type="button"
                      onClick={onCloseVideo}
                      className="inline-flex items-center justify-center w-7 h-7 text-slate-300 hover:text-white hover:bg-white/10 rounded transition-colors cursor-pointer"
                      aria-label="Stop corporate video"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Video Canvas (16:9) */}
              <div className="relative aspect-video w-full bg-[#041826]">
                {isVideoPlaying ? (
                  <iframe
                    src={HAGER_MEDIA.youtubeEmbedUrl}
                    title="Hager Engineering Corporate Film — 2026 Presentation"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full border-0"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={onPlayVideo}
                    className="group relative w-full h-full block text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#00A8E8]"
                    aria-label="Play Hager Engineering 2026 Corporate Presentation Video"
                  >
                    <SafeImage
                      src={HAGER_MEDIA.heroImage}
                      alt="Hager Engineering Corporate Presentation Film Cover"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#061C2C]/85 via-[#0B3C5D]/40 to-transparent" />

                    {/* Center Pulsing Play Trigger */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                      <span className="relative flex items-center justify-center w-18 h-18 sm:w-20 sm:h-20 rounded-full bg-white text-[#0B3C5D] shadow-xl transition-transform duration-200 group-hover:scale-105">
                        <span
                          className="absolute inset-0 rounded-full border-2 border-[#00A8E8] animate-ping opacity-45"
                          aria-hidden="true"
                        />
                        <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-[#0B3C5D] translate-x-0.5" aria-hidden="true" />
                      </span>
                      <span className="mt-4 px-3.5 py-1.5 rounded-md bg-[#061C2C]/85 border border-white/20 text-xs sm:text-sm font-semibold text-white">
                        {UI_COPY.hero.videoBadge[lang]}
                      </span>
                    </div>

                    {/* Bottom Technical Caption */}
                    <div className="absolute bottom-3 inset-x-4 flex items-center justify-between text-xs text-slate-200">
                      <span>AQUA SUDAN · 300 – 30,000 m³/day</span>
                      <span className="font-mono text-[#00A8E8]">HD 16:9</span>
                    </div>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
