import { createSuiteRunner } from './testUtils';
import { TOUR_STEPS } from '../context/TourContext';
import {
  getRelativeLuminance,
  getContrastRatio,
  meetsWcagAA,
} from '../utils/contrast';
import {
  toTurkishUpperCase,
  toTurkishLowerCase,
  toSentenceCaseTr,
} from '../utils/turkishText';
import {
  validateFullName,
  validateEmail,
  validateUniversityDepartment,
  validatePassword,
  validateNewPassword,
  validateTermsAccepted,
} from '../utils/validation';
import { DesignTokens } from '../theme/colors';
import { Spacing, Radius, Sizing } from '../theme/spacing';
import {
  TypeScale,
  Typography,
  FontFamily,
  MAX_FONT_SIZE_MULTIPLIER,
  MAX_HEADING_FONT_SIZE_MULTIPLIER,
} from '../theme/typography';
import { TURKISH_GLYPH_TEST } from '../components/ui/FontComparisonModal';
import { AMBIENT_OPACITY_PRESETS } from '../components/ui/AppBackground';

const { test, expect, runSuite } = createSuiteRunner(
  'LEVEL 1: UNIT TESTS (TypeScale, WCAG Contrast + Ambient Vector BG, Turkish Casing, Validation, Tokens)'
);

// 1. WCAG Contrast Tests
test('WCAG 2.1 contrast ratio calculator computes accurate luminance & ratios', () => {
  expect(getRelativeLuminance('#000000')).toBe(0);
  expect(getRelativeLuminance('#FFFFFF')).toBe(1);
  expect(getContrastRatio('#FFFFFF', '#000000')).toBe(21);
});

test('All DesignTokens text/background pairs pass WCAG AA (>= 4.5:1)', () => {
  const pairs = [
    { name: 'text.primary on bg.base', fg: DesignTokens.text.primary, bg: DesignTokens.bg.base },
    { name: 'text.primary on bg.surface', fg: DesignTokens.text.primary, bg: DesignTokens.bg.surface },
    { name: 'text.secondary on bg.base', fg: DesignTokens.text.secondary, bg: DesignTokens.bg.base },
    { name: 'text.secondary on bg.surface', fg: DesignTokens.text.secondary, bg: DesignTokens.bg.surface },
    { name: 'text.tertiary on bg.base', fg: DesignTokens.text.tertiary, bg: DesignTokens.bg.base },
    { name: 'text.tertiary on bg.surface', fg: DesignTokens.text.tertiary, bg: DesignTokens.bg.surface },
    { name: 'text.onAccent on brand.orange', fg: DesignTokens.text.onAccent, bg: DesignTokens.brand.orange },
  ];

  for (const p of pairs) {
    const ratio = getContrastRatio(p.fg, p.bg);
    expect(ratio).toBeGreaterThanOrEqual(4.5);
    expect(meetsWcagAA(p.fg, p.bg)).toBe(true);
  }
});

function blendHexOverBase(fgHex: string, bgHex: string, alpha: number): string {
  const parse = (h: string) => {
    const clean = h.replace('#', '');
    return [
      parseInt(clean.slice(0, 2), 16),
      parseInt(clean.slice(2, 4), 16),
      parseInt(clean.slice(4, 6), 16),
    ];
  };
  const [fr, fg, fb] = parse(fgHex);
  const [br, bg, bb] = parse(bgHex);
  const r = Math.round(br * (1 - alpha) + fr * alpha);
  const g = Math.round(bg * (1 - alpha) + fg * alpha);
  const b = Math.round(bb * (1 - alpha) + fb * alpha);
  return `#${[r, g, b].map((c) => c.toString(16).padStart(2, '0')).join('')}`;
}

test('Ambient vector background presets preserve WCAG AA (>= 4.5:1) with text.secondary at peak stop opacities', () => {
  for (const mode of ['auth', 'list'] as const) {
    const preset = AMBIENT_OPACITY_PRESETS[mode];
    const peakBlueBg = blendHexOverBase(
      DesignTokens.banner.blue,
      DesignTokens.bg.base,
      preset.blueOrb * preset.layerOpacity
    );
    const peakOrangeBg = blendHexOverBase(
      DesignTokens.brand.orange,
      DesignTokens.bg.base,
      preset.orangeOrb * preset.layerOpacity
    );

    expect(getContrastRatio(DesignTokens.text.secondary, peakBlueBg)).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio(DesignTokens.text.secondary, peakOrangeBg)).toBeGreaterThanOrEqual(4.5);
  }
});

