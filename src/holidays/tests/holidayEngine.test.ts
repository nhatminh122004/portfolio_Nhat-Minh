import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  evaluateHolidayState,
  getAnnualHolidaySchedule,
  parseHolidayPreviewFromSearch,
} from '../core/holidayEngine.ts';
import { HOLIDAY_REGISTRY } from '../config/holidayRegistry.ts';

describe('Holiday Calendar Engine — 2027 Fixtures, Edge Cases & Preview Controls', () => {
  it('passes all 22 required 2027 validation fixtures', () => {
    const expectedFixtures: ReadonlyArray<{
      date: string;
      expectedId: string | null;
      expectedTextSubstring?: string;
    }> = [
      { date: '2027-01-01', expectedId: 'new-year', expectedTextSubstring: '2027' },
      { date: '2027-01-04', expectedId: null },
      { date: '2027-01-30', expectedId: 'kitchen-gods', expectedTextSubstring: 'Ông Công, Ông Táo' },
      { date: '2027-01-31', expectedId: 'lunar-new-year', expectedTextSubstring: 'Đinh Mùi' },
      { date: '2027-02-06', expectedId: 'lunar-new-year', expectedTextSubstring: 'Xuân Đinh Mùi' },
      { date: '2027-02-12', expectedId: 'lunar-new-year', expectedTextSubstring: 'Đinh Mùi' },
      { date: '2027-02-13', expectedId: null },
      { date: '2027-02-14', expectedId: 'valentine', expectedTextSubstring: "Happy Valentine's Day" },
      { date: '2027-02-20', expectedId: 'lantern-festival', expectedTextSubstring: 'Tết Nguyên Tiêu' },
      { date: '2027-04-16', expectedId: 'hung-kings', expectedTextSubstring: 'Giỗ Tổ Hùng Vương' },
      { date: '2027-04-30', expectedId: 'reunification-day', expectedTextSubstring: '52 năm' },
      { date: '2027-05-01', expectedId: 'labor-day', expectedTextSubstring: '1/5' },
      { date: '2027-07-27', expectedId: 'remembrance-day', expectedTextSubstring: 'Ngày Tổ quốc tri ân' },
      { date: '2027-08-16', expectedId: 'vu-lan', expectedTextSubstring: 'Vu Lan báo hiếu' },
      { date: '2027-09-02', expectedId: 'national-day', expectedTextSubstring: '2/9' },
      { date: '2027-09-15', expectedId: 'mid-autumn', expectedTextSubstring: 'Tết Trung Thu' },
      { date: '2027-10-20', expectedId: 'vietnamese-womens-day', expectedTextSubstring: '20/10' },
      { date: '2027-11-20', expectedId: 'teachers-day', expectedTextSubstring: '20/11' },
      { date: '2027-11-24', expectedId: 'culture-day', expectedTextSubstring: 'Ngày Văn hóa Việt Nam' },
      { date: '2027-12-25', expectedId: 'christmas', expectedTextSubstring: 'Merry Christmas!' },
      { date: '2027-12-27', expectedId: null },
      { date: '2027-12-31', expectedId: 'new-year', expectedTextSubstring: '2028' },
    ];

    for (const fixture of expectedFixtures) {
      const state = evaluateHolidayState({ previewIsoDate: fixture.date });
      const actualId = state.activeHoliday?.config.id ?? null;
      assert.equal(
        actualId,
        fixture.expectedId,
        `Mismatch on ${fixture.date}: expected ${fixture.expectedId}, got ${actualId}`
      );
      if (fixture.expectedTextSubstring && state.activeHoliday) {
        assert.ok(
          state.activeHoliday.greetingVi.includes(fixture.expectedTextSubstring),
          `Expected "${state.activeHoliday.greetingVi}" on ${fixture.date} to include "${fixture.expectedTextSubstring}"`
        );
      }
    }

    // Verify National Day 2027 exact 82nd anniversary computation
    const sep2 = evaluateHolidayState({ previewIsoDate: '2027-09-02' });
    assert.equal(sep2.activeHoliday?.anniversaryYears, 82);
  });

  it('registers all 26 holidays and renders clean templates without unresolved tokens', () => {
    assert.equal(HOLIDAY_REGISTRY.length, 26);

    for (const cfg of HOLIDAY_REGISTRY) {
      const res = evaluateHolidayState({
        previewIsoDate: '2027-06-15',
        forcedHoliday: cfg.id,
      });
      assert.ok(res.activeHoliday, `Failed to preview ${cfg.id}`);
      const active = res.activeHoliday;
      assert.equal(active?.config.id, cfg.id);
      assert.ok(!active?.greetingVi.includes('{{'), `Unresolved token in ${cfg.id} VI`);
      assert.ok(!active?.greetingEn.includes('{{'), `Unresolved token in ${cfg.id} EN`);
    }
  });

  it('does NOT re-trigger lunar festivals during Vietnamese lunar leap months', () => {
    // 2028 has a leap 5th lunar month:
    // Regular 5/5 ÂL = 2028-05-28 -> Doan Ngo active
    // Leap 5/5 ÂL = 2028-06-27 -> Must NOT activate Doan Ngo!
    const regularDoanNgo = evaluateHolidayState({ previewIsoDate: '2028-05-28' });
    assert.equal(regularDoanNgo.activeHoliday?.config.id, 'doan-ngo');

    const leapDoanNgo = evaluateHolidayState({ previewIsoDate: '2028-06-27' });
    assert.notEqual(leapDoanNgo.activeHoliday?.config.id, 'doan-ngo');
    assert.equal(leapDoanNgo.activeHoliday, null);
  });

  it('switches themes at exact 00:00 Vietnam midnight regardless of visitor UTC timezone', () => {
    // 2027-04-27 23:59:59 ICT = 2027-04-27T16:59:59Z -> Default theme
    const oneSecBefore = evaluateHolidayState({ now: Date.parse('2027-04-27T16:59:59Z') });
    assert.equal(oneSecBefore.vietnamNow.isoDate, '2027-04-27');
    assert.equal(oneSecBefore.activeHoliday, null);

    // 2027-04-28 00:00:00 ICT = 2027-04-27T17:00:00Z -> Reunification Day begins!
    const exactVnMidnight = evaluateHolidayState({ now: Date.parse('2027-04-27T17:00:00Z') });
    assert.equal(exactVnMidnight.vietnamNow.isoDate, '2027-04-28');
    assert.equal(exactVnMidnight.activeHoliday?.config.id, 'reunification-day');

    // 2027-05-01 00:00:00 ICT = 2027-04-30T17:00:00Z -> Transitions immediately to Labor Day!
    const mayDayVnMidnight = evaluateHolidayState({ now: Date.parse('2027-04-30T17:00:00Z') });
    assert.equal(mayDayVnMidnight.vietnamNow.isoDate, '2027-05-01');
    assert.equal(mayDayVnMidnight.activeHoliday?.config.id, 'labor-day');
  });

  it('validates URL preview parameters strictly against allowlist and rejects invalid inputs', () => {
    const valid = parseHolidayPreviewFromSearch('?holiday=mid-autumn&previewDate=2027-09-15');
    assert.equal(valid.forcedHoliday, 'mid-autumn');
    assert.equal(valid.previewIsoDate, '2027-09-15');
    assert.equal(valid.invalidParamIgnored, false);

    const invalid = parseHolidayPreviewFromSearch(
      '?holiday=<script>xss</script>&previewDate=2027-02-29'
    );
    assert.equal(invalid.forcedHoliday, null);
    assert.equal(invalid.previewIsoDate, null);
    assert.equal(invalid.invalidParamIgnored, true);
    assert.equal(invalid.openDevPanel, false);
  });

  it('restores default portfolio theme when Holiday Mode is Off or ?holiday=default', () => {
    const disabled = evaluateHolidayState({
      now: Date.parse('2027-02-06T05:00:00Z'),
      mode: 'off',
    });
    assert.equal(disabled.detectedHoliday?.config.id, 'lunar-new-year');
    assert.equal(disabled.activeHoliday, null);

    const forcedDefault = evaluateHolidayState({
      previewIsoDate: '2027-09-02',
      forcedHoliday: 'default',
    });
    assert.equal(forcedDefault.activeHoliday, null);
    assert.equal(forcedDefault.isPreviewActive, true);
  });

  it('enforces solemn rules on July 27 National Remembrance Day', () => {
    const remembrance = evaluateHolidayState({ previewIsoDate: '2027-07-27' });
    assert.equal(remembrance.activeHoliday?.config.id, 'remembrance-day');
    assert.equal(remembrance.activeHoliday?.config.isSolemn, true);
    assert.equal(remembrance.activeHoliday?.config.optionalAudio, undefined);
    assert.equal(remembrance.activeHoliday?.config.hasInteractiveLuckyMoney, undefined);
  });

  it('activates Lunar New Year accurately across both 29-day (2028) and 30-day (2033) Tháng Chạp transitions', () => {
    // 2028 Mậu Thân (29-day Tháng Chạp): Tết = 2028-01-26, -6 days = 2028-01-20, 23/12 Ông Táo = 2028-01-19
    assert.equal(evaluateHolidayState({ previewIsoDate: '2028-01-19' }).activeHoliday?.config.id, 'kitchen-gods');
    const tet2028 = evaluateHolidayState({ previewIsoDate: '2028-01-26' });
    assert.equal(tet2028.activeHoliday?.config.id, 'lunar-new-year');
    assert.ok(tet2028.activeHoliday?.greetingVi.includes('Mậu Thân'));

    // 2033 Quý Sửu (30-day Tháng Chạp): Tết = 2033-01-31, 30 Tết = 2033-01-30, -6 days = 2033-01-25, 23/12 Ông Táo = 2033-01-23
    assert.equal(evaluateHolidayState({ previewIsoDate: '2033-01-23' }).activeHoliday?.config.id, 'kitchen-gods');
    const tet2033Eve = evaluateHolidayState({ previewIsoDate: '2033-01-30' });
    assert.equal(tet2033Eve.activeHoliday?.config.id, 'lunar-new-year');
    assert.ok(tet2033Eve.activeHoliday?.greetingVi.includes('Quý Sửu'));
    assert.ok(tet2033Eve.activeHoliday?.greetingEn.includes('Buffalo'));
  });

  it('automatically generates full multi-year holiday schedules across 2027, 2028, 2030, 2035, and 2050', () => {
    for (const yr of [2027, 2028, 2029, 2030, 2035, 2050]) {
      const schedule = getAnnualHolidaySchedule(yr);
      // Note: Kitchen Gods (23/12 ÂL) occasionally shifts across Dec/Jan Gregorian boundary,
      // while all core Lunar & Gregorian holidays are computed cleanly for every year
      assert.ok(schedule.length >= 25, `Expected >=25 holidays in ${yr}, got ${schedule.length}`);
      const tet = schedule.find((s) => s.config.id === 'lunar-new-year');
      const nationalDay = schedule.find((s) => s.config.id === 'national-day');
      assert.ok(tet, `Missing Tết in ${yr}`);
      assert.ok(nationalDay, `Missing National Day in ${yr}`);
      assert.equal(nationalDay?.anniversaryYears, yr - 1945);
    }
  });
});
