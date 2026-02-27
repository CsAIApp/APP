/**
 * RegisterScreen
 * 
 * Kullanıcı kayıt formu.
 * İsim, email, şifre ve üniversite bilgileri.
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
import { Header, GradientButton, Input, GlassCard } from '@/components';
import { Colors, Gradients, Typography, Spacing, BorderRadius } from '@/theme';

interface RegisterScreenProps {
    onBack: () => void;
    onRegister: (data: { name: string; email: string; password: string; university: string }) => void;
    onLogin: () => void;
    onTerms: () => void;
    onPrivacy: () => void;
}

export function RegisterScreen({
    onBack,
    onRegister,
    onLogin,
    onTerms,
    onPrivacy,
}: RegisterScreenProps) {
    const insets = useSafeAreaInsets();
    const { t } = useTranslation();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [university, setUniversity] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [acceptedTerms, setAcceptedTerms] = useState(false);

    const isFormValid = name && email && password && university && acceptedTerms;

    const handleRegister = async () => {
        if (!isFormValid) return;
        setIsLoading(true);
        try {
            await onRegister({ name, email, password, university });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <LinearGradient colors={Gradients.primary} style={styles.container}>
            <Header
                title={t('register.title')}
                showBack
                onBack={onBack}
                transparent
            />

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
            >
                <ScrollView
                    contentContainerStyle={[
                        styles.scrollContent,
                        { paddingBottom: insets.bottom + Spacing['3xl'] },
                    ]}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                >
                    {/* Welcome Text */}
                    <View style={styles.welcomeSection}>
                        <Text style={styles.title}>{t('register.joinUs')}</Text>
                        <Text style={styles.subtitle}>
                            {t('register.subtitle')}
                        </Text>
                    </View>

                    {/* Form */}
                    <View style={styles.form}>
                        <Input
                            label={t('register.nameLabel')}
                            placeholder={t('register.namePlaceholder')}
                            leftIcon="person-outline"
                            autoCapitalize="words"
                            value={name}
                            onChangeText={setName}
                        />

                        <Input
                            label={t('register.emailLabel')}
                            placeholder={t('register.emailPlaceholder')}
                            leftIcon="mail-outline"
                            keyboardType="email-address"
                            autoCapitalize="none"
                            autoComplete="email"
                            value={email}
                            onChangeText={setEmail}
                            hint={t('register.emailHint')}
                        />

                        <Input
                            label={t('register.universityLabel')}
                            placeholder={t('register.universityPlaceholder')}
                            leftIcon="school-outline"
                            value={university}
                            onChangeText={setUniversity}
                        />

                        <Input
                            label={t('register.passwordLabel')}
                            placeholder={t('register.passwordPlaceholder')}
                            leftIcon="lock-closed-outline"
                            secureTextEntry
                            value={password}
                            onChangeText={setPassword}
                            hint={t('register.passwordHint')}
                        />

                        {/* Terms Checkbox */}
                        <TouchableOpacity
                            style={styles.termsRow}
                            onPress={() => setAcceptedTerms(!acceptedTerms)}
                            activeOpacity={0.7}
                        >
                            <View style={[styles.checkbox, acceptedTerms && styles.checkboxChecked]}>
                                {acceptedTerms && (
                                    <Ionicons name="checkmark" size={14} color={Colors.powerDark} />
                                )}
                            </View>
                            <Text style={styles.termsText}>
                                <Text style={styles.termsLink} onPress={onTerms}>
                                    {t('register.termsOfService')}
                                </Text>
                                {t('loginOptions.and')}
                                <Text style={styles.termsLink} onPress={onPrivacy}>
                                    {t('register.privacyPolicy')}
                                </Text>
                                {t('register.termsAccept')}
                            </Text>
                        </TouchableOpacity>

                        <GradientButton
                            title={t('register.registerButton')}
                            onPress={handleRegister}
                            icon="arrow-forward"
                            loading={isLoading}
                            disabled={!isFormValid}
                        />
                    </View>

                    {/* Login Link */}
                    <View style={styles.loginContainer}>
                        <Text style={styles.loginText}>{t('register.haveAccount')}</Text>
                        <TouchableOpacity onPress={onLogin}>
                            <Text style={styles.loginLink}>{t('register.login')}</Text>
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
    keyboardView: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: Spacing.lg,
    },
    welcomeSection: {
        marginBottom: Spacing['2xl'],
    },
    title: {
        ...Typography.h2,
        color: Colors.text.primary,
        marginBottom: Spacing.sm,
    },
    subtitle: {
        ...Typography.body,
        color: Colors.text.secondary,
    },
    form: {
        gap: Spacing.base,
    },
    termsRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: Spacing.md,
        paddingVertical: Spacing.sm,
    },
    checkbox: {
        width: 22,
        height: 22,
        borderRadius: BorderRadius.sm,
        borderWidth: 2,
        borderColor: Colors.glass.border,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 2,
    },
    checkboxChecked: {
        backgroundColor: Colors.powerOrange,
        borderColor: Colors.powerOrange,
    },
    termsText: {
        flex: 1,
        ...Typography.bodySmall,
        color: Colors.text.secondary,
        lineHeight: 20,
    },
    termsLink: {
        color: Colors.powerGold,
        fontWeight: '600',
    },
    loginContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: Spacing['2xl'],
    },
    loginText: {
        ...Typography.body,
        color: Colors.text.muted,
    },
    loginLink: {
        ...Typography.body,
        color: Colors.powerGold,
        fontWeight: '700',
    },
});
