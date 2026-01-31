/**
 * GlassCard Component
 * 
 * Premium görünümlü cam efektli kart bileşeni.
 * Blur efekti, ince kenarlık ve gölge ile.
 */

import React from 'react';
import { View, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { Colors, BorderRadius, Shadows } from '@/theme';

interface GlassCardProps {
    children: React.ReactNode;
    style?: StyleProp<ViewStyle>;
    variant?: 'default' | 'light' | 'dark';
    padding?: 'none' | 'sm' | 'md' | 'lg';
    borderRadius?: 'md' | 'lg' | 'xl' | '2xl';
    hasBorder?: boolean;
}

export function GlassCard({
    children,
    style,
    variant = 'default',
    padding = 'md',
    borderRadius = 'xl',
    hasBorder = true,
}: GlassCardProps) {
    const paddingValues = {
        none: 0,
        sm: 12,
        md: 16,
        lg: 24,
    };

    const radiusValues = {
        md: BorderRadius.md,
        lg: BorderRadius.lg,
        xl: BorderRadius.xl,
        '2xl': BorderRadius['2xl'],
    };

    const backgroundColors = {
        default: Colors.glass.background,
        light: Colors.glass.backgroundHover,
        dark: 'rgba(0, 0, 0, 0.3)',
    };

    return (
        <View
            style={[
                styles.container,
                {
                    backgroundColor: backgroundColors[variant],
                    padding: paddingValues[padding],
                    borderRadius: radiusValues[borderRadius],
                    borderWidth: hasBorder ? 1 : 0,
                    borderColor: Colors.glass.border,
                },
                style,
            ]}
        >
            {children}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        ...Shadows.glass,
    },
});
