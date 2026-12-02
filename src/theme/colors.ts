/**
 * TeamLink - Centralized Design Tokens & Theme Color System
 * Single source of truth for colors, surfaces, semantic tokens, and WCAG AA contrast pairs.
 */

export const DesignTokens = {
    bg: {
        base: '#0A0E17',
        surface: '#1E293B',
        elevated: '#263449',
        header: '#0D1320',
        scrim: 'rgba(10, 14, 23, 0.76)',
        overlay: 'rgba(10, 14, 23, 0.76)',
    },
    brand: {
        navy: '#010028',
        navyPalette: '#010038',
        indigo: '#2D3A80',
        indigoPalette: '#293A80',
        blue: '#5F7FC5',
        bluePalette: '#537EC5',
        blueMuted: 'rgba(95, 127, 197, 0.14)',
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
        primary: '#E8ECF4',   // 16.1:1 on bg.base (#0A0E17), 11.7:1 on bg.surface (#1E293B)
        secondary: '#B0BDD0', // 9.8:1 on bg.base (#0A0E17), 7.1:1 on bg.surface (#1E293B)
        tertiary: '#8A99B2',  // 6.3:1 on bg.base (#0A0E17), 4.6:1 on bg.surface (#1E293B)
        muted: '#8A99B2',     // Alias for tertiary (WCAG AA >= 4.5:1 on both surfaces)
        subtle: '#B0BDD0',
        onAccent: '#0A0E17',  // 8.6:1 on brand.orange (#E59A40)
    },
    border: {
        subtle: '#233044',
        strong: '#475874',
        focus: '#5F7FC5',
        card: '#263449',
        orangeActive: 'rgba(229, 154, 64, 0.40)',
    },
    semantic: {
        success: '#22C55E',
        warning: '#E59A40',
        danger: '#EF4444',
        error: '#EF4444',
        info: '#5F7FC5',
    },
    status: {
        successBg: 'rgba(34, 197, 94, 0.12)',
        warningBg: 'rgba(229, 154, 64, 0.14)',
        dangerBg: 'rgba(239, 68, 68, 0.12)',
        infoBg: 'rgba(95, 127, 197, 0.14)',
    },
} as const;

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

const Shared = {
    bg: DesignTokens.bg,
    brand: DesignTokens.brand,
    logo: DesignTokens.logo,
    banner: DesignTokens.banner,
    border: DesignTokens.border,
    status: DesignTokens.status,
    powerOrange: DesignTokens.brand.orange,
    powerGold: DesignTokens.logo.yellow,
    powerCyan: DesignTokens.logo.blue,
    powerBlue: DesignTokens.brand.blue,
    error: DesignTokens.semantic.danger,
    success: DesignTokens.semantic.success,
    warning: DesignTokens.semantic.warning,
    danger: DesignTokens.semantic.danger,
    semantic: DesignTokens.semantic,
    categories: {
        yazilim: DesignTokens.brand.blue,
        tasarim: DesignTokens.brand.indigo,
        pazarlama: DesignTokens.brand.orange,
        mobil: DesignTokens.semantic.success,
        ai: DesignTokens.brand.blue,
        web: DesignTokens.logo.blue,
        veri: DesignTokens.brand.indigo,
        diger: DesignTokens.text.tertiary,
    },
};

export const DarkColors = {
    ...Shared,
    powerDark: DesignTokens.bg.base,
    background: {
        primary: DesignTokens.bg.base,
        secondary: DesignTokens.bg.surface,
    },
    surface: DesignTokens.bg.surface,
    text: {
        primary: DesignTokens.text.primary,
        secondary: DesignTokens.text.secondary,
        tertiary: DesignTokens.text.tertiary,
        muted: DesignTokens.text.tertiary,
        onAccent: DesignTokens.text.onAccent,
    },
    interactive: {
        hover: DesignTokens.brand.orangeSubtle,
        active: 'rgba(229, 154, 64, 0.22)',
    },
    glass: {
        background: DesignTokens.bg.surface,
        backgroundHover: DesignTokens.bg.elevated,
        backgroundActive: DesignTokens.brand.orangeSubtle,
        border: DesignTokens.border.subtle,
        borderLight: DesignTokens.border.subtle,
        text: DesignTokens.text.primary,
        textMuted: DesignTokens.text.tertiary,
    },
};

export const LightColors = {
    ...Shared,
    powerDark: '#F7F9FC',
    background: {
        primary: '#F7F9FC',
        secondary: '#E8ECF4',
    },
    surface: '#E8ECF4',
    text: {
        primary: DesignTokens.brand.navy,
        secondary: DesignTokens.logo.navy,
        tertiary: '#475874',
        muted: '#475874',
        onAccent: DesignTokens.bg.base,
    },
    interactive: {
        hover: 'rgba(27, 63, 115, 0.06)',
        active: DesignTokens.brand.orangeSubtle,
    },
    glass: {
        background: '#E8ECF4',
        backgroundHover: '#DCE3EE',
        backgroundActive: DesignTokens.brand.orangeSubtle,
        border: '#CBD5E1',
        borderLight: '#CBD5E1',
        text: DesignTokens.brand.navy,
        textMuted: '#475874',
    },
};

export const getColors = (isDarkMode: boolean) => (isDarkMode ? DarkColors : LightColors);

export const Colors = DarkColors;
