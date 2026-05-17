/**
 * TEAMLINK MASTER DESIGN TOKENS
 * Tüm bileşenler bu değişkenleri kullanır.
 * Başka hiçbir yerde sabit renk yazılmaz.
 */
export const Tokens = {
    // — Arka planlar (katmanlı sistem) —
    bg: {
        canvas: '#02050C', // en derin katman
        surface1: 'rgba(255,255,255,0.04)', // kart zemini
        surface2: 'rgba(255,255,255,0.07)', // hover / seçili
        surface3: 'rgba(255,255,255,0.11)', // elevated input
        overlay: 'rgba(2,5,12,0.88)', // modal perdesi
    },

    // — Aksan renkleri ve Etiket(Tag) Zeminleri —
    accent: {
        orange: '#F97316',
        orangeDeep: '#EA580C',
        orangeGlow: 'rgba(249,115,22,0.35)',
        orangeDim: 'rgba(249,115,22,0.10)',
        yellow: '#EAB308',
        yellowGlow: 'rgba(234,179,8,0.30)',
        yellowDim: 'rgba(234,179,8,0.08)',
        red: '#EF4444',
        redGlow: 'rgba(239,68,68,0.35)',
        redDim: 'rgba(239,68,68,0.15)',
        green: '#22C55E',
    },

    // — Metinler —
    text: {
        primary: '#FFFFFF',
        body: '#F1F5F9',
        muted: 'rgba(241,245,249,0.55)',
        micro: 'rgba(241,245,249,0.35)',
    },

    // — Kenarlar —
    border: {
        faint: 'rgba(249,115,22,0.12)',
        glow: 'rgba(249,115,22,0.32)',
        white: 'rgba(255,255,255,0.08)',
        red: 'rgba(239,68,68,0.35)',
    },

    // — Boyutlar / Radius —
    r: {
        sm: 8,
        md: 14,
        lg: 20,
        xl: 28,
        pill: 999,
    },

    // — Font Ağırlıkları ve Aileleri —
    fw: {
        regular: '400' as const,
        medium: '500' as const,
        semibold: '600' as const,
        bold: '700' as const,
        extrabold: '800' as const,
    },
    fFamily: {
        display: 'Syne-Bold', // Headings / Hero
        body: 'DMSans-Regular', // Body text
        bodyMedium: 'DMSans-Medium',
    },

    // — Geçişler / Süreler —
    dur: {
        fast: 150,
        mid: 280,
        slow: 450,
    },

    // — Gradient dizileri (React Native LinearGradient için) —
    gradient: {
        cta: ['#F97316', '#EA580C'] as const,
        brand: ['#EAB308', '#F97316'] as const,
        text: ['#EAB308', '#F97316'] as const,
    },

    // — React Native Box Shadows —
    shadow: {
        card: {
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 8 },
            shadowOpacity: 0.5,
            shadowRadius: 32,
            elevation: 4,
        },
        cta: {
            shadowColor: '#F97316',
            shadowOffset: { width: 0, height: 8 },
            shadowOpacity: 0.3,
            shadowRadius: 32,
            elevation: 8,
        },
        glowOrange: {
            shadowColor: '#F97316',
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 0.8,
            shadowRadius: 12,
            elevation: 4,
        },
        glowYellow: {
            shadowColor: '#EAB308',
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 0.7,
            shadowRadius: 12,
            elevation: 4,
        },
        level2: {
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 24 },
            shadowOpacity: 0.8,
            shadowRadius: 48,
            elevation: 24,
        }
    }
} as const;
