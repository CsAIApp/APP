/**
 * LoginOptionsScreen
 * 
 * Giriş seçenekleri: Üniversite email, LinkedIn, Apple, Google.
 */

import React from 'react';
import { useTranslation } from 'react-i18next';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { GlassCard, Header } from '@/components';
import { Colors, Gradients, Typography, Spacing, BorderRadius, Shadows } from '@/theme';

interface LoginOptionsScreenProps {
    onBack: () => void;
    onUniversityEmail: () => void;
    onLinkedIn: () => void;
    onApple: () => void;
    onGoogle: () => void;
    onTerms: () => void;
    onPrivacy: () => void;
}

export function LoginOptionsScreen({
    onBack,
    onUniversityEmail,
    onLinkedIn,
    onApple,
    onGoogle,
    onTerms,
    onPrivacy,
}: LoginOptionsScreenProps) {
    const insets = useSafeAreaInsets();
    const { t } = useTranslation();

    return (
        <LinearGradient colors={['#002b4a', '#002e50']} style={styles.container}>
            {/* Background Glows */}
            <View style={styles.glowBlue} />
            <View style={styles.glowOrange} />

            <Header
                showBack
                onBack={onBack}
                transparent
                rightActions={[]}
                titleComponent={
                    <Ionicons name="flash" size={28} color={Colors.powerOrange} />
                }
            />

            <ScrollView
                contentContainerStyle={[
                    styles.content,
                    { paddingBottom: insets.bottom + Spacing['3xl'] },
                ]}
                showsVerticalScrollIndicator={false}
            >
                {/* Hero Section */}
                <View style={styles.heroSection}>
                    <View style={styles.iconContainer}>
                        <Ionicons name="sparkles" size={48} color={Colors.powerGold} />
                    </View>
                    <Text style={styles.title}>
                        {t('loginOptions.readyToConnect')}<Text style={styles.titleHighlight}>{t('loginOptions.connect')}</Text>
                    </Text>
                    <Text style={styles.subtitle}>
                        {t('loginOptions.subtitle')}
                    </Text>
                </View>

                {/* Login Options */}
                <View style={styles.optionsContainer}>
                    {/* University Email - Primary */}
                    <TouchableOpacity
                        onPress={onUniversityEmail}
                        activeOpacity={0.9}
                        style={styles.primaryButtonWrapper}
                    >
                        <LinearGradient
                            colors={['#004577', '#006699']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={styles.primaryButton}
                        >
                            <View style={styles.buttonContent}>
                                <Ionicons name="school" size={22} color={Colors.text.primary} />
                                <Text style={styles.primaryButtonText}>{t('loginOptions.universityEmail')}</Text>
                            </View>
                            <Ionicons name="chevron-forward" size={18} color={Colors.text.tertiary} />
                        </LinearGradient>
                    </TouchableOpacity>

                    {/* LinkedIn */}
                    <TouchableOpacity onPress={onLinkedIn} activeOpacity={0.8}>
                        <GlassCard style={styles.optionButton} padding="none">
                            <View style={styles.optionContent}>
                                <View style={styles.buttonContent}>
                                    <Ionicons name="logo-linkedin" size={22} color={Colors.powerBlue} />
                                    <Text style={styles.optionText}>{t('loginOptions.linkedin')}</Text>
                                </View>
                                <Ionicons name="chevron-forward" size={18} color={Colors.text.tertiary} />
                            </View>
                        </GlassCard>
                    </TouchableOpacity>

                    {/* Divider */}
                    <View style={styles.divider}>
                        <View style={styles.dividerLine} />
                        <Text style={styles.dividerText}>{t('or').toUpperCase()}</Text>
                        <View style={styles.dividerLine} />
                    </View>

                    {/* Social Options Row */}
                    <View style={styles.socialRow}>
                        <TouchableOpacity onPress={onApple} activeOpacity={0.8} style={styles.socialButton}>
                            <GlassCard style={styles.socialCard} padding="md">
                                <Ionicons name="logo-apple" size={24} color={Colors.text.primary} />
                            </GlassCard>
                        </TouchableOpacity>

                        <TouchableOpacity onPress={onGoogle} activeOpacity={0.8} style={styles.socialButton}>
                            <GlassCard style={styles.socialCard} padding="md">
                                <Ionicons name="logo-google" size={24} color={Colors.text.primary} />
                            </GlassCard>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Terms */}
                <View style={styles.termsContainer}>
                    <Text style={styles.termsText}>
                        {t('loginOptions.continueTerms')}
                        <Text style={styles.termsLink} onPress={onTerms}>
                            {t('loginOptions.termsOfService')}
                        </Text>
                        {t('loginOptions.and')}
                        <Text style={styles.termsLink} onPress={onPrivacy}>
                            {t('loginOptions.privacyPolicy')}
                        </Text>
                        {t('loginOptions.acceptSuffix')}
                    </Text>
                </View>
            </ScrollView>

            {/* Home Indicator Line */}
            <View style={[styles.homeIndicator, { marginBottom: insets.bottom }]} />
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    glowBlue: {
        position: 'absolute',
        top: -100,
        left: -100,
        width: 350,
        height: 350,
        borderRadius: 175,
        backgroundColor: Colors.powerBlue,
        opacity: 0.15,
    },
    glowOrange: {
        position: 'absolute',
        bottom: '25%',
        right: -100,
        width: 250,
        height: 250,
        borderRadius: 125,
        backgroundColor: Colors.powerOrange,
        opacity: 0.08,
    },
    content: {
        flexGrow: 1,
        paddingHorizontal: Spacing.lg,
    },
    heroSection: {
        alignItems: 'center',
        paddingTop: Spacing['3xl'],
        paddingBottom: Spacing['2xl'],
    },
    iconContainer: {
        width: 80,
        height: 80,
        borderRadius: BorderRadius['2xl'],
        backgroundColor: `${Colors.powerBlue}20`,
        borderWidth: 1,
        borderColor: `${Colors.powerBlue}30`,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: Spacing.lg,
    },
    title: {
        ...Typography.h2,
        color: Colors.text.primary,
        textAlign: 'center',
        marginBottom: Spacing.md,
    },
    titleHighlight: {
        color: Colors.powerOrange,
    },
    subtitle: {
        ...Typography.bodyLarge,
        color: Colors.text.secondary,
        textAlign: 'center',
        maxWidth: 300,
    },
    optionsContainer: {
        marginTop: 'auto',
        gap: Spacing.base,
    },
    primaryButtonWrapper: {
        ...Shadows.md,
        shadowColor: Colors.powerNavy,
        borderRadius: BorderRadius.xl,
    },
    primaryButton: {
        height: 64,
        borderRadius: BorderRadius.xl,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: Spacing.lg,
    },
    primaryButtonText: {
        ...Typography.button,
        color: Colors.text.primary,
        marginLeft: Spacing.md,
        flex: 1,
    },
    optionButton: {
        borderRadius: BorderRadius.xl,
    },
    optionContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: Spacing.lg,
        height: 64,
    },
    buttonContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    optionText: {
        ...Typography.button,
        color: Colors.text.primary,
        marginLeft: Spacing.md,
    },
    divider: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: Spacing.base,
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: Colors.glass.border,
    },
    dividerText: {
        ...Typography.label,
        color: Colors.text.muted,
        paddingHorizontal: Spacing.base,
        fontSize: 10,
    },
    socialRow: {
        flexDirection: 'row',
        gap: Spacing.base,
    },
    socialButton: {
        flex: 1,
    },
    socialCard: {
        alignItems: 'center',
        justifyContent: 'center',
        height: 56,
        borderRadius: BorderRadius.xl,
    },
    termsContainer: {
        marginTop: Spacing['2xl'],
        alignItems: 'center',
    },
    termsText: {
        ...Typography.caption,
        color: Colors.text.muted,
        textAlign: 'center',
        lineHeight: 18,
    },
    termsLink: {
        color: Colors.powerGold,
    },
    homeIndicator: {
        height: 4,
        width: 120,
        backgroundColor: Colors.glass.border,
        borderRadius: 2,
        alignSelf: 'center',
        marginVertical: Spacing.sm,
    },
});
