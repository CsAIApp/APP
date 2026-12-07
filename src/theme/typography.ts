/**
 * TeamLink - Modular Typography Scale (Manrope Single-Family System)
 * Scale (390dp reference, minimum 14dp):
 * - caption: 14
 * - label: 15
 * - filterChip: 16
 * - body: 17 (lineHeight: 25)
 * - bodyStrong: 18
 * - cardTitle: 20
 * - title: 22
 * - headline: 28
 *
 * Allowed weights: '400', '500', '700'
 * Neutral letter-spacing on headings (0).
 */

import { TextStyle } from 'react-native';
import { DesignTokens } from './colors';

export const MAX_FONT_SIZE_MULTIPLIER = 1.4;
export const MAX_HEADING_FONT_SIZE_MULTIPLIER = 1.2;

export const FontFamily = {
  regular: 'Manrope-Regular',
  medium: 'Manrope-Medium',
  bold: 'Manrope-Bold',
  // Legacy aliases mapped to Manrope 400/500/700
  semiBold: 'Manrope-Medium',
  extraBold: 'Manrope-Bold',
} as const;

export const ComparisonFontFamilies = {
  manrope: {
    regular: 'Manrope-Regular',
    medium: 'Manrope-Medium',
    bold: 'Manrope-Bold',
  },
  jakarta: {
    regular: 'PlusJakartaSans-Regular',
    medium: 'PlusJakartaSans-Medium',
    bold: 'PlusJakartaSans-Bold',
  },
  inter: {
    regular: 'Inter-Regular',
    medium: 'Inter-Medium',
    bold: 'Inter-Bold',
  },
} as const;

export const TypeScale = {
  caption: 14,
  label: 15,
  chip: 16,
  body: 17,
  bodyStrong: 18,
  cardTitle: 20,
  title: 22,
  headline: 28,
} as const;

export const Typography: Record<string, TextStyle> = {
  caption: {
    fontFamily: FontFamily.regular,
    fontWeight: '400',
    fontSize: TypeScale.caption, // 14
    lineHeight: 20,
    color: DesignTokens.text.tertiary,
    letterSpacing: 0,
  },
  label: {
    fontFamily: FontFamily.medium,
    fontWeight: '500',
    fontSize: TypeScale.label, // 15
    lineHeight: 21,
    color: DesignTokens.text.secondary,
    letterSpacing: 0,
  },
  chip: {
    fontFamily: FontFamily.medium,
    fontWeight: '500',
    fontSize: TypeScale.chip, // 16
    lineHeight: 22,
    color: DesignTokens.text.secondary,
    letterSpacing: 0,
  },
  body: {
    fontFamily: FontFamily.regular,
    fontWeight: '400',
    fontSize: TypeScale.body, // 17
    lineHeight: 25,
    color: DesignTokens.text.primary,
    letterSpacing: 0,
  },
  bodyStrong: {
    fontFamily: FontFamily.medium,
    fontWeight: '500',
    fontSize: TypeScale.bodyStrong, // 18
    lineHeight: 26,
    color: DesignTokens.text.primary,
    letterSpacing: 0,
  },
  cardTitle: {
    fontFamily: FontFamily.bold,
    fontWeight: '700',
    fontSize: TypeScale.cardTitle, // 20
    lineHeight: 28,
    color: DesignTokens.text.primary,
    letterSpacing: 0,
  },
  title: {
    fontFamily: FontFamily.bold,
    fontWeight: '700',
    fontSize: TypeScale.title, // 22
    lineHeight: 30,
    color: DesignTokens.text.primary,
    letterSpacing: 0,
  },
  headline: {
    fontFamily: FontFamily.bold,
    fontWeight: '700',
    fontSize: TypeScale.headline, // 28
    lineHeight: 38,
    color: DesignTokens.text.primary,
    letterSpacing: 0,
  },
  buttonPrimary: {
    fontFamily: FontFamily.bold,
    fontWeight: '700',
    fontSize: TypeScale.bodyStrong, // 18
    lineHeight: 26,
    color: DesignTokens.text.onAccent,
    letterSpacing: 0,
  },
  buttonSecondary: {
    fontFamily: FontFamily.medium,
    fontWeight: '500',
    fontSize: TypeScale.body, // 17
    lineHeight: 25,
    color: DesignTokens.text.primary,
    letterSpacing: 0,
  },

  // Semantic aliases (strictly mapped to TypeScale >= 13 and weights 400/500/700)
  display: {
    fontFamily: FontFamily.bold,
    fontWeight: '700',
    fontSize: TypeScale.headline,
    lineHeight: 38,
    color: DesignTokens.text.primary,
    letterSpacing: 0,
  },
  h1: {
    fontFamily: FontFamily.bold,
    fontWeight: '700',
    fontSize: TypeScale.headline,
    lineHeight: 38,
    color: DesignTokens.text.primary,
    letterSpacing: 0,
  },
  h2: {
    fontFamily: FontFamily.bold,
    fontWeight: '700',
    fontSize: TypeScale.title,
    lineHeight: 30,
    color: DesignTokens.text.primary,
    letterSpacing: 0,
  },
  h3: {
    fontFamily: FontFamily.bold,
    fontWeight: '700',
    fontSize: TypeScale.cardTitle,
    lineHeight: 28,
    color: DesignTokens.text.primary,
    letterSpacing: 0,
  },
  h4: {
    fontFamily: FontFamily.medium,
    fontWeight: '500',
    fontSize: TypeScale.bodyStrong,
    lineHeight: 26,
    color: DesignTokens.text.primary,
    letterSpacing: 0,
  },
  h5: {
    fontFamily: FontFamily.medium,
    fontWeight: '500',
    fontSize: TypeScale.body,
    lineHeight: 25,
    color: DesignTokens.text.primary,
    letterSpacing: 0,
  },
  navTitle: {
    fontFamily: FontFamily.bold,
    fontWeight: '700',
    fontSize: TypeScale.bodyStrong,
    lineHeight: 26,
    color: DesignTokens.text.primary,
    letterSpacing: 0,
  },
  bodyLarge: {
    fontFamily: FontFamily.medium,
    fontWeight: '500',
    fontSize: TypeScale.bodyStrong,
    lineHeight: 26,
    color: DesignTokens.text.primary,
    letterSpacing: 0,
  },
  bodyMedium: {
    fontFamily: FontFamily.medium,
    fontWeight: '500',
    fontSize: TypeScale.body,
    lineHeight: 25,
    color: DesignTokens.text.primary,
    letterSpacing: 0,
  },
  bodySmall: {
    fontFamily: FontFamily.regular,
    fontWeight: '400',
    fontSize: TypeScale.label,
    lineHeight: 21,
    color: DesignTokens.text.secondary,
    letterSpacing: 0,
  },
  button: {
    fontFamily: FontFamily.bold,
    fontWeight: '700',
    fontSize: TypeScale.bodyStrong,
    lineHeight: 26,
    color: DesignTokens.text.onAccent,
    letterSpacing: 0,
  },
  tabLabel: {
    fontFamily: FontFamily.medium,
    fontWeight: '500',
    fontSize: TypeScale.caption,
    lineHeight: 20,
    color: DesignTokens.text.secondary,
    letterSpacing: 0,
  },
  micro: {
    fontFamily: FontFamily.medium,
    fontWeight: '500',
    fontSize: TypeScale.caption,
    lineHeight: 20,
    color: DesignTokens.brand.orange,
    letterSpacing: 0,
  },
};

export type TypographyKey = keyof typeof Typography;
