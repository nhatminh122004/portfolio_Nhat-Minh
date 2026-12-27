import { BASE_CATEGORY_PRIORITIES } from './holidayPriorities.ts';
import type { HolidayCategory } from './holidayPriorities.ts';

export type HolidayId =
  | 'new-year'
  | 'kitchen-gods'
  | 'lunar-new-year'
  | 'valentine'
  | 'lantern-festival'
  | 'doctors-day'
  | 'womens-day'
  | 'youth-day'
  | 'cold-food-festival'
  | 'hung-kings'
  | 'reunification-day'
  | 'labor-day'
  | 'dien-bien-phu'
  | 'ho-chi-minh-birthday'
  | 'vesak'
  | 'childrens-day'
  | 'doan-ngo'
  | 'family-day'
  | 'remembrance-day'
  | 'vu-lan'
  | 'national-day'
  | 'mid-autumn'
  | 'vietnamese-womens-day'
  | 'teachers-day'
  | 'culture-day'
  | 'christmas';

export type CalendarType = 'gregorian' | 'lunar';

export type HolidayAnimationType =
  | 'fireworks-countdown'
  | 'golden-carp-clouds'
  | 'blossoms-lanterns-fireworks'
  | 'floating-hearts'
  | 'sky-lanterns-moon'
  | 'medical-pulse'
  | 'floral-petals'
  | 'cyber-geometry'
  | 'pastel-mist'
  | 'dong-son-heritage'
  | 'national-flag-ribbons'
  | 'industrial-gears'
  | 'historic-mountains'
  | 'lotus-radiance'
  | 'vesak-lotus-glow'
  | 'playful-balloons-stars'
  | 'bamboo-summer-breeze'
  | 'warm-hearth-glow'
  | 'solemn-memorial-candles'
  | 'vu-lan-roses-candles'
  | 'mid-autumn-moon-lanterns'
  | 'ao-dai-lotus-petals'
  | 'academic-tribute'
  | 'vietnamese-heritage'
  | 'cyber-snowfall';

export interface HolidayThemeColors {
  primary: string;
  secondary: string;
  accent: string;
  glow: string;
  badgeBg: string;
  badgeBorder: string;
  bannerGradient: string;
}

export interface HolidayYearOverride {
  /** Override start date in YYYY-MM-DD (Vietnam local date, inclusive) */
  startIsoDate?: string;
  /** Override end date in YYYY-MM-DD (Vietnam local date, inclusive) */
  endIsoDate?: string;
  /** Override anchor date in YYYY-MM-DD */
  anchorIsoDate?: string;
  /** Optional custom greeting override for that specific year */
  greetingVi?: string;
  greetingEn?: string;
  enabled?: boolean;
}

export interface OfficialPublicHolidayMetadata {
  isStatutoryDayOff: boolean;
  statutorySummaryVi: string;
  statutorySummaryEn: string;
  /** Offsets relative to anchor date that are statutory core public holidays */
  corePublicDayOffsets?: readonly number[];
}

export interface HolidayConfig {
  id: HolidayId;
  nameVi: string;
  nameEn: string;
  calendarType: CalendarType;
  month: number;
  day: number;
  /** Visual activation start offset in calendar days relative to anchor date (inclusive) */
  startOffset: number;
  /** Visual activation end offset in calendar days relative to anchor date (inclusive) */
  endOffset: number;
  priority: number;
  enabled: boolean;
  category: HolidayCategory;
  isSolemn?: boolean;
  hasCountdown?: boolean;
  hasInteractiveLuckyMoney?: boolean;
  themeColors: HolidayThemeColors;
  /** Supports template tokens: {{year}}, {{canChi}}, {{animalVi}}, {{animalEn}}, {{anniversary}}, {{ordinalAnniversary}} */
  greetingVi: string;
  greetingEn: string;
  subtitleVi: string;
  subtitleEn: string;
  anniversaryBaseYear?: number;
  animationType: HolidayAnimationType;
  decorationAssets: readonly string[];
  optionalAudio?: {
    enabledByDefault: false;
    mood: 'festive' | 'traditional' | 'peaceful' | 'cyber-chime';
    notesHz: readonly number[];
  };
  reducedMotionFallback: {
    showStaticMotifs: boolean;
    bannerStyle: 'calm' | 'solemn' | 'festive-static';
  };
  /** Kept strictly separate from visual activation periods */
  officialHolidayInfo: OfficialPublicHolidayMetadata;
  optionalYearOverrides?: Readonly<Record<number, HolidayYearOverride>>;
}

export const VIETNAMESE_TET_GREETINGS: ReadonlyArray<{ vi: string; en: string }> = [
  {
    vi: 'An khang thịnh vượng – Vạn sự như ý – Mã đáo thành công!',
    en: 'Peace, prosperity, and boundless success in the Lunar New Year!',
  },
  {
    vi: 'Tấn tài tấn lộc – Sức khỏe dồi dào – Hạnh phúc viên mãn!',
    en: 'Abundant fortune, vibrant health, and complete happiness!',
  },
  {
    vi: 'Đầu xuân năm mới chúc bình an, chúc luôn tuổi trẻ chúc vinh quang!',
    en: 'Wishing you serenity, youthful energy, and brilliant achievements!',
  },
  {
    vi: 'Khởi đầu năm mới bứt phá sáng tạo – Công nghệ vươn tầm – Sự nghiệp thăng hoa!',
    en: 'Breakthrough innovation, technological excellence, and thriving career ahead!',
  },
  {
    vi: 'Gia đình sum họp ấm êm – Lộc xuân gõ cửa – Phúc lành ngập tràn!',
    en: 'Warm family reunion, spring blessings at your door, and endless joy!',
  },
];

