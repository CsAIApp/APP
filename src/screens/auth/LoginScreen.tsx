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
    useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Input, Header } from '@/components';
import { GlassButton } from '@/components/ui/GlassButton';
import { GlassCard } from '@/components/ui/GlassCard';
import { Tokens } from '@/theme';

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

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    
    // Yalnızca WEB (PWA) tarafı için klavye algılama mantığı (Görsel Viewport)
    const [webPadding, setWebPadding] = useState(0);
    React.useEffect(() => {
        if (Platform.OS === 'web' && typeof window !== 'undefined' && (window as any).visualViewport) {
            const visualViewport = (window as any).visualViewport;
            const onResize = () => {
                const offset = window.innerHeight - visualViewport.height;
                setWebPadding(offset > 80 ? offset + 16 : 0);
            };
            visualViewport.addEventListener('resize', onResize);
            return () => visualViewport.removeEventListener('resize', onResize);
        }
    }, []);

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
        <View style={styles.container}>
            {/* 1. LAYER: KÜRESEL ARKA PLAN (KESİNLİKLE GECE MAVİSİ) */}
            <View style={[StyleSheet.absoluteFill, { backgroundColor: Tokens.bg.canvas, zIndex: -1 }]} pointerEvents="none" />

            <Header
                showBack
                onBack={onBack}
                transparent
                titleComponent={<Ionicons name="rocket" size={24} color={Tokens.accent.orange} />}
            />

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
            >
                <ScrollView
                    contentContainerStyle={[
                        styles.scrollContent,
                        { paddingBottom: insets.bottom + 48 + webPadding },
                    ]}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="always"
                >
                    {/* Welcome Text */}
                    <View style={styles.welcomeSection}>
                        <Text style={styles.title}>Tekrar{'\n'}Hoş Geldin</Text>
                        <Text style={styles.subtitle}>
                            Projelerinin ve ekibinin kalbine kaldığın yerden dön.
                        </Text>
                    </View>

                    {/* Social Login Quick Options */}
                    <View style={styles.socialRow}>
                        <TouchableOpacity onPress={onGoogle} activeOpacity={0.8} style={{ flex: 1 }}>
                            <GlassCard style={styles.socialCard} padding="sm">
                                <Ionicons name="logo-google" size={20} color={Tokens.text.primary} />
                            </GlassCard>
                        </TouchableOpacity>

                        <TouchableOpacity onPress={onLinkedIn} activeOpacity={0.8} style={{ flex: 1 }}>
                            <GlassCard style={styles.socialCard} padding="sm">
                                <Ionicons name="logo-linkedin" size={20} color={Tokens.text.primary} />
                            </GlassCard>
                        </TouchableOpacity>

                        <TouchableOpacity onPress={onApple} activeOpacity={0.8} style={{ flex: 1 }}>
                            <GlassCard style={styles.socialCard} padding="sm">
                                <Ionicons name="logo-apple" size={20} color={Tokens.text.primary} />
                            </GlassCard>
                        </TouchableOpacity>
                    </View>

                    {/* Divider */}
                    <View style={styles.divider}>
                        <View style={styles.dividerLine} />
                        <Text style={styles.dividerText}>VEYA E-POSTA İLE</Text>
                        <View style={styles.dividerLine} />
                    </View>

                    {/* Form */}
                    <View style={styles.form}>
                        <Input
                            label="E-POSTA"
                            placeholder="mail@universite.edu.tr"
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
                                <Text style={styles.forgotText}>
                                    Şifremi Unuttum
                                </Text>
                            </TouchableOpacity>
                        </View>

                        <GlassButton
                            title="GİRİŞ YAP"
                            onPress={handleLogin}
                            icon="arrow-forward"
                            variant="primary"
                            style={{ opacity: email && password ? 1 : 0.5, marginTop: 16 }}
                        />
                    </View>

                    {/* Register Link */}
                    <View style={styles.registerContainer}>
                        <Text style={styles.registerText}>Henüz bir hesabın yok mu?</Text>
                        <TouchableOpacity onPress={onRegister}>
                            <Text style={styles.registerLink}>Kayıt Ol</Text>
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
        fontSize: 36,
        fontWeight: '800',
        color: Tokens.text.primary,
        lineHeight: 44,
        marginBottom: 8,
    },
    subtitle: {
        fontFamily: 'DMSans-Regular',
        fontSize: 16,
        color: Tokens.text.muted,
        lineHeight: 24,
    },
    socialRow: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 32,
    },
    socialCard: {
        alignItems: 'center',
        justifyContent: 'center',
        height: 48,
        borderRadius: Tokens.r.xl,
    },
    divider: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 32,
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: Tokens.border.faint,
    },
    dividerText: {
        fontFamily: 'DMSans-Medium',
        fontSize: 10,
        color: Tokens.text.muted,
        paddingHorizontal: 16,
        letterSpacing: 1,
    },
    form: {
        gap: 16,
    },
    passwordContainer: {
        gap: 4,
    },
    forgotButton: {
        alignSelf: 'flex-end',
        paddingVertical: 4,
        marginTop: 4,
    },
    forgotText: {
        fontFamily: 'DMSans-Regular',
        fontSize: 12,
        color: Tokens.text.muted,
        textDecorationLine: 'underline',
    },
    registerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 48,
        gap: 8,
    },
    registerText: {
        fontFamily: 'DMSans-Regular',
        fontSize: 14,
        color: Tokens.text.muted,
    },
    registerLink: {
        fontFamily: 'DMSans-Medium',
        fontSize: 14,
        color: Tokens.accent.orange,
        fontWeight: '700',
        textDecorationLine: 'underline',
        textDecorationColor: Tokens.accent.orangeDim,
    },
});
