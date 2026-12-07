/**
 * TeamLink - Centralized Design Tokens & Theme Color System
 * Single source of truth for colors, surfaces, semantic tokens, and WCAG AA contrast pairs.
 */

export const DarkTokens = {
    bg: {
        base: '#0B0F19',
        surface: '#161E2E',
        elevated: '#1F2A3D',
        header: '#0E1422',
        scrim: 'rgba(6, 9, 18, 0.72)',
        overlay: 'rgba(6, 9, 18, 0.72)',
    },
    brand: {
        navy: '#010028',
        navyPalette: '#010038',
        indigo: '#2D3A80',
        indigoPalette: '#293A80',
        blue: '#7B9BE0',
        bluePalette: '#537EC5',
        blueMuted: 'rgba(123, 155, 224, 0.16)',
        orange: '#E59A40',
        orangePressed: '#CE842C',
        orangeDeep: '#C67A22',
        orangeSubtle: 'rgba(229, 154, 64, 0.14)',
        orangeMuted: 'rgba(229, 154, 64, 0.14)',
    },
    logo: {
        containerBg: '#F7F9FC',
        containerBorder: '#E3E8F0',
        lineGray: '#C5CEDB',
        navy: '#1B3F73',
        blue: '#2A6296',
        orange: '#E87A35',
        yellow: '#E0B43C',
    },
    banner: {
        blue: '#3A70BE',
        orange: '#E88A35',
        red: '#D63E32',
    },
    text: {
        primary: '#EEF2F8',   // 17.0:1 on bg.base, 14.8:1 on bg.surface
        secondary: '#B6C2D6', // 9.3:1 on bg.surface
        tertiary: '#8D9BB4',  // 5.9:1 on bg.surface, 5.1:1 on bg.elevated
        muted: '#8D9BB4',
        subtle: '#B6C2D6',
        onAccent: '#0B0F19',  // 8.2:1 on brand.orange
        onMedia: '#F7F9FC',   // icons/text over photos and saturated fills, both themes
    },
    border: {
        subtle: '#2A3650',
        strong: '#4F607F',
        focus: '#7B9BE0',
        card: '#26324A',
        orangeActive: 'rgba(229, 154, 64, 0.45)',
    },
    semantic: {
        success: '#22C55E',
        warning: '#E59A40',
        danger: '#EF4444',
        error: '#EF4444',
        info: '#7B9BE0',
    },
    status: {
        successBg: 'rgba(34, 197, 94, 0.14)',
        warningBg: 'rgba(229, 154, 64, 0.14)',
        dangerBg: 'rgba(239, 68, 68, 0.14)',
        infoBg: 'rgba(123, 155, 224, 0.16)',
    },
};

/** Same shape as the dark set: every themed component reads one of these two. */
export type ThemeTokens = typeof DarkTokens;

export const LightTokens: ThemeTokens = {
    bg: {
        base: '#F3F5F9',
        surface: '#FCFDFE',
        elevated: '#E9EEF5',
        header: '#FCFDFE',
        scrim: 'rgba(15, 23, 42, 0.45)',
        overlay: 'rgba(15, 23, 42, 0.45)',
    },
    brand: {
        navy: '#0F172A',
        navyPalette: '#010038',
        indigo: '#2D3A80',
        indigoPalette: '#293A80',
        blue: '#3559A8',
        bluePalette: '#3559A8',
        blueMuted: 'rgba(53, 89, 168, 0.10)',
        orange: '#B45309',
        orangePressed: '#92400E',
        orangeDeep: '#92400E',
        orangeSubtle: 'rgba(180, 83, 9, 0.10)',
        orangeMuted: 'rgba(180, 83, 9, 0.10)',
    },
    logo: DarkTokens.logo,
    banner: DarkTokens.banner,
    text: {
        primary: '#0F172A',   // 17.5:1 on bg.surface
        secondary: '#334155', // 9.6:1 on bg.base
        tertiary: '#526075',  // 6.3:1 on bg.surface, 5.7:1 on bg.elevated
        muted: '#526075',
        subtle: '#334155',
        onAccent: '#FCFDFE',  // 5.0:1 on brand.orange
        onMedia: '#F7F9FC',
    },
    border: {
        subtle: '#C9D2DF',
        strong: '#64748B',
        focus: '#3559A8',
        card: '#C9D2DF',
        orangeActive: 'rgba(180, 83, 9, 0.45)',
    },
    semantic: {
        success: '#15803D',
        warning: '#B45309',
        danger: '#DC2626',
        error: '#DC2626',
        info: '#3559A8',
    },
    status: {
        successBg: 'rgba(21, 128, 61, 0.10)',
        warningBg: 'rgba(180, 83, 9, 0.10)',
        dangerBg: 'rgba(220, 38, 38, 0.10)',
        infoBg: 'rgba(53, 89, 168, 0.10)',
    },
};

