/**
 * BrandLogo Component
 * 
 * ProjectMatch markası için PM harfleri içeren logo.
 * Turuncu, mavi ve siyah renklerde, arka plana uyumlu şeffaf tasarım.
 */

import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import Svg, { Defs, LinearGradient, Stop, Rect, Circle, Path, G } from 'react-native-svg';
import { Colors, getColors, Spacing, BorderRadius } from '@/theme';
import { useTheme } from '@/context';

interface BrandLogoProps {
    size?: 'sm' | 'md' | 'lg' | 'xl' | 'xxl';
    showText?: boolean;
    style?: ViewStyle;
}

const sizeMap = {
    sm: { logo: 32, fontSize: 11, textSize: 14 },
    md: { logo: 44, fontSize: 14, textSize: 16 },
    lg: { logo: 60, fontSize: 19, textSize: 20 },
    xl: { logo: 80, fontSize: 26, textSize: 24 },
    xxl: { logo: 120, fontSize: 40, textSize: 28 },
};

export function BrandLogo({ size = 'md', showText = true, style }: BrandLogoProps) {
    const { isDarkMode } = useTheme();
    const themeColors = getColors(isDarkMode);
    const dimensions = sizeMap[size];
    const logoSize = dimensions.logo;

    return (
        <View style={[styles.container, style]}>
            {/* Logo SVG - Şeffaf arka planlı */}
            <Svg
                width={logoSize}
                height={logoSize}
                viewBox="0 0 100 100"
            >
                <Defs>
                    {/* Ana gradient - Turuncu'dan Mavi'ye */}
                    <LinearGradient id="mainGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <Stop offset="0%" stopColor="#FF7A00" />
                        <Stop offset="50%" stopColor="#0080CC" />
                        <Stop offset="100%" stopColor="#001D33" />
                    </LinearGradient>

                    {/* Turuncu gradient */}
                    <LinearGradient id="orangeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <Stop offset="0%" stopColor="#FF7A00" />
                        <Stop offset="100%" stopColor="#EA580C" />
                    </LinearGradient>

                    {/* Mavi gradient */}
                    <LinearGradient id="blueGradient" x1="0%" y1="100%" x2="100%" y2="0%">
                        <Stop offset="0%" stopColor="#001D33" />
                        <Stop offset="100%" stopColor="#0080CC" />
                    </LinearGradient>
                </Defs>

                {/* Sol üst köşe - Turuncu yay */}
                <Path
                    d="M 15 50 A 35 35 0 0 1 50 15"
                    stroke="url(#orangeGradient)"
                    strokeWidth="8"
                    strokeLinecap="round"
                    fill="none"
                />

                {/* Sağ alt köşe - Mavi yay */}
                <Path
                    d="M 85 50 A 35 35 0 0 1 50 85"
                    stroke="url(#blueGradient)"
                    strokeWidth="8"
                    strokeLinecap="round"
                    fill="none"
                />

                {/* Sağ üst köşe - Nokta turuncu */}
                <Circle
                    cx="78"
                    cy="22"
                    r="6"
                    fill="#FF7A00"
                />

                {/* Sol alt köşe - Nokta mavi */}
                <Circle
                    cx="22"
                    cy="78"
                    r="6"
                    fill="#0080CC"
                />

                {/* Ortada küçük siyah daire */}
                <Circle
                    cx="50"
                    cy="50"
                    r="3"
                    fill="#001D33"
                />
            </Svg>

            {/* PM Text - Logo üzerinde değil, altında veya yanında */}
            <View style={styles.textContainer}>
                <Text style={[
                    styles.pmText,
                    {
                        fontSize: dimensions.fontSize,
                        color: themeColors.text.primary,
                    }
                ]}>
                    <Text style={styles.pLetter}>P</Text>
                    <Text style={styles.mLetter}>M</Text>
                </Text>

                {/* Brand Name */}
                {showText && (
                    <Text style={[
                        styles.brandText,
                        {
                            fontSize: dimensions.textSize * 0.65,
                            color: themeColors.text.secondary,
                        }
                    ]}>
                        ProjectMatch
                    </Text>
                )}
            </View>
        </View>
    );
}

// Alternatif: Logo ikonu tek başına (PM harfleri içinde)
export function BrandLogoIcon({ size = 'md', style }: Omit<BrandLogoProps, 'showText'>) {
    const { isDarkMode } = useTheme();
    const themeColors = getColors(isDarkMode);
    const dimensions = sizeMap[size];
    const logoSize = dimensions.logo;

    return (
        <View style={[styles.iconContainer, style]}>
            <Svg
                width={logoSize}
                height={logoSize}
                viewBox="0 0 100 100"
            >
                <Defs>
                    {/* Ana gradient - Turuncu'dan Mavi'ye */}
                    <LinearGradient id="mainGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                        <Stop offset="0%" stopColor="#FF7A00" />
                        <Stop offset="60%" stopColor="#0080CC" />
                        <Stop offset="100%" stopColor="#001D33" />
                    </LinearGradient>

                    {/* Turuncu gradient */}
                    <LinearGradient id="orangeGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                        <Stop offset="0%" stopColor="#FF7A00" />
                        <Stop offset="100%" stopColor="#EA580C" />
                    </LinearGradient>
                </Defs>

                {/* Dış çerçeve - gradient kenarlık */}
                <Rect
                    x="4"
                    y="4"
                    width="92"
                    height="92"
                    rx="20"
                    ry="20"
                    fill="none"
                    stroke="url(#mainGradient2)"
                    strokeWidth="3"
                />

                {/* PM Harfleri - Markasal tipografi */}
                <G>
                    {/* P harfi */}
                    <Path
                        d="M 25 75 L 25 28 L 42 28 C 52 28 58 34 58 44 C 58 54 52 60 42 60 L 25 60"
                        stroke="#FF7A00"
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                    />

                    {/* M harfi */}
                    <Path
                        d="M 48 75 L 48 38 L 62 58 L 76 38 L 76 75"
                        stroke="#0080CC"
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                    />
                </G>

                {/* Köşe aksanları */}
                <Circle cx="12" cy="12" r="4" fill="#001D33" />
                <Circle cx="88" cy="88" r="4" fill="#001D33" />
            </Svg>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.sm,
    },
    iconContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    textContainer: {
        flexDirection: 'column',
        justifyContent: 'center',
        marginLeft: 4,
    },
    pmText: {
        fontWeight: '900',
        letterSpacing: 1,
        fontFamily: 'System',
    },
    pLetter: {
        color: '#FF7A00',
        fontWeight: '900',
    },
    mLetter: {
        color: '#0080CC',
        fontWeight: '900',
    },
    brandText: {
        fontWeight: '500',
        letterSpacing: 0.5,
        marginTop: -2,
    },
});
