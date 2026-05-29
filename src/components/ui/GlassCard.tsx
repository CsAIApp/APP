import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { Tokens } from '@/theme/Tokens';
import { BlurView } from 'expo-blur';

interface GlassCardProps {
    children: React.ReactNode;
    style?: ViewStyle | ViewStyle[];
    padding?: 'none' | 'sm' | 'md' | 'lg';
}

export function GlassCard({ children, style, padding = 'md' }: GlassCardProps) {
    const paddingStyle = {
        none: 0,
        sm: 12,
        md: 20,
        lg: 24,
    }[padding];

    return (
        <View style={[styles.container, { padding: paddingStyle }, style]}>
             <BlurView intensity={24} tint="dark" style={StyleSheet.absoluteFillObject} />
             {children}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderWidth: 0.5,
        borderColor: 'rgba(249,115,22,0.12)',
        borderRadius: 20,
        overflow: 'hidden',
        ...Tokens.shadow.card,
    }
});
