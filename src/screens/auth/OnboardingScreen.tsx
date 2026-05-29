import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Dimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/context';
import { getColors, Typography, Spacing } from '@/theme';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export function OnboardingScreen({ navigation }: any) {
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
                            colors={['#F97316', '#EA580C']} 
                            style={styles.actionButton}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                        >
                            <Text style={styles.buttonText}>Hadi Başlayalım</Text>
                            <Ionicons name="arrow-forward" size={20} color="#FFFFFF" style={{ marginLeft: 8 }} />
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
                            <View style={[styles.iconBox, { backgroundColor: '#004577' }]}>
                                <Ionicons name="bulb-outline" size={24} color="#FFFFFF" />
                            </View>
                            <Text style={[styles.cardTitle, { color: themeColors.text.primary }]}>Yapay Zeka Eşleşmesi</Text>
                            <Text style={[styles.cardDesc, { color: themeColors.text.muted }]}>
                                Yeteneklerine ve hedeflerine en uygun projeleri yapay zeka analizi ile saniyeler içinde bul.
                            </Text>
                        </View>

                        {/* Card 2 */}
                        <View style={[styles.featureCard, { backgroundColor: themeColors.glass.background, borderColor: themeColors.glass.borderLight }]}>
                            <View style={[styles.iconBox, { backgroundColor: '#006699' }]}>
                                <Ionicons name="globe-outline" size={24} color="#FFFFFF" />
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
                            <Text style={[styles.ctaTitle, { color: '#F97316' }]}>KEŞFETMEYE HAZIR MISIN?</Text>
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

const styles = StyleSheet.create({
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
        fontFamily: 'Syne-Bold',
        fontSize: 32,
        lineHeight: 40,
        textAlign: 'center',
    },
    highlightText: {
        fontFamily: 'Syne-Bold',
        fontSize: 32,
        lineHeight: 40,
        color: '#F97316',
        textAlign: 'center',
    },
    subtitleText: {
        fontFamily: 'DMSans-Regular',
        fontSize: 15,
        textAlign: 'center',
        paddingHorizontal: 40,
        lineHeight: 22,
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
        fontFamily: 'DMSans-Medium',
        fontSize: 17,
        color: '#FFFFFF',
        letterSpacing: 0.5,
    },
    sponsorsBand: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        paddingVertical: 24,
        paddingHorizontal: 20,
    },
    sponsorText: {
        fontFamily: 'Syne-Bold',
        fontSize: 13,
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
        fontFamily: 'DMSans-Medium',
        fontSize: 18,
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
        fontFamily: 'DMSans-Medium',
        fontSize: 16,
        marginBottom: 8,
    },
    cardDesc: {
        fontFamily: 'DMSans-Regular',
        fontSize: 14,
        lineHeight: 20,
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
        fontFamily: 'Syne-Bold',
        fontSize: 12,
        letterSpacing: 0.5,
        marginBottom: 4,
    },
    ctaDesc: {
        fontFamily: 'DMSans-Regular',
        fontSize: 13,
    },
    ctaButton: {
        backgroundColor: '#C27339', // Slightly muted orange/brown matching user image
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 12,
    },
    ctaButtonText: {
        fontFamily: 'DMSans-Medium',
        color: '#FFFFFF',
        fontSize: 14,
    }
});
