import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg';
import Animated, { 
    useSharedValue, 
    useAnimatedProps, 
    withRepeat, 
    withTiming, 
    Easing,
    createAnimatedComponent
} from 'react-native-reanimated';
import { Tokens } from '@/theme';

const AnimatedCircle = createAnimatedComponent(Circle);

interface ProfileRingProps {
    score?: number; // 0 to 100
    size?: number;
    strokeWidth?: number;
}

export function ProfileRing({ 
    score = 85, 
    size = 120, 
    strokeWidth = 3 
}: ProfileRingProps) {
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    
    // According to prompt: dasharray based on score
    const strokeDasharray = `${(score / 100) * circumference} ${circumference}`;
    
    const dashOffset = useSharedValue(0);

    useEffect(() => {
        // Animation: stroke-dashoffset 0 to -40, 8s linear infinite
        dashOffset.value = withRepeat(
            withTiming(-40, { duration: 8000, easing: Easing.linear }),
            -1,
            false
        );
    }, []);

    const animatedProps = useAnimatedProps(() => {
        return {
            strokeDashoffset: dashOffset.value,
        };
    });

    return (
        <View style={[styles.container, { width: size, height: size }]}>
            <View style={[StyleSheet.absoluteFill, styles.shadowWrapper]}>
                <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} fill="none">
                    <Defs>
                        <LinearGradient id="ring-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <Stop offset="0%" stopColor="#EAB308" />
                            <Stop offset="100%" stopColor="#F97316" />
                        </LinearGradient>
                    </Defs>
                    
                    {/* Arka plan boş halka */}
                    <Circle 
                        cx={size / 2} 
                        cy={size / 2} 
                        r={radius} 
                        stroke={Tokens.border.faint}
                        strokeWidth={strokeWidth} 
                        fill="none" 
                    />

                    {/* Dönen skor halkası */}
                    <AnimatedCircle 
                        cx={size / 2} 
                        cy={size / 2} 
                        r={radius} 
                        stroke="url(#ring-gradient)" 
                        strokeWidth={strokeWidth} 
                        strokeLinecap="round" 
                        fill="none"
                        strokeDasharray={strokeDasharray}
                        animatedProps={animatedProps}
                    />
                </Svg>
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
        // Drop-shadow mapping into React Native
        shadowColor: Tokens.accent.orange,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.65,
        shadowRadius: 12,
        elevation: 6,
    }
});
