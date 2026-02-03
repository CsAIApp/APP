/**
 * ProjectMatch - Premium Spacing & Layout System
 * 
 * Tutarlı aralıklar ve boyutlar için merkezi sistem.
 * 4px base unit ile ölçeklendirilmiş değerler.
 * UPDATED: More defined borders, paddings, and shadows
 */

// Base spacing unit: 4px
const BASE = 4;

// Spacing scale (margin, padding için)
export const Spacing = {
    none: 0,
    xs: BASE,          // 4
    sm: BASE * 2,      // 8
    md: BASE * 3,      // 12
    base: BASE * 4,    // 16
    lg: BASE * 5,      // 20
    xl: BASE * 6,      // 24
    '2xl': BASE * 8,   // 32
    '3xl': BASE * 10,  // 40
    '4xl': BASE * 12,  // 48
    '5xl': BASE * 16,  // 64
    '6xl': BASE * 20,  // 80
    '7xl': BASE * 24,  // 96
} as const;

// Border radius (MORE ROUNDED)
export const BorderRadius = {
    none: 0,
    sm: 6,
    base: 10,
    md: 14,
    lg: 18,
    xl: 24,
    '2xl': 32,
    '3xl': 40,
    full: 9999,
} as const;

// Border width (MORE VISIBLE)
export const BorderWidth = {
    none: 0,
    thin: 1,
    base: 1.5,
    medium: 2,
    thick: 3,
    heavy: 4,
} as const;

// Component specific sizing (BIGGER & BOLDER)
export const ComponentSize = {
    // Button heights - Larger
    buttonSmall: 42,
    buttonMedium: 54,
    buttonLarge: 64,
    buttonXLarge: 76,

    // Input heights
    inputSmall: 46,
    inputMedium: 54,
    inputLarge: 64,

    // Avatar sizes
    avatarXs: 28,
    avatarSm: 36,
    avatarMd: 48,
    avatarLg: 56,
    avatarXl: 72,
    avatar2xl: 96,
    avatar3xl: 140,

    // Icon sizes
    iconXs: 18,
    iconSm: 22,
    iconMd: 26,
    iconLg: 32,
    iconXl: 40,
    icon2xl: 48,

    // Tab bar
    tabBarHeight: 88,
    tabBarIconSize: 26,

    // Header
    headerHeight: 64,
    headerLargeHeight: 120,

    // Cards
    cardMinHeight: 140,
    projectCardHeight: 200,
    cardPadding: 20,

    // Bottom sheet handle
    sheetHandle: 5,
    sheetHandleWidth: 48,
} as const;

// Screen padding (MORE SPACIOUS)
export const ScreenPadding = {
    horizontal: Spacing.lg,          // 20
    horizontalLarge: Spacing['2xl'], // 32
    vertical: Spacing.lg,            // 20
    top: Spacing['3xl'],             // 40
    bottom: Spacing['4xl'],          // 48 (tab bar clearance)
} as const;

// Shadow presets (MORE DRAMATIC)
export const Shadows = {
    none: {
        shadowColor: 'transparent',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0,
        shadowRadius: 0,
        elevation: 0,
    },
    sm: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 3,
    },
    md: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.25,
        shadowRadius: 16,
        elevation: 6,
    },
    lg: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 12 },
        shadowOpacity: 0.3,
        shadowRadius: 24,
        elevation: 10,
    },
    xl: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 20 },
        shadowOpacity: 0.35,
        shadowRadius: 40,
        elevation: 16,
    },
    button: {
        shadowColor: '#FF7A00',
        shadowOffset: { width: 0, height: 12 },
        shadowOpacity: 0.5,
        shadowRadius: 30,
        elevation: 18,
    },
    buttonHover: {
        shadowColor: '#FF7A00',
        shadowOffset: { width: 0, height: 16 },
        shadowOpacity: 0.6,
        shadowRadius: 40,
        elevation: 22,
    },
    glass: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.35,
        shadowRadius: 40,
        elevation: 12,
    },
    glow: {
        shadowColor: '#FF7A00',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.4,
        shadowRadius: 20,
        elevation: 10,
    },
    glowBlue: {
        shadowColor: '#0080CC',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.4,
        shadowRadius: 20,
        elevation: 10,
    },
    card: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.25,
        shadowRadius: 20,
        elevation: 8,
    },
    cardHover: {
        shadowColor: '#FF7A00',
        shadowOffset: { width: 0, height: 12 },
        shadowOpacity: 0.3,
        shadowRadius: 30,
        elevation: 12,
    },
    inner: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
        elevation: 1,
    },
} as const;

// Z-index layers
export const ZIndex = {
    base: 0,
    dropdown: 10,
    sticky: 20,
    overlay: 30,
    modal: 40,
    popover: 50,
    toast: 60,
} as const;

// Animation durations (for hover/active)
export const AnimationDuration = {
    instant: 50,
    fast: 150,
    normal: 250,
    slow: 350,
    slower: 500,
} as const;

export type SpacingKey = keyof typeof Spacing;
export type BorderRadiusKey = keyof typeof BorderRadius;
