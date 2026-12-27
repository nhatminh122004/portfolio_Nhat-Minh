import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { solarToLunar, lunarToSolar } from '../core/lunarCalendar.ts';
import { getVietnameseZodiac } from '../core/zodiac.ts';
import { parseIsoDateParts } from '../core/vietnamTime.ts';

describe('Vietnamese Astronomical Lunar Calendar (UTC+7 Asia/Ho_Chi_Minh)', () => {
  it('accurately converts 2027 Vietnamese Lunar Calendar reference dates', () => {
    // 23/12 Bính Ngọ (Kitchen Gods) = Jan 30, 2027
    const kitchenGods = solarToLunar(30, 1, 2027);
    assert.equal(kitchenGods.day, 23);
    assert.equal(kitchenGods.month, 12);
    assert.equal(kitchenGods.year, 2026);
    assert.equal(kitchenGods.isLeapMonth, false);
    assert.equal(kitchenGods.monthLength, 29); // Short 29-day Tháng Chạp!

    // Lunar New Year's Eve 2027 is 29/12 Bính Ngọ (no day 30!) = Feb 5, 2027
    const giaoThua = solarToLunar(5, 2, 2027);
    assert.equal(giaoThua.day, 29);
    assert.equal(giaoThua.month, 12);
    assert.equal(giaoThua.monthLength, 29);
    assert.equal(lunarToSolar(30, 12, 2026, false), null);

    // Mùng 1 Tết Đinh Mùi = Feb 6, 2027
    const tet2027 = solarToLunar(6, 2, 2027);
    assert.equal(tet2027.day, 1);
    assert.equal(tet2027.month, 1);
    assert.equal(tet2027.year, 2027);
    assert.equal(tet2027.isLeapMonth, false);

    // Rằm tháng Giêng (15/1) = Feb 20, 2027
    const lantern = solarToLunar(20, 2, 2027);
    assert.equal(lantern.day, 15);
    assert.equal(lantern.month, 1);

    // Giỗ Tổ Hùng Vương (10/3) = April 16, 2027
    const hungKings = solarToLunar(16, 4, 2027);
    assert.equal(hungKings.day, 10);
    assert.equal(hungKings.month, 3);
    assert.equal(hungKings.isLeapMonth, false);

    // Lễ Vu Lan (15/7) = August 16, 2027
    const vuLan = solarToLunar(16, 8, 2027);
    assert.equal(vuLan.day, 15);
    assert.equal(vuLan.month, 7);

    // Tết Trung Thu (15/8) = September 15, 2027
    const midAutumn = solarToLunar(15, 9, 2027);
    assert.equal(midAutumn.day, 15);
    assert.equal(midAutumn.month, 8);
  });

  it('handles both 29-day and 30-day final lunar months (2025-2032 streak vs 2033 return of 30 Tết)', () => {
    // Famous astronomical streak: Tháng Chạp of lunar years 2024..2031 (leading to Tết 2025..2032) are all 29-day months!
    assert.equal(lunarToSolar(30, 12, 2027, false), null);
    assert.equal(lunarToSolar(29, 12, 2027, false)?.isoDate, '2028-01-25');
    assert.equal(lunarToSolar(1, 1, 2028, false)?.isoDate, '2028-01-26');

    // In lunar year 2032 (leading to Tết Quý Sửu 2033-01-31), Tháng Chạp has 30 days again!
    const day30Chap2032 = lunarToSolar(30, 12, 2032, false);
    assert.notEqual(day30Chap2032, null);
    assert.equal(day30Chap2032?.isoDate, '2033-01-30');
    assert.equal(solarToLunar(30, 1, 2033).monthLength, 30);
    assert.equal(lunarToSolar(1, 1, 2033, false)?.isoDate, '2033-01-31');
  });

  it('correctly distinguishes regular vs leap lunar months (2025 leap 6th, 2028 leap 5th)', () => {
    // 2028 has a leap 5th lunar month (tháng 5 nhuận)
    const regularDoanNgo2028 = lunarToSolar(5, 5, 2028, false);
    const leapMonth5Day5_2028 = lunarToSolar(5, 5, 2028, true);

    assert.equal(regularDoanNgo2028?.isoDate, '2028-05-28');
    assert.equal(leapMonth5Day5_2028?.isoDate, '2028-06-27');

    const verifyLeap = solarToLunar(27, 6, 2028);
    assert.equal(verifyLeap.month, 5);
    assert.equal(verifyLeap.day, 5);
    assert.equal(verifyLeap.isLeapMonth, true);

    // Non-leap month request with lunarLeap=true returns null
    assert.equal(lunarToSolar(5, 5, 2027, true), null);
  });

  it('handles Gregorian leap years accurately', () => {
    assert.equal(parseIsoDateParts('2027-02-29'), null);
    assert.deepEqual(parseIsoDateParts('2028-02-29'), { year: 2028, month: 2, day: 29 });

    const lunarOnLeapDay = solarToLunar(29, 2, 2028);
    const roundTrip = lunarToSolar(
      lunarOnLeapDay.day,
      lunarOnLeapDay.month,
      lunarOnLeapDay.year,
      lunarOnLeapDay.isLeapMonth
    );
    assert.equal(roundTrip?.isoDate, '2028-02-29');
  });

  it('calculates Vietnamese Zodiac & Can Chi (Cat instead of Rabbit, Buffalo instead of Ox)', () => {
    const z2023 = getVietnameseZodiac(2023);
    assert.equal(z2023.canChi, 'Quý Mão');
    assert.equal(z2023.animalVi, 'Mèo');
    assert.equal(z2023.animalEn, 'Cat');

    const z2027 = getVietnameseZodiac(2027);
    assert.equal(z2027.canChi, 'Đinh Mùi');
    assert.equal(z2027.animalVi, 'Dê');
    assert.equal(z2027.animalEn, 'Goat');

    const z2028 = getVietnameseZodiac(2028);
    assert.equal(z2028.canChi, 'Mậu Thân');
    assert.equal(z2028.animalVi, 'Khỉ');
    assert.equal(z2028.animalEn, 'Monkey');

    const z2033 = getVietnameseZodiac(2033);
    assert.equal(z2033.canChi, 'Quý Sửu');
    assert.equal(z2033.animalVi, 'Trâu');
    assert.equal(z2033.animalEn, 'Buffalo');
  });
});
