/**
 * LoginScreen
 * 
 * Email ve şifre ile giriş formu.
 * Google, LinkedIn, Apple ile hızlı giriş.
 */

import React, { useState } from 'react';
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
import { Colors, Gradients, Typography, Spacing, BorderRadius, Shadows } from '@/theme';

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

    return (
        <LinearGradient colors={['#004577', '#002b4a']} style={styles.container}>
            {/* Background Glows */}
            <View style={styles.glowBlue} />
            <View style={styles.glowOrange} />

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
                        <View style={styles.logoBox}>
                            <View style={styles.logoOverlay} />
                            <Ionicons name="rocket" size={32} color={Colors.powerGold} />
                        </View>
                        <Text style={styles.welcomeTitle}>Hoşgeldin</Text>
                        <Text style={styles.welcomeSubtitle}>Power dünyasına giriş yap</Text>
                    </View>

                    {/* Social Buttons */}
                    <View style={styles.socialButtons}>
                        <TouchableOpacity onPress={onGoogle} activeOpacity={0.8}>
                            <GlassCard style={styles.socialButton} padding="md">
                                <Ionicons name="logo-google" size={20} color={Colors.text.primary} style={styles.socialIcon} />
                                <Text style={styles.socialText}>Google ile devam et</Text>
                            </GlassCard>
                        </TouchableOpacity>

                        <TouchableOpacity onPress={onLinkedIn} activeOpacity={0.8}>
                            <GlassCard style={styles.socialButton} padding="md">
                                <Ionicons name="logo-linkedin" size={20} color={Colors.text.primary} style={styles.socialIcon} />
                                <Text style={styles.socialText}>LinkedIn ile devam et</Text>
                            </GlassCard>
                        </TouchableOpacity>

                        <TouchableOpacity onPress={onApple} activeOpacity={0.8}>
                            <GlassCard style={styles.socialButton} padding="md">
                                <Ionicons name="logo-apple" size={20} color={Colors.text.primary} style={styles.socialIcon} />
                                <Text style={styles.socialText}>Apple ile devam et</Text>
                            </GlassCard>
                        </TouchableOpacity>
                    </View>

                    {/* Divider */}
                    <View style={styles.divider}>
                        <View style={styles.dividerLine} />
                        <Text style={styles.dividerText}>veya</Text>
                        <View style={styles.dividerLine} />
                    </View>

                    {/* Form */}
                    <View style={styles.form}>
                        <Input
                            label="E-POSTA"
                            placeholder="ogrenci@universite.edu.tr"
                            leftIcon="mail-outline"
                            keyboardType="email-address"
                            autoCapitalize="none"
                            autoComplete="email"
                            value={email}
                            onChangeText={setEmail}
                        />

                        <View style={styles.passwordContainer}>
                            <Input
                                label="ŞİFRE"
                                placeholder="••••••••"
                                leftIcon="lock-closed-outline"
                                secureTextEntry
                                value={password}
                                onChangeText={setPassword}
                            />
                            <TouchableOpacity onPress={onForgotPassword} style={styles.forgotButton}>
                                <Text style={styles.forgotText}>Şifremi Unuttum?</Text>
                            </TouchableOpacity>
                        </View>

                        <GradientButton
                            title="Giriş Yap"
                            onPress={handleLogin}
                            icon="arrow-forward"
                            loading={isLoading}
                            disabled={!email || !password}
                        />
                    </View>

                    {/* Register Link */}
                    <View style={styles.registerContainer}>
                        <Text style={styles.registerText}>Hesabın yok mu?</Text>
                        <TouchableOpacity onPress={onRegister}>
                            <Text style={styles.registerLink}> Kayıt Ol</Text>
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
        backgroundColor: Colors.powerBlue,
        opacity: 0.15,
    },
    glowOrange: {
        position: 'absolute',
        bottom: '-10%',
        right: '-10%',
        width: '50%',
        height: '50%',
        borderRadius: 999,
        backgroundColor: Colors.powerOrange,
        opacity: 0.1,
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
        backgroundColor: Colors.powerBlue,
        borderWidth: 1,
        borderColor: Colors.glass.border,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: Spacing.base,
        ...Shadows.md,
        shadowColor: Colors.powerBlue,
        position: 'relative',
        overflow: 'hidden',
    },
    logoOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
    },
    welcomeTitle: {
        ...Typography.h3,
        color: Colors.text.primary,
        marginBottom: Spacing.xs,
    },
    welcomeSubtitle: {
        ...Typography.body,
        color: Colors.text.secondary,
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
        color: Colors.text.primary,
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
        backgroundColor: Colors.glass.border,
    },
    dividerText: {
        ...Typography.caption,
        color: Colors.text.muted,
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
        color: Colors.text.muted,
    },
    registerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: Spacing.xl,
    },
    registerText: {
        ...Typography.body,
        color: Colors.text.muted,
    },
    registerLink: {
        ...Typography.body,
        color: Colors.powerGold,
        fontWeight: '700',
        textDecorationLine: 'underline',
        textDecorationColor: `${Colors.powerGold}50`,
    },
});
