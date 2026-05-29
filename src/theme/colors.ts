/**
 * TeamLink - Theme Color System
 * Includes Cinematic Dark & Bright Light modes
 */

export const Palette = {
    // Shared fixed colors
    orange: '#F97316',
    orangeDark: '#EA580C',
    yellow: '#EAB308',
    red: '#EF4444',
    green: '#22C55E',
    // Legacy colors for backwards compatibility
    canvas: '#02050C',
    surface: 'rgba(255, 255, 255, 0.04)',
    overlay: 'rgba(0,0,0,0.5)',
    textWhite: '#FFFFFF',
    textBody: '#F1F5F9',
    textBodyMuted: 'rgba(241, 245, 249, 0.50)',
} as const;

export const Gradients = {
    primary: [Palette.orange, Palette.orangeDark] as const,
    accent: [Palette.yellow, Palette.orange] as const,
    accentReverse: [Palette.orange, Palette.yellow] as const,
} as const;

// Base shared semantic and category colors
const Shared = {
    powerOrange: Palette.orange,
    powerGold: Palette.yellow,
    powerCyan: '#06B6D4',
    powerBlue: '#3B82F6',
    error: Palette.red,
    semantic: {
        success: '#10B981',
        error: '#EF4444',
        info: '#3B82F6',
        warning: '#F59E0B',
    },
    categories: {
        yazilim: '#3B82F6',
        tasarim: '#EC4899',
        pazarlama: '#F59E0B',
        mobil: '#10B981',
        ai: '#8B5CF6',
        web: '#06B6D4',
        veri: '#6366F1',
        diger: '#64748B',
    }
};

export const DarkColors = {
    ...Shared,
    powerDark: '#02050C',
    background: {
        primary: '#02050C',
        secondary: '#0F172A', // Koyu Lacivert (Secondary)
    },
    surface: '#0F172A', // Koyu Lacivert (Secondary)
    text: {
        primary: '#FFFFFF',
        secondary: '#F1F5F9',
        tertiary: 'rgba(241, 245, 249, 0.50)',
        muted: 'rgba(241, 245, 249, 0.30)',
    },
    interactive: {
        hover: 'rgba(255,255,255,0.1)',
        active: 'rgba(255,255,255,0.05)',
    },
    glass: {
        background: 'rgba(15, 23, 42, 0.60)',
        backgroundHover: 'rgba(15, 23, 42, 0.80)',
        backgroundActive: 'rgba(249, 115, 22, 0.15)',
        border: 'rgba(249, 115, 22, 0.12)',
        borderLight: 'rgba(255, 255, 255, 0.08)',
        text: '#FFFFFF',
        textMuted: '#86736A',
    },
};

export const LightColors = {
    ...Shared,
    powerDark: '#F8FAFC', // Used for fallback backgrounds
    background: {
        primary: '#F8FAFC',
        secondary: '#FFFFFF',
    },
    surface: '#FFFFFF',
    text: {
        primary: '#004577', // Koyu Lacivert
        secondary: '#006699', // Mavi
        tertiary: '#6C3301', // Koyu Kahve
        muted: '#86736A',
    },
    interactive: {
        hover: 'rgba(0,69,119,0.05)',
        active: 'rgba(0,69,119,0.1)',
    },
    glass: {
        background: 'rgba(255, 255, 255, 0.95)',
        backgroundHover: '#FFFFFF',
        backgroundActive: 'rgba(108, 51, 1, 0.08)',
        border: 'rgba(0, 102, 153, 0.15)',
        borderLight: 'rgba(0, 69, 119, 0.1)',
        text: '#004577',
        textMuted: '#6C3301',
    },
};

// Return colors based on theme
export const getColors = (isDarkMode: boolean) => isDarkMode ? DarkColors : LightColors;

// Default export mapping to Dark for legacy imports without getColors
export const Colors = DarkColors;
