import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculatePopulationServed,
  clampCapacity,
  filterProjects,
  generateSystemRecommendation,
  isValidEmail,
  validateRfqForm,
} from './estimator';
import { PROJECTS } from '../data/hagerData';

test('clampCapacity bounds values between 300 and 30000 m3/day', () => {
  assert.equal(clampCapacity(50), 300);
  assert.equal(clampCapacity(45000), 30000);
  assert.equal(clampCapacity(1500), 1500);
});

test('calculatePopulationServed computes 50L/person/day accurately', () => {
  assert.equal(calculatePopulationServed(5000, 50), 100000);
  assert.equal(calculatePopulationServed(300, 50), 6000);
});

test('generateSystemRecommendation returns expected AQUA SUDAN series and specs', () => {
  const rec = generateSystemRecommendation({
    systemType: 'drinking-water',
    waterSource: 'river',
    capacityM3PerDay: 1800,
    powerSource: 'solar',
  });
  assert.match(rec.unitSeries, /180MS/);
  assert.equal(rec.populationServed, 36000);
  assert.ok(rec.treatmentStages.length >= 4);
  assert.match(rec.powerSetupSpec, /Solar PV/);
  assert.match(rec.rfqSummaryText, /System Type:/);
  assert.match(rec.rfqSummaryText, /Water Source: River \/ Surface Water/);
  assert.match(rec.rfqSummaryText, /Daily Capacity: 1,800 m³\/day/);
  assert.match(rec.rfqSummaryText, /Estimated Population Served: ~36,000/);
  assert.match(rec.rfqSummaryText, /Power Source: Off-Grid Solar PV/);
});

test('filterProjects filters by category and search query across 12 projects', () => {
  assert.equal(PROJECTS.length, 12);
  assert.equal(filterProjects(PROJECTS, 'All', '').length, 12);
  assert.equal(filterProjects(PROJECTS, 'Solar Energy', '').length, 1);
  assert.equal(filterProjects(PROJECTS, 'Rehabilitation', '').length, 2);
  const unicefMatches = filterProjects(PROJECTS, 'All', 'unicef');
  assert.equal(unicefMatches.length, 2);
  const lagosMatches = filterProjects(PROJECTS, 'Water Treatment', 'Dangote');
  assert.equal(lagosMatches.length, 1);
  assert.equal(lagosMatches[0].id, 'apapa-lagos-wtp');
});

test('email and RFQ form validation catch invalid fields and accept valid payloads', () => {
  assert.equal(isValidEmail('procurement@unicef.org'), true);
  assert.equal(isValidEmail('invalid-email'), false);

  const invalidErrors = validateRfqForm({
    organization: '',
    contactName: 'Hajar',
    email: 'bad',
    phone: '123',
    sector: 'NGO',
    scope: 'short',
  });
  assert.ok(invalidErrors.organization);
  assert.ok(invalidErrors.email);
  assert.ok(invalidErrors.phone);
  assert.ok(invalidErrors.scope);

  const validErrors = validateRfqForm({
    organization: 'Qatar Charity',
    contactName: 'Engineering Procurement',
    email: 'projects@qcharity.org',
    phone: '+974 4492 0000',
    sector: 'NGO / Humanitarian',
    scope: '3,000 m3/day compact water treatment plant with elevated steel tank.',
  });
  assert.deepEqual(validErrors, {});
});
