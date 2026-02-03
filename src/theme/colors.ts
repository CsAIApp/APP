/**
 * ProjectMatch - Complete Color System
 * 
 * Light & Dark mode renkleri + genişletilmiş palet.
 * Siyah, beyaz, turuncu tonları, gri skalası.
 */

// === Neutral Colors (Siyah-Beyaz-Gri Skalası) ===
export const Neutral = {
    white: '#FFFFFF',
    black: '#000000',
    50: '#FAFAFA',
    100: '#F5F5F5',
    200: '#E5E5E5',
    300: '#D4D4D4',
    400: '#A3A3A3',
    500: '#737373',
    600: '#525252',
    700: '#404040',
    800: '#262626',
    900: '#171717',
    950: '#0A0A0A',
} as const;

// === Orange Scale (Turuncu Tonları) ===
export const Orange = {
    50: '#FFF7ED',
    100: '#FFEDD5',
    200: '#FED7AA',
    300: '#FDBA74',
    400: '#FB923C',
    500: '#FF7A00',    // Ana turuncu
    600: '#EA580C',
    700: '#C2410C',
    800: '#9A3412',
    900: '#7C2D12',
    950: '#431407',
} as const;

// === Blue Scale (Mavi Tonları) ===
export const Blue = {
    50: '#EFF6FF',
    100: '#DBEAFE',
    200: '#BFDBFE',
    300: '#93C5FD',
    400: '#60A5FA',
    500: '#0080CC',    // Ana mavi
    600: '#0052A3',
    700: '#003D7A',
    800: '#002D5C',
    900: '#001829',
    950: '#000C14',
} as const;

// === Gold/Amber Scale ===
export const Gold = {
    50: '#FFFBEB',
    100: '#FEF3C7',
    200: '#FDE68A',
    300: '#FCD34D',
    400: '#FBBF24',
    500: '#FFB347',    // Ana altın
    600: '#D97706',
    700: '#B45309',
    800: '#92400E',
    900: '#78350F',
} as const;

// === Dark Theme Colors ===
export const DarkTheme = {
    background: {
        primary: '#001829',
        secondary: '#002d4d',
        tertiary: '#004080',
        elevated: '#003366',
        card: 'rgba(255, 255, 255, 0.08)',
    },
    text: {
        primary: '#FFFFFF',
        secondary: 'rgba(255, 255, 255, 0.85)',
        tertiary: 'rgba(255, 255, 255, 0.65)',
        muted: 'rgba(255, 255, 255, 0.5)',
        inverse: '#001829',
        accent: '#FFB347',
    },
    glass: {
        background: 'rgba(255, 255, 255, 0.12)',
        backgroundHover: 'rgba(255, 255, 255, 0.18)',
        backgroundActive: 'rgba(255, 255, 255, 0.22)',
        border: 'rgba(255, 255, 255, 0.15)',
        borderLight: 'rgba(255, 255, 255, 0.25)',
        borderAccent: 'rgba(255, 122, 0, 0.4)',
    },
    border: {
        default: 'rgba(255, 255, 255, 0.12)',
        light: 'rgba(255, 255, 255, 0.2)',
        accent: 'rgba(255, 122, 0, 0.5)',
        strong: 'rgba(255, 255, 255, 0.3)',
    },
};

// === Light Theme Colors ===
export const LightTheme = {
    background: {
        primary: '#FFFFFF',
        secondary: '#F8FAFC',
        tertiary: '#F1F5F9',
        elevated: '#FFFFFF',
        card: 'rgba(0, 36, 77, 0.06)',
    },
    text: {
        primary: '#001D33',           // Koyu lacivert - ana metin
        secondary: '#003366',          // Mavi lacivert - ikincil metin
        tertiary: '#4A5568',           // Koyu gri - üçüncül metin
        muted: '#718096',              // Orta gri - soluk metin
        inverse: '#FFFFFF',
        accent: '#EA580C',
    },
    glass: {
        background: 'rgba(0, 29, 51, 0.06)',
        backgroundHover: 'rgba(0, 29, 51, 0.10)',
        backgroundActive: 'rgba(0, 29, 51, 0.14)',
        border: 'rgba(0, 29, 51, 0.12)',
        borderLight: 'rgba(0, 29, 51, 0.18)',
        borderAccent: 'rgba(234, 88, 12, 0.3)',
    },
    border: {
        default: 'rgba(0, 29, 51, 0.10)',
        light: 'rgba(0, 29, 51, 0.15)',
        accent: 'rgba(234, 88, 12, 0.4)',
        strong: 'rgba(0, 29, 51, 0.25)',
    },
};

