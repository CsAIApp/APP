import React, { useMemo } from 'react';
import { LayoutChangeEvent, StyleSheet, Text, useWindowDimensions, ViewStyle, TextStyle } from 'react-native';
import Animated, {
    Extrapolate,
    SharedValue,
    interpolate,
    useAnimatedStyle,
    useSharedValue,
} from 'react-native-reanimated';

interface ScrollRevealTextProps {
    text: string;
    scrollY: SharedValue<number>;
    baseOpacity?: number;
    baseRotation?: number;
    enableBlur?: boolean;
    blurStrength?: number;
    containerStyle?: ViewStyle;
    textStyle?: TextStyle;
}

interface AnimatedWordProps {
    word: string;
    index: number;
    scrollY: SharedValue<number>;
    containerY: SharedValue<number>;
    windowHeight: number;
    baseOpacity: number;
    enableBlur: boolean;
    blurStrength: number;
    textStyle?: TextStyle;
}

const AnimatedWord = ({
    word,
    index,
    scrollY,
    containerY,
    windowHeight,
    baseOpacity,
    enableBlur,
    blurStrength,
    textStyle,
}: AnimatedWordProps) => {
    const animatedStyle = useAnimatedStyle(() => {
        const start = containerY.value - windowHeight * 0.9;
        const end = containerY.value - windowHeight * 0.2;
        const progress = interpolate(scrollY.value, [start, end], [0, 1], Extrapolate.CLAMP);
        const staggered = Math.max(0, Math.min(1, progress - index * 0.04));
        const opacity = baseOpacity + (1 - baseOpacity) * staggered;
        const translateY = (1 - staggered) * 8;
        const textShadowRadius = enableBlur ? (1 - staggered) * blurStrength : 0;

        return {
            opacity,
            transform: [{ translateY }],
            textShadowRadius,
        };
    });

    return (
        <Animated.Text
            style={[styles.word, textStyle, animatedStyle, enableBlur && styles.wordShadow]}
        >
            {word}
        </Animated.Text>
    );
};

export function ScrollRevealText({
    text,
    scrollY,
    baseOpacity = 0.1,
    baseRotation = 3,
    enableBlur = true,
    blurStrength = 4,
    containerStyle,
    textStyle,
}: ScrollRevealTextProps) {
    const containerY = useSharedValue(0);
    const { height: windowHeight } = useWindowDimensions();

    const tokens = useMemo(() => text.split(/(\s+)/), [text]);

    const onLayout = (event: LayoutChangeEvent) => {
        containerY.value = event.nativeEvent.layout.y;
    };

    const containerAnimatedStyle = useAnimatedStyle(() => {
        const start = containerY.value - windowHeight * 0.9;
        const end = containerY.value - windowHeight * 0.3;
        const progress = interpolate(scrollY.value, [start, end], [0, 1], Extrapolate.CLAMP);
        const rotate = baseRotation * (1 - progress);

        return {
            transform: [{ rotate: `${rotate}deg` }],
        };
    });

    return (
        <Animated.View onLayout={onLayout} style={[styles.container, containerStyle, containerAnimatedStyle]}>
            <Text style={[styles.text, textStyle]}>
                {tokens.map((token, index) => {
                    if (/^\s+$/.test(token)) return token;
                    return (
                        <AnimatedWord
                            key={`${token}-${index}`}
                            word={token}
                            index={index}
                            scrollY={scrollY}
                            containerY={containerY}
                            windowHeight={windowHeight}
                            baseOpacity={baseOpacity}
                            enableBlur={enableBlur}
                            blurStrength={blurStrength}
                            textStyle={textStyle}
                        />
                    );
                })}
            </Text>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
    },
    text: {
        fontSize: 16,
        lineHeight: 24,
        fontWeight: '600',
    },
    word: {
        color: '#fff',
    },
    wordShadow: {
        textShadowColor: 'rgba(255, 255, 255, 0.35)',
        textShadowOffset: { width: 0, height: 0 },
    },
});
