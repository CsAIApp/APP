import { DesignTokens } from './colors';
import { Radius } from './spacing';

export const Tokens = {
    bg: {
        base: DesignTokens.bg.base,
        surface: DesignTokens.bg.surface,
        canvas: DesignTokens.bg.base,
        surface1: DesignTokens.bg.surface,
        surface2: DesignTokens.bg.elevated,
        surface3: DesignTokens.bg.elevated,
        overlay: DesignTokens.bg.scrim,
    },
    brand: DesignTokens.brand,
    logo: DesignTokens.logo,
    banner: DesignTokens.banner,
    accent: {
        orange: DesignTokens.brand.orange,
        orangeDeep: DesignTokens.brand.orangePressed,
        yellow: DesignTokens.logo.yellow,
        red: DesignTokens.semantic.danger,
        green: DesignTokens.semantic.success,
    },
    text: {
        primary: DesignTokens.text.primary,
        body: DesignTokens.text.secondary,
        muted: DesignTokens.text.tertiary,
        micro: DesignTokens.text.tertiary,
    },
    border: {
        faint: DesignTokens.border.subtle,
        glow: DesignTokens.border.strong,
        white: DesignTokens.border.subtle,
    },
    r: {
        sm: Radius.chip,
        md: Radius.card,
        lg: Radius.panel,
        xl: Radius.panel,
        pill: Radius.full,
    },
    fw: {
        regular: '400' as const,
        medium: '500' as const,
        semibold: '500' as const,
        bold: '700' as const,
        extrabold: '700' as const,
    },
    gradient: {
        cta: [DesignTokens.brand.orange, DesignTokens.brand.orange] as const,
        brand: [DesignTokens.brand.orange, DesignTokens.brand.orange] as const,
    },
    shadow: {
        card: {
            shadowColor: '#0A0E17',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.16,
            shadowRadius: 6,
            elevation: 2,
        },
        cta: {
            shadowColor: 'transparent',
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 0,
            shadowRadius: 0,
            elevation: 0,
        },
        glowOrange: {
            shadowColor: 'transparent',
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 0,
            shadowRadius: 0,
            elevation: 0,
        },
    },
} as const;
