import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Pattern, Rect, Circle, Path } from 'react-native-svg';
import { GlassButton } from '@/components/ui/GlassButton';

const { width, height } = Dimensions.get('window');

// 1. SCANLINE DOKUSU (Metinlerin üstünde, logo altında yatay çizgiler)
const Scanlines = () => (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
        <Svg width="100%" height="100%">
            <Pattern id="scanline" patternUnits="userSpaceOnUse" width="4" height="4">
                <Rect width="4" height="3" fill="transparent" />
                <Rect y="3" width="4" height="1" fill="rgba(2,5,12,0.12)" />
            </Pattern>
            <Rect width="100%" height="100%" fill="url(#scanline)" />
        </Svg>
    </View>
);

// 3. EĞİK METİN ARKA PLANI
const BackgroundTextPattern = () => {
    return (
        <View style={styles.bgTextPattern} pointerEvents="none">
            <View style={styles.bgTextRotatedContainer}>
                <Text style={[styles.bgTextLine, { color: 'rgba(249,115,22,0.055)' }]}>
                    TEAMLINK · TEAMLINK · TEAMLINK
                </Text>
                <Text style={[styles.bgTextLine, { color: 'rgba(241,245,249,0.028)' }]}>
                    PROJE · EKİP · GELECEK · PROJE
                </Text>
                <Text style={[styles.bgTextLine, { color: 'rgba(249,115,22,0.042)' }]}>
                    BUILD · CONNECT · LAUNCH · BUILD
                </Text>
                <Text style={[styles.bgTextLine, { color: 'rgba(234,179,8,0.035)' }]}>
                    TEAMLINK · TEAMLINK · TEAMLINK
                </Text>
            </View>
        </View>
    );
};

export function WelcomeScreen({ onFinish }: { onFinish: () => void }) {
    const insets = useSafeAreaInsets();

    return (
        <View style={styles.container}>
            {/* Arka Plan Katmanları */}
            <BackgroundTextPattern />
            <Scanlines />

            <View style={styles.centered}>
                <View style={styles.logoWrapper}>
                    <LinearGradient
                        colors={['#F97316', '#EA580C']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.logoContainer}
                    >
                        <View style={{ width: 44, height: 44, position: 'relative', alignItems: 'center', justifyContent: 'center' }}>
                            <Svg width="44" height="44" viewBox="0 0 24 24" fill="none" style={{ position: 'absolute', transform: [{ translateX: 0 }, { translateY: 0 }, { rotateZ: '0deg' }] }}>
                                <Path 
                                    d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" 
                                    stroke="rgba(255,255,255,0.85)" 
                                    strokeWidth="2.5" 
                                    strokeLinecap="round" 
                                    strokeLinejoin="round" 
                                />
                            </Svg>
                            <Svg width="44" height="44" viewBox="0 0 24 24" fill="none" style={{ position: 'absolute', transform: [{ translateX: 0 }, { translateY: 0 }, { rotateZ: '0deg' }] }}>
                                <Path 
                                    d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" 
                                    stroke="rgba(120,40,0,0.5)" 
                                    strokeWidth="4" 
                                    strokeLinecap="round" 
                                    strokeLinejoin="round" 
                                    transform="translate(-0.5, 1.5)"
                                />
                                <Path 
                                    d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" 
                                    stroke="#FFFFFF" 
                                    strokeWidth="2.5" 
                                    strokeLinecap="round" 
                                    strokeLinejoin="round" 
                                />
                            </Svg>
                        </View>
                    </LinearGradient>
                </View>
                <View style={{ height: 40 }} />
                
                <View style={styles.wordmarkContainer}>
                     <Text style={styles.wordmarkBase}>TeamLink</Text>
                </View>
            </View>

            <View style={[styles.bottomSection, { paddingBottom: insets.bottom + 32 }]}>
                <GlassButton title="Giriş Yap / Kaydol" onPress={onFinish} variant="primary" />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { 
        flex: 1, 
        backgroundColor: '#02050C',
    },
    centered: { 
        flex: 1, 
        alignItems: 'center', 
        justifyContent: 'center',
        zIndex: 10,
    },
    bgTextPattern: {
        position: 'absolute',
        top: 0, left: 0, right: 0, bottom: 0,
        overflow: 'hidden',
        zIndex: 0,
        justifyContent: 'center',
        alignItems: 'center',
    },
    bgTextRotatedContainer: {
        transform: [{ rotate: '-18deg' }, { scale: 1.5 }],
        alignItems: 'center',
        justifyContent: 'center',
    },
    bgTextLine: {
        fontFamily: 'Syne-Bold',
        fontSize: width * 0.16,
        whiteSpace: 'nowrap',
        marginVertical: 12,
        letterSpacing: -1,
    },
    logoWrapper: {
        // Çift Katmanlı Edge Glow
        shadowColor: '#F97316',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.55,
        shadowRadius: 40,
        elevation: 15,
        // İkinci gölge etkisi (React Native kısıtlaması nedeniyle ana gölge yeterli, 0.20 yayılım artırıldı)
    },
    logoContainer: {
        width: 72,
        height: 72,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 0.5,
        borderColor: 'rgba(255,255,255,0.2)', // glow efekti
    },
    wordmarkContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    wordmarkBase: {
        fontFamily: 'Syne-Bold',
        fontSize: 32,
        letterSpacing: -1,
        color: '#FFFFFF',
    },
    bottomSection: {
        paddingHorizontal: 24,
        zIndex: 10,
    }
});
