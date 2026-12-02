/**
 * TeamLink - 4pt Spacing, Corner Radius, Sizing & Calm Elevation System
 * Strictly 4pt-based spacing scale: 4, 8, 12, 16, 20, 24, 32, 48.
 */

export const Spacing = {
    none: 0,
    xs: 4,
    sm: 8,
    md: 12,
    base: 16,
    lg: 16,
    xl: 20,
    xxl: 24,
    xxxl: 32,
    xxxxl: 48,
    '2xl': 32,
    '3xl': 48,
    '4xl': 48,
    '5xl': 48,
    '6xl': 48,
    '7xl': 48,
    // Semantic layout spacing tokens (all strictly on the 4pt scale)
    screenPadding: 20,
    cardPadding: 16,
    sectionGap: 32,
} as const;

export const Radius = {
    chip: 8,
    card: 12,
    panel: 16,
    full: 9999,
    // Semantic aliases
    sm: 8,
    md: 12,
    lg: 16,
} as const;

export const BorderRadius = {
    none: 0,
    sm: Radius.chip,     // 8 (etiket/chip)
    base: Radius.chip,   // 8
    md: Radius.card,     // 12 (kart/input/buton)
    lg: Radius.card,     // 12
    xl: Radius.panel,    // 16 (büyük kart/panel)
    '2xl': Radius.panel, // 16
    '3xl': Radius.panel, // 16
    full: Radius.full,   // 9999 (avatar, pill)
} as const;

export const BorderWidth = {
    none: 0,
    thin: 1,
    base: 1,
    medium: 1.5,
    thick: 2,
    heavy: 2,
} as const;

export const Sizing = {
    minTouchTarget: 48,
    buttonPrimary: 54,
    buttonSecondary: 48,
    inputHeight: 54,
    checkboxBox: 24,
    checkboxTouch: 48,
    chipHeight: 44,
    filterChipHeight: 44,
    avatarSm: 32,
    avatarMd: 40,
    avatarLg: 56,
    iconSm: 16,
    iconMd: 20,
    iconLg: 24,
    headerHeight: 56,
} as const;

export const ComponentSize = {
    // Button heights (52-56 primary, 44-48 secondary)
    buttonSmall: 48,
    buttonMedium: 48,
    buttonLarge: 54,
    buttonXLarge: 54,

    // Input heights (52-56)
    inputSmall: 48,
    inputMedium: 54,
    inputLarge: 54,

    // Avatar sizes (32, 40, 56)
    avatarXs: 32,
    avatarSm: 32,
    avatarMd: 40,
    avatarLg: 56,
    avatarXl: 56,
    avatar2xl: 96,
    avatar3xl: 120,

    // Icon sizes
    iconXs: 16,
    iconSm: 20,
    iconMd: 24,
    iconLg: 32,
    iconXl: 40,
    icon2xl: 48,

    // Navigation & Layout
    tabBarHeight: 72,
    tabBarIconSize: 22,
    headerHeight: 56,
    headerLargeHeight: 96,

    // Cards
    cardMinHeight: 120,
    projectCardHeight: 192,
    cardPadding: 16,

    // Sheet
    sheetHandle: 4,
    sheetHandleWidth: 40,
} as const;

export const ScreenPadding = {
    horizontal: Spacing.screenPadding, // 20
    horizontalLarge: Spacing.xxl,      // 24
    vertical: Spacing.base,            // 16
    sectionGap: Spacing.sectionGap,    // 32
    cardInner: Spacing.cardPadding,    // 16
    top: Spacing.xxl,                  // 24
    bottom: Spacing.xxxxl,             // 48
} as const;

// Calm, minimal elevation presets (no neon glows)
export const Shadows = {
    none: {
        shadowColor: 'transparent',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0,
        shadowRadius: 0,
        elevation: 0,
    },
    sm: {
        shadowColor: '#0A0E17',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.14,
        shadowRadius: 4,
        elevation: 2,
    },
    md: {
        shadowColor: '#0A0E17',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.18,
        shadowRadius: 8,
        elevation: 3,
    },
    lg: {
        shadowColor: '#0A0E17',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.22,
        shadowRadius: 12,
        elevation: 4,
    },
    xl: {
        shadowColor: '#0A0E17',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.25,
        shadowRadius: 16,
        elevation: 6,
    },
    button: {
        shadowColor: 'transparent',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0,
        shadowRadius: 0,
        elevation: 0,
    },
    buttonHover: {
        shadowColor: 'transparent',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0,
        shadowRadius: 0,
        elevation: 0,
    },
    glass: {
        shadowColor: '#0A0E17',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
        elevation: 2,
    },
    glow: {
        shadowColor: 'transparent',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0,
        shadowRadius: 0,
        elevation: 0,
    },
    glowBlue: {
        shadowColor: 'transparent',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0,
        shadowRadius: 0,
        elevation: 0,
    },
    card: {
        shadowColor: '#0A0E17',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.16,
        shadowRadius: 6,
        elevation: 2,
    },
    cardHover: {
        shadowColor: '#0A0E17',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 3,
    },
    inner: {
        shadowColor: 'transparent',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0,
        shadowRadius: 0,
        elevation: 0,
    },
} as const;

export const ZIndex = {
    base: 0,
    dropdown: 10,
    sticky: 20,
    overlay: 30,
    modal: 40,
    popover: 50,
    toast: 60,
} as const;

export const AnimationDuration = {
    instant: 50,
    fast: 150,
    normal: 250,
    slow: 350,
    slower: 450,
} as const;

export type SpacingKey = keyof typeof Spacing;
export type BorderRadiusKey = keyof typeof BorderRadius;
