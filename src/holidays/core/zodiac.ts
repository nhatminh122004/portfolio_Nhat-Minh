export interface VietnameseZodiacInfo {
  lunarYear: number;
  stemVi: string;
  branchVi: string;
  canChi: string;
  animalVi: string;
  animalEn: string;
  branchIndex: number;
  stemIndex: number;
}

const HEAVENLY_STEMS_VI = [
  'Giáp',
  'Ất',
  'Bính',
  'Đinh',
  'Mậu',
  'Kỷ',
  'Canh',
  'Tân',
  'Nhâm',
  'Quý',
] as const;

/**
 * Authentic Vietnamese 12 Zodiac Animals (Con Giáp Việt Nam):
 * - Sửu = Trâu / Buffalo (not Ox)
 * - Mão = Mèo / Cat (not Rabbit)
 */
const EARTHLY_BRANCHES: ReadonlyArray<{
  branchVi: string;
  animalVi: string;
  animalEn: string;
}> = [
  { branchVi: 'Tý', animalVi: 'Chuột', animalEn: 'Rat' },
  { branchVi: 'Sửu', animalVi: 'Trâu', animalEn: 'Buffalo' },
  { branchVi: 'Dần', animalVi: 'Hổ', animalEn: 'Tiger' },
  { branchVi: 'Mão', animalVi: 'Mèo', animalEn: 'Cat' },
  { branchVi: 'Thìn', animalVi: 'Rồng', animalEn: 'Dragon' },
  { branchVi: 'Tỵ', animalVi: 'Rắn', animalEn: 'Snake' },
  { branchVi: 'Ngọ', animalVi: 'Ngựa', animalEn: 'Horse' },
  { branchVi: 'Mùi', animalVi: 'Dê', animalEn: 'Goat' },
  { branchVi: 'Thân', animalVi: 'Khỉ', animalEn: 'Monkey' },
  { branchVi: 'Dậu', animalVi: 'Gà', animalEn: 'Rooster' },
  { branchVi: 'Tuất', animalVi: 'Chó', animalEn: 'Dog' },
  { branchVi: 'Hợi', animalVi: 'Lợn', animalEn: 'Pig' },
];

function positiveMod(n: number, m: number): number {
  return ((n % m) + m) % m;
}

export function getVietnameseZodiac(lunarYear: number): VietnameseZodiacInfo {
  const stemIndex = positiveMod(lunarYear + 6, 10);
  const branchIndex = positiveMod(lunarYear + 8, 12);
  const stemVi = HEAVENLY_STEMS_VI[stemIndex];
  const branch = EARTHLY_BRANCHES[branchIndex];

  return {
    lunarYear,
    stemVi,
    branchVi: branch.branchVi,
    canChi: `${stemVi} ${branch.branchVi}`,
    animalVi: branch.animalVi,
    animalEn: branch.animalEn,
    branchIndex,
    stemIndex,
  };
}