export const getTokens = (isDarkMode: boolean): ThemeTokens => (isDarkMode ? DarkTokens : LightTokens);

/**
 * Static dark token set. Prefer `useTokens()` / `makeStyles()` in components so
 * light mode works; this export stays for non-React code and tests.
 */
export const DesignTokens = DarkTokens;

export const Palette = {
    orange: DesignTokens.brand.orange,
    orangeDark: DesignTokens.brand.orangePressed,
    yellow: DesignTokens.logo.yellow,
    red: DesignTokens.semantic.danger,
    green: DesignTokens.semantic.success,
    canvas: DesignTokens.bg.base,
    surface: DesignTokens.bg.surface,
    overlay: DesignTokens.bg.scrim,
    textWhite: DesignTokens.text.primary,
    textBody: DesignTokens.text.secondary,
    textBodyMuted: DesignTokens.text.tertiary,
} as const;

export const Gradients = {
    primary: [DesignTokens.brand.orange, DesignTokens.brand.orange] as const,
    accent: [DesignTokens.brand.orange, DesignTokens.brand.orange] as const,
    accentReverse: [DesignTokens.brand.orangePressed, DesignTokens.brand.orangePressed] as const,
} as const;

const buildLegacyColors = (t: ThemeTokens) => ({
    bg: t.bg,
    brand: t.brand,
    logo: t.logo,
    banner: t.banner,
    border: t.border,
    status: t.status,
    powerOrange: t.brand.orange,
    powerGold: t.logo.yellow,
    powerCyan: t.logo.blue,
    powerBlue: t.brand.blue,
    error: t.semantic.danger,
    success: t.semantic.success,
    warning: t.semantic.warning,
    danger: t.semantic.danger,
    semantic: t.semantic,
    categories: {
        yazilim: t.brand.blue,
        tasarim: t.brand.indigo,
        pazarlama: t.brand.orange,
        mobil: t.semantic.success,
        ai: t.brand.blue,
        web: t.logo.blue,
        veri: t.brand.indigo,
        diger: t.text.tertiary,
    },
    powerDark: t.bg.base,
    background: {
        primary: t.bg.base,
        secondary: t.bg.surface,
    },
    surface: t.bg.surface,
    text: {
        primary: t.text.primary,
        secondary: t.text.secondary,
        tertiary: t.text.tertiary,
        muted: t.text.tertiary,
        onAccent: t.text.onAccent,
    },
    interactive: {
        hover: t.brand.orangeSubtle,
        active: t.brand.orangeMuted,
    },
    glass: {
        background: t.bg.surface,
        backgroundHover: t.bg.elevated,
        backgroundActive: t.brand.orangeSubtle,
        border: t.border.subtle,
        borderLight: t.border.subtle,
        text: t.text.primary,
        textMuted: t.text.tertiary,
    },
});

export const DarkColors = buildLegacyColors(DarkTokens);
export const LightColors = buildLegacyColors(LightTokens);

export const getColors = (isDarkMode: boolean) => (isDarkMode ? DarkColors : LightColors);

export const Colors = DarkColors;

/**
 * Maps every dark token value to its light counterpart (walking both token
 * trees in parallel). Used by makeStyles to adapt styles that still carry a
 * dark value, e.g. the default colors baked into `Typography`.
 */
const buildDarkToLightMap = () => {
    const map: Record<string, string> = {};
    const walk = (dark: any, light: any) => {
        Object.keys(dark).forEach((key) => {
            const d = dark[key];
            const l = light[key];
            if (typeof d === 'string' && typeof l === 'string') {
                const k = d.toUpperCase();
                if (!(k in map)) map[k] = l;
            } else if (d && typeof d === 'object' && l && typeof l === 'object') {
                walk(d, l);
            }
        });
    };
    walk(DarkTokens, LightTokens);
    return map;
};

export const DarkToLightColorMap = buildDarkToLightMap();

const DarkToLightTextMap: Record<string, string> = Object.keys(DarkTokens.text).reduce(
    (acc, key) => {
        const k = key as keyof ThemeTokens['text'];
        acc[DarkTokens.text[k].toUpperCase()] = LightTokens.text[k];
        return acc;
    },
    {} as Record<string, string>
);

/** Light counterpart of a dark token value; `isTextColor` prefers text tokens. */
export const toLightColor = (value: string, isTextColor = false): string => {
    const k = value.toUpperCase();
    return (isTextColor ? DarkToLightTextMap[k] : undefined) ?? DarkToLightColorMap[k] ?? value;
};
