/**
 * SplashScreen
 * 
 * Uygulama açılışında beyaz arka planlı,
 * TEAMLINK logosunun yukarıdan ortaya animasyonlu
 * şekilde düştüğü açılış ekranı.
 */

import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions, StatusBar } from 'react-native';

const { height } = Dimensions.get('window');

interface SplashScreenProps {
    onFinish: () => void;
}

export function SplashScreen({ onFinish }: SplashScreenProps) {
    const translateY = useRef(new Animated.Value(-height * 0.5)).current;
    const scale = useRef(new Animated.Value(0.5)).current;
    const opacity = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        // Animate logo dropping from top to center
        Animated.sequence([
            // Fade in + drop from top
            Animated.parallel([
                Animated.timing(opacity, {
                    toValue: 1,
                    duration: 400,
                    useNativeDriver: true,
                }),
                Animated.spring(translateY, {
                    toValue: 0,
                    tension: 50,
                    friction: 7,
                    useNativeDriver: true,
                }),
                Animated.spring(scale, {
                    toValue: 1,
                    tension: 50,
                    friction: 7,
                    useNativeDriver: true,
                }),
            ]),
            // Hold for a moment
            Animated.delay(1200),
            // Fade out
            Animated.timing(opacity, {
                toValue: 0,
                duration: 300,
                useNativeDriver: true,
            }),
        ]).start(() => {
            onFinish();
        });
    }, []);

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
            <Animated.View
                style={[
                    styles.logoContainer,
                    {
                        transform: [
                            { translateY },
                            { scale },
                        ],
                        opacity,
                    },
                ]}
            >
                {/* Logo Mark */}
                <View style={styles.logoMark}>
                    <View style={styles.logoIcon}>
                        <View style={[styles.logoDot, { backgroundColor: '#004577', top: 8, left: 12 }]} />
                        <View style={[styles.logoDot, { backgroundColor: '#006699', top: 8, right: 12 }]} />
                        <View style={[styles.logoDot, { backgroundColor: '#F97316', bottom: 8, left: 20 }]} />
                        <View style={[styles.logoDot, { backgroundColor: '#EAB308', bottom: 8, right: 20 }]} />
                        {/* Connection lines */}
                        <View style={styles.connectionLine1} />
                        <View style={styles.connectionLine2} />
                    </View>
                </View>

                {/* Logo Text */}
                <Text style={styles.logoText}>TEAMLINK</Text>
                <Text style={styles.tagline}>Geleceği Birlikte İnşa Et</Text>
            </Animated.View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
    },
    logoContainer: {
        alignItems: 'center',
    },
    logoMark: {
        marginBottom: 24,
    },
    logoIcon: {
        width: 80,
        height: 80,
        borderRadius: 20,
        backgroundColor: '#F8FAFC',
        borderWidth: 1.5,
        borderColor: '#E2E8F0',
        position: 'relative',
        justifyContent: 'center',
        alignItems: 'center',
    },
    logoDot: {
        width: 14,
        height: 14,
        borderRadius: 7,
        position: 'absolute',
    },
    connectionLine1: {
        position: 'absolute',
        width: 30,
        height: 1.5,
        backgroundColor: '#CBD5E1',
        transform: [{ rotate: '30deg' }],
    },
    connectionLine2: {
        position: 'absolute',
        width: 30,
        height: 1.5,
        backgroundColor: '#CBD5E1',
        transform: [{ rotate: '-30deg' }],
    },
    logoText: {
        fontFamily: 'Syne-Bold',
        fontSize: 36,
        letterSpacing: 4,
        color: '#004577',
    },
    tagline: {
        fontFamily: 'DMSans-Regular',
        fontSize: 14,
        color: '#94A3B8',
        marginTop: 8,
        letterSpacing: 0.5,
    },
});
