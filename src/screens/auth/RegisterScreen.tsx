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
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Header, Input } from '@/components';
import { GlassButton } from '@/components/ui/GlassButton';
import { Tokens } from '@/theme';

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
        <View style={styles.container}>
            {/* 1. LAYER: KÜRESEL ARKA PLAN */}
            <View style={[StyleSheet.absoluteFill, { backgroundColor: Tokens.bg.canvas, zIndex: -1 }]} pointerEvents="none" />

            <Header
                title="Aramıza Katıl!"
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
                        { paddingBottom: insets.bottom + 48 },
                    ]}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="always"
                >
                    {/* Welcome Text */}
                    <View style={styles.welcomeSection}>
                        <Text style={styles.title}>Birlikte İnşa Edelim</Text>
                        <Text style={styles.subtitle}>
                            Öğrenci veya profesyonel, ihtiyacın olan vizyona sahip insanları burada bulacaksın.
                        </Text>
                    </View>

                    {/* Form */}
                    <View style={styles.form}>
                        <Input
                            label="AD SOYAD"
                            placeholder="Örn. Ahmet Yılmaz"
                            leftIcon="person-outline"
                            autoCapitalize="words"
                            value={name}
                            onChangeText={setName}
                        />

                        <Input
                            label="E-POSTA"
                            placeholder="mail@universite.edu.tr"
                            leftIcon="mail-outline"
                            keyboardType="email-address"
                            autoCapitalize="none"
                            autoComplete="email"
                            value={email}
                            onChangeText={setEmail}
                            hint="Okul e-postanızı kullanmanız faydalı olabilir."
                        />

                        <Input
                            label="ÜNİVERSİTE / BÖLÜM"
                            placeholder="Örn. Dokuz Eylül Üniversitesi / Bilgisayar Müh."
                            leftIcon="school-outline"
                            value={university}
                            onChangeText={setUniversity}
                        />

                        <Input
                            label="ŞİFRE"
                            placeholder="••••••••"
                            leftIcon="lock-closed-outline"
                            secureTextEntry
                            value={password}
                            onChangeText={setPassword}
                            hint="En az 8 karakter."
                        />

                        {/* Terms Checkbox */}
                        <TouchableOpacity
                            style={styles.termsRow}
                            onPress={() => setAcceptedTerms(!acceptedTerms)}
                            activeOpacity={0.7}
                        >
                            <View style={[styles.checkbox, acceptedTerms && styles.checkboxChecked]}>
                                {acceptedTerms && (
                                    <Ionicons name="checkmark" size={14} color="#FFF" />
                                )}
                            </View>
                            <Text style={styles.termsText}>
                                <Text style={styles.termsLink} onPress={onTerms}>Kullanım Koşulları</Text>
                                {' '}ve{' '}
                                <Text style={styles.termsLink} onPress={onPrivacy}>Gizlilik Politikasını</Text>
                                {' '}okudum, onaylıyorum.
                            </Text>
                        </TouchableOpacity>

                        <GlassButton
                            title="KAYIT OL"
                            onPress={handleRegister}
                            icon="flash"
                            variant="primary"
                            style={styles.registerButton}
                        />
                    </View>

                    {/* Login Link */}
                    <View style={styles.loginContainer}>
                        <Text style={styles.loginText}>Zaten bir hesabın var mı?</Text>
                        <TouchableOpacity onPress={onLogin}>
                            <Text style={styles.loginLink}>Giriş Yap</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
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
        paddingHorizontal: 24,
    },
    welcomeSection: {
        marginBottom: 32,
        marginTop: 16,
    },
    title: {
        fontFamily: 'Syne-Bold',
        fontSize: 32,
        fontWeight: '800',
        color: Tokens.text.primary,
        marginBottom: 8,
    },
    subtitle: {
        fontFamily: 'DMSans-Regular',
        fontSize: 16,
        color: Tokens.text.muted,
        lineHeight: 24,
    },
    form: {
        gap: 16,
    },
    termsRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 12,
        paddingVertical: 8,
        marginTop: 8,
    },
    checkbox: {
        width: 22,
        height: 22,
        borderRadius: Tokens.r.sm,
        borderWidth: 1,
        borderColor: Tokens.border.white,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 2,
        backgroundColor: Tokens.bg.surface3,
    },
    checkboxChecked: {
        backgroundColor: Tokens.accent.orange,
        borderColor: Tokens.accent.orange,
        ...Tokens.shadow.glowOrange,
    },
    termsText: {
        flex: 1,
        fontFamily: 'DMSans-Regular',
        fontSize: 14,
        color: Tokens.text.muted,
        lineHeight: 22,
    },
    termsLink: {
        color: Tokens.accent.orange,
        fontWeight: '600',
    },
    loginContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 48,
        gap: 8,
    },
    loginText: {
        fontFamily: 'DMSans-Regular',
        fontSize: 14,
        color: Tokens.text.muted,
    },
    loginLink: {
        fontFamily: 'DMSans-Medium',
        fontSize: 14,
        color: Tokens.accent.orange,
        fontWeight: '700',
        textDecorationLine: 'underline',
        textDecorationColor: Tokens.accent.orangeDim,
    },
    registerButton: {
        marginTop: 16,
        ...Tokens.shadow.glowOrange,
        shadowOpacity: 0.8,
        elevation: 10,
    }
});
