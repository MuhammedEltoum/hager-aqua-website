/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { KpiStrip } from './components/KpiStrip';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { EstimatorSection } from './components/EstimatorSection';
import { PartnersSection } from './components/PartnersSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import type { Language, ProjectItem } from './data/hagerData';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [isTheaterMode, setIsTheaterMode] = useState(false);
  const [prefilledScope, setPrefilledScope] = useState('');
  const [prefilledSector, setPrefilledSector] = useState('');
  const [prefillTrigger, setPrefillTrigger] = useState(0);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const scrollToContact = () => {
    const target = document.getElementById('rfq-form-card') ?? document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  const handleRequestSimilarSpec = (project: ProjectItem) => {
    const clientLower = project.client.toLowerCase();
    let sector = 'Government / Water Utility';
    if (
      clientLower.includes('unicef') ||
      clientLower.includes('unhcr') ||
      clientLower.includes('wfp') ||
      clientLower.includes('charity') ||
      clientLower.includes('koica') ||
      clientLower.includes('alight')
    ) {
      sector = 'UN / NGO';
    } else if (
      clientLower.includes('sugar') ||
      clientLower.includes('cement') ||
      clientLower.includes('bapco') ||
      clientLower.includes('ethanol')
    ) {
      sector = 'Industrial / Factory';
    }

    setPrefilledScope(
      [
        `Reference Project: ${project.title.en}`,
        `Client: ${project.client}`,
        `Location: ${project.location.en}`,
        `Capacity / Achievement: ${project.achievement.en}`,
        'Request: Please provide a similar system engineering specification and quotation.',
      ].join('\n'),
    );
    setPrefilledSector(sector);
    setPrefillTrigger((c) => c + 1);
    scrollToContact();
  };

  const handleRequestServiceQuote = (serviceTitle: string) => {
    setPrefilledScope(
      `Service Inquiry: ${serviceTitle}\nPlease share technical scope requirements and quotation.`,
    );
    setPrefilledSector('Government / Water Utility');
    setPrefillTrigger((c) => c + 1);
    scrollToContact();
  };

  const handleExportEstimatorSpec = (specSummary: string, sectorHint: string) => {
    setPrefilledScope(specSummary);
    setPrefilledSector(sectorHint);
    setPrefillTrigger((c) => c + 1);
    scrollToContact();
  };

  return (
    <div dir={lang === 'ar' ? 'rtl' : 'ltr'} className="min-h-screen flex flex-col bg-white text-[#0F172A]">
      <Navbar
        lang={lang}
        onToggleLang={handleToggleLang}
        onRequestQuote={scrollToContact}
      />

      <main className="flex-1">
        <HeroSection
          lang={lang}
          isVideoPlaying={isVideoPlaying}
          isTheaterMode={isTheaterMode}
          onPlayVideo={() => setIsVideoPlaying(true)}
          onToggleTheater={() => {
            setIsTheaterMode((prev) => !prev);
            if (!isVideoPlaying) setIsVideoPlaying(true);
          }}
          onCloseVideo={() => {
            setIsVideoPlaying(false);
            setIsTheaterMode(false);
          }}
        />

        <KpiStrip lang={lang} />

        <AboutSection lang={lang} />

        <ServicesSection
          lang={lang}
          onRequestServiceQuote={handleRequestServiceQuote}
        />

        <ProjectsSection
          lang={lang}
          onRequestSimilarSpec={handleRequestSimilarSpec}
        />

        <EstimatorSection
          lang={lang}
          onExportSpecToRfq={handleExportEstimatorSpec}
        />

        <PartnersSection lang={lang} />

        <ContactSection
          lang={lang}
          prefilledScope={prefilledScope}
          prefilledSector={prefilledSector}
          prefillTrigger={prefillTrigger}
        />
      </main>

      <Footer lang={lang} onToggleLang={handleToggleLang} />
    </div>
  );
}
