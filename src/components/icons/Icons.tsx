import React from 'react';
import Svg, { Path, Circle, Rect, G, Defs, LinearGradient, Stop } from 'react-native-svg';

export type IconProps = {
    color?: string;
    size?: number;
    strokeWidth?: number;
    opacity?: number;
};

// ==========================================
// 1. BOTTOM TAB BAR ICONS (20x20 ViewBox)
// ==========================================

export const TabCompassIcon = ({ color = '#F1F5F966', size = 20, strokeWidth = 1.5 }: IconProps) => (
    <Svg width={size} height={size} viewBox="0 0 20 20" fill="none">
        <Rect x="2.5" y="2.5" width="6.5" height="6.5" rx="1.5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
        <Rect x="11" y="2.5" width="6.5" height="4.5" rx="1.5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
        <Rect x="11" y="9" width="6.5" height="8.5" rx="1.5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
        <Rect x="2.5" y="11" width="6.5" height="6.5" rx="1.5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
);

export const TabTeamsIcon = ({ color = '#F1F5F966', size = 20, strokeWidth = 1.5 }: IconProps) => (
    <Svg width={size} height={size} viewBox="0 0 20 20" fill="none">
        <Circle cx="10" cy="7" r="3.5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M3 17c0-3.3 3.1-6 7-6s7 2.7 7 6" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
        <Circle cx="16.5" cy="8" r="2.5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" opacity={0.6} />
        <Path d="M17.5 15.5c.8.5 1.5 1.6 1.5 3" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" opacity={0.6} />
    </Svg>
);

export const TabChatIcon = ({ color = '#F1F5F966', size = 20, strokeWidth = 1.5 }: IconProps) => (
    <Svg width={size} height={size} viewBox="0 0 20 20" fill="none">
        <Path d="M3 4h14a1 1 0 011 1v8a1 1 0 01-1 1H6l-4 3V5a1 1 0 011-1z" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
);

export const TabProfileIcon = ({ color = '#F1F5F966', size = 20, strokeWidth = 1.5 }: IconProps) => (
    <Svg width={size} height={size} viewBox="0 0 20 20" fill="none">
        <Circle cx="10" cy="7.5" r="3.5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M2.5 18c0-4.1 3.4-7.5 7.5-7.5s7.5 3.4 7.5 7.5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
);

// ==========================================
// 2. PROJECT TYPOLOGY ICONS (24x24 ViewBox logic mapped to standard)
// ==========================================

export const ProjectSoftwareIcon = ({ color = '#F1F5F966', size = 24, strokeWidth = 1.8 }: IconProps) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path d="M9 6L3 12L9 18M15 6L21 12L15 18M8 12H16M12 8V16" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
);

export const ProjectAIIcon = ({ color = '#F1F5F966', size = 24, strokeWidth = 1.8 }: IconProps) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Circle cx="12" cy="12" r="5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
        <Circle cx="6" cy="6" r="3" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
        <Circle cx="18" cy="18" r="3" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M8 8L10 10M16 16L14 14" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
);

export const ProjectDesignIcon = ({ color = '#F1F5F966', size = 24, strokeWidth = 1.8 }: IconProps) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Rect x="3" y="3" width="18" height="18" rx="3" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
        <Rect x="8" y="8" width="8" height="8" rx="1" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
);

export const ProjectHardwareIcon = ({ color = '#F1F5F966', size = 24, strokeWidth = 1.8 }: IconProps) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Rect x="8" y="8" width="8" height="8" rx="1" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M12 3V5M12 19V21M3 12H5M19 12H21" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
);

export const ProjectMobileIcon = ({ color = '#F1F5F966', size = 24, strokeWidth = 1.8 }: IconProps) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Rect x="6" y="2" width="12" height="20" rx="3" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
        <Circle cx="12" cy="18" r="1" fill={color} />
    </Svg>
);

export const ProjectWebIcon = ({ color = '#F1F5F966', size = 24, strokeWidth = 1.8 }: IconProps) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Circle cx="12" cy="12" r="9" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M3.5 12H20.5M12 3C15 3 17 7.5 17 12C17 16.5 15 21 12 21C9 21 7 16.5 7 12C7 7.5 9 3 12 3Z" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
);

// ==========================================
// 3. MASTER HERO LOGO (Connected Node Metaphor 72x72)
// ==========================================

export const HeroLogoMark = ({ size = 72 }: { size?: number }) => (
    <Svg width={size} height={size} viewBox="0 0 72 72" fill="none">
        <Defs>
            <LinearGradient id="logo-bg" x1="0%" y1="0%" x2="100%" y2="100%">
                <Stop offset="0%" stopColor="#F97316" />
                <Stop offset="100%" stopColor="#EA580C" />
            </LinearGradient>
            <LinearGradient id="logo-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
                <Stop offset="0%" stopColor="rgba(255,255,255,0.88)" />
                <Stop offset="100%" stopColor="rgba(255,255,255,0.4)" />
            </LinearGradient>
        </Defs>
        <Rect x="0" y="0" width="72" height="72" rx="18" fill="url(#logo-bg)" />
        <G stroke="url(#logo-stroke)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            {/* Büyük node'lar */}
            <Circle cx="26" cy="36" r="7" />
            <Circle cx="46" cy="36" r="7" />
            {/* Küçük node'lar */}
            <Circle cx="36" cy="22" r="4.5" />
            <Circle cx="36" cy="50" r="4.5" />
            {/* Bağlantı çizgileri */}
            <Path d="M32 36H40M32 26L40 32M32 46L40 40M26 29L30 36M46 43L42 36" />
        </G>
    </Svg>
);
