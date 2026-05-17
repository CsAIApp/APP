/**
 * TeamLink - Cinematic Ultra-Dark Production UI Color System
 * Strictly enforces the Section II specifications.
 */

export const Palette = {
    canvas: '#02050C',
    surface: 'rgba(255, 255, 255, 0.04)',
    elevatedSurface: 'rgba(255, 255, 255, 0.07)',
    overlay: 'rgba(2, 5, 12, 0.85)',

    // Accents
    orange: '#F97316',
    orangeDark: '#EA580C',
    yellow: '#EAB308',
    red: '#EF4444',

    // Text
    textBody: '#F1F5F9',
    textBodyMuted: 'rgba(241, 245, 249, 0.6)',
    textWhite: '#FFFFFF',

    // Edge Glow (hover/active state) base colors
    edgeGlowBase: 'rgba(249, 115, 22, 0.15)',
    edgeGlowActive: 'rgba(249, 115, 22, 0.35)',
} as const;

export const Gradients = {
    primary: [Palette.orange, Palette.orangeDark] as const,
    auroraA: ['rgba(249,115,22,0.07)', 'transparent'] as const,
    auroraB: ['rgba(234,179,8,0.05)', 'transparent'] as const,
    auroraC: ['rgba(239,68,68,0.04)', 'transparent'] as const,
    accent: [Palette.yellow, Palette.orange] as const,
    accentReverse: [Palette.orange, Palette.yellow] as const,
} as const;

// Legacy compatibility for existing screens while migrating
export const Colors = {
    background: {
        primary: Palette.canvas,
        secondary: Palette.surface,
    },
    surface: Palette.surface,
    text: {
        primary: Palette.textWhite,
        secondary: Palette.textBody,
        tertiary: Palette.textBodyMuted,
        muted: Palette.textBodyMuted,
    },
    accent: Palette.orange,
    powerOrange: Palette.orange,
    powerGold: Palette.yellow,
    powerCyan: '#06B6D4',
    powerBlue: '#3B82F6',
    powerDark: Palette.canvas,
    error: Palette.red,
    interactive: {
        hover: 'rgba(255,255,255,0.1)',
        active: 'rgba(255,255,255,0.05)',
    },
    glass: {
        background: 'rgba(255,255,255,0.04)',
        backgroundHover: 'rgba(255,255,255,0.08)',
        backgroundActive: 'rgba(255,255,255,0.12)',
        border: 'rgba(255,255,255,0.05)',
        borderLight: 'rgba(255,255,255,0.1)',
        text: Palette.textWhite,
        textMuted: Palette.textBodyMuted,
    },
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

// Mock getColors to always return the Cinematic Dark Theme
export const getColors = () => Colors;
