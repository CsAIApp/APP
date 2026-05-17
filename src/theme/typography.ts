/**
 * TeamLink - Typography System
 * Strictly enforcing Section III specifications.
 * Font: Neo-Grotesque Geometric Sans (System)
 * Allowed Weights: 400 (Regular), 600 (SemiBold), 800 (ExtraBold)
 */

import { TextStyle } from 'react-native';
import { Palette } from './colors';

export const FontFamily = {
    regular: 'System',
    semiBold: 'System',
    extraBold: 'System',
} as const;

// The strict scale definition
export const Typography: Record<string, TextStyle> = {
    display: {
        fontFamily: FontFamily.extraBold,
        fontWeight: '800',
        fontSize: 40,
        lineHeight: 44, // 40 * 1.1
        color: Palette.textWhite,
        letterSpacing: -1.2, // -0.03em
    },
    h1: {
        fontFamily: FontFamily.extraBold,
        fontWeight: '800',
        fontSize: 28,
        lineHeight: 33.6, // 28 * 1.2
        color: Palette.textWhite,
        letterSpacing: -0.84, // -0.03em
    },
    h2: {
        fontFamily: FontFamily.semiBold,
        fontWeight: '600',
        fontSize: 20,
        lineHeight: 26, // 20 * 1.3
        color: Palette.textBody,
        letterSpacing: 0,
    },
    h3: {
        fontFamily: FontFamily.semiBold,
        fontWeight: '600',
        fontSize: 16,
        lineHeight: 22.4, // 16 * 1.4
        color: Palette.textBody,
        letterSpacing: 0,
    },
    body: {
        fontFamily: FontFamily.regular,
        fontWeight: '400',
        fontSize: 14,
        lineHeight: 22.4, // 14 * 1.6
        color: Palette.textBody,
        letterSpacing: 0,
    },
    caption: {
        fontFamily: FontFamily.regular,
        fontWeight: '400',
        fontSize: 12,
        lineHeight: 18, // 12 * 1.5
        color: Palette.textBodyMuted,
        letterSpacing: 0,
    },
    micro: {
        fontFamily: FontFamily.semiBold,
        fontWeight: '600',
        fontSize: 10,
        lineHeight: 10, // 10 * 1.0
        color: Palette.orange, // Akdeniz/Aksan rengi
        textTransform: 'uppercase',
        letterSpacing: 0,
    },
    // Adding fallbacks to not break the entire app immediately
    bodyLarge: {
        fontFamily: FontFamily.regular,
        fontWeight: '400',
        fontSize: 14,
        color: Palette.textBody,
    },
    bodySmall: {
        fontFamily: FontFamily.regular,
        fontWeight: '400',
        fontSize: 12,
        color: Palette.textBodyMuted,
    },
    button: {
        fontFamily: FontFamily.semiBold,
        fontWeight: '600',
        fontSize: 14,
        color: Palette.textWhite,
    }
};

export type TypographyKey = keyof typeof Typography;
