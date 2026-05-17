import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Tokens } from '@/theme';
import { GlassButton } from '@/components/ui/GlassButton';
import { AnimatedTeamLogo } from '@/components/ui/AnimatedTeamLogo';
import * as Haptics from 'expo-haptics';

export function WelcomeScreen() {
    const navigation = useNavigation<NativeStackNavigationProp<any>>();
    const insets = useSafeAreaInsets();


    const handleContinue = () => {
        if (Platform.OS === 'ios') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        navigation.navigate('Onboarding');
    };

    return (
        <View style={styles.container}>
            {/* 1. LAYER: KÜRESEL ARKA PLAN */}
            <View style={[StyleSheet.absoluteFill, { backgroundColor: Tokens.bg.canvas, zIndex: -1 }]} pointerEvents="none" />

            {/* Z-Index 0: GHOST SCANLINES (Subtle depth) */}
            <View style={[StyleSheet.absoluteFill, styles.scanlines]} pointerEvents="none" />

            {/* LOGO SEQUENCE */}
            <View style={styles.logoContainer} pointerEvents="none">
                <AnimatedTeamLogo />
            </View>

            {/* BOTTOM CTA */}
            <View style={[styles.footer, { paddingBottom: insets.bottom + 24 }]}>
                <View style={styles.ctaWrapper}>
                    <GlassButton 
                        title="TEAMLINK'İ KEŞFET"
                        icon="arrow-forward"
                        variant="primary"
                        onPress={handleContinue}
                        style={styles.actionButton}
                    />
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        overflow: 'hidden',
    },
    scanlines: {
        zIndex: 0,
        backgroundColor: 'rgba(2,5,12,0.05)',
    },

    logoContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 2,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        paddingHorizontal: 24,
        zIndex: 10,
    },
    ctaWrapper: {
        width: '100%',
    },
    actionButton: {
        width: '100%',
        height: 64, 
        ...Tokens.shadow.glowOrange,
    }
});
