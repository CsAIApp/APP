import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Dimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
    useAnimatedStyle,
    withSpring,
    useSharedValue,
    withRepeat,
    withSequence,
    withTiming,
    Easing,
    useAnimatedScrollHandler,
} from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import { ScrollRevealText } from '@/components';
import { Tokens } from '@/theme';

const { width } = Dimensions.get('window');

// Custom Glass Button for LoginOptions to perfectly match prompt's rigid constraints
const LoginGlassButton = ({ icon, text, onPress }: { icon: any, text?: string, onPress: () => void }) => {
    const [isPressed, setIsPressed] = useState(false);

    const animatedStyle = useAnimatedStyle(() => {
        return {
            borderColor: withSpring(isPressed ? Tokens.border.glow : Tokens.border.faint),
            transform: [{ scale: withSpring(isPressed ? 0.98 : 1) }],
            ...((isPressed ? Tokens.shadow.glowOrange : Tokens.shadow.card) as any)
        };
    });

    return (
        <TouchableOpacity
            activeOpacity={1}
            onPress={onPress}
            onPressIn={() => setIsPressed(true)}
            onPressOut={() => setIsPressed(false)}
            style={{ width: text ? 'auto' : '100%', flex: text ? 0 : 1 }}
        >
            <Animated.View style={[styles.glassButtonContainer, animatedStyle]}>
                <BlurView intensity={20} tint="dark" style={StyleSheet.absoluteFill} />
                <View style={[styles.glassButtonContent, !text && { justifyContent: 'center' }]}>
                    <Ionicons name={icon} size={24} color={Tokens.text.primary} />
                    {text && <Text style={styles.glassButtonText}>{text}</Text>}
                    {text && <Ionicons name="chevron-forward" size={20} color={Tokens.text.muted} style={{ marginLeft: 'auto' }} />}
                </View>
            </Animated.View>
        </TouchableOpacity>
    );
};

