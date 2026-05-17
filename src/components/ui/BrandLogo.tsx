/**
 * BrandLogo Component
 * 
 * ProjectMatch markası için PM harfleri içeren logo.
 * Turuncu, mavi ve siyah renklerde, arka plana uyumlu şeffaf tasarım.
 */

import React from 'react';
import { View, Text, StyleSheet, ViewStyle, Image } from 'react-native';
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
            <Image 
                source={require('../../../assets/LOGO_EDITTED.png')} 
                style={{ width: logoSize, height: logoSize, resizeMode: 'contain' }} 
            />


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
            <Image 
                source={require('../../../assets/LOGO_EDITTED.png')} 
                style={{ width: logoSize, height: logoSize, resizeMode: 'contain' }} 
            />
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