test('DesignTokens contains no pure #000/#000000 or pure #FFF/#FFFFFF', () => {
  const json = JSON.stringify(DesignTokens).toUpperCase();
  expect(json.includes('"#000"')).toBe(false);
  expect(json.includes('"#000000"')).toBe(false);
  expect(json.includes('"#FFF"')).toBe(false);
  expect(json.includes('"#FFFFFF"')).toBe(false);
});

// 2. Turkish Casing & Glyph Tests
test('Turkish uppercase/lowercase preserves İ/i and I/ı accurately and includes full Turkish glyph test string', () => {
  expect(toTurkishUpperCase('iıışğüöç')).toBe('İIIŞĞÜÖÇ');
  expect(toTurkishLowerCase('İIIŞĞÜÖÇ')).toBe('iıışğüöç');
  expect(toTurkishUpperCase('iletişim')).toBe('İLETİŞİM');
  expect(toTurkishLowerCase('IĞDIR')).toBe('ığdır');
  expect(TURKISH_GLYPH_TEST).toBe('Ağ Şİ Çö Üı İiIı ğüşiöç');
  expect(TURKISH_GLYPH_TEST.toLocaleUpperCase('tr-TR')).toBe('AĞ Şİ ÇÖ ÜI İİII ĞÜŞİÖÇ');
});

test('toSentenceCaseTr converts shouting uppercase Turkish headers to clean sentence case', () => {
  expect(toSentenceCaseTr('TEKNOLOJİLER')).toBe('Teknolojiler');
  expect(toSentenceCaseTr('AÇIK POZİSYONLAR')).toBe('Açık pozisyonlar');
  expect(toSentenceCaseTr('MEVCUT EKİP')).toBe('Mevcut ekip');
  expect(toSentenceCaseTr('İLETİŞİM BİLGİLERİ')).toBe('İletişim bilgileri');
});

// 3. Form Validation Unit Tests
test('validateFullName trims whitespace and enforces 2..80 char bounds', () => {
  expect(validateFullName('').valid).toBe(false);
  expect(validateFullName('   ').valid).toBe(false);
  expect(validateFullName('A').valid).toBe(false);
  const ok = validateFullName('  Ahmet   Yılmaz  ');
  expect(ok.valid).toBe(true);
  expect(ok.sanitizedValue).toBe('Ahmet Yılmaz');
});

test('validateEmail trims, lowercases, and validates email format', () => {
  expect(validateEmail('').valid).toBe(false);
  expect(validateEmail('gecersiz-mail').valid).toBe(false);
  expect(validateEmail('kullanici@').valid).toBe(false);
  const ok = validateEmail('  Selin.Kaya@ITU.edu.tr ');
  expect(ok.valid).toBe(true);
  expect(ok.sanitizedValue).toBe('selin.kaya@itu.edu.tr');
});

test('validateUniversityDepartment requires at least 3 chars', () => {
  expect(validateUniversityDepartment('').valid).toBe(false);
  expect(validateUniversityDepartment('İT').valid).toBe(false);
  const ok = validateUniversityDepartment(' İTÜ – Bilgisayar Müh. ');
  expect(ok.valid).toBe(true);
  expect(ok.sanitizedValue).toBe('İTÜ – Bilgisayar Müh.');
});

test('validatePassword enforces minimum 8 characters and never echoes password in sanitizedValue', () => {
  expect(validatePassword('').valid).toBe(false);
  expect(validatePassword('1234567').valid).toBe(false);
  const ok = validatePassword('GucluSifre123');
  expect(ok.valid).toBe(true);
  expect(ok.sanitizedValue).toBe('');
});

test('validateNewPassword matches backend rules (upper, lower, digit, symbol)', () => {
  expect(validateNewPassword('sifre1234').valid).toBe(false);
  expect(validateNewPassword('GucluSifre123').error).toContain('sembol');
  expect(validateNewPassword('GUCLU.2026').error).toContain('küçük harf');
  expect(validateNewPassword('Şifre.2026').error).toContain('büyük harf');
  expect(validateNewPassword('Sifre.ğ2026').valid).toBe(true);
  expect(validateNewPassword('GucluSifre2026!').valid).toBe(true);
});

