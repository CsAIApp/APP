import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Dimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/context';
import { getColors, Typography, Spacing } from '@/theme';
import { LinearGradient } from 'expo-linear-gradient';
import { makeStyles } from '@/theme/makeStyles';
import { useTokens } from '@/context/ThemeContext';

const { width } = Dimensions.get('window');

export function OnboardingScreen({ navigation }: any) {
    const tokens = useTokens();
    const styles = useStyles();
    const insets = useSafeAreaInsets();
    const { isDarkMode } = useTheme();
    const themeColors = getColors(isDarkMode);

    const onStart = () => {
        // Navigate to Auth flow instead of Main
        navigation.replace('LoginOptions');
    };

    return (
        <View style={[styles.container, { backgroundColor: themeColors.background.primary }]}>
            <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
                
                {/* Hero Section */}
                <View style={[styles.heroSection, { 
                    backgroundColor: themeColors.powerDark, 
                    paddingTop: insets.top + Spacing.lg 
                }]}>
                    {/* Illustration Container */}
                    <View style={[styles.imageContainer, { 
                        borderColor: isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
                        backgroundColor: isDarkMode ? '#1E1B4B' : '#E0E7FF'
                    }]}>
                        <Image 
                            source={require('../../../assets/onboarding_hero.png')} 
                            style={styles.heroImage} 
                            resizeMode="cover"
                        />
                    </View>

                    {/* Titles */}
                    <View style={styles.titleContainer}>
                        <Text style={[styles.titleText, { color: themeColors.text.primary }]}>Geleceğin</Text>
                        <Text style={styles.highlightText}>Projelerini</Text>
                        <Text style={[styles.titleText, { color: themeColors.text.primary }]}>Birlikte İnşa Et</Text>
                    </View>

                    {/* Subtitle */}
                    <Text style={[styles.subtitleText, { color: themeColors.text.muted }]}>
                        Öğrenciler, okullar ve sektör profesyonelleri için premium proje eşleşme platformu.
                    </Text>

                    {/* Action Button */}
                    <TouchableOpacity activeOpacity={0.8} onPress={onStart} style={styles.buttonWrapper}>
                        <LinearGradient 
                            colors={[tokens.brand.orange, tokens.brand.orangePressed]} 
                            style={styles.actionButton}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                        >
                            <Text style={styles.buttonText}>Hadi Başlayalım</Text>
                            <Ionicons name="arrow-forward" size={20} color={tokens.text.onAccent} style={{ marginLeft: 8 }} />
                        </LinearGradient>
                    </TouchableOpacity>
                </View>

                {/* Sponsors Band */}
                <View style={[styles.sponsorsBand, { backgroundColor: themeColors.background.secondary }]}>
                    <Text style={[styles.sponsorText, { color: themeColors.text.muted }]}>UNIVERSITY</Text>
                    <Text style={[styles.sponsorText, { color: themeColors.text.muted }]}>TECHCORP</Text>
                    <Text style={[styles.sponsorText, { color: themeColors.text.muted }]}>STARTUP.IO</Text>
                </View>

                {/* Features Section */}
                <View style={[styles.featuresSection, { backgroundColor: themeColors.background.secondary }]}>
                    <View style={styles.featuresHeader}>
                        <Text style={[styles.featuresTitle, { color: themeColors.text.primary }]}>Öne Çıkan Özellikler</Text>
                    </View>

                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.cardsScroll}>
                        {/* Card 1 */}
                        <View style={[styles.featureCard, { backgroundColor: themeColors.glass.background, borderColor: themeColors.glass.borderLight }]}>
                            <View style={[styles.iconBox, { backgroundColor: tokens.logo.navy }]}>
                                <Ionicons name="bulb-outline" size={24} color={tokens.text.onMedia} />
                            </View>
                            <Text style={[styles.cardTitle, { color: themeColors.text.primary }]}>Yapay Zeka Eşleşmesi</Text>
                            <Text style={[styles.cardDesc, { color: themeColors.text.muted }]}>
                                Yeteneklerine ve hedeflerine en uygun projeleri yapay zeka analizi ile saniyeler içinde bul.
                            </Text>
                        </View>

                        {/* Card 2 */}
                        <View style={[styles.featureCard, { backgroundColor: themeColors.glass.background, borderColor: themeColors.glass.borderLight }]}>
                            <View style={[styles.iconBox, { backgroundColor: tokens.logo.blue }]}>
                                <Ionicons name="globe-outline" size={24} color={tokens.text.onMedia} />
                            </View>
                            <Text style={[styles.cardTitle, { color: themeColors.text.primary }]}>Global Proje Keşfi</Text>
                            <Text style={[styles.cardDesc, { color: themeColors.text.muted }]}>
                                Üniversiteler, şirketler ve bağımsız ekiplerden gelen projeleri keşfet ve sana en uygun olanı seç.
                            </Text>
                        </View>
                    </ScrollView>

                    {/* Bottom CTA */}
                    <View style={[styles.bottomCta, { 
                        backgroundColor: themeColors.surface, 
                        borderColor: themeColors.glass.borderLight,
                        marginBottom: insets.bottom + Spacing.xl
                    }]}>
                        <View style={styles.ctaTextContainer}>
                            <Text style={[styles.ctaTitle, { color: tokens.brand.orange }]}>KEŞFETMEYE HAZIR MISIN?</Text>
                            <Text style={[styles.ctaDesc, { color: themeColors.text.muted }]}>Projelerin seni bekliyor.</Text>
                        </View>
                        <TouchableOpacity style={styles.ctaButton} onPress={onStart}>
                            <Text style={styles.ctaButtonText}>Katıl</Text>
                        </TouchableOpacity>
                    </View>
                </View>

            </ScrollView>
        </View>
    );
}

