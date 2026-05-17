import React, { useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Animated, { 
    useSharedValue, 
    useAnimatedStyle, 
    withRepeat, 
    withTiming, 
    Easing,
    interpolate
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { GlassCard } from './GlassCard';
import { Palette } from '../../theme';

const { width } = Dimensions.get('window');

export const SkeletonCard = () => {
    const shimmerPosition = useSharedValue(0);

    useEffect(() => {
        shimmerPosition.value = withRepeat(
            withTiming(1, { duration: 1500, easing: Easing.linear }),
            -1, false
        );
    }, []);

    const shimmerStyle = useAnimatedStyle(() => {
        const translateX = interpolate(
            shimmerPosition.value,
            [0, 1],
            [-width, width]
        );
        return {
            transform: [{ translateX }]
        };
    });

    return (
        <GlassCard style={styles.container}>
            <View style={styles.header}>
                <View style={styles.avatar} />
                <View style={styles.nameLine} />
            </View>
            <View style={styles.titleLine} />
            <View style={styles.bodyLine} />
            <View style={[styles.bodyLine, { width: '80%' }]} />
            <View style={styles.tagsContainer}>
                <View style={styles.tag} />
                <View style={[styles.tag, { width: 80 }]} />
            </View>

            {/* Shimmer Effect */}
            <Animated.View style={[StyleSheet.absoluteFill, shimmerStyle, { zIndex: 10 }]} pointerEvents="none">
                <LinearGradient 
                    colors={['transparent', 'rgba(255,255,255,0.08)', 'transparent']}
                    start={{ x: 0, y: 0.5 }}
                    end={{ x: 1, y: 0.5 }}
                    style={StyleSheet.absoluteFill}
                />
            </Animated.View>
        </GlassCard>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 16,
        padding: 16,
        height: 200,
        overflow: 'hidden',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    avatar: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: Palette.surface,
    },
    nameLine: {
        width: 120,
        height: 12,
        borderRadius: 4,
        backgroundColor: Palette.surface,
        marginLeft: 12,
    },
    titleLine: {
        width: '60%',
        height: 24,
        borderRadius: 6,
        backgroundColor: Palette.surface,
        marginBottom: 12,
    },
    bodyLine: {
        width: '100%',
        height: 12,
        borderRadius: 4,
        backgroundColor: Palette.surface,
        marginBottom: 8,
    },
    tagsContainer: {
        flexDirection: 'row',
        marginTop: 16,
        gap: 8,
    },
    tag: {
        width: 100,
        height: 28,
        borderRadius: 14,
        backgroundColor: Palette.surface,
    }
});
