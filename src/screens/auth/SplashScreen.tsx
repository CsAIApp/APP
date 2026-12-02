import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { DesignTokens, Typography, Spacing } from '@/theme';

interface SplashScreenProps {
    onFinish: () => void;
}

export function SplashScreen({ onFinish }: SplashScreenProps) {
    useEffect(() => {
        onFinish();
    }, [onFinish]);

    return (
        <View style={styles.container}>
            <View style={styles.logoContainer}>
                <Text style={styles.logoText}>TEAMLINK</Text>
                <Text style={styles.tagline}>Geleceği Birlikte İnşa Et</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: DesignTokens.bg.base,
        justifyContent: 'center',
        alignItems: 'center',
    },
    logoContainer: {
        alignItems: 'center',
        gap: Spacing.xs,
    },
    logoText: {
        ...Typography.headline,
        color: DesignTokens.text.primary,
    },
    tagline: {
        ...Typography.label,
        color: DesignTokens.text.secondary,
    },
});