export function LoginOptionsScreen({
    onBack,
    onUniversityEmail,
    onLinkedIn,
    onApple,
    onGoogle,
    onTerms,
    onPrivacy,
}: any) {
    const insets = useSafeAreaInsets();
    const { t } = useTranslation();
    const scrollY = useSharedValue(0);

    // Pulse animation for orbs
    const pulseValue = useSharedValue(0.6);
    React.useEffect(() => {
        pulseValue.value = withRepeat(
            withSequence(
                withTiming(1, { duration: 4000, easing: Easing.inOut(Easing.ease) }),
                withTiming(0.6, { duration: 4000, easing: Easing.inOut(Easing.ease) })
            ),
            -1,
            true
        );
    }, []);

    const animatedGlowStyle = useAnimatedStyle(() => ({
        opacity: pulseValue.value
    }));

    const scrollHandler = useAnimatedScrollHandler({
        onScroll: (event) => {
            scrollY.value = event.contentOffset.y;
        }
    });

    return (
        <View style={styles.container}>
            {/* 1. LAYER: KESİNLİKLE var(--bg-canvas) */}
            <View style={[StyleSheet.absoluteFill, { backgroundColor: Tokens.bg.canvas }]} />

            {/* 2. LAYER: Yumuşak Bulanık Enerji Parıltıları (Glow Orbs) */}
            <Animated.View style={[StyleSheet.absoluteFill, animatedGlowStyle, { pointerEvents: 'none' }]}
            >
                <View style={[styles.orb, styles.orbTop]} />
                <View style={[styles.orb, styles.orbBottom]} />
            </Animated.View>

            {/* Header: Back Button */}
            <View style={[styles.header, { paddingTop: insets.top + 16 }]}
            >
                <TouchableOpacity onPress={onBack} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={Tokens.text.primary} />
                </TouchableOpacity>
            </View>

            <Animated.ScrollView
                contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 48 }]}
                showsVerticalScrollIndicator={false}
                onScroll={scrollHandler}
                scrollEventThrottle={16}
            >
                {/* Hero Section */}
                <View style={styles.heroSection}>
                    <Text style={styles.titlePrimary}>
                        Bağlanmaya{'
'}
                        <Text style={styles.titleSecondary}>Hazır mısın?</Text>
                    </Text>

                    <Text style={styles.subtitle}>
                        Ekiplerini keşfetmek ve yeni projeler inşa etmek için tercih ettiğin giriş yöntemini seç.
                    </Text>

                    <ScrollRevealText
                        text="When does a man die? When he is hit by a bullet? No! When he suffers a disease? No! When he ate a soup made out of a poisonous mushroom? No! A man dies when he is forgotten!"
                        scrollY={scrollY}
                        baseOpacity={0}
                        enableBlur
                        baseRotation={5}
                        blurStrength={10}
                        containerStyle={styles.quoteContainer}
                        textStyle={styles.quoteText}
                    />
                </View>

                {/* Login Options */}
                <View style={styles.optionsContainer}>
                    {/* Primary Button */}
                    <LoginGlassButton
                        icon="school-outline"
                        text="Üniversite E-postası ile Devam Et"
                        onPress={onUniversityEmail}
                    />

                    {/* Secondary Button */}
                    <LoginGlassButton
                        icon="logo-linkedin"
                        text="LinkedIn ile Devam Et"
                        onPress={onLinkedIn}
                    />

                    {/* Divider KESİNLİKLE hex içermez, token tabanlı */}
                    <View style={styles.divider}>
                        <View style={styles.dividerLine} />
                        <Text style={styles.dividerText}>VEYA</Text>
                        <View style={styles.dividerLine} />
                    </View>

                    {/* Social Row */}
                    <View style={styles.socialRow}>
                        <LoginGlassButton icon="logo-apple" onPress={onApple} />
                        <LoginGlassButton icon="logo-google" onPress={onGoogle} />
                    </View>
                </View>

                {/* Terms & Privacy */}
                <View style={styles.termsContainer}>
                    <Text style={styles.termsText}>
                        Devam ederek{' '}
                        <Text style={styles.termsLink} onPress={onTerms}>Kullanım Koşulları</Text>
                        {' '}ve{' '}
                        <Text style={styles.termsLink} onPress={onPrivacy}>Gizlilik Politikamızı</Text>
                        {' '}kabul etmiş olursunuz.
                    </Text>
                </View>
            </Animated.ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    orb: {
        position: 'absolute',
        width: width * 1.5,
        height: width * 1.5,
        borderRadius: width,
        // Using Tokens completely
        filter: 'blur(100px)' as any,
    },
    orbTop: {
        backgroundColor: Tokens.accent.orangeDim,
        top: -width * 0.5,
        left: -width * 0.5,
    },
    orbBottom: {
        backgroundColor: Tokens.accent.yellowDim,
        bottom: -width * 0.5,
        right: -width * 0.5,
    },
    header: {
        paddingHorizontal: 20,
        zIndex: 10,
    },
    backButton: {
        width: 44,
        height: 44,
        borderRadius: Tokens.r.pill,
        backgroundColor: Tokens.bg.surface1,
        borderWidth: 0.5,
        borderColor: Tokens.border.faint,
        alignItems: 'center',
        justifyContent: 'center',
    },
    content: {
        flexGrow: 1,
        paddingHorizontal: 24,
    },
    heroSection: {
        marginTop: 40,
        marginBottom: 48,
    },
    titlePrimary: {
        fontFamily: 'Syne-Bold',
        fontWeight: '800',
        fontSize: 42,
        color: Tokens.text.primary,
        lineHeight: 50,
        marginBottom: 16,
    },
    titleSecondary: {
        color: Tokens.accent.orange,
        ...Tokens.shadow.glowOrange,
    },
    subtitle: {
        fontFamily: 'DMSans-Regular',
        fontSize: 16,
        color: Tokens.accent.orange,
        lineHeight: 24,
    },
    quoteContainer: {
        marginTop: 20,
    },
    quoteText: {
        fontFamily: 'DMSans-Medium',
        fontSize: 15,
        color: Tokens.text.primary,
        lineHeight: 22,
    },
    optionsContainer: {
        gap: 16,
        marginTop: 'auto',
    },
    glassButtonContainer: {
        backgroundColor: Tokens.bg.surface1,
        borderWidth: 0.5,
        borderRadius: Tokens.r.xl,
        overflow: 'hidden',
    },
    glassButtonContent: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 18,
    },
    glassButtonText: {
        fontFamily: 'Syne-Bold',
        fontWeight: '800',
        fontSize: 16,
        color: Tokens.text.primary,
        marginLeft: 16,
    },
    divider: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 16,
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: Tokens.border.faint,
    },
    dividerText: {
        fontFamily: 'DMSans-Medium',
        fontSize: 12,
        color: Tokens.text.muted,
        paddingHorizontal: 16,
        letterSpacing: 1,
    },
    socialRow: {
        flexDirection: 'row',
        gap: 16,
    },
    termsContainer: {
        marginTop: 48,
        alignItems: 'center',
    },
    termsText: {
        fontFamily: 'DMSans-Regular',
        fontSize: 12,
        color: Tokens.text.muted,
        textAlign: 'center',
        lineHeight: 18,
    },
    termsLink: {
        color: Tokens.accent.orange,
        fontWeight: '700',
    }
});
