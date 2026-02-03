/**
 * ProjectMatch - Premium Typography System
 * 
 * Inter font ailesi ile modern, yuvarlak hat tipografi.
 * Daha büyük başlıklar ve profesyonel görünüm.
 * UPDATED: Rounder fonts, bigger headings
 */

import { TextStyle } from 'react-native';

// Font ailesi - Inter (rounder, more professional)
export const FontFamily = {
    regular: 'System',      // Fallback to system for now
    medium: 'System',
    semiBold: 'System',
    bold: 'System',
    extraBold: 'System',
    // Custom fonts when loaded:
    // regular: 'Inter-Regular',
    // medium: 'Inter-Medium',
    // semiBold: 'Inter-SemiBold',
    // bold: 'Inter-Bold',
    // extraBold: 'Inter-ExtraBold',
} as const;

// Font boyutları (BIGGER HEADINGS)
export const FontSize = {
    xs: 12,
    sm: 14,
    base: 16,
    md: 18,
    lg: 22,
    xl: 28,
    '2xl': 34,
    '3xl': 42,
    '4xl': 52,
    '5xl': 64,
    '6xl': 80,
} as const;

// Line heights (satır yükseklikleri) - daha okunabilir
export const LineHeight = {
    xs: 16,
    sm: 20,
    base: 24,
    md: 28,
    lg: 32,
    xl: 38,
    '2xl': 44,
    '3xl': 52,
    '4xl': 64,
    '5xl': 76,
} as const;

// Letter spacing
export const LetterSpacing = {
    tighter: -1,
    tight: -0.5,
    normal: 0,
    wide: 0.5,
    wider: 1,
    widest: 2,
    heading: -1.5,  // Başlıklar için daha sıkı
} as const;

// Hazır text stilleri - PRO LEVEL
export const Typography: Record<string, TextStyle> = {
    // BÜYÜK Başlıklar
    hero: {
        fontFamily: FontFamily.extraBold,
        fontSize: FontSize['6xl'],
        lineHeight: LineHeight['5xl'],
        letterSpacing: LetterSpacing.heading,
        textTransform: 'uppercase',
    },
    h1: {
        fontFamily: FontFamily.extraBold,
        fontSize: FontSize['5xl'],
        lineHeight: LineHeight['5xl'],
        letterSpacing: LetterSpacing.heading,
    },
    h2: {
        fontFamily: FontFamily.bold,
        fontSize: FontSize['4xl'],
        lineHeight: LineHeight['4xl'],
        letterSpacing: LetterSpacing.tight,
    },
    h3: {
        fontFamily: FontFamily.bold,
        fontSize: FontSize['3xl'],
        lineHeight: LineHeight['3xl'],
        letterSpacing: LetterSpacing.tight,
    },
    h4: {
        fontFamily: FontFamily.semiBold,
        fontSize: FontSize['2xl'],
        lineHeight: LineHeight['2xl'],
    },
    h5: {
        fontFamily: FontFamily.semiBold,
        fontSize: FontSize.xl,
        lineHeight: LineHeight.xl,
    },
    h6: {
        fontFamily: FontFamily.semiBold,
        fontSize: FontSize.lg,
        lineHeight: LineHeight.lg,
    },

    // Body text
    bodyLarge: {
        fontFamily: FontFamily.regular,
        fontSize: FontSize.md,
        lineHeight: LineHeight.md,
    },
    body: {
        fontFamily: FontFamily.regular,
        fontSize: FontSize.base,
        lineHeight: LineHeight.base,
    },
    bodySmall: {
        fontFamily: FontFamily.regular,
        fontSize: FontSize.sm,
        lineHeight: LineHeight.sm,
    },
    bodyMedium: {
        fontFamily: FontFamily.medium,
        fontSize: FontSize.base,
        lineHeight: LineHeight.base,
    },

    // UI Elements - Bolder & More Prominent
    button: {
        fontFamily: FontFamily.bold,
        fontSize: FontSize.md,
        letterSpacing: LetterSpacing.wide,
        textTransform: 'uppercase',
    },
    buttonSmall: {
        fontFamily: FontFamily.semiBold,
        fontSize: FontSize.sm,
        letterSpacing: LetterSpacing.wide,
    },
    buttonLarge: {
        fontFamily: FontFamily.bold,
        fontSize: FontSize.lg,
        letterSpacing: LetterSpacing.wide,
        textTransform: 'uppercase',
    },
    label: {
        fontFamily: FontFamily.bold,
        fontSize: FontSize.xs,
        letterSpacing: LetterSpacing.widest,
        textTransform: 'uppercase',
    },
    caption: {
        fontFamily: FontFamily.medium,
        fontSize: FontSize.xs,
        lineHeight: LineHeight.xs,
    },
    overline: {
        fontFamily: FontFamily.semiBold,
        fontSize: FontSize.xs,
        letterSpacing: LetterSpacing.widest,
        textTransform: 'uppercase',
    },

    // Navigation
    tabLabel: {
        fontFamily: FontFamily.bold,
        fontSize: FontSize.xs,
        letterSpacing: LetterSpacing.wide,
    },
    navTitle: {
        fontFamily: FontFamily.bold,
        fontSize: FontSize.lg,
        letterSpacing: LetterSpacing.tight,
    },

    // Cards - Bigger & Bolder
    cardTitle: {
        fontFamily: FontFamily.bold,
        fontSize: FontSize.xl,
        lineHeight: LineHeight.xl,
        letterSpacing: LetterSpacing.tight,
    },
    cardSubtitle: {
        fontFamily: FontFamily.medium,
        fontSize: FontSize.base,
        lineHeight: LineHeight.base,
    },

    // Input
    inputText: {
        fontFamily: FontFamily.regular,
        fontSize: FontSize.base,
    },
    inputLabel: {
        fontFamily: FontFamily.bold,
        fontSize: FontSize.sm,
        letterSpacing: LetterSpacing.wide,
        textTransform: 'uppercase',
    },
    inputPlaceholder: {
        fontFamily: FontFamily.regular,
        fontSize: FontSize.base,
    },

    // Badge - More Prominent
    badge: {
        fontFamily: FontFamily.bold,
        fontSize: FontSize.xs,
        letterSpacing: LetterSpacing.wide,
        textTransform: 'uppercase',
    },

    // Stats & Numbers
    stat: {
        fontFamily: FontFamily.extraBold,
        fontSize: FontSize['3xl'],
        letterSpacing: LetterSpacing.tight,
    },
    statLabel: {
        fontFamily: FontFamily.medium,
        fontSize: FontSize.sm,
        letterSpacing: LetterSpacing.wide,
        textTransform: 'uppercase',
    },

    // Special
    quote: {
        fontFamily: FontFamily.medium,
        fontSize: FontSize.lg,
        lineHeight: LineHeight.lg,
        fontStyle: 'italic',
    },
    link: {
        fontFamily: FontFamily.semiBold,
        fontSize: FontSize.base,
        textDecorationLine: 'underline',
    },
};

export type TypographyKey = keyof typeof Typography;
