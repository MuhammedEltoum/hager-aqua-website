import type { ProjectCategory, ProjectItem } from '../data/hagerData';

export type EstimatorSystemType =
  | 'drinking-water'
  | 'wastewater'
  | 'solar-pumping'
  | 'rehabilitation';

export type EstimatorWaterSource = 'river' | 'groundwater' | 'industrial';

export type EstimatorPowerSource = 'solar' | 'grid' | 'hybrid';

export interface EstimatorInput {
  systemType: EstimatorSystemType;
  waterSource: EstimatorWaterSource;
  capacityM3PerDay: number;
  powerSource: EstimatorPowerSource;
}

export interface EstimatorRecommendation {
  unitSeries: string;
  populationServed: number;
  recommendedPowerKw: number;
  treatmentStages: string[];
  storageTankSpec: string;
  powerSetupSpec: string;
  estimatedDeliveryWeeks: string;
  rfqSummaryText: string;
}

export function clampCapacity(value: number): number {
  if (!Number.isFinite(value)) return 300;
  return Math.min(30000, Math.max(300, Math.round(value)));
}

export function calculatePopulationServed(capacityM3PerDay: number, litersPerPersonDay = 50): number {
  const safeCapacity = clampCapacity(capacityM3PerDay);
  // 1 m³ = 1,000 liters. At 50 L/person/day, each m³ serves 20 residents.
  return Math.round((safeCapacity * 1000) / litersPerPersonDay);
}

