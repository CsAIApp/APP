import React, { useEffect } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Svg, { Path, Defs, LinearGradient, Stop, G } from 'react-native-svg';
import Animated, { 
    useSharedValue, 
    useAnimatedProps, 
    useAnimatedStyle,
    withTiming, 
    withSpring,
    withDelay,
    Easing,
    createAnimatedComponent,
    interpolate
} from 'react-native-reanimated';
import { Tokens } from '@/theme';

const AnimatedPath = createAnimatedComponent(Path);

interface AnimatedTeamLogoProps {
    onAnimationComplete?: () => void;
}

export function AnimatedTeamLogo({ onAnimationComplete }: AnimatedTeamLogoProps) {
    // Shared Values for animations
    const lettersOpacity = useSharedValue(0);
    const lettersScale = useSharedValue(0.8);
    const chainDrawProgress = useSharedValue(0); // For stroke-dashoffset drawing effect
    
    // Path lengths roughly estimated for the chain links to allow drawing
    const linkLength = 150; 

    useEffect(() => {
        // Sequenced human-like animation
        // 1. Letters gently float in
        lettersOpacity.value = withTiming(1, { duration: 1200, easing: Easing.bezier(0.25, 0.1, 0.25, 1) });
        lettersScale.value = withSpring(1, { damping: 12, stiffness: 90 });
        
        // 2. Chain icon "draws" itself like human touch
        chainDrawProgress.value = withDelay(
            600, 
            withTiming(1, { duration: 1500, easing: Easing.bezier(0.42, 0, 0.58, 1) }, (finished) => {
                if (finished && onAnimationComplete) {
                    // Trigger completion callback
                }
            })
        );
    }, []);

    const letterStyles = useAnimatedStyle(() => ({
        opacity: lettersOpacity.value,
        transform: [{ scale: lettersScale.value }],
    }));

    // Animated props for drawing the left link
    const leftLinkProps = useAnimatedProps(() => {
        const dashOffset = interpolate(chainDrawProgress.value, [0, 1], [linkLength, 0]);
        return {
            strokeDashoffset: dashOffset
        };
    });

    // Animated props for drawing the right link
    const rightLinkProps = useAnimatedProps(() => {
        const dashOffset = interpolate(chainDrawProgress.value, [0, 1], [linkLength, 0]);
        return {
            strokeDashoffset: dashOffset
        };
    });

    return (
        <View style={styles.container}>
            {/* 1. "TEAM" Text with custom styling replicating the uploaded image aesthetics */}
            <Animated.View style={[styles.textWrapper, letterStyles]}>
                <Text style={styles.logoText}>TE</Text>
                {/* Custom A without horizontal bar styled manually */}
                <Text style={styles.logoTextA}>Λ</Text>
                <Text style={styles.logoText}>M</Text>
            </Animated.View>

            {/* 2. Chain Link Icon (Animated draw) */}
            <View style={styles.chainWrapper}>
                <Svg width="120" height="60" viewBox="0 0 120 60" fill="none">
                    <Defs>
                        <LinearGradient id="glow" x1="0" y1="0" x2="1" y2="1">
                            <Stop offset="0%" stopColor="#FFF" />
                            <Stop offset="100%" stopColor="rgba(255,255,255,0.6)" />
                        </LinearGradient>
                    </Defs>

                    {/* Left Link (Infinity loop style path) */}
                    <AnimatedPath
                        d="M 65 30 C 65 42 55 45 45 45 C 30 45 20 38 20 30 C 20 22 30 15 45 15 C 55 15 65 18 65 30 Z"
                        stroke="url(#glow)"
                        strokeWidth="5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeDasharray={linkLength}
                        animatedProps={leftLinkProps}
                    />

                    {/* Right Link */}
                    <AnimatedPath
                        d="M 55 30 C 55 18 65 15 75 15 C 90 15 100 22 100 30 C 100 38 90 45 75 45 C 65 45 55 42 55 30 Z"
                        stroke="url(#glow)"
                        strokeWidth="5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeDasharray={linkLength}
                        animatedProps={rightLinkProps}
                    />
                    
                    {/* Inner overlaps to simulate 3D interlock */}
                    <AnimatedPath
                        d="M 55 30 C 55 18 65 15 75 15"
                        stroke={Tokens.bg.canvas}
                        strokeWidth="7"
                        strokeLinecap="round"
                        opacity={0.8}
                    />
                    <AnimatedPath
                        d="M 55 30 C 55 18 65 15 75 15"
                        stroke="url(#glow)"
                        strokeWidth="5"
                        strokeLinecap="round"
                        strokeDasharray={linkLength}
                        animatedProps={rightLinkProps}
                    />
                </Svg>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    textWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: -10, // Bring chain closer to text
    },
    logoText: {
        fontFamily: 'Syne-Bold',
        fontSize: 64,
        color: Tokens.text.primary,
        letterSpacing: 4,
        textShadowColor: Tokens.accent.orangeGlow,
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 20,
    },
    logoTextA: {
        fontFamily: 'Syne-Bold',
        fontSize: 60,
        color: Tokens.text.primary,
        letterSpacing: 2,
        marginHorizontal: -2, 
        marginTop: 2, // Slight offset for stylized A
        textShadowColor: Tokens.accent.orangeGlow,
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 20,
    },
    chainWrapper: {
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: Tokens.accent.orange,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.5,
        shadowRadius: 25,
        elevation: 10,
    }
});
