import React, { useState } from 'react';
import { Download, Globe, Menu, X } from 'lucide-react';
import { HagerLogo } from './HagerLogo';
import { HAGER_MEDIA, UI_COPY, type Language } from '../data/hagerData';

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
  onRequestQuote: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onToggleLang,
  onRequestQuote,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: '#about', label: UI_COPY.nav.about[lang] },
    { href: '#services', label: UI_COPY.nav.services[lang] },
    { href: '#projects', label: UI_COPY.nav.projects[lang] },
    { href: '#partners', label: UI_COPY.nav.partners[lang] },
    { href: '#contact', label: UI_COPY.nav.contact[lang] },
  ];

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/92 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[70px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Left: Brand Logo */}
        <a
          href="#top"
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0077B6] rounded-md shrink-0"
          aria-label="Hager Engineering Home"
        >
          <HagerLogo variant="dark" />
        </a>

        {/* Center: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#0B3C5D] transition-colors border-b-2 border-transparent hover:border-[#00A8E8]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Utility Controls & Primary Quote CTA */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#0B3C5D] hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            aria-label={lang === 'en' ? 'Switch language to Arabic' : 'Switch language to English'}
          >
            <Globe className="w-3.5 h-3.5 text-[#0077B6]" aria-hidden="true" />
            <span>{lang === 'en' ? 'EN / العربية' : 'العربية / EN'}</span>
          </button>

          <a
            href={HAGER_MEDIA.companyProfilePdf}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 border border-slate-200 hover:border-[#0077B6] hover:text-[#0B3C5D] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5 text-[#0077B6]" aria-hidden="true" />
            <span>{UI_COPY.nav.profileBtn[lang]}</span>
          </a>

          <button
            type="button"
            onClick={onRequestQuote}
            className="px-4 py-2 text-xs font-semibold text-white bg-[#0B3C5D] hover:bg-[#0077B6] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {UI_COPY.nav.quoteBtn[lang]}
          </button>
        </div>

        {/* Mobile Compact Actions */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            className="px-2.5 py-2 min-h-[40px] text-xs font-semibold text-[#0B3C5D] border border-slate-200 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
            aria-label={lang === 'en' ? 'Switch language to Arabic' : 'Switch language to English'}
          >
            {lang === 'en' ? 'العربية' : 'EN'}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#0B3C5D] hover:bg-slate-100 transition-colors cursor-pointer"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3 shadow-lg">
          <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0B3C5D] rounded-lg"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row gap-2">
            <a
              href={HAGER_MEDIA.companyProfilePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0B3C5D] border border-slate-200 rounded-lg"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>{UI_COPY.hero.profileLink[lang]}</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onRequestQuote();
              }}
              className="px-4 py-2.5 text-sm font-semibold text-white bg-[#0B3C5D] hover:bg-[#0077B6] rounded-lg cursor-pointer"
            >
              {UI_COPY.nav.quoteBtn[lang]}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
