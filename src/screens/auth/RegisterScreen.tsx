import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { Header, Input } from '@/components';
import { GlassButton } from '@/components/ui/GlassButton';
import { useTheme } from '@/context';
import { getColors } from '@/theme';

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
    const { isDarkMode } = useTheme();
    const themeColors = getColors(isDarkMode);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [university, setUniversity] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [acceptedTerms, setAcceptedTerms] = useState(false);

    // Dynamic colors based on theme
    const bg = isDarkMode ? '#02050C' : '#FFFFFF';
    const textPrimary = isDarkMode ? '#F1F5F9' : '#0F172A';
    const textMuted = isDarkMode ? 'rgba(241,245,249,0.50)' : '#64748B';
    const dividerBg = isDarkMode ? 'rgba(255,255,255,0.08)' : '#E2E8F0';
    const dividerTextColor = isDarkMode ? 'rgba(241,245,249,0.30)' : '#94A3B8';
    const socialBg = isDarkMode ? 'rgba(255,255,255,0.04)' : '#F8FAFC';
    const socialBorder = isDarkMode ? 'rgba(255,255,255,0.1)' : '#E2E8F0';
    const socialIcon = isDarkMode ? '#F1F5F9' : '#334155';
    const checkboxBg = isDarkMode ? 'rgba(255,255,255,0.06)' : '#F8FAFC';
    const checkboxBorder = isDarkMode ? 'rgba(255,255,255,0.15)' : '#CBD5E1';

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
        <View style={[styles.container, { backgroundColor: bg }]}>
            <Header
                title="Aramıza Katıl!"
                showBack
                onBack={onBack}
                transparent
            />

            <View style={styles.keyboardView}>
                <ScrollView
                    contentContainerStyle={[
                        styles.scrollContent,
                        { paddingBottom: insets.bottom + 48 },
                    ]}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                >
                    {/* Welcome Text */}
                    <View style={styles.welcomeSection}>
                        <Text style={[styles.title, { color: textPrimary }]}>Birlikte İnşa Edelim</Text>
                        <Text style={[styles.subtitle, { color: textMuted }]}>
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
                            placeholder="ornek@mail.com"
                            leftIcon="mail-outline"
                            keyboardType="email-address"
                            autoCapitalize="none"
                            value={email}
                            onChangeText={setEmail}
                            hint="Herhangi bir e-posta adresinizi kullanabilirsiniz."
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
                            <View style={[
                                styles.checkbox, 
                                { backgroundColor: checkboxBg, borderColor: checkboxBorder },
                                acceptedTerms && styles.checkboxChecked
                            ]}>
                                {acceptedTerms && (
                                    <Ionicons name="checkmark" size={14} color="#FFF" />
                                )}
                            </View>
                            <Text style={[styles.termsText, { color: textMuted }]}>
                                <Text style={styles.termsLink} onPress={onTerms}>Kullanım Koşulları</Text>
                                {' '}ve{' '}
                                <Text style={styles.termsLink} onPress={onPrivacy}>Gizlilik Politikasını</Text>
                                {' '}okudum, onaylıyorum.
                            </Text>
                        </TouchableOpacity>

                        <GlassButton
                            title="E-POSTA İLE KAYIT OL"
                            onPress={handleRegister}
                            icon="mail-outline"
                            variant="primary"
                            style={styles.registerButton}
                        />

                        <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 24 }}>
                            <View style={{ flex: 1, height: 1, backgroundColor: dividerBg }} />
                            <Text style={{ fontFamily: 'DMSans-Medium', fontSize: 10, color: dividerTextColor, paddingHorizontal: 16, letterSpacing: 1 }}>VEYA ŞUNLARLA DEVAM ET</Text>
                            <View style={{ flex: 1, height: 1, backgroundColor: dividerBg }} />
                        </View>

                        <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 16 }}>
                            <TouchableOpacity style={{ width: 72, height: 60, borderRadius: 16, backgroundColor: socialBg, borderWidth: 0.5, borderColor: socialBorder, alignItems: 'center', justifyContent: 'center' }} activeOpacity={0.8} onPress={() => {}}>
                                <FontAwesome5 name="github" size={24} color={socialIcon} />
                            </TouchableOpacity>
                            <TouchableOpacity style={{ width: 72, height: 60, borderRadius: 16, backgroundColor: socialBg, borderWidth: 0.5, borderColor: socialBorder, alignItems: 'center', justifyContent: 'center' }} activeOpacity={0.8} onPress={() => {}}>
                                <FontAwesome5 name="google" size={22} color={socialIcon} />
                            </TouchableOpacity>
                            <TouchableOpacity style={{ width: 72, height: 60, borderRadius: 16, backgroundColor: socialBg, borderWidth: 0.5, borderColor: socialBorder, alignItems: 'center', justifyContent: 'center' }} activeOpacity={0.8} onPress={() => {}}>
                                <FontAwesome5 name="linkedin" size={24} color={socialIcon} />
                            </TouchableOpacity>
                            <TouchableOpacity style={{ width: 72, height: 60, borderRadius: 16, backgroundColor: socialBg, borderWidth: 0.5, borderColor: socialBorder, alignItems: 'center', justifyContent: 'center' }} activeOpacity={0.8} onPress={() => {}}>
                                <FontAwesome5 name="apple" size={26} color={socialIcon} />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Login Link */}
                    <View style={styles.loginContainer}>
                        <Text style={[styles.loginText, { color: textMuted }]}>Zaten bir hesabın var mı?</Text>
                        <TouchableOpacity onPress={onLogin}>
                            <Text style={styles.loginLink}>Giriş Yap</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </View>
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
        marginBottom: 8,
    },
    subtitle: {
        fontFamily: 'DMSans-Regular',
        fontSize: 16,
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
        borderRadius: 6,
        borderWidth: 1,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 2,
    },
    checkboxChecked: {
        backgroundColor: '#F97316',
        borderColor: '#F97316',
    },
    termsText: {
        flex: 1,
        fontFamily: 'DMSans-Regular',
        fontSize: 14,
        lineHeight: 22,
    },
    termsLink: {
        color: '#F97316',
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
    },
    loginLink: {
        fontFamily: 'DMSans-Medium',
        fontSize: 14,
        color: '#F97316',
        fontWeight: '700',
        textDecorationLine: 'underline',
    },
    registerButton: {
        marginTop: 16,
    }
});
