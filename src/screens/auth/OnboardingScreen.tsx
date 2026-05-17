import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, Dimensions, FlatList, TouchableOpacity, NativeScrollEvent, NativeSyntheticEvent } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Animated, { 
    useSharedValue, 
    useAnimatedStyle, 
    interpolate, 
    Extrapolate,
    withSpring,
    SharedValue
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { Tokens } from '@/theme';

const { width, height } = Dimensions.get('window');

const SLIDES = [
    {
        id: '1',
        title: 'Projeler İçin\nDoğru Ekip',
        description: 'Fikrini hayata geçirmek için gereken yetenekleri saniyeler içinde bul.',
        icon: 'rocket-outline' as const,
    },
    {
        id: '2',
        title: 'Sinematik Uyumu\nKeşfet',
        description: 'Gelişmiş eşleştirme algoritması ile projenin ruhuna en uygun takım arkadaşlarıyla tanış.',
        icon: 'analytics-outline' as const,
    },
    {
        id: '3',
        title: 'Zamanında ve\nOdaklı İletişim',
        description: 'Dikkat dağıtmayan, hedef odaklı sohbet ve proje odalarında bir araya gelin.',
        icon: 'chatbubbles-outline' as const,
    },
    {
        id: '4',
        title: 'Performansını\nGözlemle',
        description: 'Bento Grid profilinde tamamlanan projelerini ve yeteneklerini sergile.',
        icon: 'person-circle-outline' as const,
    }
];

// Extracted to fix Invalid Hook Call in renderItem
const OnboardingSlide = ({ item, index, scrollX }: { item: typeof SLIDES[0], index: number, scrollX: SharedValue<number> }) => {
    const animatedImageStyle = useAnimatedStyle(() => {
        const inputRange = [(index - 1) * width, index * width, (index + 1) * width];
        const translateY = interpolate(scrollX.value, inputRange, [50, 0, -50], Extrapolate.CLAMP);
        const opacity = interpolate(scrollX.value, inputRange, [0, 1, 0], Extrapolate.CLAMP);
        const scale = interpolate(scrollX.value, inputRange, [0.8, 1, 1.2], Extrapolate.CLAMP);
        return {
            transform: [{ translateY }, { scale }],
            opacity,
        };
    });

    const animatedTextStyle = useAnimatedStyle(() => {
        const inputRange = [(index - 1) * width, index * width, (index + 1) * width];
        const translateX = interpolate(scrollX.value, inputRange, [100, 0, -100], Extrapolate.CLAMP);
        const opacity = interpolate(scrollX.value, inputRange, [0, 1, 0], Extrapolate.CLAMP);
        return {
            transform: [{ translateX }],
            opacity,
        };
    });

    return (
        <View style={styles.slide}>
            <Animated.View style={[styles.imageContainer, animatedImageStyle]}>
                <View style={styles.iconGlow}>
                    <Ionicons name={item.icon} size={120} color={Tokens.accent.orange} />
                </View>
            </Animated.View>
            <Animated.View style={[styles.textContainer, animatedTextStyle]}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.description}>{item.description}</Text>
            </Animated.View>
        </View>
    );
};

// Extracted to fix Invalid Hook Call in derived component
const IndicatorDot = ({ index, currentIndex }: { index: number, currentIndex: number }) => {
    const style = useAnimatedStyle(() => {
        const isActive = currentIndex === index;
        const widthAnim = withSpring(isActive ? 24 : 8, { damping: 12, stiffness: 90 });
        const opacity = withSpring(isActive ? 1 : 0.3, { damping: 12, stiffness: 90 });
        const backgroundColor = isActive ? Tokens.accent.orange : Tokens.text.primary;
        return { width: widthAnim, opacity, backgroundColor };
    });
    return <Animated.View style={[styles.dot, style]} />;
};

const Indicator = ({ currentIndex }: { currentIndex: number }) => {
    return (
        <View style={styles.indicatorContainer}>
            {SLIDES.map((_, i) => (
                <IndicatorDot key={i} index={i} currentIndex={currentIndex} />
            ))}
        </View>
    );
};

