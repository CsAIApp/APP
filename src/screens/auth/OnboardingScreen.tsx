/**
 * OnboardingScreen
 * 
 * Uygulamaya ilk giriş hoş geldin ekranı.
 * Light/Dark mode uyumlu, premium tasarım.
 */

import React from 'react';
import { useTranslation } from 'react-i18next';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { GradientButton, BrandLogo } from '@/components';
import { Colors, Gradients, Typography, Spacing, BorderRadius, getColors } from '@/theme';
import { useTheme } from '@/context';

const { width } = Dimensions.get('window');

interface OnboardingScreenProps {
    onGetStarted: () => void;
    onLogin: () => void;
    onSkip: () => void;
}

export function OnboardingScreen({
    onGetStarted,
    onLogin,
    onSkip,
}: OnboardingScreenProps) {
    const insets = useSafeAreaInsets();
    const { t } = useTranslation();
    const { isDarkMode } = useTheme();
    const themeColors = getColors(isDarkMode);

    // Light mode için farklı gradient
    const backgroundGradient = isDarkMode
        ? ['#0052A3', '#001829'] as const
        : ['#FFFFFF', '#F0F4F8'] as const;

    return (
        <LinearGradient colors={backgroundGradient} style={styles.container}>
            {/* Background Decorations */}
            <View style={styles.decorations}>
                <View style={[
                    styles.glowCircle,
                    styles.glowTop,
                    { backgroundColor: isDarkMode ? Colors.powerBlue : '#E0F2FE' }
                ]} />
                <View style={[
                    styles.glowCircle,
                    styles.glowBottom,
                    { backgroundColor: isDarkMode ? Colors.powerOrange : '#FFEDD5' }
                ]} />
            </View>

            {/* Header with Skip */}
            <View style={[styles.header, { paddingTop: insets.top + Spacing.md }]}>
                <View style={{ width: 60 }} />
                <TouchableOpacity onPress={onSkip} style={styles.skipButton}>
                    <Text style={[styles.skipText, { color: themeColors.text.tertiary }]}>{t('skip')}</Text>
                </TouchableOpacity>
            </View>

            {/* Main Content */}
            <View style={styles.main}>
                {/* Logo Area - Sadece logo, yazı aşağıda */}
                <View style={styles.illustrationContainer}>
                    <View style={[
                        styles.glowBackground,
                        { backgroundColor: isDarkMode ? Colors.powerBlue : '#DBEAFE' }
                    ]} />

                    {/* Büyük Logo */}
                    <View style={styles.logoWrapper}>
                        <BrandLogo size="xxl" showText={false} />

                        {/* ProjectMatch yazısı - Logo altında */}
                        <View style={styles.brandTextContainer}>
                            <Text style={[styles.brandName, { color: themeColors.text.primary }]}>
                                <Text style={{ color: '#FF7A00' }}>Project</Text>
                                <Text style={{ color: '#0080CC' }}>Match</Text>
                            </Text>
                        </View>
                    </View>

                    {/* Floating Icons */}
                    <View style={[
                        styles.floatingCard,
                        styles.floatingTopRight,
                        {
                            backgroundColor: themeColors.glass.background,
                            borderColor: themeColors.glass.border,
                        }
                    ]}>
                        <Ionicons name="link" size={20} color={Colors.powerGold} />
                    </View>
                    <View style={[
                        styles.floatingCard,
                        styles.floatingBottomLeft,
                        {
                            backgroundColor: themeColors.glass.background,
                            borderColor: themeColors.glass.border,
                        }
                    ]}>
                        <Ionicons name="people" size={18} color={Colors.powerOrange} />
                    </View>
                </View>

                {/* Content */}
                <View style={styles.content}>
                    {/* Page Indicators */}
                    <View style={styles.indicators}>
                        <LinearGradient
                            colors={Gradients.accent}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={styles.activeIndicator}
                        />
                        <View style={[styles.inactiveIndicator, { backgroundColor: themeColors.text.muted }]} />
                        <View style={[styles.inactiveIndicator, { backgroundColor: themeColors.text.muted }]} />
                    </View>

                    {/* Title */}
                    <View style={styles.titleContainer}>
                        <Text style={[styles.title, { color: themeColors.text.primary }]}>
                            {t('onboarding.welcomeTo')}
                        </Text>
                        <Text style={styles.titleHighlight}>{t('onboarding.welcomeTitle')}</Text>
                    </View>

                    {/* Subtitle */}
                    <Text style={[styles.subtitle, { color: themeColors.text.secondary }]}>
                        {t('onboarding.subtitle')}
                    </Text>

                    {/* CTA */}
                    <GradientButton
                        title={t('onboarding.getStarted')}
                        onPress={onGetStarted}
                        icon="arrow-forward"
                        size="xl"
                    />

                    {/* Login Link */}
                    <View style={styles.loginContainer}>
                        <Text style={[styles.loginText, { color: themeColors.text.tertiary }]}>
                            {t('onboarding.haveAccount')}
                        </Text>
                        <TouchableOpacity onPress={onLogin}>
                            <Text style={styles.loginLink}>{t('onboarding.login')}</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>

            {/* Bottom Spacer */}
            <View style={{ height: insets.bottom + Spacing.xl }} />
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    decorations: {
        ...StyleSheet.absoluteFillObject,
        overflow: 'hidden',
    },
    glowCircle: {
        position: 'absolute',
        width: 300,
        height: 300,
        borderRadius: 150,
        opacity: 0.4,
    },
    glowTop: {
        top: -100,
        left: -100,
    },
    glowBottom: {
        bottom: 100,
        right: -100,
        opacity: 0.3,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: Spacing.xl,
    },
    skipButton: {
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.sm,
        borderRadius: BorderRadius.full,
    },
    skipText: {
        ...Typography.bodySmall,
        fontWeight: '600',
    },
    main: {
        flex: 1,
        justifyContent: 'space-between',
    },
    illustrationContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: Spacing['3xl'],
    },
    glowBackground: {
        position: 'absolute',
        width: 250,
        height: 250,
        borderRadius: 125,
        opacity: 0.3,
    },
    logoWrapper: {
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 10,
    },
    brandTextContainer: {
        marginTop: Spacing.lg,
        alignItems: 'center',
    },
    brandName: {
        fontSize: 32,
        fontWeight: '800',
        letterSpacing: 1,
    },
    illustration: {
        width: width * 0.72,
        height: width * 0.72,
        zIndex: 10,
    },
    floatingCard: {
        position: 'absolute',
        borderWidth: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    floatingTopRight: {
        top: 20,
        right: 40,
        left: 'auto',
        bottom: 'auto',
        width: 56,
        height: 56,
        borderRadius: BorderRadius.lg,
        transform: [{ rotate: '12deg' }],
    },
    floatingBottomLeft: {
        bottom: 50,
        left: 40,
        top: 'auto',
        right: 'auto',
        width: 48,
        height: 48,
        borderRadius: 24,
        transform: [{ rotate: '-12deg' }],
    },
    content: {
        paddingHorizontal: Spacing.xl,
        alignItems: 'center',
    },
    indicators: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginBottom: Spacing['2xl'],
    },
    activeIndicator: {
        height: 6,
        width: 40,
        borderRadius: 3,
    },
    inactiveIndicator: {
        height: 6,
        width: 6,
        borderRadius: 3,
    },
    titleContainer: {
        alignItems: 'center',
        marginBottom: Spacing.base,
    },
    title: {
        ...Typography.h1,
        textAlign: 'center',
    },
    titleHighlight: {
        ...Typography.h1,
        color: Colors.powerOrange,
        textAlign: 'center',
    },
    subtitle: {
        ...Typography.bodyLarge,
        textAlign: 'center',
        maxWidth: 300,
        marginBottom: Spacing['3xl'],
    },
    loginContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: Spacing.xl,
    },
    loginText: {
        ...Typography.body,
    },
    loginLink: {
        ...Typography.body,
        color: Colors.powerGold,
        fontWeight: '700',
    },
});