export function generateSystemRecommendation(input: EstimatorInput): EstimatorRecommendation {
  const capacity = clampCapacity(input.capacityM3PerDay);
  const populationServed = calculatePopulationServed(capacity, 50);

  let unitSeries = 'AQUA SUDAN 30MS';
  let estimatedDeliveryWeeks = '8–10 weeks';

  if (input.systemType === 'drinking-water') {
    if (capacity <= 600) {
      unitSeries = 'AQUA SUDAN 60MS (Compact 8mm Steel)';
      estimatedDeliveryWeeks = '6–8 weeks';
    } else if (capacity <= 2000) {
      unitSeries = 'AQUA SUDAN 180MS (Modular High-Pressure Steel)';
      estimatedDeliveryWeeks = '8–12 weeks';
    } else if (capacity <= 8000) {
      unitSeries = 'AQUA SUDAN Multi-Train 300–800MS';
      estimatedDeliveryWeeks = '12–16 weeks';
    } else {
      unitSeries = 'AQUA MASTER Civil + Modular Hybrid Train';
      estimatedDeliveryWeeks = '16–22 weeks';
    }
  } else if (input.systemType === 'wastewater') {
    unitSeries =
      capacity <= 3000
        ? 'AQUA SUDAN Bio-Compact Effluent Unit (WHO Standard)'
        : 'AQUA MASTER Civil-Biological Industrial Effluent Complex';
    estimatedDeliveryWeeks = capacity <= 3000 ? '10–14 weeks' : '16–24 weeks';
  } else if (input.systemType === 'solar-pumping') {
    unitSeries =
      capacity <= 1500
        ? 'AQUA SOLAR Off-Grid PV Borehole & Water Yard Package'
        : 'AQUA SOLAR High-Head Multi-Array Pumping Station';
    estimatedDeliveryWeeks = '4–8 weeks';
  } else {
    unitSeries = 'AQUA SUDAN Turnkey Rehabilitation & Network Upgrade Kit';
    estimatedDeliveryWeeks = '6–12 weeks';
  }

  const treatmentStages: string[] = [];
  if (input.systemType === 'drinking-water') {
    if (input.waterSource === 'river') {
      treatmentStages.push(
        'Raw river intake & pontoon screens',
        'Coagulation, flocculation & lamella sedimentation',
        'Rapid sand filtration & automated backwash',
        'Chlorination & corrosion control',
      );
    } else if (input.waterSource === 'groundwater') {
      treatmentStages.push(
        'Hydrogeological borehole extraction',
        'Aeration & Iron / Manganese oxidation',
        'Arsenic & Fluoride media adsorption (where required)',
        'Residual chlorination & conductivity monitoring',
      );
    } else {
      treatmentStages.push(
        'Pre-sedimentation & suspended solids removal',
        'Multi-media pressure filtration',
        'Mineral balance & industrial polishing',
        'Automated chlorine / chemical dosing',
      );
    }
  } else if (input.systemType === 'wastewater') {
    treatmentStages.push(
      'Mechanical bar screening & grit removal',
      'Quiescent settling & biological aeration basins',
      'Clarification & dissolved mineral reduction',
      'Tertiary disinfection for WHO-compliant reuse/irrigation',
    );
  } else if (input.systemType === 'solar-pumping') {
    treatmentStages.push(
      'MPPT solar inverter & dry-run borehole protection',
      'High-efficiency DC/AC submersible pumping',
      'Inline chlorination & turbidity check',
      'Community tap-stand distribution manifold',
    );
  } else {
    treatmentStages.push(
      'Hydraulic & structural integrity audit',
      'Filter media replacement & steel anti-rust relining',
      'Pump, valve & electrical control panel overhaul',
      'Water quality lab calibration & operator retraining',
    );
  }

  const storageTankSpec =
    capacity <= 1500
      ? `Elevated Steel Storage Tank (EST) — ${Math.round(capacity * 0.25).toLocaleString('en-US')} m³ buffer`
      : capacity <= 6000
      ? `Surface (GST) + Elevated Steel Tank (EST) — ${Math.round(capacity * 0.3).toLocaleString('en-US')} m³ combined`
      : `Underground Reinforced Concrete Reservoir (UST) — ${Math.round(capacity * 0.35).toLocaleString('en-US')} m³ anti-rust lined`;

  // Approximate pumping & process electrical load (kW)
  const loadFactor = input.systemType === 'solar-pumping' ? 0.032 : 0.045;
  const recommendedPowerKw = Math.max(12, Math.round(capacity * loadFactor));

  let powerSetupSpec = '';
  if (input.powerSource === 'solar') {
    powerSetupSpec = `Off-Grid Solar PV Array (~${Math.round(recommendedPowerKw * 1.35)} kWp) with lithium/ionized buffer`;
  } else if (input.powerSource === 'grid') {
    powerSetupSpec = `3-Phase Utility Grid Tie-In (${recommendedPowerKw} kW) with surge & phase protection`;
  } else {
    powerSetupSpec = `Hybrid Solar PV (~${Math.round(recommendedPowerKw * 0.85)} kWp) + Low-Emission Diesel Backup (${recommendedPowerKw} kW)`;
  }

  const systemTypeLabel: Record<EstimatorSystemType, string> = {
    'drinking-water': 'Drinking Water Treatment (AQUA SUDAN)',
    wastewater: 'Wastewater Treatment',
    'solar-pumping': 'Solar Water Pumping',
    rehabilitation: 'Network / Water Yard Rehabilitation',
  };

  const waterSourceLabel: Record<EstimatorWaterSource, string> = {
    river: 'River / Surface Water',
    groundwater: 'Groundwater / Borehole',
    industrial: 'Industrial / Brackish',
  };

  const powerSourceLabel: Record<EstimatorPowerSource, string> = {
    solar: 'Off-Grid Solar PV',
    grid: 'Grid Power',
    hybrid: 'Hybrid Solar + Diesel Backup',
  };

  const rfqSummaryText = [
    `System Type: ${systemTypeLabel[input.systemType]} (${unitSeries})`,
    `Water Source: ${waterSourceLabel[input.waterSource]}`,
    `Daily Capacity: ${capacity.toLocaleString('en-US')} m³/day`,
    `Estimated Population Served: ~${populationServed.toLocaleString('en-US')} residents (at 50 L/day)`,
    `Power Source: ${powerSourceLabel[input.powerSource]} — ${powerSetupSpec}`,
    `Storage Architecture: ${storageTankSpec}`,
  ].join('\n');

  return {
    unitSeries,
    populationServed,
    recommendedPowerKw,
    treatmentStages,
    storageTankSpec,
    powerSetupSpec,
    estimatedDeliveryWeeks,
    rfqSummaryText,
  };
}

export function filterProjects(
  projects: ProjectItem[],
  category: 'All' | ProjectCategory,
  searchQuery: string,
): ProjectItem[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  return projects.filter((project) => {
    const matchesCategory = category === 'All' || project.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;

    const searchable = [
      project.title.en,
      project.title.ar,
      project.client,
      project.location.en,
      project.location.ar,
      project.achievement.en,
      project.year,
    ]
      .join(' ')
      .toLowerCase();

    return searchable.includes(normalizedQuery);
  });
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export interface RfqPayload {
  organization: string;
  contactName: string;
  email: string;
  phone: string;
  sector: string;
  scope: string;
}

export function validateRfqForm(payload: RfqPayload): Partial<Record<keyof RfqPayload, string>> {
  const errors: Partial<Record<keyof RfqPayload, string>> = {};
  if (!payload.organization.trim()) {
    errors.organization = 'Organization or agency name is required.';
  }
  if (!payload.contactName.trim()) {
    errors.contactName = 'Contact person name is required.';
  }
  if (!isValidEmail(payload.email)) {
    errors.email = 'Please enter a valid work email address.';
  }
  if (payload.phone.trim().length < 6) {
    errors.phone = 'Please provide a phone or WhatsApp number.';
  }
  if (payload.scope.trim().length < 10) {
    errors.scope = 'Please describe your required capacity or project scope.';
  }
  return errors;
}
