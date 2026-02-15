/**
 * GlassCard Component - PREMIUM EDITION
 * 
 * Premium görünümlü cam efektli kart bileşeni.
 * Enhanced borders, glow efekti ve hover desteği ile.
 * Light/Dark mode uyumlu.
 */

import React, { useState } from 'react';
import { View, StyleSheet, ViewStyle, StyleProp, Pressable, Platform } from 'react-native';
import { Colors, getColors, BorderRadius, Shadows, Spacing } from '@/theme';
import { useTheme } from '@/context';

interface GlassCardProps {
    children: React.ReactNode;
    style?: StyleProp<ViewStyle>;
    variant?: 'default' | 'light' | 'dark' | 'accent' | 'premium';
    padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
    borderRadius?: 'md' | 'lg' | 'xl' | '2xl' | '3xl';
    hasBorder?: boolean;
    onPress?: () => void;
    hoverEffect?: boolean;
}

export function GlassCard({
    children,
    style,
    variant = 'default',
    padding = 'md',
    borderRadius = 'xl',
    hasBorder = true,
    onPress,
    hoverEffect = true,
}: GlassCardProps) {
    const { isDarkMode } = useTheme();
    const themeColors = getColors(isDarkMode);
    const [isHovered, setIsHovered] = useState(false);
    const [isPressed, setIsPressed] = useState(false);

    const paddingValues = {
        none: 0,
        sm: Spacing.md,
        md: Spacing.lg,
        lg: Spacing.xl,
        xl: Spacing['2xl'],
    };

    const radiusValues = {
        md: BorderRadius.md,
        lg: BorderRadius.lg,
        xl: BorderRadius.xl,
        '2xl': BorderRadius['2xl'],
        '3xl': BorderRadius['3xl'],
    };

    // Light mode için farklı arka plan renkleri
    const backgroundColors = {
        default: themeColors.glass.background,
        light: themeColors.glass.backgroundHover,
        dark: isDarkMode ? 'rgba(0, 0, 0, 0.4)' : 'rgba(0, 0, 0, 0.05)',
        accent: isDarkMode ? 'rgba(255, 122, 0, 0.12)' : 'rgba(255, 122, 0, 0.08)',
        premium: isDarkMode ? 'rgba(255, 179, 71, 0.08)' : 'rgba(255, 179, 71, 0.1)',
    };

    const borderColors = {
        default: themeColors.glass.border,
        light: themeColors.glass.borderLight,
        dark: isDarkMode ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)',
        accent: themeColors.glass.borderAccent,
        premium: isDarkMode ? 'rgba(255, 179, 71, 0.25)' : 'rgba(255, 179, 71, 0.3)',
    };

    const hoverBackgroundColor = isDarkMode
        ? themeColors.glass.backgroundHover
        : 'rgba(0, 0, 0, 0.04)';

    const webEvents = Platform.OS === 'web' && hoverEffect ? {
        onMouseEnter: () => setIsHovered(true),
        onMouseLeave: () => setIsHovered(false),
    } : {};

    const cardStyle = [
        styles.container,
        {
            backgroundColor: isHovered
                ? hoverBackgroundColor
                : backgroundColors[variant],
            padding: paddingValues[padding],
            borderRadius: radiusValues[borderRadius],
            borderWidth: hasBorder ? 2 : 0,
            borderColor: isHovered
                ? themeColors.glass.borderLight
                : borderColors[variant],
        },
        isHovered && hoverEffect && styles.hovered,
        isPressed && styles.pressed,
        style,
    ];

    if (onPress) {
        return (
            <Pressable
                onPress={onPress}
                onPressIn={() => setIsPressed(true)}
                onPressOut={() => setIsPressed(false)}
                {...webEvents}
                style={cardStyle}
            >
                {children}
            </Pressable>
        );
    }

    return (
        <View style={cardStyle} {...webEvents}>
            {children}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        ...Shadows.card,
    },
    hovered: {
        ...Shadows.cardHover,
        transform: [{ scale: 1.01 }],
    },
    pressed: {
        transform: [{ scale: 0.99 }],
        opacity: 0.95,
    },
});
