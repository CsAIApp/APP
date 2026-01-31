/**
 * ProjectMatch - Power Theme Colors
 * 
 * Tasarımdan çıkarılmış profesyonel renk paleti.
 * Navy mavisi ve turuncu tonları ile premium görünüm.
 */

export const Colors = {
    // === Primary Brand Colors ===
    powerDark: '#002e50',      // En koyu mavi - text arka plan
    powerNavy: '#004577',      // Ana mavi - primary
    powerBlue: '#006699',      // Açık mavi - secondary
    powerOrange: '#FF9933',    // Ana turuncu - accent
    powerGold: '#FFC266',      // Altın sarısı - highlight

    // === Background Colors ===
    background: {
        primary: '#002b4a',       // Ana arka plan
        secondary: '#003d66',     // Kart arka planı
        tertiary: '#004577',      // Hover/active durumları
        gradient: ['#004577', '#002e50'] as const,  // Gradient için
    },

    // === Text Colors ===
    text: {
        primary: '#FFFFFF',
        secondary: 'rgba(255, 255, 255, 0.7)',
        tertiary: 'rgba(255, 255, 255, 0.5)',
        muted: 'rgba(255, 255, 255, 0.4)',
        inverse: '#002e50',
    },

    // === Glass Effects ===
    glass: {
        background: 'rgba(255, 255, 255, 0.08)',
        backgroundHover: 'rgba(255, 255, 255, 0.12)',
        border: 'rgba(255, 255, 255, 0.12)',
        borderLight: 'rgba(255, 255, 255, 0.18)',
    },

    // === Semantic Colors ===
    semantic: {
        success: '#22C55E',
        successLight: '#4ADE80',
        warning: '#F59E0B',
        warningLight: '#FBBF24',
        error: '#EF4444',
        errorLight: '#F87171',
        info: '#3B82F6',
        infoLight: '#60A5FA',
    },

    // === Category Colors (Proje kategorileri için) ===
    categories: {
        yazilim: '#3B82F6',      // Mavi
        tasarim: '#8B5CF6',      // Mor
        pazarlama: '#EC4899',    // Pembe
        siber: '#10B981',        // Yeşil
        veri: '#F59E0B',         // Sarı
        mobil: '#06B6D4',        // Cyan
        web: '#6366F1',          // Indigo
        ai: '#F43F5E',           // Rose
    },

    // === Status Colors ===
    status: {
        online: '#22C55E',
        away: '#F59E0B',
        busy: '#EF4444',
        offline: 'rgba(255, 255, 255, 0.3)',
    },

    // === Light Theme (Ayarlar ekranı için) ===
    light: {
        background: '#F8FAFC',
        card: '#FFFFFF',
        text: '#1E293B',
        textSecondary: '#64748B',
        border: '#E2E8F0',
        accent: '#004577',
    },
} as const;

// Gradient presets
export const Gradients = {
    primary: ['#004577', '#002e50'] as const,
    accent: ['#FF9933', '#FFC266'] as const,
    glass: ['rgba(255,255,255,0.1)', 'rgba(255,255,255,0.02)'] as const,
    card: ['rgba(255,255,255,0.08)', 'rgba(255,255,255,0.04)'] as const,
    success: ['#22C55E', '#16A34A'] as const,
    premium: ['#FFD700', '#FF8C00'] as const,
} as const;

export type ColorTheme = typeof Colors;
export type GradientTheme = typeof Gradients;
