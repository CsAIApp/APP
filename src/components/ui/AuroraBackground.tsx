import React, { useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';
import Animated, { 
    useSharedValue, 
    useAnimatedStyle, 
    withRepeat, 
    withTiming, 
    withSequence,
    Easing 
} from 'react-native-reanimated';
import { Palette } from '../../theme';

const { width, height } = Dimensions.get('window');

const AnimatedSvg = Animated.createAnimatedComponent(Svg);

interface Props {
    children?: React.ReactNode;
}

export const AuroraBackground = ({ children }: Props) => {
    // Blob A (Orange) - Top Left to Bottom Right
    const blobAX = useSharedValue(-200);
    const blobAY = useSharedValue(-100);

    // Blob B (Yellow) - Bottom Right to Left
    const blobBX = useSharedValue(width - 100);
    const blobBY = useSharedValue(height - 200);

    // Blob C (Red) - Center Circular
    const blobCX = useSharedValue(width / 2 - 200);
    const blobCY = useSharedValue(height / 2 - 100);

    useEffect(() => {
        // Blob A: 18s ease-in-out infinite alternate
        blobAX.value = withRepeat(
            withTiming(width / 2, { duration: 18000, easing: Easing.inOut(Easing.ease) }),
            -1, true
        );
        blobAY.value = withRepeat(
            withTiming(height / 3, { duration: 18000, easing: Easing.inOut(Easing.ease) }),
            -1, true
        );

        // Blob B: 22s
        blobBX.value = withRepeat(
            withTiming(-200, { duration: 22000, easing: Easing.inOut(Easing.ease) }),
            -1, true
        );
        blobBY.value = withRepeat(
            withTiming(height / 2, { duration: 22000, easing: Easing.inOut(Easing.ease) }),
            -1, true
        );

        // Blob C: 28s circular-like mapping
        blobCX.value = withRepeat(
            withSequence(
                withTiming(width / 2 + 100, { duration: 14000, easing: Easing.inOut(Easing.ease) }),
                withTiming(width / 2 - 200, { duration: 14000, easing: Easing.inOut(Easing.ease) })
            ),
            -1, true
        );
        blobCY.value = withRepeat(
            withSequence(
                withTiming(height / 2 + 150, { duration: 14000, easing: Easing.inOut(Easing.ease) }),
                withTiming(height / 2 - 100, { duration: 14000, easing: Easing.inOut(Easing.ease) })
            ),
            -1, true
        );
    }, []);

    const styleA = useAnimatedStyle(() => ({
        transform: [{ translateX: blobAX.value }, { translateY: blobAY.value }]
    }));
    const styleB = useAnimatedStyle(() => ({
        transform: [{ translateX: blobBX.value }, { translateY: blobBY.value }]
    }));
    const styleC = useAnimatedStyle(() => ({
        transform: [{ translateX: blobCX.value }, { translateY: blobCY.value }]
    }));

    return (
        <View style={styles.container}>
            {/* Background Canvas */}
            <View style={[StyleSheet.absoluteFill, { backgroundColor: Palette.canvas }]} />
            
            {/* Animated Blobs */}
            <AnimatedSvg style={[styles.blob, styleA]} width={600} height={600} viewBox="0 0 600 600">
                <Defs>
                    <RadialGradient id="gradA" cx="50%" cy="50%" rx="50%" ry="50%" fx="50%" fy="50%">
                        <Stop offset="0%" stopColor="rgba(249,115,22,0.12)" />
                        <Stop offset="100%" stopColor="transparent" />
                    </RadialGradient>
                </Defs>
                <Rect width="600" height="600" fill="url(#gradA)" />
            </AnimatedSvg>

            <AnimatedSvg style={[styles.blob, styleB]} width={500} height={500} viewBox="0 0 500 500">
                <Defs>
                    <RadialGradient id="gradB" cx="50%" cy="50%" rx="50%" ry="50%" fx="50%" fy="50%">
                        <Stop offset="0%" stopColor="rgba(234,179,8,0.10)" />
                        <Stop offset="100%" stopColor="transparent" />
                    </RadialGradient>
                </Defs>
                <Rect width="500" height="500" fill="url(#gradB)" />
            </AnimatedSvg>

            <AnimatedSvg style={[styles.blob, styleC]} width={400} height={400} viewBox="0 0 400 400">
                <Defs>
                    <RadialGradient id="gradC" cx="50%" cy="50%" rx="50%" ry="50%" fx="50%" fy="50%">
                        <Stop offset="0%" stopColor="rgba(239,68,68,0.06)" />
                        <Stop offset="100%" stopColor="transparent" />
                    </RadialGradient>
                </Defs>
                <Rect width="400" height="400" fill="url(#gradC)" />
            </AnimatedSvg>

            {/* Content Content on top */}
            {children}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Palette.canvas,
    },
    blob: {
        position: 'absolute',
        top: 0,
        left: 0,
    }
});
