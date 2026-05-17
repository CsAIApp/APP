import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg';
import Animated, { 
    useSharedValue, 
    useAnimatedProps, 
    withTiming, 
    Easing,
    createAnimatedComponent
} from 'react-native-reanimated';
import { Tokens } from '@/theme';

const AnimatedCircle = createAnimatedComponent(Circle);

interface MatchChartProps {
    percentage: number; // 0 to 100
    size?: number;
    strokeWidth?: number;
}

export function MatchChart({ percentage, size = 64, strokeWidth = 4 }: MatchChartProps) {
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    
    // Yüzdeye karşılık gelen dashoffset (0 = tam dolu, circumference = boş)
    const targetOffset = circumference - (percentage / 100) * circumference;
    
    // Animasyonu 0 noktasından (tamamen boş grafikten) başlatıyoruz
    const dashOffset = useSharedValue(circumference);

    useEffect(() => {
        // İstenen yüzdeye pürüzsüz animasyon
        dashOffset.value = withTiming(targetOffset, { 
            duration: 1500, 
            easing: Easing.bezier(0.34, 1.56, 0.64, 1) // Cinematic yay efekti
        });
    }, [percentage]);

    const animatedProps = useAnimatedProps(() => {
        return {
            strokeDashoffset: dashOffset.value,
        };
    });

    return (
        <View style={[styles.container, { width: size, height: size }]}>
            {/* Arka plan glow'u opsiyonel */}
            <View style={[StyleSheet.absoluteFill, styles.shadowWrapper]}>
                <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} fill="none">
                    <Defs>
                        <LinearGradient id="match-gradient" x1="0%" y1="100%" x2="100%" y2="0%">
                            <Stop offset="0%" stopColor={Tokens.accent.orange} />
                            <Stop offset="100%" stopColor={Tokens.accent.yellow} />
                        </LinearGradient>
                    </Defs>
                    
                    {/* Arka plan sönük halka */}
                    <Circle 
                        cx={size / 2} 
                        cy={size / 2} 
                        r={radius} 
                        stroke={Tokens.bg.surface2}
                        strokeWidth={strokeWidth} 
                        fill="none" 
                    />

                    {/* Dönen eşleşme grafiği */}
                    <AnimatedCircle 
                        cx={size / 2} 
                        cy={size / 2} 
                        r={radius} 
                        stroke="url(#match-gradient)" 
                        strokeWidth={strokeWidth} 
                        strokeLinecap="round" 
                        fill="none"
                        strokeDasharray={circumference}
                        animatedProps={animatedProps}
                        transform={`rotate(-90 ${size/2} ${size/2})`} // Grafiği tepeden (saat 12) başlatır
                    />
                </Svg>
            </View>

            {/* İç metin yüzdesi %} */}
            <View style={styles.textContainer}>
                <Text style={styles.percentageText}>{percentage}%</Text>
                <Text style={styles.matchText}>Match</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    shadowWrapper: {
        shadowColor: Tokens.accent.orange,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.35,
        shadowRadius: 10,
        elevation: 4,
    },
    textContainer: {
        position: 'absolute',
        alignItems: 'center',
        justifyContent: 'center',
    },
    percentageText: {
        fontFamily: 'Syne-Bold',
        fontSize: 16,
        fontWeight: '800',
        color: Tokens.text.primary,
        lineHeight: 18,
    },
    matchText: {
        fontFamily: 'DMSans-Medium',
        fontSize: 8,
        color: Tokens.text.muted,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    }
});
