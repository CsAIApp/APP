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
import { makeStyles } from '@/theme/makeStyles';

interface BrandLogoProps {
    size?: 'sm' | 'md' | 'lg' | 'xl' | 'xxl';
    showText?: boolean;
    style?: ViewStyle;
}

const sizeMap = {
    sm: { logo: 32 },
    md: { logo: 44 },
    lg: { logo: 60 },
    xl: { logo: 80 },
    xxl: { logo: 120 },
};

export function BrandLogo({ size = 'md', showText = true, style }: BrandLogoProps) {
    const styles = useStyles();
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
    const styles = useStyles();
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

const useStyles = makeStyles((tokens) => ({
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
}));