export function OnboardingScreen({ onGetStarted, onLogin }: any) {
    const insets = useSafeAreaInsets();
    const [currentIndex, setCurrentIndex] = useState(0);
    const scrollX = useSharedValue(0);
    const flatListRef = useRef<FlatList>(null);

    const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
        scrollX.value = event.nativeEvent.contentOffset.x;
        const index = Math.round(event.nativeEvent.contentOffset.x / width);
        if (index !== currentIndex) {
            setCurrentIndex(index);
            Haptics.selectionAsync(); // Subtle haptic on slide change
        }
    };

    const scrollToNext = () => {
        if (currentIndex < SLIDES.length - 1) {
            flatListRef.current?.scrollToIndex({ index: currentIndex + 1, animated: true });
        } else {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            onGetStarted();
        }
    };

    const renderItem = ({ item, index }: { item: typeof SLIDES[0], index: number }) => {
        return <OnboardingSlide item={item} index={index} scrollX={scrollX} />;
    };

    return (
        <View style={styles.container}>
            {/* Ambient Background Gradient (replaces heavy SVG aurora for smooth swipe performance) */}
            <LinearGradient 
                colors={[Tokens.bg.canvas, '#0A1224', Tokens.bg.canvas]} 
                style={StyleSheet.absoluteFill} 
                start={{ x: 0, y: 0 }} 
                end={{ x: 1, y: 1 }} 
            />

            {/* Skip Button */}
            <TouchableOpacity 
                style={[styles.loginBtn, { top: insets.top + 16 }]} 
                onPress={onLogin}
            >
                <Text style={styles.loginText}>Giriş Yap</Text>
            </TouchableOpacity>

            <FlatList
                ref={flatListRef}
                data={SLIDES}
                renderItem={renderItem}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onScroll={handleScroll}
                scrollEventThrottle={16}
                keyExtractor={item => item.id}
            />

            {/* Bottom Controls */}
            <View style={[styles.footer, { paddingBottom: insets.bottom + 32 }]}>
                <Indicator currentIndex={currentIndex} />
                <TouchableOpacity 
                    style={styles.ctaButton} 
                    activeOpacity={0.8}
                    onPress={scrollToNext}
                >
                    <LinearGradient 
                        colors={Tokens.gradient.cta} 
                        style={styles.ctaGradient}
                        start={{ x: 0, y: 0 }} 
                        end={{ x: 1, y: 1 }}
                    >
                        <Text style={styles.ctaText}>
                            {currentIndex === SLIDES.length - 1 ? "Hemen Başla" : "Devam Et"}
                        </Text>
                        <Ionicons 
                            name={currentIndex === SLIDES.length - 1 ? "rocket" : "arrow-forward"} 
                            size={20} 
                            color="#fff" 
                        />
                    </LinearGradient>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Tokens.bg.canvas,
    },
    loginBtn: {
        position: 'absolute',
        right: 24,
        zIndex: 10,
        paddingHorizontal: 16,
        paddingVertical: 8,
        backgroundColor: Tokens.bg.surface1,
        borderRadius: Tokens.r.pill,
        borderWidth: 0.5,
        borderColor: Tokens.border.white,
    },
    loginText: {
        color: Tokens.text.body,
        fontFamily: 'DMSans-Medium',
        fontSize: 14,
    },
    slide: {
        width,
        height: height * 0.75,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 32,
    },
    imageContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 40,
    },
    iconGlow: {
        width: 200,
        height: 200,
        borderRadius: 100,
        backgroundColor: Tokens.accent.orangeDim,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: Tokens.accent.orangeGlow,
        ...Tokens.shadow.glowOrange,
    },
    textContainer: {
        alignItems: 'flex-start',
        width: '100%',
    },
    title: {
        color: Tokens.text.primary,
        fontSize: 32,
        fontFamily: 'Syne-Bold',
        fontWeight: '800',
        marginBottom: 16,
        lineHeight: 40,
    },
    description: {
        color: Tokens.text.muted,
        fontSize: 16,
        fontFamily: 'DMSans-Regular',
        lineHeight: 24,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        paddingHorizontal: 32,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    indicatorContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    dot: {
        height: 8,
        borderRadius: 4,
    },
    ctaButton: {
        borderRadius: Tokens.r.md,
        overflow: 'hidden',
        ...Tokens.shadow.cta,
    },
    ctaGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingHorizontal: 24,
        paddingVertical: 14,
    },
    ctaText: {
        color: '#FFFFFF',
        fontFamily: 'Syne-Bold',
        fontWeight: '800',
        fontSize: 16,
        letterSpacing: 0.5,
    }
});
