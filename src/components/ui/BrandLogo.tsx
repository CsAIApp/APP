/**
 * BrandLogo Component
 * 
 * ProjectMatch markası için PM harfleri içeren logo.
 * Turuncu, mavi ve koyu renklerde, arka plana uyumlu.
 */

import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, getColors, Spacing, BorderRadius } from '@/theme';
import { useTheme } from '@/context';

interface BrandLogoProps {
    size?: 'sm' | 'md' | 'lg' | 'xl';
    showText?: boolean;
    style?: ViewStyle;
}

const sizeMap = {
    sm: { logo: 28, fontSize: 12, textSize: 14 },
    md: { logo: 36, fontSize: 15, textSize: 16 },
    lg: { logo: 48, fontSize: 20, textSize: 20 },
    xl: { logo: 64, fontSize: 26, textSize: 24 },
};

export function BrandLogo({ size = 'md', showText = true, style }: BrandLogoProps) {
    const { isDarkMode } = useTheme();
    const themeColors = getColors(isDarkMode);
    const dimensions = sizeMap[size];

    return (
        <View style={[styles.container, style]}>
            {/* Logo Mark */}
            <View
                style={[
                    styles.logoContainer,
                    {
                        width: dimensions.logo,
                        height: dimensions.logo,
                        backgroundColor: isDarkMode ? 'transparent' : 'transparent',
                    }
                ]}
            >
                <LinearGradient
                    colors={['#FF7A00', '#0080CC']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={[
                        styles.logoGradient,
                        {
                            width: dimensions.logo,
                            height: dimensions.logo,
                            borderRadius: dimensions.logo * 0.22,
                        }
                    ]}
                >
                    {/* PM Letters */}
                    <Text style={[
                        styles.pmText,
                        {
                            fontSize: dimensions.fontSize,
                            color: '#001D33', // Koyu lacivert - her iki temada da iyi görünür
                        }
                    ]}>
                        PM
                    </Text>
                </LinearGradient>

                {/* Accent corner */}
                <View
                    style={[
                        styles.accentCorner,
                        {
                            width: dimensions.logo * 0.25,
                            height: dimensions.logo * 0.25,
                            bottom: -2,
                            right: -2,
                        }
                    ]}
                />
            </View>

            {/* Brand Name */}
            {showText && (
                <Text style={[
                    styles.brandText,
                    {
                        fontSize: dimensions.textSize,
                        color: themeColors.text.primary,
                    }
                ]}>
                    ProjectMatch
                </Text>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.sm,
    },
    logoContainer: {
        position: 'relative',
    },
    logoGradient: {
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#FF7A00',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 4,
    },
    pmText: {
        fontWeight: '900',
        letterSpacing: -0.5,
        fontFamily: 'System', // System font for now - could use custom font
        textShadowColor: 'rgba(255, 255, 255, 0.3)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 1,
    },
    accentCorner: {
        position: 'absolute',
        backgroundColor: '#0052A3',
        borderRadius: BorderRadius.sm,
        transform: [{ rotate: '45deg' }],
    },
    brandText: {
        fontWeight: '700',
        letterSpacing: -0.5,
    },
});