const useStyles = makeStyles((tokens) => ({
    container: {
        flex: 1,
    },
    heroSection: {
        borderBottomLeftRadius: 32,
        borderBottomRightRadius: 32,
        paddingBottom: 40,
        alignItems: 'center',
    },
    imageContainer: {
        width: width * 0.85,
        height: width * 0.85,
        borderRadius: 24,
        overflow: 'hidden',
        borderWidth: 1,
        marginBottom: 32,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 10,
    },
    heroImage: {
        width: '100%',
        height: '100%',
    },
    titleContainer: {
        alignItems: 'center',
        marginBottom: 16,
    },
    titleText: {
        ...Typography.headline,
        textAlign: 'center',
    },
    highlightText: {
        ...Typography.headline,
        color: tokens.brand.orange,
        textAlign: 'center',
    },
    subtitleText: {
        ...Typography.body,
        textAlign: 'center',
        paddingHorizontal: 40,
        marginBottom: 32,
    },
    buttonWrapper: {
        width: '80%',
        shadowColor: '#F97316',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.4,
        shadowRadius: 16,
        elevation: 8,
    },
    actionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 18,
        borderRadius: 16,
    },
    buttonText: {
        ...Typography.bodyStrong,
        color: tokens.text.onAccent,
    },
    sponsorsBand: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        paddingVertical: 24,
        paddingHorizontal: 20,
    },
    sponsorText: {
        ...Typography.caption,
        letterSpacing: 2,
        opacity: 0.6,
    },
    featuresSection: {
        flex: 1,
        paddingTop: 8,
    },
    featuresHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 24,
        marginBottom: 20,
    },
    featuresTitle: {
        ...Typography.title,
    },
    dotsContainer: {
        flexDirection: 'row',
        gap: 6,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
    },
    cardsScroll: {
        paddingHorizontal: 16,
        paddingBottom: 24,
    },
    featureCard: {
        width: width * 0.75,
        padding: 24,
        borderRadius: 24,
        borderWidth: 1,
        marginHorizontal: 8,
    },
    iconBox: {
        width: 48,
        height: 48,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
    },
    cardTitle: {
        ...Typography.bodyStrong,
        marginBottom: 8,
    },
    cardDesc: {
        ...Typography.label,
    },
    bottomCta: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginHorizontal: 24,
        marginTop: 8,
        padding: 20,
        borderRadius: 20,
        borderWidth: 1,
    },
    ctaTextContainer: {
        flex: 1,
    },
    ctaTitle: {
        ...Typography.caption,
        letterSpacing: 0.5,
        marginBottom: 4,
    },
    ctaDesc: {
        ...Typography.caption,
    },
    ctaButton: {
        backgroundColor: tokens.brand.orange,
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 12,
    },
    ctaButtonText: {
        ...Typography.label,
        color: tokens.text.onAccent,
    }
}));
