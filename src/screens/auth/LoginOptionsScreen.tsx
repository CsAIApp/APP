import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';

const { width } = Dimensions.get('window');

import { Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { useTheme } from '@/context';

export function LoginOptionsScreen({ onBack, onUniversityEmail, onLinkedIn, onApple, onGoogle, onGitHub }: any) {
    const insets = useSafeAreaInsets();
    const { isDarkMode } = useTheme();

    // Dynamic colors
    const bg = isDarkMode ? '#02050C' : '#FFFFFF';
    const textPrimary = isDarkMode ? '#F1F5F9' : '#0F172A';
    const textMuted = isDarkMode ? 'rgba(241,245,249,0.50)' : '#64748B';
    const btnBg = isDarkMode ? 'rgba(255,255,255,0.05)' : '#F8FAFC';
    const btnBorder = isDarkMode ? 'rgba(249,115,22,0.15)' : '#E2E8F0';
    const dividerBg = isDarkMode ? 'rgba(255,255,255,0.08)' : '#E2E8F0';
    const dividerTextColor = isDarkMode ? 'rgba(241,245,249,0.30)' : '#94A3B8';
    const backBtnBg = isDarkMode ? 'rgba(255,255,255,0.04)' : '#F8FAFC';
    const backBtnBorder = isDarkMode ? 'rgba(249,115,22,0.12)' : '#E2E8F0';
    const iconColor = isDarkMode ? '#F1F5F9' : '#334155';

    const LoginGlassButton = ({ icon, text, onPress }: { icon: React.ReactNode, text?: string, onPress: () => void }) => (
        <TouchableOpacity 
            activeOpacity={0.7} 
            onPress={onPress} 
            style={{ width: text ? '100%' : 70, height: 64, marginTop: 12 }}
        >
            <View style={[styles.glassButtonContainer, { backgroundColor: btnBg, borderColor: btnBorder }, text ? {} : { justifyContent: 'center' }]}>
                {icon}
                {text && <Text style={[styles.glassButtonText, { color: textPrimary }]}>{text}</Text>}
            </View>
        </TouchableOpacity>
    );

    // Typing effect
    const TypingText = ({ text, style, delay = 0 }: { text: string; style: any; delay?: number }) => {
        const [displayedText, setDisplayedText] = useState('');
        const [showCursor, setShowCursor] = useState(true);

        useEffect(() => {
            let isCancelled = false;
            let index = 0;
            const typeChar = () => {
                if (isCancelled) return;
                if (index < text.length) {
                    setDisplayedText(text.substring(0, index + 1));
                    index++;
                    setTimeout(typeChar, 40);
                }
            };
            const timeout = setTimeout(typeChar, delay);
            const cursorInterval = setInterval(() => setShowCursor(prev => !prev), 500);
            return () => { isCancelled = true; clearTimeout(timeout); clearInterval(cursorInterval); };
        }, [text, delay]);

        return (
            <Text style={style}>
                {displayedText}
                <Text style={{ opacity: showCursor && displayedText.length < text.length ? 1 : 0 }}>_</Text>
            </Text>
        );
    };

    return (
        <View style={[styles.container, { backgroundColor: bg }]}>

            <ScrollView contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 48, paddingTop: insets.top + 24 }]} showsVerticalScrollIndicator={false}>
                <View style={styles.heroSection}>
                    <Text style={[styles.titlePrimary, { color: textPrimary }]}>
                        Bağlanmaya{'\n'}
                    </Text>
                    <TypingText text="Hazır mısın?" style={styles.titleSecondary} delay={200} />
                    
                    <View style={{ height: 16 }} />
                    <TypingText 
                        text="Ekiplerini keşfetmek ve yeni projeler inşa etmek için tercih ettiğin giriş yöntemini seç." 
                        style={[styles.subtitle, { color: textMuted }]} 
                        delay={800} 
                    />
                </View>

                <View style={styles.optionsContainer}>
                    <LoginGlassButton icon={<Ionicons name="mail-outline" size={24} color={iconColor} />} text="E-posta ile Devam Et" onPress={onUniversityEmail} />
                    <LoginGlassButton icon={<FontAwesome5 name="linkedin" size={24} color={iconColor} />} text="LinkedIn ile Devam Et" onPress={onLinkedIn} />

                    <View style={styles.divider}>
                        <View style={[styles.dividerLine, { backgroundColor: dividerBg }]} />
                        <Text style={[styles.dividerText, { color: dividerTextColor }]}>VEYA</Text>
                        <View style={[styles.dividerLine, { backgroundColor: dividerBg }]} />
                    </View>

                    <View style={styles.socialRow}>
                        <LoginGlassButton icon={<FontAwesome5 name="github" size={24} color={iconColor} />} onPress={onGitHub} />
                        <LoginGlassButton icon={<FontAwesome5 name="apple" size={24} color={iconColor} />} onPress={onApple} />
                        <LoginGlassButton icon={<FontAwesome5 name="google" size={22} color={iconColor} />} onPress={onGoogle} />
                    </View>
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    header: { paddingHorizontal: 20, zIndex: 10 },
    backButton: { width: 44, height: 44, borderRadius: 22, borderWidth: 0.5, alignItems: 'center', justifyContent: 'center' },
    content: { flexGrow: 1, paddingHorizontal: 24 },
    heroSection: { marginTop: 40, marginBottom: 48, minHeight: 120 },
    titlePrimary: { fontFamily: 'Syne-Bold', fontSize: 42, letterSpacing: -1, marginBottom: 0 },
    titleSecondary: { fontFamily: 'Syne-Bold', fontSize: 42, color: '#F97316', textShadowColor: '#F97316', textShadowRadius: 10, textShadowOffset: {width: 0, height: 0}, letterSpacing: -1, minHeight: 52 },
    subtitle: { fontFamily: 'DMSans-Regular', fontSize: 16, lineHeight: 24, minHeight: 48 },
    optionsContainer: { marginTop: 'auto' },
    glassButtonContainer: { flex: 1, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, borderWidth: 0.5, borderRadius: 20 },
    glassButtonText: { fontFamily: 'Syne-Bold', fontSize: 16, marginLeft: 16 },
    divider: { flexDirection: 'row', alignItems: 'center', marginVertical: 32 },
    dividerLine: { flex: 1, height: 1 },
    dividerText: { fontFamily: 'DMSans-Medium', fontSize: 12, paddingHorizontal: 16, letterSpacing: 1 },
    socialRow: { flexDirection: 'row', justifyContent: 'center', gap: 16 }
});
