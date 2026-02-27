/**
 * LoginScreen
 * 
 * Email ve şifre ile giriş formu.
 * Google, LinkedIn, Apple ile hızlı giriş.
 * Light/Dark mode uyumlu.
 */

import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { GlassCard, GradientButton, Input } from '@/components';
import { Colors, Gradients, Typography, Spacing, BorderRadius, Shadows, getColors } from '@/theme';
import { useTheme } from '@/context';

interface LoginScreenProps {
    onBack?: () => void;
    onLogin: (email: string, password: string) => void;
    onForgotPassword: () => void;
    onRegister: () => void;
    onGoogle: () => void;
    onLinkedIn: () => void;
    onApple: () => void;
}

export function LoginScreen({
    onBack,
    onLogin,
    onForgotPassword,
    onRegister,
    onGoogle,
    onLinkedIn,
    onApple,
}: LoginScreenProps) {
    const insets = useSafeAreaInsets();
    const { t } = useTranslation();
    const { isDarkMode } = useTheme();
    const themeColors = getColors(isDarkMode);

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = async () => {
        if (!email || !password) return;
        setIsLoading(true);
        try {
            await onLogin(email, password);
        } finally {
            setIsLoading(false);
        }
    };

    // Light mode için farklı gradient
    const backgroundGradient = isDarkMode
        ? ['#004577', '#002b4a'] as const
        : ['#FFFFFF', '#F0F4F8'] as const;

    return (
        <LinearGradient colors={backgroundGradient} style={styles.container}>
            {/* Background Glows */}
            <View style={[
                styles.glowBlue,
                { backgroundColor: isDarkMode ? Colors.powerBlue : '#DBEAFE' }
            ]} />
            <View style={[
                styles.glowOrange,
                { backgroundColor: isDarkMode ? Colors.powerOrange : '#FFEDD5' }
            ]} />

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
            >
                <ScrollView
                    contentContainerStyle={[
                        styles.scrollContent,
                        { paddingTop: insets.top + Spacing['2xl'], paddingBottom: insets.bottom + Spacing.xl },
                    ]}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                >
                    {/* Logo */}
                    <View style={styles.logoContainer}>
                        <View style={[
                            styles.logoBox,
                            {
                                backgroundColor: isDarkMode ? Colors.powerBlue : '#E0F2FE',
                                borderColor: themeColors.glass.border,
                            }
                        ]}>
                            <View style={styles.logoOverlay} />
                            <Ionicons name="rocket" size={32} color={Colors.powerGold} />
                        </View>
                        <Text style={[styles.welcomeTitle, { color: themeColors.text.primary }]}>
                            {t('login.welcomeBack')}
                        </Text>
                        <Text style={[styles.welcomeSubtitle, { color: themeColors.text.secondary }]}>
                            {t('login.enterWorld')}
                        </Text>
                    </View>

                    {/* Social Buttons */}
                    <View style={styles.socialButtons}>
                        <TouchableOpacity onPress={onGoogle} activeOpacity={0.8}>
                            <GlassCard style={styles.socialButton} padding="md">
                                <Ionicons name="logo-google" size={20} color={themeColors.text.primary} style={styles.socialIcon} />
                                <Text style={[styles.socialText, { color: themeColors.text.primary }]}>
                                    {t('login.googleContinue')}
                                </Text>
                            </GlassCard>
                        </TouchableOpacity>

                        <TouchableOpacity onPress={onLinkedIn} activeOpacity={0.8}>
                            <GlassCard style={styles.socialButton} padding="md">
                                <Ionicons name="logo-linkedin" size={20} color={themeColors.text.primary} style={styles.socialIcon} />
                                <Text style={[styles.socialText, { color: themeColors.text.primary }]}>
                                    {t('login.linkedinContinue')}
                                </Text>
                            </GlassCard>
                        </TouchableOpacity>

                        <TouchableOpacity onPress={onApple} activeOpacity={0.8}>
                            <GlassCard style={styles.socialButton} padding="md">
                                <Ionicons name="logo-apple" size={20} color={themeColors.text.primary} style={styles.socialIcon} />
                                <Text style={[styles.socialText, { color: themeColors.text.primary }]}>
                                    {t('login.appleContinue')}
                                </Text>
                            </GlassCard>
                        </TouchableOpacity>
                    </View>

                    {/* Divider */}
                    <View style={styles.divider}>
                        <View style={[styles.dividerLine, { backgroundColor: themeColors.glass.border }]} />
                        <Text style={[styles.dividerText, { color: themeColors.text.muted }]}>{t('or')}</Text>
                        <View style={[styles.dividerLine, { backgroundColor: themeColors.glass.border }]} />
                    </View>

                    {/* Form */}
                    <View style={styles.form}>
                        <Input
                            label={t('login.emailLabel')}
                            placeholder={t('login.emailPlaceholder')}
                            leftIcon="mail-outline"
                            keyboardType="email-address"
                            autoCapitalize="none"
                            autoComplete="email"
                            value={email}
                            onChangeText={setEmail}
                        />

                        <View style={styles.passwordContainer}>
                            <Input
                                label={t('login.passwordLabel')}
                                placeholder="••••••••"
                                leftIcon="lock-closed-outline"
                                secureTextEntry
                                value={password}
                                onChangeText={setPassword}
                            />
                            <TouchableOpacity onPress={onForgotPassword} style={styles.forgotButton}>
                                <Text style={[styles.forgotText, { color: themeColors.text.muted }]}>
                                    {t('login.forgotPassword')}
                                </Text>
                            </TouchableOpacity>
                        </View>

                        <GradientButton
                            title={t('login.loginButton')}
                            onPress={handleLogin}
                            icon="arrow-forward"
                            loading={isLoading}
                            disabled={!email || !password}
                        />
                    </View>

                    {/* Register Link */}
                    <View style={styles.registerContainer}>
                        <Text style={[styles.registerText, { color: themeColors.text.muted }]}>
                            {t('login.noAccount')}
                        </Text>
                        <TouchableOpacity onPress={onRegister}>
                            <Text style={styles.registerLink}>{t('login.register')}</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    glowBlue: {
        position: 'absolute',
        top: '-20%',
        left: '-20%',
        width: '70%',
        height: '50%',
        borderRadius: 999,
        opacity: 0.3,
    },
    glowOrange: {
        position: 'absolute',
        bottom: '-10%',
        right: '-10%',
        width: '50%',
        height: '50%',
        borderRadius: 999,
        opacity: 0.25,
    },
    keyboardView: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: Spacing.lg,
        justifyContent: 'center',
    },
    logoContainer: {
        alignItems: 'center',
        marginBottom: Spacing['2xl'],
    },
    logoBox: {
        width: 64,
        height: 64,
        borderRadius: BorderRadius.lg,
        borderWidth: 1,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: Spacing.base,
        ...Shadows.md,
        position: 'relative',
        overflow: 'hidden',
    },
    logoOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
    },
    welcomeTitle: {
        ...Typography.h3,
        marginBottom: Spacing.xs,
    },
    welcomeSubtitle: {
        ...Typography.body,
    },
    socialButtons: {
        gap: Spacing.md,
    },
    socialButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: Spacing.md,
        borderRadius: BorderRadius.xl,
    },
    socialIcon: {
        position: 'absolute',
        left: Spacing.base,
    },
    socialText: {
        ...Typography.bodySmall,
        fontWeight: '600',
    },
    divider: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: Spacing.xl,
    },
    dividerLine: {
        flex: 1,
        height: 1,
    },
    dividerText: {
        ...Typography.caption,
        paddingHorizontal: Spacing.md,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    form: {
        gap: Spacing.base,
    },
    passwordContainer: {
        gap: Spacing.xs,
    },
    forgotButton: {
        alignSelf: 'flex-end',
        paddingVertical: Spacing.xs,
    },
    forgotText: {
        ...Typography.caption,
    },
    registerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: Spacing.xl,
    },
    registerText: {
        ...Typography.body,
    },
    registerLink: {
        ...Typography.body,
        color: Colors.powerGold,
        fontWeight: '700',
        textDecorationLine: 'underline',
        textDecorationColor: `${Colors.powerGold}50`,
    },
});
