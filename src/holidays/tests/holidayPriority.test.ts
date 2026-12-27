import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { computeHolidayResolutionScore } from '../config/holidayPriorities.ts';
import { evaluateHolidayState } from '../core/holidayEngine.ts';

describe('Holiday Conflict Resolution & Priority Hierarchy', () => {
  it('enforces the 6-tier deterministic priority order', () => {
    const explicitPreview = computeHolidayResolutionScore({
      isExplicitPreview: true,
      isSolemn: false,
      category: 'international-celebration',
      isExactAnchorDate: false,
      isCoreOfficialPublicDay: false,
      basePriority: 650,
      distanceFromAnchorDays: 3,
      registryIndex: 25,
    });

    const solemnExact = computeHolidayResolutionScore({
      isExplicitPreview: false,
      isSolemn: true,
      category: 'historical-commemoration',
      isExactAnchorDate: true,
      isCoreOfficialPublicDay: false,
      basePriority: 950,
      distanceFromAnchorDays: 0,
      registryIndex: 18,
    });

    const publicExact = computeHolidayResolutionScore({
      isExplicitPreview: false,
      isSolemn: false,
      category: 'public-holiday',
      isExactAnchorDate: true,
      isCoreOfficialPublicDay: true,
      basePriority: 930,
      distanceFromAnchorDays: 0,
      registryIndex: 20,
    });

    const festivalExact = computeHolidayResolutionScore({
      isExplicitPreview: false,
      isSolemn: false,
      category: 'international-celebration',
      isExactAnchorDate: true,
      isCoreOfficialPublicDay: false,
      basePriority: 650,
      distanceFromAnchorDays: 0,
      registryIndex: 3,
    });

    const extendedDecoration = computeHolidayResolutionScore({
      isExplicitPreview: false,
      isSolemn: false,
      category: 'public-holiday',
      isExactAnchorDate: false,
      isCoreOfficialPublicDay: false,
      basePriority: 940,
      distanceFromAnchorDays: -3,
      registryIndex: 2,
    });

    assert.ok(explicitPreview > solemnExact);
    assert.ok(solemnExact > publicExact);
    assert.ok(publicExact > festivalExact);
    assert.ok(festivalExact > extendedDecoration);
  });

  it('prioritizes an exact festival date over an overlapping extended decoration window', () => {
    // In 2026, Mùng 1 Tết Bính Ngọ is 2026-02-17, so pre-Tết decorations start 2026-02-11 (-6 days).
    // On 2026-02-14 (-3 days before Tết, outside statutory core days -1..+3), Valentine's exact date wins;
    // then on 2026-02-15 and 2026-02-17, Lunar New Year takes over!
    const feb13 = evaluateHolidayState({ previewIsoDate: '2026-02-13' });
    const feb14 = evaluateHolidayState({ previewIsoDate: '2026-02-14' });
    const feb15 = evaluateHolidayState({ previewIsoDate: '2026-02-15' });
    const feb17 = evaluateHolidayState({ previewIsoDate: '2026-02-17' });

    assert.equal(feb13.activeHoliday?.config.id, 'lunar-new-year');
    assert.equal(feb14.activeHoliday?.config.id, 'valentine');
    assert.equal(feb15.activeHoliday?.config.id, 'lunar-new-year');
    assert.equal(feb17.activeHoliday?.config.id, 'lunar-new-year');
  });

  it('cleanly transitions between adjacent public holidays April 30 and May 1', () => {
    const apr30 = evaluateHolidayState({ previewIsoDate: '2027-04-30' });
    const may01 = evaluateHolidayState({ previewIsoDate: '2027-05-01' });
    const may03 = evaluateHolidayState({ previewIsoDate: '2027-05-03' });
    const may04 = evaluateHolidayState({ previewIsoDate: '2027-05-04' });

    assert.equal(apr30.activeHoliday?.config.id, 'reunification-day');
    assert.equal(may01.activeHoliday?.config.id, 'labor-day');
    assert.equal(may03.activeHoliday?.config.id, 'labor-day');
    assert.equal(may04.activeHoliday, null);
  });
});
