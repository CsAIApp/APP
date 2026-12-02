import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Typography, Spacing } from '@/theme';
import { makeStyles } from '@/theme/makeStyles';

interface SplashScreenProps {
    onFinish: () => void;
}

export function SplashScreen({ onFinish }: SplashScreenProps) {
    const styles = useStyles();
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

const useStyles = makeStyles((tokens) => ({
    container: {
        flex: 1,
        backgroundColor: tokens.bg.base,
        justifyContent: 'center',
        alignItems: 'center',
    },
    logoContainer: {
        alignItems: 'center',
        gap: Spacing.xs,
    },
    logoText: {
        ...Typography.headline,
        color: tokens.text.primary,
    },
    tagline: {
        ...Typography.label,
        color: tokens.text.secondary,
    },
}));
