export const Tokens = {
    bg: {
        canvas: '#02050C',
        surface1: 'rgba(255,255,255,0.04)',
        surface2: 'rgba(255,255,255,0.07)',
        surface3: 'rgba(255,255,255,0.11)',
        overlay: 'rgba(2,5,12,0.88)',
    },
    accent: {
        orange: '#F97316',
        orangeDeep: '#EA580C',
        yellow: '#EAB308',
        red: '#EF4444',
        green: '#22C55E',
    },
    text: {
        primary: '#FFFFFF',
        body: '#F1F5F9',
        muted: 'rgba(241,245,249,0.50)',
        micro: 'rgba(241,245,249,0.30)',
    },
    border: {
        faint: 'rgba(249,115,22,0.12)',
        glow: 'rgba(249,115,22,0.32)',
        white: 'rgba(255,255,255,0.08)',
    },
    r: {
        sm: 4,
        md: 14,
        lg: 20,
        xl: 28,
        pill: 999,
    },
    fw: {
        regular: '400' as const,
        semibold: '600' as const,
        extrabold: '800' as const,
    },
    gradient: {
        cta: ['#F97316', '#EA580C'] as const,
        brand: ['#EAB308', '#F97316'] as const,
    },
    shadow: {
        card: {
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 8 },
            shadowOpacity: 0.55,
            shadowRadius: 40,
            elevation: 4,
        },
        cta: {
            shadowColor: '#F97316',
            shadowOffset: { width: 0, height: 8 },
            shadowOpacity: 0.28,
            shadowRadius: 32,
            elevation: 8,
        },
        glowOrange: {
            shadowColor: '#F97316',
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 0.55,
            shadowRadius: 40,
            elevation: 4,
        }
    }
} as const;