test('validateTermsAccepted blocks when false and returns calm Turkish warning', () => {
  const blocked = validateTermsAccepted(false);
  expect(blocked.valid).toBe(false);
  expect(blocked.error).toBe('Devam etmek için koşulları onaylaman gerekiyor');
  expect(validateTermsAccepted(true).valid).toBe(true);
});

// 4. Token System & Larger Font Scale Integrity Tests
test('Spacing values are strictly divisible by 4', () => {
  for (const val of Object.values(Spacing)) {
    expect(val % 4).toBe(0);
  }
});

test('Sizing enforces minimum 44dp chip/filter height, 48dp touch target, 54dp primary button/input, 24dp checkbox box', () => {
  expect(Sizing.chipHeight).toBeGreaterThanOrEqual(44);
  expect(Sizing.filterChipHeight).toBeGreaterThanOrEqual(44);
  expect(Sizing.minTouchTarget).toBeGreaterThanOrEqual(48);
  expect(Sizing.buttonPrimary).toBeGreaterThanOrEqual(52);
  expect(Sizing.buttonPrimary).toBeLessThanOrEqual(56);
  expect(Sizing.inputHeight).toBeGreaterThanOrEqual(52);
  expect(Sizing.inputHeight).toBeLessThanOrEqual(56);
  expect(Sizing.checkboxBox).toBe(24);
  expect(Sizing.checkboxTouch).toBe(48);
});

test('Radius scale matches 8 (chip), 12 (card), 16 (panel), 9999 (full)', () => {
  expect(Radius.chip).toBe(8);
  expect(Radius.card).toBe(12);
  expect(Radius.panel).toBe(16);
  expect(Radius.full).toBe(9999);
});

test('TypeScale minimum is 14dp and strictly ascending (14 < 15 < 16 < 17 < 18 < 20 < 22 < 28) with Manrope font family', () => {
  expect(TypeScale.caption).toBe(14);
  expect(TypeScale.label).toBe(15);
  expect(TypeScale.chip).toBe(16);
  expect(TypeScale.body).toBe(17);
  expect(TypeScale.bodyStrong).toBe(18);
  expect(TypeScale.cardTitle).toBe(20);
  expect(TypeScale.title).toBe(22);
  expect(TypeScale.headline).toBe(28);

  const ordered = [
    TypeScale.caption,
    TypeScale.label,
    TypeScale.chip,
    TypeScale.body,
    TypeScale.bodyStrong,
    TypeScale.cardTitle,
    TypeScale.title,
    TypeScale.headline,
  ];
  for (let i = 0; i < ordered.length; i++) {
    expect(ordered[i]).toBeGreaterThanOrEqual(14);
    if (i > 0) {
      expect(ordered[i] > ordered[i - 1]).toBe(true);
    }
  }

  expect(Typography.body.fontSize).toBe(17);
  expect(Typography.body.lineHeight).toBe(25);
  expect(Typography.cardTitle.fontSize).toBe(20);
  expect(Typography.title.fontSize).toBe(22);
  expect(Typography.headline.fontSize).toBe(28);
  expect(Typography.headline.letterSpacing).toBe(0);
  expect(FontFamily.regular).toBe('Manrope-Regular');
  expect(FontFamily.medium).toBe('Manrope-Medium');
  expect(FontFamily.bold).toBe('Manrope-Bold');
  expect(MAX_FONT_SIZE_MULTIPLIER).toBe(1.4);
  expect(MAX_HEADING_FONT_SIZE_MULTIPLIER).toBe(1.2);
});

test('Rehber turu: en fazla 6 adım, her hedef tek, kısa Türkçe anlatımlar', () => {
  expect(TOUR_STEPS.length).toBe(6);
  const targets = TOUR_STEPS.map((s) => s.target);
  expect(new Set(targets).size).toBe(targets.length);
  expect(targets[0]).toBe('explore-card');
  expect(targets[2]).toBe('tab-create');
  TOUR_STEPS.forEach((s) => {
    expect(s.title.length > 0).toBe(true);
    expect(s.text.length <= 90).toBe(true);
  });
});

export { runSuite };
