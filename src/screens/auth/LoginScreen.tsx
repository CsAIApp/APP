import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { Input, Header } from '@/components';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/context';
import { getColors } from '@/theme';

export function LoginScreen({ onBack, onLogin, onRegister, onGoogle, onLinkedIn, onApple, onGitHub }: any) {
    const insets = useSafeAreaInsets();
    const { isDarkMode } = useTheme();
    const themeColors = getColors(isDarkMode);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    // Dynamic colors based on theme
    const bg = isDarkMode ? '#02050C' : '#FFFFFF';
    const textPrimary = isDarkMode ? '#F1F5F9' : '#0F172A';
    const textMuted = isDarkMode ? 'rgba(241,245,249,0.50)' : '#64748B';
    const inputBg = isDarkMode ? 'rgba(255,255,255,0.04)' : '#F8FAFC';
    const inputBorder = isDarkMode ? 'rgba(255,255,255,0.1)' : '#E2E8F0';
    const dividerBg = isDarkMode ? 'rgba(255,255,255,0.08)' : '#E2E8F0';
    const dividerTextColor = isDarkMode ? 'rgba(241,245,249,0.30)' : '#94A3B8';
    const socialBg = isDarkMode ? 'rgba(255,255,255,0.04)' : '#F8FAFC';
    const socialBorder = isDarkMode ? 'rgba(255,255,255,0.1)' : '#E2E8F0';
    const socialIcon = isDarkMode ? '#F1F5F9' : '#334155';
    const adminColor = isDarkMode ? 'rgba(255,255,255,0.4)' : '#94A3B8';

    const handleLogin = async () => {
        if (!email || !password) return;
        setLoading(true);
        setTimeout(() => {
            onLogin(email, password);
        }, 1500);
    };

    return (
        <View style={[styles.container, { backgroundColor: bg }]}>
            <Header showBack onBack={onBack} transparent />
            
            <View style={{ flex: 1 }}>
                <ScrollView 
                    contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 48 }]} 
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    <View style={styles.header}>
                        <Text style={[styles.title, { color: textPrimary }]}>Tekrar{'\n'}Hoş Geldin</Text>
                        <Text style={[styles.subtitle, { color: textMuted }]}>Projelerinin ve ekibinin kalbine kaldığın yerden dön.</Text>
                    </View>

                    <View style={styles.formContainer}>
                        <Input
                            label="E-POSTA"
                            type="email"
                            placeholder="ornek@mail.com"
                            value={email}
                            onChangeText={setEmail}
                        />
                        <Input
                            label="ŞİFRE"
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChangeText={setPassword}
                        />
                        
                        <View style={{ height: 16 }} />

                        <TouchableOpacity 
                            activeOpacity={0.97} 
                            onPress={handleLogin} 
                            disabled={!email || !password || loading}
                            style={[styles.primaryBtnContainer, (!email || !password) && { opacity: 0.5 }]}
                        >
                            <LinearGradient
                                colors={['#F97316', '#EA580C']}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 1 }}
                                style={styles.primaryGradient}
                            >
                                {loading ? (
                                    <ActivityIndicator color="#fff" />
                                ) : (
                                    <Text style={styles.primaryText}>E-POSTA İLE GİRİŞ YAP</Text>
                                )}
                            </LinearGradient>
                        </TouchableOpacity>

                        <View style={styles.divider}>
                            <View style={[styles.dividerLine, { backgroundColor: dividerBg }]} />
                            <Text style={[styles.dividerText, { color: dividerTextColor }]}>VEYA ŞUNLARLA DEVAM ET</Text>
                            <View style={[styles.dividerLine, { backgroundColor: dividerBg }]} />
                        </View>

                        <View style={styles.socialRow}>
                            <TouchableOpacity style={[styles.socialBtn, { backgroundColor: socialBg, borderColor: socialBorder }]} activeOpacity={0.8} onPress={onGitHub}>
                                <FontAwesome5 name="github" size={24} color={socialIcon} />
                            </TouchableOpacity>
                            <TouchableOpacity style={[styles.socialBtn, { backgroundColor: socialBg, borderColor: socialBorder }]} activeOpacity={0.8} onPress={onGoogle}>
                                <FontAwesome5 name="google" size={22} color={socialIcon} />
                            </TouchableOpacity>
                            <TouchableOpacity style={[styles.socialBtn, { backgroundColor: socialBg, borderColor: socialBorder }]} activeOpacity={0.8} onPress={onLinkedIn}>
                                <FontAwesome5 name="linkedin" size={24} color={socialIcon} />
                            </TouchableOpacity>
                            <TouchableOpacity style={[styles.socialBtn, { backgroundColor: socialBg, borderColor: socialBorder }]} activeOpacity={0.8} onPress={onApple}>
                                <FontAwesome5 name="apple" size={26} color={socialIcon} />
                            </TouchableOpacity>
                        </View>

                        <View style={styles.registerContainer}>
                            <Text style={[styles.registerText, { color: textMuted }]}>Henüz hesabın yok mu? </Text>
                            <TouchableOpacity onPress={onRegister}>
                                <Text style={styles.registerLink}>Kayıt Ol</Text>
                            </TouchableOpacity>
                        </View>
                        <TouchableOpacity style={styles.adminLoginContainer} onPress={() => {
                            setEmail('admin@teamlink.com');
                            setPassword('admin123');
                        }}>
                            <Text style={[styles.adminLoginText, { color: adminColor }]}>Sistem Yöneticisi Girişi</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    scrollContent: { flexGrow: 1, paddingHorizontal: 24, paddingTop: 16 },
    header: { marginBottom: 32 },
    title: { fontFamily: 'Syne-Bold', fontSize: 32, letterSpacing: -0.5, marginBottom: 8 },
    subtitle: { fontFamily: 'DMSans-Regular', fontSize: 16, lineHeight: 24 },
    formContainer: { flex: 1 },
    primaryBtnContainer: { height: 54, borderRadius: 20, overflow: 'hidden', borderWidth: 0.5, borderColor: 'rgba(249,115,22,0.4)' },
    primaryGradient: { flex: 1, alignItems: 'center', justifyContent: 'center' },
    primaryText: { fontFamily: 'Syne-Bold', fontSize: 15, letterSpacing: 0.5, color: '#FFFFFF' },
    divider: { flexDirection: 'row', alignItems: 'center', marginVertical: 32 },
    dividerLine: { flex: 1, height: 1 },
    dividerText: { fontFamily: 'DMSans-Medium', fontSize: 10, paddingHorizontal: 16, letterSpacing: 1 },
    socialRow: { flexDirection: 'row', justifyContent: 'center', gap: 16 },
    socialBtn: { width: 72, height: 60, borderRadius: 16, borderWidth: 0.5, alignItems: 'center', justifyContent: 'center' },
    registerContainer: { flexDirection: 'row', justifyContent: 'center', marginTop: 48, marginBottom: 8 },
    registerText: { fontFamily: 'DMSans-Regular', fontSize: 14 },
    registerLink: { fontFamily: 'DMSans-Medium', fontSize: 14, color: '#F97316', textDecorationLine: 'underline' },
    adminLoginContainer: { padding: 12, alignItems: 'center', marginTop: 8 },
    adminLoginText: { fontFamily: 'DMSans-Medium', fontSize: 12 }
});
