import React, { useMemo, useState } from 'react';
import { ArrowRight, Check, Droplets, Sliders, Sun, Users, Zap } from 'lucide-react';
import { UI_COPY, type Language } from '../data/hagerData';
import {
  generateSystemRecommendation,
  type EstimatorPowerSource,
  type EstimatorSystemType,
  type EstimatorWaterSource,
} from '../utils/estimator';

interface EstimatorSectionProps {
  lang: Language;
  onExportSpecToRfq: (specSummary: string, sectorHint: string) => void;
}

export const EstimatorSection: React.FC<EstimatorSectionProps> = ({
  lang,
  onExportSpecToRfq,
}) => {
  const [systemType, setSystemType] = useState<EstimatorSystemType>('drinking-water');
  const [waterSource, setWaterSource] = useState<EstimatorWaterSource>('river');
  const [capacity, setCapacity] = useState<number>(3000);
  const [powerSource, setPowerSource] = useState<EstimatorPowerSource>('solar');

  const recommendation = useMemo(
    () =>
      generateSystemRecommendation({
        systemType,
        waterSource,
        capacityM3PerDay: capacity,
        powerSource,
      }),
    [systemType, waterSource, capacity, powerSource],
  );

  const systemOptions: { id: EstimatorSystemType; labelEn: string; labelAr: string }[] = [
    {
      id: 'drinking-water',
      labelEn: 'Drinking Water Treatment (AQUA SUDAN)',
      labelAr: 'معالجة مياه الشرب (أكوا السودان)',
    },
    {
      id: 'wastewater',
      labelEn: 'Wastewater Treatment',
      labelAr: 'معالجة مياه الصرف الصحي',
    },
    {
      id: 'solar-pumping',
      labelEn: 'Solar Water Pumping',
      labelAr: 'الضخ بالطاقة الشمسية',
    },
    {
      id: 'rehabilitation',
      labelEn: 'Network / Water Yard Rehabilitation',
      labelAr: 'تأهيل الشبكات ومحطات المياه',
    },
  ];

  const sourceOptions: { id: EstimatorWaterSource; labelEn: string; labelAr: string }[] = [
    { id: 'river', labelEn: 'River / Surface Water', labelAr: 'مياه نهرية / سطحية' },
    { id: 'groundwater', labelEn: 'Groundwater / Borehole', labelAr: 'مياه جوفية / آبار' },
    { id: 'industrial', labelEn: 'Industrial / Brackish', labelAr: 'مياه صناعية / مالحة' },
  ];

  const powerOptions: { id: EstimatorPowerSource; labelEn: string; labelAr: string; isSolar?: boolean }[] = [
    { id: 'solar', labelEn: 'Off-Grid Solar PV', labelAr: 'طاقة شمسية خارج الشبكة', isSolar: true },
    { id: 'grid', labelEn: 'Grid Power', labelAr: 'كهرباء الشبكة العامة' },
    { id: 'hybrid', labelEn: 'Hybrid Solar + Diesel Backup', labelAr: 'هجين (شمسي + ديزل)', isSolar: true },
  ];

  return (
    <section
      id="estimator"
      className="py-16 sm:py-24 bg-[#F8FAFC] border-y border-slate-200 blueprint-grid"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#0077B6]">
            <Sliders className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{UI_COPY.estimator.kicker[lang]}</span>
          </div>
          <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold text-[#0B3C5D] tracking-tight text-balance">
            {UI_COPY.estimator.title[lang]}
          </h2>
          <p className="mt-2.5 text-base text-slate-600">
            {UI_COPY.estimator.subtitle[lang]}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Controls Panel */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
            {/* System Type */}
            <div>
              <div className="text-xs font-semibold tracking-wider text-[#0B3C5D] mb-3">
                {lang === 'en' ? '1. SYSTEM TYPE' : '1. نوع النظام'}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {systemOptions.map((opt) => {
                  const active = systemType === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSystemType(opt.id)}
                      aria-pressed={active}
                      className={`p-3 rounded-lg border text-start text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0B3C5D] text-white border-[#0B3C5D]'
                          : 'bg-[#F8FAFC] text-slate-700 border-slate-200 hover:border-[#0077B6]'
                      }`}
                    >
                      {lang === 'en' ? opt.labelEn : opt.labelAr}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Water Source */}
            <div>
              <div className="text-xs font-semibold tracking-wider text-[#0B3C5D] mb-3">
                {lang === 'en' ? '2. RAW WATER SOURCE' : '2. مصدر المياه'}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {sourceOptions.map((opt) => {
                  const active = waterSource === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setWaterSource(opt.id)}
                      aria-pressed={active}
                      className={`p-3 rounded-lg border text-center text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0077B6] text-white border-[#0077B6]'
                          : 'bg-[#F8FAFC] text-slate-700 border-slate-200 hover:border-[#0077B6]'
                      }`}
                    >
                      {lang === 'en' ? opt.labelEn : opt.labelAr}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Daily Capacity Slider */}
            <div className="p-4 sm:p-5 rounded-xl bg-[#F8FAFC] border border-slate-200">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                <label
                  htmlFor="capacity-slider"
                  className="text-xs font-semibold tracking-wider text-[#0B3C5D]"
                >
                  {lang === 'en' ? '3. DAILY CAPACITY' : '3. السعة اليومية المطلوبة'}
                </label>
                <span className="font-mono tabular-nums text-xl font-bold text-[#0077B6]">
                  {capacity.toLocaleString('en-US')} m³/day
                </span>
              </div>

              <input
                id="capacity-slider"
                type="range"
                min={300}
                max={30000}
                step={100}
                value={capacity}
                onChange={(e) => setCapacity(Number(e.target.value))}
                className="w-full accent-[#0077B6] cursor-pointer"
              />

              <div className="mt-2 flex items-center justify-between text-[11px] font-mono text-slate-500">
                <span>300 m³/day</span>
                <span>15,000 m³/day</span>
                <span>30,000 m³/day</span>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between gap-3 text-xs">
                <span className="inline-flex items-center gap-1.5 text-slate-600">
                  <Users className="w-4 h-4 text-[#0077B6]" aria-hidden="true" />
                  <span>
                    {lang === 'en'
                      ? 'Estimated population served (50 L/person/day):'
                      : 'التغطية السكانية التقديرية (50 لتر/فرد/يوم):'}
                  </span>
                </span>
                <span className="font-mono tabular-nums font-bold text-[#0B3C5D]">
                  {recommendation.populationServed.toLocaleString('en-US')}{' '}
                  {lang === 'en' ? 'residents' : 'نسمة'}
                </span>
              </div>
            </div>

            {/* Power Source */}
            <div>
              <div className="text-xs font-semibold tracking-wider text-[#0B3C5D] mb-3">
                {lang === 'en' ? '4. POWER ARCHITECTURE' : '4. مصدر الطاقة'}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {powerOptions.map((opt) => {
                  const active = powerSource === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPowerSource(opt.id)}
                      aria-pressed={active}
                      className={`p-3 rounded-lg border text-center text-xs font-semibold transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
                        active
                          ? opt.isSolar
                            ? 'bg-[#F59E0B] text-[#0F172A] border-[#F59E0B]'
                            : 'bg-[#0B3C5D] text-white border-[#0B3C5D]'
                          : 'bg-[#F8FAFC] text-slate-700 border-slate-200 hover:border-[#0077B6]'
                      }`}
                    >
                      {opt.isSolar ? (
                        <Sun className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      ) : (
                        <Zap className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      )}
                      <span>{lang === 'en' ? opt.labelEn : opt.labelAr}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Live Specification Summary */}
          <div className="lg:col-span-6 rounded-2xl bg-[#0B3C5D] text-white p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/15">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#00A8E8]">
                  <Droplets className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {lang === 'en'
                      ? 'RECOMMENDED AQUA SUDAN SPECIFICATION'
                      : 'المواصفة الهندسية المقترحة (أكوا السودان)'}
                  </span>
                </div>
                <span className="font-mono text-xs text-slate-300">
                  {recommendation.estimatedDeliveryWeeks}
                </span>
              </div>

              <div>
                <div className="text-xs text-slate-300">
                  {lang === 'en' ? 'Recommended System Series' : 'سلسلة النظام الموصى بها'}
                </div>
                <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-white">
                  {recommendation.unitSeries}
                </h3>
              </div>

              {/* Key Telemetry Outputs */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#072B44] border border-white/10">
                  <div className="text-xs text-slate-300">
                    {lang === 'en' ? 'Design Capacity' : 'السعة التصميمية'}
                  </div>
                  <div className="mt-1 font-mono tabular-nums text-lg font-bold text-[#00A8E8]">
                    {capacity.toLocaleString('en-US')} m³/day
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-[#072B44] border border-white/10">
                  <div className="text-xs text-slate-300">
                    {lang === 'en' ? 'Residents Served' : 'المستفيدون يومياً'}
                  </div>
                  <div className="mt-1 font-mono tabular-nums text-lg font-bold text-white">
                    {recommendation.populationServed.toLocaleString('en-US')}
                  </div>
                </div>
              </div>

              {/* Treatment Process Stages */}
              <div>
                <div className="text-xs font-semibold tracking-wider text-slate-300 mb-2.5">
                  {lang === 'en' ? 'CONFIGURED TREATMENT STAGES' : 'مراحل المعالجة المضمنة'}
                </div>
                <ul className="space-y-2">
                  {recommendation.treatmentStages.map((stage) => (
                    <li key={stage} className="flex items-start gap-2 text-sm text-slate-100">
                      <Check className="w-4 h-4 text-[#00A8E8] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{stage}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Storage & Power Specs */}
              <div className="space-y-3 pt-2 border-t border-white/15 text-sm">
                <div>
                  <span className="text-xs font-semibold text-slate-300 block">
                    {lang === 'en' ? 'Storage Tank Architecture:' : 'نظام خزانات التخزين:'}
                  </span>
                  <span className="text-white font-medium">{recommendation.storageTankSpec}</span>
                </div>
                <div>
                  <span className="text-xs font-semibold text-slate-300 block">
                    {lang === 'en' ? 'Power & Energy Setup:' : 'تجهيز الطاقة الكهربائية:'}
                  </span>
                  <span
                    className={`font-medium ${
                      powerSource !== 'grid' ? 'text-[#F59E0B]' : 'text-white'
                    }`}
                  >
                    {recommendation.powerSetupSpec}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-white/15">
              <button
                type="button"
                onClick={() =>
                  onExportSpecToRfq(
                    recommendation.rfqSummaryText,
                    systemType === 'solar-pumping'
                      ? 'UN / NGO'
                      : systemType === 'wastewater'
                      ? 'Industrial / Factory'
                      : 'Government / Water Utility',
                  )
                }
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#00A8E8] hover:bg-[#0092CA] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>
                  {lang === 'en'
                    ? 'Send This Specification for a Quote'
                    : 'إرسال هذه المواصفة لطلب عرض سعر'}
                </span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
