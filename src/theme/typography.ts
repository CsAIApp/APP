/**
 * ProjectMatch - Typography System
 * 
 * Plus Jakarta Sans font ailesi ile modern tipografi.
 * Her boyut için optimum satır yüksekliği ve ağırlık.
 */

import { TextStyle } from 'react-native';

// Font ailesi
export const FontFamily = {
    regular: 'PlusJakartaSans-Regular',
    medium: 'PlusJakartaSans-Medium',
    semiBold: 'PlusJakartaSans-SemiBold',
    bold: 'PlusJakartaSans-Bold',
    extraBold: 'PlusJakartaSans-ExtraBold',
} as const;

// Font boyutları
export const FontSize = {
    xs: 11,
    sm: 13,
    base: 15,
    md: 17,
    lg: 20,
    xl: 24,
    '2xl': 28,
    '3xl': 32,
    '4xl': 38,
    '5xl': 48,
} as const;

// Line heights (satır yükseklikleri)
export const LineHeight = {
    xs: 14,
    sm: 18,
    base: 22,
    md: 26,
    lg: 28,
    xl: 32,
    '2xl': 36,
    '3xl': 40,
    '4xl': 46,
    '5xl': 56,
} as const;

// Letter spacing
export const LetterSpacing = {
    tight: -0.5,
    normal: 0,
    wide: 0.5,
    wider: 1,
    widest: 2,
} as const;

// Hazır text stilleri
export const Typography: Record<string, TextStyle> = {
    // Başlıklar
    h1: {
        fontFamily: FontFamily.extraBold,
        fontSize: FontSize['4xl'],
        lineHeight: LineHeight['4xl'],
        letterSpacing: LetterSpacing.tight,
    },
    h2: {
        fontFamily: FontFamily.bold,
        fontSize: FontSize['3xl'],
        lineHeight: LineHeight['3xl'],
        letterSpacing: LetterSpacing.tight,
    },
    h3: {
        fontFamily: FontFamily.bold,
        fontSize: FontSize['2xl'],
        lineHeight: LineHeight['2xl'],
    },
    h4: {
        fontFamily: FontFamily.semiBold,
        fontSize: FontSize.xl,
        lineHeight: LineHeight.xl,
    },
    h5: {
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

    // UI Elements
    button: {
        fontFamily: FontFamily.bold,
        fontSize: FontSize.md,
        letterSpacing: LetterSpacing.wide,
    },
    buttonSmall: {
        fontFamily: FontFamily.semiBold,
        fontSize: FontSize.sm,
    },
    label: {
        fontFamily: FontFamily.semiBold,
        fontSize: FontSize.xs,
        letterSpacing: LetterSpacing.wider,
        textTransform: 'uppercase',
    },
    caption: {
        fontFamily: FontFamily.medium,
        fontSize: FontSize.xs,
        lineHeight: LineHeight.xs,
    },

    // Navigation
    tabLabel: {
        fontFamily: FontFamily.semiBold,
        fontSize: FontSize.xs,
    },
    navTitle: {
        fontFamily: FontFamily.bold,
        fontSize: FontSize.md,
    },

    // Cards
    cardTitle: {
        fontFamily: FontFamily.bold,
        fontSize: FontSize.lg,
        lineHeight: LineHeight.lg,
    },
    cardSubtitle: {
        fontFamily: FontFamily.medium,
        fontSize: FontSize.sm,
        lineHeight: LineHeight.sm,
    },

    // Input
    inputText: {
        fontFamily: FontFamily.regular,
        fontSize: FontSize.base,
    },
    inputLabel: {
        fontFamily: FontFamily.semiBold,
        fontSize: FontSize.xs,
        letterSpacing: LetterSpacing.wide,
    },
    inputPlaceholder: {
        fontFamily: FontFamily.regular,
        fontSize: FontSize.base,
    },

    // Badge
    badge: {
        fontFamily: FontFamily.semiBold,
        fontSize: FontSize.xs,
    },
};

export type TypographyKey = keyof typeof Typography;
