/**
 * Shared clinic domain constants, scheduling rules, and validation helpers.
 */

export const SERVICES = {
  Whitening: {
    en: 'Whitening',
    ar: 'تبييض الأسنان',
    defaultDoctor: 'sarah'
  },
  Implants: {
    en: 'Implants',
    ar: 'زراعة الأسنان',
    defaultDoctor: 'sarah'
  },
  Aligners: {
    en: 'Aligners',
    ar: 'التقويم الشفاف',
    defaultDoctor: 'omar'
  },
  'Root Canal': {
    en: 'Root Canal',
    ar: 'علاج الجذور',
    defaultDoctor: 'sarah'
  },
  Cleaning: {
    en: 'Cleaning',
    ar: 'تنظيف الأسنان',
    defaultDoctor: 'leila'
  },
  'Kids Dentistry': {
    en: 'Kids Dentistry',
    ar: 'أسنان الأطفال',
    defaultDoctor: 'leila'
  }
};

export const DOCTORS = {
  sarah: {
    key: 'sarah',
    en: 'Dr. Sarah Al-Mansoor',
    ar: 'د. سارة المنصور',
    roleEn: 'Cosmetic & Restorative Dentist',
    roleAr: 'تجميل وترميم الأسنان'
  },
  omar: {
    key: 'omar',
    en: 'Dr. Omar Haddad',
    ar: 'د. عمر حداد',
    roleEn: 'Orthodontist & Aligners Specialist',
    roleAr: 'تقويم الأسنان والتقويم الشفاف'
  },
  leila: {
    key: 'leila',
    en: 'Dr. Leila Farouk',
    ar: 'د. ليلى فاروق',
    roleEn: 'Pediatric & Preventive Dentist',
    roleAr: 'طب أسنان الأطفال والوقاية'
  }
};

const DAY_NAMES_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const DAY_NAMES_AR = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];

const SAT_THU_SLOTS = [
  '09:00 AM',
  '10:30 AM',
  '12:00 PM',
  '02:00 PM',
  '03:30 PM',
  '05:00 PM',
  '06:30 PM',
  '08:00 PM'
];

const FRIDAY_SLOTS = [
  '02:00 PM',
  '03:30 PM',
  '05:00 PM',
  '06:30 PM',
  '07:30 PM'
];

/**
 * Validates YYYY-MM-DD strictly and returns day metadata and clinic slots.
 */
export function getScheduleForDate(dateStr) {
  if (typeof dateStr !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return null;
  }

  const [y, m, d] = dateStr.split('-').map(Number);
  const utcDate = new Date(Date.UTC(y, m - 1, d));
  if (
    utcDate.getUTCFullYear() !== y ||
    utcDate.getUTCMonth() !== m - 1 ||
    utcDate.getUTCDate() !== d
  ) {
    return null;
  }

  const dayOfWeek = utcDate.getUTCDay();
  const isFriday = dayOfWeek === 5;
  return {
    date: dateStr,
    dayOfWeek,
    dayNameEn: DAY_NAMES_EN[dayOfWeek],
    dayNameAr: DAY_NAMES_AR[dayOfWeek],
    slots: isFriday ? FRIDAY_SLOTS : SAT_THU_SLOTS
  };
}

/**
 * Returns true if the given YYYY-MM-DD date is strictly before the earliest active timezone date.
 */
export function isDateInPast(dateStr) {
  const earliestTodayUtcMinus12 = new Date(Date.now() - 12 * 3600 * 1000)
    .toISOString()
    .slice(0, 10);
  return dateStr < earliestTodayUtcMinus12;
}

/**
 * Normalizes a Postgres DATE value into YYYY-MM-DD.
 */
export function normalizeDateValue(value) {
  if (!value) return '';
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  const str = String(value);
  return str.slice(0, 10);
}
