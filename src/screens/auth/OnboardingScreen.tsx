/**
 * OnboardingScreen
 * 
 * Uygulamaya ilk giriş hoş geldin ekranı.
 * Premium gradient arka plan, animasyonlu ilustrasyon.
 */

import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Image,
    Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { GradientButton } from '@/components';
import { Colors, Gradients, Typography, Spacing, BorderRadius } from '@/theme';

const { width } = Dimensions.get('window');

interface OnboardingScreenProps {
    onGetStarted: () => void;
    onLogin: () => void;
    onSkip: () => void;
}

export function OnboardingScreen({
    onGetStarted,
    onLogin,
    onSkip,
}: OnboardingScreenProps) {
    const insets = useSafeAreaInsets();

    return (
        <LinearGradient colors={Gradients.primary} style={styles.container}>
            {/* Background Decorations */}
            <View style={styles.decorations}>
                <View style={[styles.glowCircle, styles.glowTop]} />
                <View style={[styles.glowCircle, styles.glowBottom]} />
            </View>

            {/* Header with Skip */}
            <View style={[styles.header, { paddingTop: insets.top + Spacing.md }]}>
                <View style={{ width: 60 }} />
                <TouchableOpacity onPress={onSkip} style={styles.skipButton}>
                    <Text style={styles.skipText}>Atla</Text>
                </TouchableOpacity>
            </View>

            {/* Main Content */}
            <View style={styles.main}>
                {/* Illustration */}
                <View style={styles.illustrationContainer}>
                    <View style={styles.glowBackground} />
                    <Image
                        source={{
                            uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDYG7xjM0DKA14LJK6EtaLXQO3QRgwCMsxwUxVRYnNgOweP9_b24Nt5HpAXGiYu04w0DxQOXNaZCcgKdcxHbWJzVAEY9IEcYl_I7Dz5N-QrMyZ2gob6JCOI0k1dCREHd_OzsbJu9hcpWuh1l5I6aw_He9spnhe2TUCVpnOCYTYm2G1cxeolOU5oyM2umdyRnprCncsFiPWKhkx1irjWxruZZmeJPeMjRvVJB3NwBzdcHp83XE5NK96IzC8T618Do2z93eZLl4WWlB8',
                        }}
                        style={styles.illustration}
                        resizeMode="contain"
                    />

                    {/* Floating Icons */}
                    <View style={[styles.floatingCard, styles.floatingTopRight]}>
                        <Ionicons name="link" size={20} color={Colors.powerGold} />
                    </View>
                    <View style={[styles.floatingCard, styles.floatingBottomLeft]}>
                        <Ionicons name="people" size={18} color={Colors.powerOrange} />
                    </View>
                </View>

                {/* Content */}
                <View style={styles.content}>
                    {/* Page Indicators */}
                    <View style={styles.indicators}>
                        <LinearGradient
                            colors={Gradients.accent}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={styles.activeIndicator}
                        />
                        <View style={styles.inactiveIndicator} />
                        <View style={styles.inactiveIndicator} />
                    </View>

                    {/* Title */}
                    <View style={styles.titleContainer}>
                        <Text style={styles.title}>ProjectMatch'e</Text>
                        <Text style={styles.titleHighlight}>Hoş Geldin</Text>
                    </View>

                    {/* Subtitle */}
                    <Text style={styles.subtitle}>
                        Hayalindeki projeler için doğru ekibi kur ve profesyonel ağını genişlet.
                    </Text>

                    {/* CTA */}
                    <GradientButton
                        title="Hadi Başlayalım"
                        onPress={onGetStarted}
                        icon="arrow-forward"
                        size="xl"
                    />

                    {/* Login Link */}
                    <View style={styles.loginContainer}>
                        <Text style={styles.loginText}>Zaten hesabın var mı?</Text>
                        <TouchableOpacity onPress={onLogin}>
                            <Text style={styles.loginLink}> Giriş Yap</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>

            {/* Bottom Spacer */}
            <View style={{ height: insets.bottom + Spacing.xl }} />
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    decorations: {
        ...StyleSheet.absoluteFillObject,
        overflow: 'hidden',
    },
    glowCircle: {
        position: 'absolute',
        width: 300,
        height: 300,
        borderRadius: 150,
        backgroundColor: Colors.powerBlue,
        opacity: 0.15,
    },
    glowTop: {
        top: -100,
        left: -100,
    },
    glowBottom: {
        bottom: 100,
        right: -100,
        backgroundColor: Colors.powerOrange,
        opacity: 0.1,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: Spacing.xl,
    },
    skipButton: {
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.sm,
        borderRadius: BorderRadius.full,
    },
    skipText: {
        ...Typography.bodySmall,
        color: Colors.text.tertiary,
        fontWeight: '600',
    },
    main: {
        flex: 1,
        justifyContent: 'space-between',
    },
    illustrationContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: Spacing['3xl'],
    },
    glowBackground: {
        position: 'absolute',
        width: 250,
        height: 250,
        borderRadius: 125,
        backgroundColor: Colors.powerBlue,
        opacity: 0.3,
    },
    illustration: {
        width: width * 0.72,
        height: width * 0.72,
        zIndex: 10,
    },
    floatingCard: {
        position: 'absolute',
        backgroundColor: Colors.glass.background,
        borderWidth: 1,
        borderColor: Colors.glass.border,
        alignItems: 'center',
        justifyContent: 'center',
        ...StyleSheet.absoluteFillObject,
    },
    floatingTopRight: {
        top: 20,
        right: 40,
        left: 'auto',
        bottom: 'auto',
        width: 56,
        height: 56,
        borderRadius: BorderRadius.lg,
        transform: [{ rotate: '12deg' }],
    },
    floatingBottomLeft: {
        bottom: 50,
        left: 40,
        top: 'auto',
        right: 'auto',
        width: 48,
        height: 48,
        borderRadius: 24,
        transform: [{ rotate: '-12deg' }],
    },
    content: {
        paddingHorizontal: Spacing.xl,
        alignItems: 'center',
    },
    indicators: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginBottom: Spacing['2xl'],
    },
    activeIndicator: {
        height: 6,
        width: 40,
        borderRadius: 3,
    },
    inactiveIndicator: {
        height: 6,
        width: 6,
        borderRadius: 3,
        backgroundColor: Colors.text.muted,
    },
    titleContainer: {
        alignItems: 'center',
        marginBottom: Spacing.base,
    },
    title: {
        ...Typography.h1,
        color: Colors.text.primary,
        textAlign: 'center',
    },
    titleHighlight: {
        ...Typography.h1,
        color: Colors.powerOrange,
        textAlign: 'center',
    },
    subtitle: {
        ...Typography.bodyLarge,
        color: Colors.text.secondary,
        textAlign: 'center',
        maxWidth: 300,
        marginBottom: Spacing['3xl'],
    },
    loginContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: Spacing.xl,
    },
    loginText: {
        ...Typography.body,
        color: Colors.text.tertiary,
    },
    loginLink: {
        ...Typography.body,
        color: Colors.powerGold,
        fontWeight: '700',
    },
});