export const HOLIDAY_REGISTRY: readonly HolidayConfig[] = [
  // 01. New Year (Dec 31 - Jan 3)
  {
    id: 'new-year',
    nameVi: 'Tết Dương lịch',
    nameEn: 'New Year',
    calendarType: 'gregorian',
    month: 1,
    day: 1,
    startOffset: -1,
    endOffset: 2,
    priority: BASE_CATEGORY_PRIORITIES.MAJOR_NATIONAL_PUBLIC,
    enabled: true,
    category: 'public-holiday',
    hasCountdown: true,
    themeColors: {
      primary: '#38BDF8',
      secondary: '#FACC15',
      accent: '#E2E8F0',
      glow: 'rgba(56, 189, 248, 0.35)',
      badgeBg: 'rgba(15, 23, 42, 0.85)',
      badgeBorder: 'rgba(250, 204, 21, 0.5)',
      bannerGradient: 'linear-gradient(135deg, rgba(8, 20, 48, 0.92), rgba(15, 38, 74, 0.88))',
    },
    greetingVi: 'Happy New Year {{year}}!',
    greetingEn: 'Happy New Year {{year}}!',
    subtitleVi: 'Chúc mừng năm mới {{year}} – Khởi đầu bứt phá, sáng tạo và thành công.',
    subtitleEn: 'Welcoming {{year}} with innovation, clarity, and new milestones.',
    animationType: 'fireworks-countdown',
    decorationAssets: ['fireworks', 'year-emblem', 'cyber-sparkles'],
    optionalAudio: {
      enabledByDefault: false,
      mood: 'cyber-chime',
      notesHz: [523.25, 659.25, 783.99, 1046.5],
    },
    reducedMotionFallback: { showStaticMotifs: true, bannerStyle: 'festive-static' },
    officialHolidayInfo: {
      isStatutoryDayOff: true,
      statutorySummaryVi: 'Nghỉ lễ chính thức 01 ngày (01/01 Dương lịch theo Bộ luật Lao động).',
      statutorySummaryEn: '1 statutory public holiday on January 1.',
      corePublicDayOffsets: [0],
    },
  },

  // 02. Kitchen Gods Festival (23/12 Lunar)
  {
    id: 'kitchen-gods',
    nameVi: 'Tết Ông Công Ông Táo',
    nameEn: 'Kitchen Gods Festival',
    calendarType: 'lunar',
    month: 12,
    day: 23,
    startOffset: 0,
    endOffset: 0,
    priority: BASE_CATEGORY_PRIORITIES.MAJOR_TRADITIONAL_FESTIVAL + 20,
    enabled: true,
    category: 'traditional-festival',
    themeColors: {
      primary: '#F59E0B',
      secondary: '#EF4444',
      accent: '#FDE68A',
      glow: 'rgba(245, 158, 11, 0.35)',
      badgeBg: 'rgba(45, 18, 8, 0.85)',
      badgeBorder: 'rgba(245, 158, 11, 0.5)',
      bannerGradient: 'linear-gradient(135deg, rgba(46, 16, 10, 0.92), rgba(78, 32, 8, 0.88))',
    },
    greetingVi: 'Ông Công, Ông Táo – Đón xuân an lành.',
    greetingEn: 'Kitchen Gods Festival – Welcoming a peaceful Spring.',
    subtitleVi: '23 tháng Chạp – Tiễn Táo Quân hóa rồng vượt vũ môn, gửi gắm ước vọng bình an.',
    subtitleEn: '23rd of the 12th Lunar Month – Golden carp ascending to heaven for household peace.',
    animationType: 'golden-carp-clouds',
    decorationAssets: ['golden-carp', 'auspicious-clouds', 'gold-dust'],
    optionalAudio: {
      enabledByDefault: false,
      mood: 'traditional',
      notesHz: [440, 523.25, 587.33, 659.25],
    },
    reducedMotionFallback: { showStaticMotifs: true, bannerStyle: 'festive-static' },
    officialHolidayInfo: {
      isStatutoryDayOff: false,
      statutorySummaryVi: 'Lễ hội truyền thống Việt Nam (không phải ngày nghỉ lễ theo luật định).',
      statutorySummaryEn: 'Traditional Vietnamese festival (regular working day).',
    },
  },

  // 03. Vietnamese Lunar New Year (Tết Nguyên Đán: -6 days to Mùng 7)
  {
    id: 'lunar-new-year',
    nameVi: 'Tết Nguyên Đán',
    nameEn: 'Vietnamese Lunar New Year (Tết)',
    calendarType: 'lunar',
    month: 1,
    day: 1,
    startOffset: -6,
    endOffset: 6,
    priority: BASE_CATEGORY_PRIORITIES.MAJOR_NATIONAL_PUBLIC + 40,
    enabled: true,
    category: 'public-holiday',
    hasCountdown: true,
    hasInteractiveLuckyMoney: true,
    themeColors: {
      primary: '#EF4444',
      secondary: '#FACC15',
      accent: '#FDE047',
      glow: 'rgba(239, 68, 68, 0.38)',
      badgeBg: 'rgba(69, 10, 10, 0.88)',
      badgeBorder: 'rgba(250, 204, 21, 0.6)',
      bannerGradient: 'linear-gradient(135deg, rgba(69, 10, 10, 0.94), rgba(115, 22, 14, 0.9))',
    },
    greetingVi: 'Chúc Mừng Năm Mới – Xuân {{canChi}}.',
    greetingEn: 'Happy Vietnamese Lunar New Year – Spring of {{canChi}} (Year of the {{animalEn}}).',
    subtitleVi: 'Năm {{canChi}} (Con {{animalVi}}) – Mai đào khoe sắc, an khang thịnh vượng, vạn sự cát tường.',
    subtitleEn: 'Year of the {{animalEn}} ({{canChi}}) – Wishing you prosperity, health, and good fortune.',
    animationType: 'blossoms-lanterns-fireworks',
    decorationAssets: ['apricot-peach-blossoms', 'vietnamese-lantern', 'banh-chung-tet', 'lucky-envelope'],
    optionalAudio: {
      enabledByDefault: false,
      mood: 'festive',
      notesHz: [523.25, 587.33, 659.25, 783.99, 880],
    },
    reducedMotionFallback: { showStaticMotifs: true, bannerStyle: 'festive-static' },
    officialHolidayInfo: {
      isStatutoryDayOff: true,
      statutorySummaryVi: 'Nghỉ Tết Âm lịch chính thức 05 ngày làm việc (cộng ngày nghỉ tuần theo lịch Chính phủ hằng năm).',
      statutorySummaryEn: '5 statutory public holidays (extended with weekends per annual Government decree).',
      corePublicDayOffsets: [-1, 0, 1, 2, 3],
    },
  },

  // 04. Valentine's Day (Feb 14)
  {
    id: 'valentine',
    nameVi: 'Lễ Tình Nhân (14/2)',
    nameEn: "Valentine's Day",
    calendarType: 'gregorian',
    month: 2,
    day: 14,
    startOffset: 0,
    endOffset: 0,
    priority: BASE_CATEGORY_PRIORITIES.INTERNATIONAL_CELEBRATION,
    enabled: true,
    category: 'international-celebration',
    themeColors: {
      primary: '#F43F5E',
      secondary: '#FB7185',
      accent: '#FDA4AF',
      glow: 'rgba(244, 63, 94, 0.32)',
      badgeBg: 'rgba(55, 12, 30, 0.85)',
      badgeBorder: 'rgba(251, 113, 133, 0.5)',
      bannerGradient: 'linear-gradient(135deg, rgba(46, 10, 28, 0.92), rgba(76, 18, 44, 0.88))',
    },
    greetingVi: "Happy Valentine's Day.",
    greetingEn: "Happy Valentine's Day.",
    subtitleVi: 'Ngày Lễ Tình Nhân 14/2 – Lan tỏa yêu thương và những kết nối chân thành.',
    subtitleEn: 'February 14 – Celebrating love, warmth, and meaningful connections.',
    animationType: 'floating-hearts',
    decorationAssets: ['crystal-heart', 'rose-glow'],
    reducedMotionFallback: { showStaticMotifs: true, bannerStyle: 'calm' },
    officialHolidayInfo: {
      isStatutoryDayOff: false,
      statutorySummaryVi: 'Ngày lễ quốc tế kỷ niệm (ngày làm việc bình thường).',
      statutorySummaryEn: 'International celebration (regular working day).',
    },
  },

  // 05. Lantern Festival (15/1 Lunar)
  {
    id: 'lantern-festival',
    nameVi: 'Tết Nguyên Tiêu (Rằm tháng Giêng)',
    nameEn: 'Lantern Festival',
    calendarType: 'lunar',
    month: 1,
    day: 15,
    startOffset: 0,
    endOffset: 0,
    priority: BASE_CATEGORY_PRIORITIES.MAJOR_TRADITIONAL_FESTIVAL,
    enabled: true,
    category: 'traditional-festival',
    themeColors: {
      primary: '#FBBF24',
      secondary: '#F59E0B',
      accent: '#FEF3C7',
      glow: 'rgba(251, 191, 36, 0.35)',
      badgeBg: 'rgba(42, 26, 8, 0.86)',
      badgeBorder: 'rgba(251, 191, 36, 0.5)',
      bannerGradient: 'linear-gradient(135deg, rgba(35, 22, 10, 0.92), rgba(62, 36, 12, 0.88))',
    },
    greetingVi: 'Tết Nguyên Tiêu – Bình an và may mắn.',
    greetingEn: 'Lantern Festival – Peace, clarity, and good fortune.',
    subtitleVi: 'Rằm tháng Giêng – Đêm trăng tròn đầu năm lung linh ánh đèn lồng ước nguyện.',
    subtitleEn: 'First Full Moon of the Lunar Year – Warm golden lanterns illuminating peaceful wishes.',
    animationType: 'sky-lanterns-moon',
    decorationAssets: ['full-moon', 'floating-lantern'],
    reducedMotionFallback: { showStaticMotifs: true, bannerStyle: 'calm' },
    officialHolidayInfo: {
      isStatutoryDayOff: false,
      statutorySummaryVi: 'Lễ hội truyền thống Rằm tháng Giêng (ngày làm việc bình thường).',
      statutorySummaryEn: 'Traditional First Full Moon festival (regular working day).',
    },
  },

  // 06. Vietnamese Doctors' Day (Feb 27)
  {
    id: 'doctors-day',
    nameVi: 'Ngày Thầy thuốc Việt Nam (27/2)',
    nameEn: "Vietnamese Doctors' Day",
    calendarType: 'gregorian',
    month: 2,
    day: 27,
    startOffset: 0,
    endOffset: 0,
    priority: BASE_CATEGORY_PRIORITIES.CULTURAL_TRIBUTE,
    enabled: true,
    category: 'cultural-event',
    themeColors: {
      primary: '#14B8A6',
      secondary: '#38BDF8',
      accent: '#F0FDFA',
      glow: 'rgba(20, 184, 166, 0.32)',
      badgeBg: 'rgba(8, 38, 40, 0.86)',
      badgeBorder: 'rgba(45, 212, 191, 0.5)',
      bannerGradient: 'linear-gradient(135deg, rgba(6, 36, 40, 0.92), rgba(12, 54, 62, 0.88))',
    },
    greetingVi: 'Tri ân những người thầy thuốc Việt Nam.',
    greetingEn: 'Honoring Vietnamese Physicians and Healthcare Professionals.',
    subtitleVi: 'Kỷ niệm Ngày Thầy thuốc Việt Nam 27/2 – Lương y như từ mẫu.',
    subtitleEn: 'February 27 – Gratitude for the dedication and compassion of Vietnamese medical professionals.',
    animationType: 'medical-pulse',
    decorationAssets: ['medical-emblem', 'ecg-heartbeat'],
    reducedMotionFallback: { showStaticMotifs: true, bannerStyle: 'calm' },
    officialHolidayInfo: {
      isStatutoryDayOff: false,
      statutorySummaryVi: 'Ngày kỷ niệm ngành Y tế Việt Nam (ngày làm việc bình thường).',
      statutorySummaryEn: 'National healthcare commemoration day (regular working day).',
    },
  },

  // 07. International Women's Day (March 7-8)
  {
    id: 'womens-day',
    nameVi: 'Ngày Quốc tế Phụ nữ (8/3)',
    nameEn: "International Women's Day",
    calendarType: 'gregorian',
    month: 3,
    day: 8,
    startOffset: -1,
    endOffset: 0,
    priority: BASE_CATEGORY_PRIORITIES.INTERNATIONAL_CELEBRATION + 10,
    enabled: true,
    category: 'international-celebration',
    themeColors: {
      primary: '#EC4899',
      secondary: '#A855F7',
      accent: '#FBCFE8',
      glow: 'rgba(236, 72, 153, 0.32)',
      badgeBg: 'rgba(48, 14, 46, 0.86)',
      badgeBorder: 'rgba(236, 72, 153, 0.5)',
      bannerGradient: 'linear-gradient(135deg, rgba(44, 12, 46, 0.92), rgba(68, 20, 74, 0.88))',
    },
    greetingVi: "Happy International Women's Day – 8/3.",
    greetingEn: "Happy International Women's Day – 8/3.",
    subtitleVi: 'Tôn vinh vẻ đẹp, trí tuệ và những đóng góp rạng ngời của một nửa thế giới.',
    subtitleEn: 'Celebrating the elegance, leadership, and achievements of women everywhere.',
    animationType: 'floral-petals',
    decorationAssets: ['blossom-flower', 'silk-ribbon'],
    reducedMotionFallback: { showStaticMotifs: true, bannerStyle: 'calm' },
    officialHolidayInfo: {
      isStatutoryDayOff: false,
      statutorySummaryVi: 'Ngày lễ kỷ niệm quốc tế (ngày làm việc bình thường).',
      statutorySummaryEn: 'International observance (regular working day).',
    },
  },

  // 08. Vietnamese Youth Day (March 26)
  {
    id: 'youth-day',
    nameVi: 'Ngày Thành lập Đoàn TNCS Hồ Chí Minh (26/3)',
    nameEn: 'Vietnamese Youth Day',
    calendarType: 'gregorian',
    month: 3,
    day: 26,
    startOffset: 0,
    endOffset: 0,
    priority: BASE_CATEGORY_PRIORITIES.CULTURAL_TRIBUTE,
    enabled: true,
    category: 'cultural-event',
    themeColors: {
      primary: '#0EA5E9',
      secondary: '#10B981',
      accent: '#7DD3FC',
      glow: 'rgba(14, 165, 233, 0.35)',
      badgeBg: 'rgba(8, 34, 54, 0.86)',
      badgeBorder: 'rgba(16, 185, 129, 0.5)',
      bannerGradient: 'linear-gradient(135deg, rgba(7, 32, 54, 0.92), rgba(8, 52, 48, 0.88))',
    },
    greetingVi: 'Tuổi trẻ – Sáng tạo – Cống hiến.',
    greetingEn: 'Vietnamese Youth Day – Youth, Creativity, and Dedication.',
    subtitleVi: 'Kỷ niệm ngày 26/3 – Khát vọng tiên phong đổi mới sáng tạo và chuyển đổi số.',
    subtitleEn: 'March 26 – Pioneering spirit, technological innovation, and community impact.',
    animationType: 'cyber-geometry',
    decorationAssets: ['youth-star-badge', 'dynamic-polygons'],
    reducedMotionFallback: { showStaticMotifs: true, bannerStyle: 'festive-static' },
    officialHolidayInfo: {
      isStatutoryDayOff: false,
      statutorySummaryVi: 'Ngày truyền thống thanh niên Việt Nam 26/3 (ngày làm việc bình thường).',
      statutorySummaryEn: 'National youth commemoration day (regular working day).',
    },
  },

  // 09. Cold Food Festival (3/3 Lunar)
  {
    id: 'cold-food-festival',
    nameVi: 'Tết Hàn Thực (3/3 Âm lịch)',
    nameEn: 'Cold Food Festival',
    calendarType: 'lunar',
    month: 3,
    day: 3,
    startOffset: 0,
    endOffset: 0,
    priority: BASE_CATEGORY_PRIORITIES.MAJOR_TRADITIONAL_FESTIVAL - 20,
    enabled: true,
    category: 'traditional-festival',
    themeColors: {
      primary: '#86EFAC',
      secondary: '#F8FAFC',
      accent: '#BBF7D0',
      glow: 'rgba(134, 239, 172, 0.28)',
      badgeBg: 'rgba(14, 38, 28, 0.85)',
      badgeBorder: 'rgba(134, 239, 172, 0.45)',
      bannerGradient: 'linear-gradient(135deg, rgba(12, 34, 28, 0.92), rgba(22, 48, 38, 0.88))',
    },
    greetingVi: 'Tết Hàn Thực – Hương vị bánh trôi, bánh chay hướng về cội nguồn.',
    greetingEn: 'Cold Food Festival – Traditional Bánh Trôi & Bánh Chay.',
    subtitleVi: 'Mùng 3 tháng 3 Âm lịch – Nét đẹp ẩm thực truyền thống thanh tao và sum vầy.',
    subtitleEn: '3rd of the 3rd Lunar Month – Honoring heritage with traditional glutinous rice delicacies.',
    animationType: 'pastel-mist',
    decorationAssets: ['banh-troi-chay', 'traditional-ceramic-pattern'],
    reducedMotionFallback: { showStaticMotifs: true, bannerStyle: 'calm' },
    officialHolidayInfo: {
      isStatutoryDayOff: false,
      statutorySummaryVi: 'Lễ hội truyền thống 3/3 Âm lịch (ngày làm việc bình thường).',
      statutorySummaryEn: 'Traditional cultural festival (regular working day).',
    },
  },

  // 10. Hung Kings Commemoration Day (9-12/3 Lunar, anchor 10/3)
  {
    id: 'hung-kings',
    nameVi: 'Giỗ Tổ Hùng Vương (10/3 Âm lịch)',
    nameEn: 'Hung Kings Commemoration Day',
    calendarType: 'lunar',
    month: 3,
    day: 10,
    startOffset: -1,
    endOffset: 2,
    priority: BASE_CATEGORY_PRIORITIES.TRADITIONAL_HERITAGE_PUBLIC,
    enabled: true,
    category: 'public-holiday',
    themeColors: {
      primary: '#D97706',
      secondary: '#F59E0B',
      accent: '#FDE68A',
      glow: 'rgba(217, 119, 6, 0.34)',
      badgeBg: 'rgba(42, 24, 8, 0.88)',
      badgeBorder: 'rgba(217, 119, 6, 0.55)',
      bannerGradient: 'linear-gradient(135deg, rgba(38, 22, 8, 0.94), rgba(66, 38, 12, 0.9))',
    },
    greetingVi: 'Giỗ Tổ Hùng Vương – Uống nước nhớ nguồn.',
    greetingEn: 'Hung Kings Commemoration Day – Remembering Our Ancestral Roots.',
    subtitleVi: 'Mùng 10 tháng 3 Âm lịch – Tự hào dòng máu Lạc Hồng và văn hiến Đông Sơn ngàn năm.',
    subtitleEn: '10th of the 3rd Lunar Month – Honoring the founding Hung Kings and Đông Sơn heritage.',
    animationType: 'dong-son-heritage',
    decorationAssets: ['dong-son-drum', 'chim-lac', 'hung-temple-gate'],
    optionalAudio: {
      enabledByDefault: false,
      mood: 'traditional',
      notesHz: [293.66, 349.23, 440, 523.25],
    },
    reducedMotionFallback: { showStaticMotifs: true, bannerStyle: 'calm' },
    officialHolidayInfo: {
      isStatutoryDayOff: true,
      statutorySummaryVi: 'Nghỉ lễ chính thức 01 ngày (mùng 10 tháng 3 Âm lịch theo Bộ luật Lao động).',
      statutorySummaryEn: '1 statutory public holiday on the 10th day of the 3rd Lunar Month.',
      corePublicDayOffsets: [0],
    },
  },

  // 11. Reunification Day (April 28-30, anchor April 30, baseYear 1975)
  {
    id: 'reunification-day',
    nameVi: 'Ngày Giải phóng miền Nam, thống nhất đất nước (30/4)',
    nameEn: 'Reunification Day',
    calendarType: 'gregorian',
    month: 4,
    day: 30,
    startOffset: -2,
    endOffset: 0,
    priority: BASE_CATEGORY_PRIORITIES.MAJOR_NATIONAL_PUBLIC + 20,
    enabled: true,
    category: 'public-holiday',
    anniversaryBaseYear: 1975,
    themeColors: {
      primary: '#DA251D',
      secondary: '#FFFF00',
      accent: '#FACC15',
      glow: 'rgba(218, 37, 29, 0.36)',
      badgeBg: 'rgba(58, 10, 10, 0.88)',
      badgeBorder: 'rgba(250, 204, 21, 0.6)',
      bannerGradient: 'linear-gradient(135deg, rgba(64, 10, 10, 0.94), rgba(104, 18, 14, 0.9))',
    },
    greetingVi: 'Kỷ niệm {{anniversary}} năm Ngày Giải phóng miền Nam, thống nhất đất nước.',
    greetingEn: 'Commemorating the {{ordinalAnniversary}} Anniversary of National Reunification Day (April 30).',
    subtitleVi: '30/04/1975 – 30/04/{{year}} • Hòa bình, thống nhất, tri ân lịch sử và khát vọng phát triển.',
    subtitleEn: 'April 30, 1975 – April 30, {{year}} • Peace, national unity, historical remembrance, and progress.',
    animationType: 'national-flag-ribbons',
    decorationAssets: ['vietnam-flag', 'independence-palace', 'historic-peace-silhouette'],
    reducedMotionFallback: { showStaticMotifs: true, bannerStyle: 'festive-static' },
    officialHolidayInfo: {
      isStatutoryDayOff: true,
      statutorySummaryVi: 'Nghỉ lễ chính thức 01 ngày (30/04 Dương lịch theo Bộ luật Lao động).',
      statutorySummaryEn: '1 statutory public holiday on April 30.',
      corePublicDayOffsets: [0],
    },
  },

  // 12. International Labor Day (May 1-3, anchor May 1)
  {
    id: 'labor-day',
    nameVi: 'Ngày Quốc tế Lao động (1/5)',
    nameEn: 'International Labor Day',
    calendarType: 'gregorian',
    month: 5,
    day: 1,
    startOffset: 0,
    endOffset: 2,
    priority: BASE_CATEGORY_PRIORITIES.MAJOR_NATIONAL_PUBLIC,
    enabled: true,
    category: 'public-holiday',
    themeColors: {
      primary: '#3B82F6',
      secondary: '#F59E0B',
      accent: '#94A3B8',
      glow: 'rgba(59, 130, 246, 0.34)',
      badgeBg: 'rgba(15, 28, 52, 0.88)',
      badgeBorder: 'rgba(245, 158, 11, 0.5)',
      bannerGradient: 'linear-gradient(135deg, rgba(12, 26, 52, 0.92), rgba(26, 42, 72, 0.88))',
    },
    greetingVi: 'Chào mừng Ngày Quốc tế Lao động 1/5.',
    greetingEn: 'Happy International Labor Day – May 1.',
    subtitleVi: 'Tôn vinh giá trị lao động, kỹ thuật công nghệ và sức sáng tạo không ngừng.',
    subtitleEn: 'Honoring engineering craftsmanship, innovation, and dedication across every workforce.',
    animationType: 'industrial-gears',
    decorationAssets: ['precision-gears', 'engineering-circuit'],
    reducedMotionFallback: { showStaticMotifs: true, bannerStyle: 'festive-static' },
    officialHolidayInfo: {
      isStatutoryDayOff: true,
      statutorySummaryVi: 'Nghỉ lễ chính thức 01 ngày (01/05 Dương lịch theo Bộ luật Lao động).',
      statutorySummaryEn: '1 statutory public holiday on May 1.',
      corePublicDayOffsets: [0],
    },
  },

  // 13. Dien Bien Phu Victory Anniversary (May 7, baseYear 1954)
  {
    id: 'dien-bien-phu',
    nameVi: 'Ngày Chiến thắng Điện Biên Phủ (7/5)',
    nameEn: 'Dien Bien Phu Victory Anniversary',
    calendarType: 'gregorian',
    month: 5,
    day: 7,
    startOffset: 0,
    endOffset: 0,
    priority: BASE_CATEGORY_PRIORITIES.HISTORICAL_COMMEMORATION,
    enabled: true,
    category: 'historical-commemoration',
    anniversaryBaseYear: 1954,
    themeColors: {
      primary: '#D97706',
      secondary: '#DC2626',
      accent: '#FDE68A',
      glow: 'rgba(217, 119, 6, 0.3)',
      badgeBg: 'rgba(42, 22, 12, 0.88)',
      badgeBorder: 'rgba(245, 158, 11, 0.5)',
      bannerGradient: 'linear-gradient(135deg, rgba(40, 20, 12, 0.92), rgba(64, 32, 16, 0.88))',
    },
    greetingVi: 'Kỷ niệm Chiến thắng Điện Biên Phủ.',
    greetingEn: 'Commemorating the {{ordinalAnniversary}} Anniversary of the Dien Bien Phu Victory.',
    subtitleVi: '07/05/1954 – 07/05/{{year}} • Kỷ niệm {{anniversary}} năm mốc son lịch sử hào hùng của dân tộc.',
    subtitleEn: 'May 7, 1954 – May 7, {{year}} • {{anniversary}} years of historic resilience and national pride.',
    animationType: 'historic-mountains',
    decorationAssets: ['northwest-mountains', 'victory-star-emblem'],
    reducedMotionFallback: { showStaticMotifs: true, bannerStyle: 'calm' },
    officialHolidayInfo: {
      isStatutoryDayOff: false,
      statutorySummaryVi: 'Ngày kỷ niệm lịch sử trọng đại 07/05 (ngày làm việc bình thường).',
      statutorySummaryEn: 'Major national historical commemoration (regular working day).',
    },
  },

  // 14. President Ho Chi Minh's Birthday (May 19, baseYear 1890)
  {
    id: 'ho-chi-minh-birthday',
    nameVi: 'Ngày sinh Chủ tịch Hồ Chí Minh (19/5)',
    nameEn: "President Ho Chi Minh's Birthday",
    calendarType: 'gregorian',
    month: 5,
    day: 19,
    startOffset: 0,
    endOffset: 0,
    priority: BASE_CATEGORY_PRIORITIES.HISTORICAL_COMMEMORATION + 20,
    enabled: true,
    category: 'historical-commemoration',
    anniversaryBaseYear: 1890,
    themeColors: {
      primary: '#F472B6',
      secondary: '#FBBF24',
      accent: '#FCE7F3',
      glow: 'rgba(244, 114, 182, 0.3)',
      badgeBg: 'rgba(46, 20, 32, 0.88)',
      badgeBorder: 'rgba(251, 191, 36, 0.5)',
      bannerGradient: 'linear-gradient(135deg, rgba(44, 18, 28, 0.92), rgba(68, 28, 36, 0.88))',
    },
    greetingVi: 'Kỷ niệm ngày sinh Chủ tịch Hồ Chí Minh.',
    greetingEn: "Commemorating the {{ordinalAnniversary}} Birth Anniversary of President Ho Chi Minh.",
    subtitleVi: '19/05/1890 – 19/05/{{year}} • Kỷ niệm {{anniversary}} năm ngày sinh vị lãnh tụ kính yêu của dân tộc.',
    subtitleEn: 'May 19, 1890 – May 19, {{year}} • {{anniversary}} years honoring cultural heritage and lifelong learning.',
    animationType: 'lotus-radiance',
    decorationAssets: ['pink-lotus', 'golden-star-emblem'],
    reducedMotionFallback: { showStaticMotifs: true, bannerStyle: 'calm' },
    officialHolidayInfo: {
      isStatutoryDayOff: false,
      statutorySummaryVi: 'Ngày kỷ niệm lịch sử 19/05 (ngày làm việc bình thường).',
      statutorySummaryEn: 'National historical commemoration (regular working day).',
    },
  },

  // 15. Vesak (15/4 Lunar)
  {
    id: 'vesak',
    nameVi: 'Đại lễ Phật đản (15/4 Âm lịch)',
    nameEn: 'Vesak Day',
    calendarType: 'lunar',
    month: 4,
    day: 15,
    startOffset: 0,
    endOffset: 0,
    priority: BASE_CATEGORY_PRIORITIES.MAJOR_TRADITIONAL_FESTIVAL,
    enabled: true,
    category: 'traditional-festival',
    themeColors: {
      primary: '#FBBF24',
      secondary: '#F472B6',
      accent: '#FEF3C7',
      glow: 'rgba(251, 191, 36, 0.3)',
      badgeBg: 'rgba(40, 28, 12, 0.86)',
      badgeBorder: 'rgba(251, 191, 36, 0.45)',
      bannerGradient: 'linear-gradient(135deg, rgba(36, 24, 12, 0.92), rgba(58, 36, 18, 0.88))',
    },
    greetingVi: 'Mừng Đại lễ Phật đản – An lạc và bình an.',
    greetingEn: 'Happy Vesak Day – Serenity, mindfulness, and peace.',
    subtitleVi: 'Rằm tháng Tư Âm lịch – Ánh sen vàng lan tỏa từ bi, trí tuệ và an yên.',
    subtitleEn: '15th of the 4th Lunar Month – Golden lotus light of compassion, wisdom, and harmony.',
    animationType: 'vesak-lotus-glow',
    decorationAssets: ['golden-lotus', 'dharma-halo'],
    optionalAudio: {
      enabledByDefault: false,
      mood: 'peaceful',
      notesHz: [396, 528, 639],
    },
    reducedMotionFallback: { showStaticMotifs: true, bannerStyle: 'calm' },
    officialHolidayInfo: {
      isStatutoryDayOff: false,
      statutorySummaryVi: 'Lễ hội tôn giáo – văn hóa truyền thống (ngày làm việc bình thường).',
      statutorySummaryEn: 'Traditional cultural & spiritual observance (regular working day).',
    },
  },

  // 16. International Children's Day (June 1)
  {
    id: 'childrens-day',
    nameVi: 'Ngày Quốc tế Thiếu nhi (1/6)',
    nameEn: "International Children's Day",
    calendarType: 'gregorian',
    month: 6,
    day: 1,
    startOffset: 0,
    endOffset: 0,
    priority: BASE_CATEGORY_PRIORITIES.INTERNATIONAL_CELEBRATION,
    enabled: true,
    category: 'international-celebration',
    themeColors: {
      primary: '#38BDF8',
      secondary: '#FBBF24',
      accent: '#F472B6',
      glow: 'rgba(56, 189, 248, 0.34)',
      badgeBg: 'rgba(12, 34, 58, 0.86)',
      badgeBorder: 'rgba(56, 189, 248, 0.5)',
      bannerGradient: 'linear-gradient(135deg, rgba(12, 30, 58, 0.92), rgba(30, 38, 76, 0.88))',
    },
    greetingVi: 'Chúc mừng Quốc tế Thiếu nhi 1/6.',
    greetingEn: "Happy International Children's Day – June 1.",
    subtitleVi: 'Ươm mầm ước mơ, trí tò mò khoa học và niềm vui tuổi thơ trong sáng.',
    subtitleEn: 'Nurturing curiosity, imagination, and joyful dreams for the future generation.',
    animationType: 'playful-balloons-stars',
    decorationAssets: ['festive-balloons', 'twinkle-stars', 'pastel-clouds'],
    reducedMotionFallback: { showStaticMotifs: true, bannerStyle: 'festive-static' },
    officialHolidayInfo: {
      isStatutoryDayOff: false,
      statutorySummaryVi: 'Ngày lễ quốc tế dành cho thiếu nhi (ngày làm việc bình thường).',
      statutorySummaryEn: 'International celebration (regular working day).',
    },
  },

  // 17. Doan Ngo Festival (5/5 Lunar)
  {
    id: 'doan-ngo',
    nameVi: 'Tết Đoan Ngọ (5/5 Âm lịch)',
    nameEn: 'Doan Ngo Festival',
    calendarType: 'lunar',
    month: 5,
    day: 5,
    startOffset: 0,
    endOffset: 0,
    priority: BASE_CATEGORY_PRIORITIES.MAJOR_TRADITIONAL_FESTIVAL,
    enabled: true,
    category: 'traditional-festival',
    themeColors: {
      primary: '#22C55E',
      secondary: '#EAB308',
      accent: '#BBF7D0',
      glow: 'rgba(34, 197, 94, 0.3)',
      badgeBg: 'rgba(12, 38, 22, 0.86)',
      badgeBorder: 'rgba(234, 179, 8, 0.5)',
      bannerGradient: 'linear-gradient(135deg, rgba(10, 36, 22, 0.92), rgba(28, 48, 20, 0.88))',
    },
    greetingVi: 'Tết Đoan Ngọ.',
    greetingEn: 'Happy Doan Ngo Mid-Year Festival.',
    subtitleVi: 'Mùng 5 tháng 5 Âm lịch – Hương lá tre xanh, cơm rượu nếp và trái cây mùa hạ.',
    subtitleEn: '5th of the 5th Lunar Month – Summer fruits, bamboo leaves, and traditional Vietnamese rice delicacies.',
    animationType: 'bamboo-summer-breeze',
    decorationAssets: ['bamboo-leaves', 'banh-tro-fruits'],
    reducedMotionFallback: { showStaticMotifs: true, bannerStyle: 'calm' },
    officialHolidayInfo: {
      isStatutoryDayOff: false,
      statutorySummaryVi: 'Tết truyền thống mùng 5 tháng 5 Âm lịch (ngày làm việc bình thường).',
      statutorySummaryEn: 'Traditional Vietnamese mid-year festival (regular working day).',
    },
  },

  // 18. Vietnamese Family Day (June 28)
  {
    id: 'family-day',
    nameVi: 'Ngày Gia đình Việt Nam (28/6)',
    nameEn: 'Vietnamese Family Day',
    calendarType: 'gregorian',
    month: 6,
    day: 28,
    startOffset: 0,
    endOffset: 0,
    priority: BASE_CATEGORY_PRIORITIES.CULTURAL_TRIBUTE,
    enabled: true,
    category: 'cultural-event',
    themeColors: {
      primary: '#F59E0B',
      secondary: '#FB7185',
      accent: '#FDE68A',
      glow: 'rgba(245, 158, 11, 0.3)',
      badgeBg: 'rgba(44, 24, 14, 0.86)',
      badgeBorder: 'rgba(251, 146, 60, 0.5)',
      bannerGradient: 'linear-gradient(135deg, rgba(42, 22, 14, 0.92), rgba(66, 30, 22, 0.88))',
    },
    greetingVi: 'Gia đình – Nơi yêu thương bắt đầu.',
    greetingEn: 'Vietnamese Family Day – Where Love Begins.',
    subtitleVi: 'Kỷ niệm Ngày Gia đình Việt Nam 28/6 – Điểm tựa bình yên và gắn kết yêu thương.',
    subtitleEn: 'June 28 – Celebrating the warmth, bond, and foundation of Vietnamese families.',
    animationType: 'warm-hearth-glow',
    decorationAssets: ['warm-home-emblem', 'heart-lantern'],
    reducedMotionFallback: { showStaticMotifs: true, bannerStyle: 'calm' },
    officialHolidayInfo: {
      isStatutoryDayOff: false,
      statutorySummaryVi: 'Ngày kỷ niệm văn hóa Gia đình Việt Nam (ngày làm việc bình thường).',
      statutorySummaryEn: 'National cultural observance (regular working day).',
    },
  },

  // 19. National Remembrance Day (July 27 - SOLEMN)
  {
    id: 'remembrance-day',
    nameVi: 'Ngày Thương binh - Liệt sĩ (27/7)',
    nameEn: 'National Remembrance Day',
    calendarType: 'gregorian',
    month: 7,
    day: 27,
    startOffset: 0,
    endOffset: 0,
    priority: BASE_CATEGORY_PRIORITIES.SOLEMN_REMEMBRANCE,
    enabled: true,
    category: 'historical-commemoration',
    isSolemn: true,
    themeColors: {
      primary: '#D6C7B2',
      secondary: '#C8A96E',
      accent: '#F5F0E6',
      glow: 'rgba(200, 169, 110, 0.22)',
      badgeBg: 'rgba(24, 20, 18, 0.92)',
      badgeBorder: 'rgba(200, 169, 110, 0.45)',
      bannerGradient: 'linear-gradient(135deg, rgba(18, 16, 15, 0.95), rgba(34, 28, 24, 0.92))',
    },
    greetingVi: 'Ngày Tổ quốc tri ân – Đời đời ghi nhớ công ơn các anh hùng liệt sĩ.',
    greetingEn: 'National Remembrance Day – Forever Honoring Our Fallen Heroes and Martyrs.',
    subtitleVi: 'Kỷ niệm ngày 27/7 – Kính cẩn nghiêng mình tri ân những hy sinh vì độc lập, tự do của Tổ quốc.',
    subtitleEn: 'July 27 – Solemn gratitude to those who sacrificed for national independence and peace.',
    animationType: 'solemn-memorial-candles',
    decorationAssets: ['white-lotus', 'memorial-candle'],
    // Explicitly no celebratory audio on July 27
    reducedMotionFallback: { showStaticMotifs: true, bannerStyle: 'solemn' },
    officialHolidayInfo: {
      isStatutoryDayOff: false,
      statutorySummaryVi: 'Ngày tưởng niệm & tri ân quốc gia 27/7 (ngày làm việc bình thường).',
      statutorySummaryEn: 'Solemn national remembrance day (regular working day).',
    },
  },

  // 20. Vu Lan Festival (15/7 Lunar)
  {
    id: 'vu-lan',
    nameVi: 'Lễ Vu Lan (15/7 Âm lịch)',
    nameEn: 'Vu Lan Filial Piety Festival',
    calendarType: 'lunar',
    month: 7,
    day: 15,
    startOffset: 0,
    endOffset: 0,
    priority: BASE_CATEGORY_PRIORITIES.MAJOR_TRADITIONAL_FESTIVAL,
    enabled: true,
    category: 'traditional-festival',
    themeColors: {
      primary: '#FB7185',
      secondary: '#FBBF24',
      accent: '#FFE4E6',
      glow: 'rgba(251, 113, 133, 0.28)',
      badgeBg: 'rgba(42, 18, 26, 0.88)',
      badgeBorder: 'rgba(251, 191, 36, 0.45)',
      bannerGradient: 'linear-gradient(135deg, rgba(38, 16, 24, 0.92), rgba(58, 26, 30, 0.88))',
    },
    greetingVi: 'Vu Lan báo hiếu – Tri ân đấng sinh thành.',
    greetingEn: 'Vu Lan Festival – Filial Piety & Gratitude to Parents.',
    subtitleVi: 'Rằm tháng Bảy Âm lịch – Bông hồng cài áo, trọn vẹn đạo hiếu và lòng biết ơn.',
    subtitleEn: '15th of the 7th Lunar Month – Pinning a rose of gratitude in honor of parents and ancestors.',
    animationType: 'vu-lan-roses-candles',
    decorationAssets: ['filial-rose', 'lotus-candle'],
    optionalAudio: {
      enabledByDefault: false,
      mood: 'peaceful',
      notesHz: [396, 440, 528],
    },
    reducedMotionFallback: { showStaticMotifs: true, bannerStyle: 'calm' },
    officialHolidayInfo: {
      isStatutoryDayOff: false,
      statutorySummaryVi: 'Lễ hội truyền thống Rằm tháng Bảy (ngày làm việc bình thường).',
      statutorySummaryEn: 'Traditional filial piety festival (regular working day).',
    },
  },

  // 21. Vietnam National Day (Aug 31 - Sep 5, anchor Sep 2, baseYear 1945)
  {
    id: 'national-day',
    nameVi: 'Quốc khánh Việt Nam (2/9)',
    nameEn: 'Vietnam National Day',
    calendarType: 'gregorian',
    month: 9,
    day: 2,
    startOffset: -2,
    endOffset: 3,
    priority: BASE_CATEGORY_PRIORITIES.MAJOR_NATIONAL_PUBLIC + 30,
    enabled: true,
    category: 'public-holiday',
    anniversaryBaseYear: 1945,
    themeColors: {
      primary: '#DA251D',
      secondary: '#FFFF00',
      accent: '#FACC15',
      glow: 'rgba(218, 37, 29, 0.38)',
      badgeBg: 'rgba(62, 10, 10, 0.88)',
      badgeBorder: 'rgba(250, 204, 21, 0.6)',
      bannerGradient: 'linear-gradient(135deg, rgba(66, 10, 10, 0.94), rgba(108, 18, 12, 0.9))',
    },
    greetingVi: 'Chào mừng Quốc khánh nước Cộng hòa Xã hội Chủ nghĩa Việt Nam – 2/9.',
    greetingEn: 'Celebrating the {{ordinalAnniversary}} Vietnam National Day – September 2.',
    subtitleVi: '02/09/1945 – 02/09/{{year}} • Kỷ niệm {{anniversary}} năm Quốc khánh – Độc lập, Tự do, Hạnh phúc.',
    subtitleEn: 'September 2, 1945 – September 2, {{year}} • {{anniversary}} years of Independence, Freedom, and Happiness.',
    animationType: 'national-flag-ribbons',
    decorationAssets: ['vietnam-flag', 'ba-dinh-silhouette', 'fireworks-ribbons'],
    optionalAudio: {
      enabledByDefault: false,
      mood: 'festive',
      notesHz: [523.25, 659.25, 783.99, 1046.5],
    },
    reducedMotionFallback: { showStaticMotifs: true, bannerStyle: 'festive-static' },
    officialHolidayInfo: {
      isStatutoryDayOff: true,
      statutorySummaryVi: 'Nghỉ lễ chính thức 02 ngày (ngày 02/09 và 01 ngày liền kề trước hoặc sau theo Bộ luật Lao động).',
      statutorySummaryEn: '2 statutory public holidays (September 2 plus 1 adjacent day).',
      corePublicDayOffsets: [0, 1],
    },
  },

  // 22. Mid-Autumn Festival (12-15/8 Lunar, anchor 15/8)
  {
    id: 'mid-autumn',
    nameVi: 'Tết Trung Thu (Rằm tháng Tám)',
    nameEn: 'Mid-Autumn Festival',
    calendarType: 'lunar',
    month: 8,
    day: 15,
    startOffset: -3,
    endOffset: 0,
    priority: BASE_CATEGORY_PRIORITIES.MAJOR_TRADITIONAL_FESTIVAL + 30,
    enabled: true,
    category: 'traditional-festival',
    themeColors: {
      primary: '#FBBF24',
      secondary: '#8B5CF6',
      accent: '#FEF08A',
      glow: 'rgba(251, 191, 36, 0.35)',
      badgeBg: 'rgba(24, 18, 54, 0.88)',
      badgeBorder: 'rgba(251, 191, 36, 0.55)',
      bannerGradient: 'linear-gradient(135deg, rgba(18, 16, 52, 0.94), rgba(44, 24, 78, 0.9))',
    },
    greetingVi: 'Tết Trung Thu – Tết Đoàn Viên.',
    greetingEn: 'Happy Mid-Autumn Festival – Reunion & Full Moon.',
    subtitleVi: 'Rằm tháng Tám – Trăng rằm tỏa sáng, đèn ông sao rực rỡ và ấm áp sum vầy.',
    subtitleEn: '15th of the 8th Lunar Month – Radiant full moon, star lanterns, mooncakes, and family reunion.',
    animationType: 'mid-autumn-moon-lanterns',
    decorationAssets: ['harvest-moon', 'star-lantern', 'mooncake-jade-rabbit'],
    optionalAudio: {
      enabledByDefault: false,
      mood: 'traditional',
      notesHz: [440, 523.25, 659.25, 783.99],
    },
    reducedMotionFallback: { showStaticMotifs: true, bannerStyle: 'festive-static' },
    officialHolidayInfo: {
      isStatutoryDayOff: false,
      statutorySummaryVi: 'Lễ hội truyền thống Tết Đoàn Viên (ngày làm việc bình thường).',
      statutorySummaryEn: 'Traditional Harvest Moon reunion festival (regular working day).',
    },
  },

  // 23. Vietnamese Women's Day (Oct 19-20, anchor Oct 20)
  {
    id: 'vietnamese-womens-day',
    nameVi: 'Ngày Phụ nữ Việt Nam (20/10)',
    nameEn: "Vietnamese Women's Day",
    calendarType: 'gregorian',
    month: 10,
    day: 20,
    startOffset: -1,
    endOffset: 0,
    priority: BASE_CATEGORY_PRIORITIES.CULTURAL_TRIBUTE + 10,
    enabled: true,
    category: 'cultural-event',
    themeColors: {
      primary: '#F472B6',
      secondary: '#FBBF24',
      accent: '#FFF1F2',
      glow: 'rgba(244, 114, 182, 0.32)',
      badgeBg: 'rgba(48, 16, 34, 0.86)',
      badgeBorder: 'rgba(244, 114, 182, 0.5)',
      bannerGradient: 'linear-gradient(135deg, rgba(44, 14, 32, 0.92), rgba(72, 24, 48, 0.88))',
    },
    greetingVi: 'Chúc mừng Ngày Phụ nữ Việt Nam 20/10.',
    greetingEn: "Happy Vietnamese Women's Day – October 20.",
    subtitleVi: 'Tôn vinh nét đẹp dịu dàng, bản lĩnh và trí tuệ của người phụ nữ Việt Nam.',
    subtitleEn: 'October 20 – Celebrating the grace, resilience, and brilliance of Vietnamese women.',
    animationType: 'ao-dai-lotus-petals',
    decorationAssets: ['lotus-rose', 'ao-dai-silk'],
    reducedMotionFallback: { showStaticMotifs: true, bannerStyle: 'calm' },
    officialHolidayInfo: {
      isStatutoryDayOff: false,
      statutorySummaryVi: 'Ngày kỷ niệm Phụ nữ Việt Nam 20/10 (ngày làm việc bình thường).',
      statutorySummaryEn: 'National celebration honoring Vietnamese women (regular working day).',
    },
  },

  // 24. Vietnamese Teachers' Day (Nov 18-20, anchor Nov 20)
  {
    id: 'teachers-day',
    nameVi: 'Ngày Nhà giáo Việt Nam (20/11)',
    nameEn: "Vietnamese Teachers' Day",
    calendarType: 'gregorian',
    month: 11,
    day: 20,
    startOffset: -2,
    endOffset: 0,
    priority: BASE_CATEGORY_PRIORITIES.CULTURAL_TRIBUTE + 20,
    enabled: true,
    category: 'cultural-event',
    themeColors: {
      primary: '#F59E0B',
      secondary: '#38BDF8',
      accent: '#FEF3C7',
      glow: 'rgba(245, 158, 11, 0.32)',
      badgeBg: 'rgba(20, 32, 48, 0.88)',
      badgeBorder: 'rgba(245, 158, 11, 0.5)',
      bannerGradient: 'linear-gradient(135deg, rgba(16, 28, 48, 0.94), rgba(36, 44, 68, 0.9))',
    },
    greetingVi: 'Tri ân người lái đò – Chúc mừng Ngày Nhà giáo Việt Nam 20/11.',
    greetingEn: "Happy Vietnamese Teachers' Day – November 20.",
    subtitleVi: 'Tôn sư trọng đạo – Kính chúc quý Thầy Cô luôn dồi dào sức khỏe và nhiệt huyết.',
    subtitleEn: 'November 20 – Deep gratitude to educators guiding generations of knowledge.',
    animationType: 'academic-tribute',
    decorationAssets: ['open-book-quill', 'graduation-cap', 'tribute-flowers'],
    reducedMotionFallback: { showStaticMotifs: true, bannerStyle: 'calm' },
    officialHolidayInfo: {
      isStatutoryDayOff: false,
      statutorySummaryVi: 'Ngày lễ tri ân Nhà giáo Việt Nam 20/11 (ngày làm việc bình thường).',
      statutorySummaryEn: 'National educators appreciation day (regular working day).',
    },
  },

  // 25. Vietnamese Culture Day (Nov 23-24, anchor Nov 24)
  {
    id: 'culture-day',
    nameVi: 'Ngày Văn hóa Việt Nam (24/11)',
    nameEn: 'Vietnamese Culture Day',
    calendarType: 'gregorian',
    month: 11,
    day: 24,
    startOffset: -1,
    endOffset: 0,
    priority: BASE_CATEGORY_PRIORITIES.CULTURAL_TRIBUTE + 15,
    enabled: true,
    category: 'cultural-event',
    themeColors: {
      primary: '#EAB308',
      secondary: '#EF4444',
      accent: '#FEF08A',
      glow: 'rgba(234, 179, 8, 0.32)',
      badgeBg: 'rgba(42, 26, 12, 0.88)',
      badgeBorder: 'rgba(234, 179, 8, 0.5)',
      bannerGradient: 'linear-gradient(135deg, rgba(40, 24, 12, 0.94), rgba(68, 36, 18, 0.9))',
    },
    greetingVi: 'Ngày Văn hóa Việt Nam – Gìn giữ và phát huy bản sắc dân tộc.',
    greetingEn: 'Vietnamese Culture Day – Preserving and Elevating National Heritage.',
    subtitleVi: 'Tôn vinh di sản văn hóa, nón lá, áo dài, tranh dân gian và tâm hồn Việt.',
    subtitleEn: 'Celebrating Vietnamese cultural heritage, traditional architecture, áo dài, nón lá, and folk art.',
    animationType: 'vietnamese-heritage',
    decorationAssets: ['non-la', 'lotus-motif', 'heritage-pavilion'],
    reducedMotionFallback: { showStaticMotifs: true, bannerStyle: 'calm' },
    officialHolidayInfo: {
      isStatutoryDayOff: false,
      statutorySummaryVi: 'Ngày Văn hóa Việt Nam 24/11.',
      statutorySummaryEn: 'Vietnamese Culture Day on November 24.',
    },
  },

  // 26. Christmas (Dec 20-26, anchor Dec 25)
  {
    id: 'christmas',
    nameVi: 'Lễ Giáng Sinh (Noel)',
    nameEn: 'Christmas',
    calendarType: 'gregorian',
    month: 12,
    day: 25,
    startOffset: -5,
    endOffset: 1,
    priority: BASE_CATEGORY_PRIORITIES.INTERNATIONAL_CELEBRATION + 20,
    enabled: true,
    category: 'international-celebration',
    themeColors: {
      primary: '#22C55E',
      secondary: '#EF4444',
      accent: '#38BDF8',
      glow: 'rgba(34, 197, 94, 0.34)',
      badgeBg: 'rgba(10, 34, 28, 0.88)',
      badgeBorder: 'rgba(56, 189, 248, 0.5)',
      bannerGradient: 'linear-gradient(135deg, rgba(10, 32, 34, 0.94), rgba(24, 44, 52, 0.9))',
    },
    greetingVi: 'Merry Christmas!',
    greetingEn: 'Merry Christmas!',
    subtitleVi: 'Giáng sinh an lành, ấm áp bên gia đình trong không gian Cyber Christmas.',
    subtitleEn: 'Wishing you a joyful, peaceful Cyber Christmas season and happy holidays.',
    animationType: 'cyber-snowfall',
    decorationAssets: ['cyber-pine-tree', 'snowflake', 'festive-led-lights'],
    optionalAudio: {
      enabledByDefault: false,
      mood: 'cyber-chime',
      notesHz: [659.25, 659.25, 659.25, 783.99, 523.25, 587.33, 659.25],
    },
    reducedMotionFallback: { showStaticMotifs: true, bannerStyle: 'festive-static' },
    officialHolidayInfo: {
      isStatutoryDayOff: false,
      statutorySummaryVi: 'Lễ Giáng sinh quốc tế (ngày làm việc bình thường tại Việt Nam).',
      statutorySummaryEn: 'International festive celebration (regular working day in Vietnam).',
    },
  },
];

export const HOLIDAY_ID_SET: ReadonlySet<string> = new Set(HOLIDAY_REGISTRY.map((h) => h.id));

export function getHolidayConfigById(id: string): HolidayConfig | undefined {
  return HOLIDAY_REGISTRY.find((h) => h.id === id);
}