// === getColors function - theme tabanlı renk döndürür ===
export const getColors = (isDarkMode: boolean) => {
    const theme = isDarkMode ? DarkTheme : LightTheme;

    return {
        // Brand Colors (her iki temada aynı)
        powerDark: '#001d33',
        powerNavy: '#0052A3',
        powerBlue: '#0080CC',
        powerOrange: '#FF7A00',
        powerGold: '#FFB347',
        powerCyan: '#00CED1',

        // Theme-based colors
        background: theme.background,
        text: theme.text,
        glass: theme.glass,
        border: theme.border,

        // Semantic Colors
        semantic: {
            success: '#00D68F',
            successLight: '#00FFB3',
            successGlow: 'rgba(0, 214, 143, 0.3)',
            warning: '#FFAA00',
            warningLight: '#FFCC33',
            warningGlow: 'rgba(255, 170, 0, 0.3)',
            error: '#FF4757',
            errorLight: '#FF6B7A',
            errorGlow: 'rgba(255, 71, 87, 0.3)',
            info: '#00A8FF',
            infoLight: '#33BFFF',
            infoGlow: 'rgba(0, 168, 255, 0.3)',
        },

        // Categories
        categories: {
            yazilim: '#00A8FF',
            tasarim: '#A855F7',
            pazarlama: '#FF6B9D',
            siber: '#00D68F',
            veri: '#FFB347',
            mobil: '#00CED1',
            web: '#818CF8',
            ai: '#FF4757',
            iot: '#10B981',
            blockchain: '#F59E0B',
        },

        // Status
        status: {
            online: '#00D68F',
            onlineGlow: 'rgba(0, 214, 143, 0.5)',
            away: '#FFAA00',
            awayGlow: 'rgba(255, 170, 0, 0.5)',
            busy: '#FF4757',
            busyGlow: 'rgba(255, 71, 87, 0.5)',
            offline: isDarkMode ? 'rgba(255, 255, 255, 0.35)' : 'rgba(0, 0, 0, 0.25)',
        },

        // Interactive
        interactive: {
            hover: isDarkMode ? 'rgba(255, 122, 0, 0.15)' : 'rgba(234, 88, 12, 0.1)',
            active: isDarkMode ? 'rgba(255, 122, 0, 0.25)' : 'rgba(234, 88, 12, 0.2)',
            focus: isDarkMode ? 'rgba(0, 128, 204, 0.4)' : 'rgba(0, 82, 163, 0.3)',
            disabled: isDarkMode ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.15)',
        },

        // Neutrals
        neutral: Neutral,

        // Scales for gradients
        orange: Orange,
        blue: Blue,
        gold: Gold,
    };
};

// Default export for backwards compatibility (dark mode)
export const Colors = getColors(true);

// Gradient presets
export const Gradients = {
    primary: ['#0052A3', '#001829'] as const,
    primaryLight: ['#0080CC', '#0052A3'] as const,
    accent: ['#FF7A00', '#FFB347'] as const,
    accentReverse: ['#FFB347', '#FF7A00'] as const,
    accentDark: ['#EA580C', '#FF7A00'] as const,
    glass: ['rgba(255,255,255,0.15)', 'rgba(255,255,255,0.05)'] as const,
    glassLight: ['rgba(0,0,0,0.08)', 'rgba(0,0,0,0.02)'] as const,
    card: ['rgba(255,255,255,0.12)', 'rgba(255,255,255,0.06)'] as const,
    success: ['#00D68F', '#00B377'] as const,
    premium: ['#FFB347', '#FF7A00'] as const,
    shine: ['rgba(255,255,255,0.25)', 'rgba(255,255,255,0)'] as const,
    hero: ['#0080CC', '#0052A3', '#001829'] as const,
    sunset: ['#FF7A00', '#FF4757'] as const,
    ocean: ['#00CED1', '#0080CC'] as const,
    midnight: ['#001829', '#000C14'] as const,
    dawn: ['#FFF7ED', '#FFEDD5'] as const,
} as const;

export type ColorTheme = ReturnType<typeof getColors>;
export type GradientTheme = typeof Gradients;
