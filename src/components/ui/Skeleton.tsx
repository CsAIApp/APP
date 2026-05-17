import React, { useEffect } from 'react';
import { View, StyleSheet, DimensionValue } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { 
    useSharedValue, 
    useAnimatedStyle, 
    withRepeat, 
    withTiming, 
    Easing 
} from 'react-native-reanimated';
import { Tokens } from '@/theme';

interface SkeletonProps {
    width?: DimensionValue;
    height?: DimensionValue;
    borderRadius?: number;
    style?: any;
}

export function Skeleton({ width = '100%', height = 20, borderRadius = Tokens.r.sm, style }: SkeletonProps) {
    const shimmerPos = useSharedValue(-1); // Starts offscreen left

    useEffect(() => {
        // Lineer gradient animasyonu: Soldan sağa akan pürüzsüz parlama
        shimmerPos.value = withRepeat(
            withTiming(2, { duration: 1200, easing: Easing.inOut(Easing.ease) }),
            -1, // Infinite
            false
        );
    }, []);

    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [{ translateX: shimmerPos.value * 200 }], // Arbitrary wide multiplier for translating the gradient across
        };
    });

    return (
        <View style={[styles.container, { width, height, borderRadius }, style]}>
            <Animated.View style={[StyleSheet.absoluteFill, styles.shimmer, animatedStyle]}>
                <LinearGradient
                    colors={[
                        Tokens.bg.surface1, 
                        Tokens.bg.surface2, 
                        Tokens.bg.surface1
                    ]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={StyleSheet.absoluteFill}
                />
            </Animated.View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: Tokens.bg.surface1, // Base Level 1
        overflow: 'hidden', // Mask the shimmer
        borderColor: Tokens.border.faint,
        borderWidth: 0.5,
    },
    shimmer: {
        width: '300%', // Make the gradient wide enough to sweep across
        marginLeft: '-100%',
    }
});
