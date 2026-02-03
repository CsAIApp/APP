/**
 * GlassCard Component - PREMIUM EDITION
 * 
 * Premium görünümlü cam efektli kart bileşeni.
 * Enhanced borders, glow efekti ve hover desteği ile.
 */

import React, { useState } from 'react';
import { View, StyleSheet, ViewStyle, StyleProp, Pressable, Platform } from 'react-native';
import { Colors, BorderRadius, Shadows, Spacing } from '@/theme';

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

    const backgroundColors = {
        default: Colors.glass.background,
        light: Colors.glass.backgroundHover,
        dark: 'rgba(0, 0, 0, 0.4)',
        accent: 'rgba(255, 122, 0, 0.12)',
        premium: 'rgba(255, 179, 71, 0.08)',
    };

    const borderColors = {
        default: Colors.glass.border,
        light: Colors.glass.borderLight,
        dark: 'rgba(255, 255, 255, 0.08)',
        accent: Colors.glass.borderAccent,
        premium: 'rgba(255, 179, 71, 0.25)',
    };

    const webEvents = Platform.OS === 'web' && hoverEffect ? {
        onMouseEnter: () => setIsHovered(true),
        onMouseLeave: () => setIsHovered(false),
    } : {};

    const cardStyle = [
        styles.container,
        {
            backgroundColor: isHovered
                ? Colors.glass.backgroundHover
                : backgroundColors[variant],
            padding: paddingValues[padding],
            borderRadius: radiusValues[borderRadius],
            borderWidth: hasBorder ? 2 : 0,
            borderColor: isHovered
                ? Colors.glass.borderLight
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
