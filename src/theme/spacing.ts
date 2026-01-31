/**
 * ProjectMatch - Spacing & Layout System
 * 
 * Tutarlı aralıklar ve boyutlar için merkezi sistem.
 * 4px base unit ile ölçeklendirilmiş değerler.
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
} as const;

// Border radius
export const BorderRadius = {
    none: 0,
    sm: 4,
    base: 8,
    md: 12,
    lg: 16,
    xl: 20,
    '2xl': 24,
    '3xl': 32,
    full: 9999,
} as const;

// Border width
export const BorderWidth = {
    none: 0,
    thin: 0.5,
    base: 1,
    medium: 1.5,
    thick: 2,
} as const;

// Component specific sizing
export const ComponentSize = {
    // Button heights
    buttonSmall: 36,
    buttonMedium: 48,
    buttonLarge: 56,
    buttonXLarge: 64,

    // Input heights
    inputSmall: 40,
    inputMedium: 48,
    inputLarge: 56,

    // Avatar sizes
    avatarXs: 24,
    avatarSm: 32,
    avatarMd: 40,
    avatarLg: 48,
    avatarXl: 64,
    avatar2xl: 80,
    avatar3xl: 120,

    // Icon sizes
    iconXs: 16,
    iconSm: 20,
    iconMd: 24,
    iconLg: 28,
    iconXl: 32,

    // Tab bar
    tabBarHeight: 80,
    tabBarIconSize: 24,

    // Header
    headerHeight: 56,
    headerLargeHeight: 96,

    // Cards
    cardMinHeight: 120,
    projectCardHeight: 180,

    // Bottom sheet handle
    sheetHandle: 4,
    sheetHandleWidth: 40,
} as const;

// Screen padding
export const ScreenPadding = {
    horizontal: Spacing.base,       // 16
    horizontalLarge: Spacing.xl,    // 24
    vertical: Spacing.base,         // 16
    top: Spacing['2xl'],            // 32
    bottom: Spacing['3xl'],         // 40 (tab bar clearance)
} as const;

// Shadow presets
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
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
        elevation: 2,
    },
    md: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 4,
    },
    lg: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.25,
        shadowRadius: 16,
        elevation: 8,
    },
    xl: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 12 },
        shadowOpacity: 0.3,
        shadowRadius: 24,
        elevation: 12,
    },
    button: {
        shadowColor: '#FF9933',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.4,
        shadowRadius: 25,
        elevation: 15,
    },
    glass: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 32,
        elevation: 10,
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

export type SpacingKey = keyof typeof Spacing;
export type BorderRadiusKey = keyof typeof BorderRadius;
